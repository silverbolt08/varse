'use client';

import { Canvas } from '@react-three/fiber';
import { useEffect, useRef, useState } from 'react';
import type { Wind } from '../../lib/paper/sim';
import { pageWidth, streamAt } from '../../lib/scroll/layouts';
import { SPLIT_POOL } from '../../lib/stage/splitPool';
import { canUseWebGL } from '../../lib/stage/webgl';
import { rustle } from '../../lib/sound/engine';
import { PaperField } from './PaperField';
import { useScrollScene } from './useScrollScene';

type StageState = 'pending' | 'ready' | 'unavailable';

const FOV = 30;
const CAMERA_Z = 6;
const WIND_RADIUS = 1.05;
const WIND_STRENGTH = 9;
const WIND_IDLE_MS = 400;

/**
 * The fixed canvas behind the home page. The copy sits above it in ordinary
 * HTML, so if WebGL is missing or lost the page still reads in full.
 */
export default function Stage() {
  const [state, setState] = useState<StageState>('pending');
  const [count, setCount] = useState(400);
  const wind = useRef<Wind>(null);
  const scene = useScrollScene();
  const forced = useRef<Set<number>>(new Set());
  const [active, setActive] = useState(true);

  useEffect(() => {
    if (!canUseWebGL()) {
      setState('unavailable');
      return;
    }
    const small = window.matchMedia('(max-width: 768px), (pointer: coarse)').matches;
    setCount(small ? 140 : 400);
  }, []);

  // Stop drawing while nobody can see the paper. The close keeps its ring on
  // screen to the bottom of the page, so a hidden tab is the only time that is.
  useEffect(() => {
    const check = () => setActive(!document.hidden);
    document.addEventListener('visibilitychange', check);
    return () => document.removeEventListener('visibilitychange', check);
  }, []);

  // The cursor is a desk fan. The wrapper takes no pointer events, so listen on
  // the window and convert to world units at the desk (z = 0).
  useEffect(() => {
    if (state === 'unavailable') return;
    let idle = 0;
    const halfHeight = CAMERA_Z * Math.tan(((FOV / 2) * Math.PI) / 180);
    const onMove = (e: PointerEvent) => {
      const aspect = window.innerWidth / window.innerHeight;
      const x = ((e.clientX / window.innerWidth) * 2 - 1) * halfHeight * aspect;
      const y = -((e.clientY / window.innerHeight) * 2 - 1) * halfHeight;
      // Only the hero's cursor is a fan; elsewhere the paper keeps its order.
      if (scene.current.id !== 'hero') {
        wind.current = null;
        return;
      }
      wind.current = { x, y, strength: WIND_STRENGTH, radius: WIND_RADIUS };
      rustle(Math.hypot(e.movementX, e.movementY) / 36);
      window.clearTimeout(idle);
      idle = window.setTimeout(() => {
        wind.current = null;
      }, WIND_IDLE_MS);
    };
    // In the split the cursor is a rubber stamp: click a stream sheet to stamp it now.
    const onClick = (e: MouseEvent) => {
      if (scene.current.id !== 'split') return;
      const aspect = window.innerWidth / window.innerHeight;
      const x = ((e.clientX / window.innerWidth) * 2 - 1) * halfHeight * aspect;
      const y = -((e.clientY / window.innerHeight) * 2 - 1) * halfHeight;
      const w = halfHeight * 2 * aspect * 0.98;
      const bounds = { w, h: halfHeight * 2 * 0.98, floor: 0, page: pageWidth(w, window.innerWidth) };
      const k = streamAt(x, y, scene.current.t, bounds);
      if (k < 0) return;
      forced.current.add(k);
      const stamp = SPLIT_POOL[k % SPLIT_POOL.length];
      window.dispatchEvent(new CustomEvent('varse:stamp', { detail: stamp.id }));
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('click', onClick);
      window.removeEventListener('pointermove', onMove);
      window.clearTimeout(idle);
    };
  }, [state]);

  return (
    <div
      data-stage={state}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    >
      {state !== 'unavailable' && (
        <Canvas
          linear
          flat
          dpr={[1, 1.5]}
          frameloop={active ? 'always' : 'never'}
          camera={{ fov: FOV, position: [0, 0, CAMERA_Z], near: 0.1, far: 20 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => {
            gl.setClearColor(0x000000, 0);
            gl.domElement.addEventListener('webglcontextlost', () => setState('unavailable'));
            setState('ready');
          }}
        >
          <PaperField count={count} wind={wind} scene={scene} forced={forced} />
        </Canvas>
      )}
    </div>
  );
}
