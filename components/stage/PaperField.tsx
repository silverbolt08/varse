'use client';

import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState, type MutableRefObject } from 'react';
import * as THREE from 'three';
import { drawAtlas, uvRect } from '../../lib/paper/atlas';
import { PAPER_KINDS } from '../../lib/paper/kinds';
import { shadowFragment, shadowVertex, sheetFragment, sheetVertex } from '../../lib/paper/shaders';
import { createSheets, stepSheets, type Bounds, type Target, type Vec3, type Wind } from '../../lib/paper/sim';
import type { SceneState } from '../../lib/scroll/director';
import { STREAM_MAX, STREAM_SCALE, layoutFor, pageWidth, streamIndex } from '../../lib/scroll/layouts';
import { drawStampAtlas, STAMP_TILE } from '../../lib/paper/stampAtlas';
import { atlasGrid } from '../../lib/paper/atlas';
import { scheduleStamps } from '../../lib/stage/stampSchedule';
import { SPLIT_POOL } from '../../lib/stage/splitPool';

/** A4 proportions, scaled so a sheet is roughly a seventh of the screen's height. */
export const SHEET_W = 0.21 * 1.55;
export const SHEET_H = 0.297 * 1.55;
const SEED = 1337;

type Props = {
  count: number;
  wind: MutableRefObject<Wind>;
  scene: MutableRefObject<SceneState>;
  /** Stream sheets the reader stamped by clicking. */
  forced: MutableRefObject<Set<number>>;
};

const SCENE_ORDER: SceneState['id'][] = ['hero', 'old-way', 'split', 'changes', 'piles', 'process', 'close'];
const SPLIT_AT = SCENE_ORDER.indexOf('split');
/** Every stream sheet's stamp once the split is over; computed once, not per frame. */
const FINAL_STAMPS = scheduleStamps(1, STREAM_MAX, SPLIT_POOL).map((due) => ({
  sheet: due.sheet,
  tile: SPLIT_POOL.indexOf(due.stamp),
}));

/** How long, on returning to the hero, the paper is blown back across the desk. */
const RESCATTER_S = 1.1;

export function PaperField({ count, wind, scene, forced }: Props) {
  const viewport = useThree((s) => s.viewport);
  const cssWidth = useThree((s) => s.size.width);
  const sheetsRef = useRef<THREE.InstancedMesh>(null);
  const shadowsRef = useRef<THREE.InstancedMesh>(null);
  const [atlas, setAtlas] = useState<THREE.Texture | null>(null);

  const bounds = useRef<Bounds>({ w: viewport.width, h: viewport.height, floor: 0 });
  bounds.current.w = viewport.width * 0.98;
  bounds.current.h = viewport.height * 0.98;
  bounds.current.page = pageWidth(bounds.current.w, cssWidth);

  const sheets = useMemo(
    () => createSheets(count, SEED, { w: viewport.width, h: viewport.height, floor: 0 }, PAPER_KINDS.length),
    // The pile is laid once; resizing moves the walls, not the paper.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [count],
  );

  // Where each sheet first landed: the hero's pile, restored on the way back up.
  const home = useMemo(() => sheets.map((s) => [...s.p] as Vec3), [sheets]);
  const homeTarget = useMemo<Target>(() => (i) => home[i], [home]);
  const rescatter = useRef(0);
  const scales = useMemo(() => new Float32Array(count).fill(1), [count]);
  const lastScene = useRef<SceneState['id']>('hero');

  const sheetGeometry = useMemo(() => {
    const g = new THREE.PlaneGeometry(SHEET_W, SHEET_H, 6, 10);
    const uv = new Float32Array(count * 4);
    const curl = new Float32Array(count);
    const seed = new Float32Array(count);
    const stamp = new Float32Array(count * 2);
    sheets.forEach((s, i) => {
      const r = uvRect(s.kind, PAPER_KINDS.length);
      uv.set([r.u, r.v, r.w, r.h], i * 4);
      seed[i] = s.seed;
    });
    g.setAttribute('aUv', new THREE.InstancedBufferAttribute(uv, 4));
    g.setAttribute('aCurl', new THREE.InstancedBufferAttribute(curl, 1));
    g.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seed, 1));
    g.setAttribute('aStamp', new THREE.InstancedBufferAttribute(stamp, 2));
    return g;
  }, [count, sheets]);

  const shadowGeometry = useMemo(() => {
    const g = new THREE.PlaneGeometry(SHEET_W * 1.12, SHEET_H * 1.08);
    g.setAttribute('aLift', new THREE.InstancedBufferAttribute(new Float32Array(count), 1));
    return g;
  }, [count]);

  const sheetMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: sheetVertex,
        fragmentShader: sheetFragment,
        uniforms: {
          uAtlas: { value: null },
          uStamps: { value: null },
          uStampGrid: { value: new THREE.Vector2(1, 1) },
          // Stamp height as a fraction of the sheet's height, at 86% of its width.
          uStampHeight: { value: (0.86 * (SHEET_W / SHEET_H)) / (STAMP_TILE.w / STAMP_TILE.h) },
        },
        side: THREE.DoubleSide,
      }),
    [],
  );

  const shadowMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: shadowVertex,
        fragmentShader: shadowFragment,
        transparent: true,
        depthWrite: false,
      }),
    [],
  );

  useEffect(() => {
    let cancelled = false;
    drawAtlas({ w: 420, h: 594 }).then((canvas) => {
      if (cancelled) return;
      const texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.NoColorSpace;
      texture.anisotropy = 4;
      texture.needsUpdate = true;
      sheetMaterial.uniforms.uAtlas.value = texture;
      setAtlas(texture);
    });
    drawStampAtlas(SPLIT_POOL).then((canvas) => {
      if (cancelled) return;
      const texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.NoColorSpace;
      texture.anisotropy = 4;
      const grid = atlasGrid(SPLIT_POOL.length);
      sheetMaterial.uniforms.uStamps.value = texture;
      sheetMaterial.uniforms.uStampGrid.value.set(grid.cols, grid.rows);
    });
    return () => {
      cancelled = true;
      (sheetMaterial.uniforms.uStamps.value as THREE.Texture | null)?.dispose();
    };
  }, [sheetMaterial]);

  useEffect(
    () => () => {
      atlas?.dispose();
      sheetGeometry.dispose();
      shadowGeometry.dispose();
      sheetMaterial.dispose();
      shadowMaterial.dispose();
    },
    [atlas, sheetGeometry, shadowGeometry, sheetMaterial, shadowMaterial],
  );

  useFrame((_, delta) => {
    const mesh = sheetsRef.current;
    const shadow = shadowsRef.current;
    if (!mesh || !shadow) return;

    const now = scene.current;
    if (now.id === 'hero' && lastScene.current !== 'hero') rescatter.current = RESCATTER_S;
    lastScene.current = now.id;
    rescatter.current = Math.max(0, rescatter.current - delta);
    const target = rescatter.current > 0 ? homeTarget : layoutFor(now, count, bounds.current);

    stepSheets(sheets, delta, bounds.current, wind.current, target);

    // Stamps: scrubbed through the split, kept after it, gone before it.
    const stampAttr = mesh.geometry.getAttribute('aStamp') as THREE.InstancedBufferAttribute;
    const stampArr = stampAttr.array as Float32Array;
    const at = SCENE_ORDER.indexOf(now.id);
    stampArr.fill(0);
    if (at > SPLIT_AT) {
      for (const done of FINAL_STAMPS) {
        if (done.sheet >= count) continue;
        stampArr[done.sheet * 2] = done.tile;
        stampArr[done.sheet * 2 + 1] = 1;
      }
    } else if (at === SPLIT_AT) {
      for (const due of scheduleStamps(now.t, STREAM_MAX, SPLIT_POOL)) {
        stampArr[due.sheet * 2] = SPLIT_POOL.indexOf(due.stamp);
        stampArr[due.sheet * 2 + 1] = due.amount;
      }
      for (const k of forced.current) {
        const sheet = 2 * k + 1;
        if (sheet >= count) continue;
        stampArr[sheet * 2] = k % SPLIT_POOL.length;
        stampArr[sheet * 2 + 1] = 1;
      }
    } else if (forced.current.size > 0) {
      forced.current.clear();
    }
    stampAttr.needsUpdate = true;

    const m = mesh.instanceMatrix.array as Float32Array;
    const sm = shadow.instanceMatrix.array as Float32Array;
    const curl = mesh.geometry.getAttribute('aCurl') as THREE.InstancedBufferAttribute;
    const lift = shadow.geometry.getAttribute('aLift') as THREE.InstancedBufferAttribute;
    const curlArr = curl.array as Float32Array;
    const liftArr = lift.array as Float32Array;

    for (let i = 0; i < sheets.length; i++) {
      const s = sheets[i];
      const goalScale = at === SPLIT_AT && streamIndex(i) >= 0 ? STREAM_SCALE : 1;
      scales[i] += (goalScale - scales[i]) * Math.min(1, delta * 5);
      const k = scales[i];
      const c = Math.cos(s.rot) * k;
      const n = Math.sin(s.rot) * k;
      const o = i * 16;
      // Column-major rotation about z, then translation.
      m[o] = c; m[o + 1] = n; m[o + 2] = 0; m[o + 3] = 0;
      m[o + 4] = -n; m[o + 5] = c; m[o + 6] = 0; m[o + 7] = 0;
      m[o + 8] = 0; m[o + 9] = 0; m[o + 10] = k; m[o + 11] = 0;
      m[o + 12] = s.p[0]; m[o + 13] = s.p[1]; m[o + 14] = s.p[2]; m[o + 15] = 1;

      const height = Math.max(0, s.p[2] - i * 0.0006);
      sm[o] = c; sm[o + 1] = n; sm[o + 2] = 0; sm[o + 3] = 0;
      sm[o + 4] = -n; sm[o + 5] = c; sm[o + 6] = 0; sm[o + 7] = 0;
      sm[o + 8] = 0; sm[o + 9] = 0; sm[o + 10] = 1; sm[o + 11] = 0;
      sm[o + 12] = s.p[0] + 0.012 + height * 0.18;
      sm[o + 13] = s.p[1] - 0.02 - height * 0.26;
      // Just beneath its own sheet: a shadow can only fall on paper lower down.
      sm[o + 14] = s.p[2] - 0.0003;
      sm[o + 15] = 1;

      curlArr[i] = s.curl;
      liftArr[i] = height;
    }

    mesh.instanceMatrix.needsUpdate = true;
    shadow.instanceMatrix.needsUpdate = true;
    curl.needsUpdate = true;
    lift.needsUpdate = true;
  });

  return (
    <group visible={atlas !== null}>
      <instancedMesh ref={shadowsRef} args={[shadowGeometry, shadowMaterial, count]} frustumCulled={false} />
      <instancedMesh ref={sheetsRef} args={[sheetGeometry, sheetMaterial, count]} frustumCulled={false} />
    </group>
  );
}
