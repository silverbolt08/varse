import type { Bounds, Sheet, Target, TargetPoint } from '../paper/sim';
import type { SceneState } from './director';

/**
 * Where each scene wants the paper. Every target returns the same scratch
 * tuple, which `stepSheets` reads at once, so nothing allocates per frame.
 */

/** How many sheets travel the Varse stream in the split. */
export const STREAM_MAX = 24;
const STREAM_SPACING = 1.18;
/** Stream sheets are shown larger, so their stamps read. */
export const STREAM_SCALE = 2.2;
const STREAM_HALF_WIDTH = (0.21 * 1.55 * STREAM_SCALE) / 2;
const STACK = 0.0006;

/** The sheet's place in the stream, or -1 if it stays in the old pile. */
export function streamIndex(i: number): number {
  if (i % 2 === 0) return -1;
  const k = (i - 1) / 2;
  return k < STREAM_MAX ? k : -1;
}

/** The page frame's widest, in CSS pixels. Matches `page-frame` in styles/theme.css. */
export const PAGE_MAX = 1440;

/** The page frame's width in world units, for a window `cssWidth` pixels wide. */
export function pageWidth(worldWidth: number, cssWidth: number): number {
  return worldWidth * Math.min(1, PAGE_MAX / cssWidth);
}

/** The stream's x position in world units. */
export function streamX(bounds: Bounds): number {
  return 0.24 * (bounds.page ?? bounds.w);
}

/** The stream index of the sheet under world point (x, y) at split progress t, or -1. */
export function streamAt(x: number, y: number, t: number, bounds: Bounds): number {
  if (Math.abs(x - streamX(bounds)) > STREAM_HALF_WIDTH) return -1;
  const k = Math.round(t * STREAM_MAX - y / STREAM_SPACING);
  return k >= 0 && k < STREAM_MAX ? k : -1;
}

const scratch: [number, number, number, number] = [0, 0, 0, 0];

function put(x: number, y: number, z: number, rot: number): TargetPoint {
  scratch[0] = x;
  scratch[1] = y;
  scratch[2] = z;
  scratch[3] = rot;
  return scratch;
}

/** A stable random in [0, 1) for sheet i and channel k. */
function hash(i: number, k: number): number {
  const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function layoutFor(scene: SceneState, count: number, bounds: Bounds): Target | null {
  const { w, h } = bounds;
  const t = scene.t;

  switch (scene.id) {
    case 'hero':
      return null;

    case 'old-way': {
      // One overloaded desk in the left half of the page frame; late on, one
      // sheet slips off unseen.
      const p = bounds.page ?? w;
      const cx = -0.26 * p;
      const cy = -0.02 * h;
      return (i) => {
        if (i === count - 1 && t > 0.6) return put(cx + 0.1 * p, -h / 2 - 0.8, 0.05, 0.9);
        return put(
          cx + (hash(i, 1) - 0.5) * 0.36 * p,
          cy + (hash(i, 2) - 0.5) * 0.55 * h,
          i * STACK,
          (hash(i, 3) - 0.5) * 0.9,
        );
      };
    }

    case 'split': {
      // Left: the old pile keeps spilling. Right: one sheet at a time, in order.
      const sx = streamX(bounds);
      return (i) => {
        const k = streamIndex(i);
        if (k >= 0) return put(sx, (t * STREAM_MAX - k) * STREAM_SPACING, 0.35, 0);
        const drift = Math.sin(t * 5 + i) * 0.06;
        return put(
          -w / 2 + 0.15 + hash(i, 4) * (w / 2 - 0.35),
          (hash(i, 5) - 0.5) * h + drift - t * 0.25 * hash(i, 6),
          i * STACK,
          (hash(i, 7) - 0.5) * Math.PI * 2 + t * (hash(i, 8) - 0.5) * 2,
        );
      };
    }

    case 'changes':
    case 'piles':
    case 'process':
      // Filed away past the right edge while the reader reads.
      return (i) => put(w / 2 + 0.6 + hash(i, 9) * 0.4, (hash(i, 10) - 0.5) * h, i * STACK, 0);

    case 'close': {
      // The storm comes back round the last sheet, then clears.
      const far = Math.hypot(w, h) / 2 + 0.5;
      const near = 0.42 * Math.min(w, h) + 0.6;
      const r = t < 0.5 ? far + (near - far) * (t / 0.5) : near + (far - near) * ((t - 0.5) / 0.5);
      return (i, s: Sheet) => {
        if (i === 0) return put(0, 0, 0.4, 0);
        const a = hash(i, 11) * Math.PI * 2 + t * 1.4;
        const ring = r + hash(i, 12) * 0.5;
        return put(Math.cos(a) * ring, Math.sin(a) * ring, i * STACK, s.seed * 6);
      };
    }
  }
}
