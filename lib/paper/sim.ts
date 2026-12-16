import { mulberry32 } from './rng';

/**
 * The paper. A hand-written simulation, no physics engine: each sheet has a
 * position, a velocity, a spin and a curl. x and y lie in the plane of the
 * screen; z is height above the desk. Pure and allocation-free per step, so
 * it is unit-tested and cheap to run 400 times a frame.
 */
export type Vec3 = [number, number, number];

export type Sheet = {
  p: Vec3;
  v: Vec3;
  rot: number;
  spin: number;
  curl: number;
  curlV: number;
  /** Which paperwork type this sheet shows, 0..kinds-1. */
  kind: number;
  /** A per-sheet random in [0, 1), for shader noise and wind jitter. */
  seed: number;
};

/**
 * World extent the paper may use. `page` is the width of the page frame in
 * world units, when the window is wider than the frame; scenes that line paper
 * up with the copy use it instead of `w`.
 */
export type Bounds = { w: number; h: number; floor: number; page?: number };
export type Wind = { x: number; y: number; strength: number; radius: number } | null;

/** Where a scene wants sheet i: [x, y, z] or [x, y, z, rotation]. null leaves it free. */
export type TargetPoint = Vec3 | [number, number, number, number];
export type Target = (i: number, s: Sheet) => TargetPoint | null;

export const MAX_DT = 1 / 30;

const GRAVITY = 9;
const AIR_DRAG = 2.2;
const FLOOR_FRICTION = 8;
const SPIN_DRAG = 3;
const CURL_K = 30;
const CURL_DAMP = 6;
const TARGET_K = 40;
const TARGET_DAMP = 2 * Math.sqrt(TARGET_K); // critically damped
const ROT_K = 12;
const STACK_STEP = 0.0006; // each sheet rests a hair above the one before it
const WALL_K = 6;

export function createSheets(count: number, seed: number, bounds: Bounds, kinds: number): Sheet[] {
  const rand = mulberry32(seed);
  const sheets: Sheet[] = [];
  for (let i = 0; i < count; i++) {
    sheets.push({
      p: [(rand() - 0.5) * bounds.w, (rand() - 0.5) * bounds.h, bounds.floor + i * STACK_STEP],
      v: [(rand() - 0.5) * 0.4, (rand() - 0.5) * 0.4, 0],
      rot: (rand() - 0.5) * 2 * Math.PI,
      spin: 0,
      curl: 0,
      curlV: 0,
      kind: Math.floor(rand() * kinds),
      seed: rand(),
    });
  }
  return sheets;
}

export function stepSheets(
  sheets: Sheet[],
  dt: number,
  bounds: Bounds,
  wind: Wind,
  target: Target | null,
): void {
  const h = Math.min(Math.max(dt, 0), MAX_DT);
  if (h === 0) return;

  const air = Math.exp(-AIR_DRAG * h);
  const friction = Math.exp(-FLOOR_FRICTION * h);
  const spinDrag = Math.exp(-SPIN_DRAG * h);
  const halfW = bounds.w / 2;
  const halfH = bounds.h / 2;

  for (let i = 0; i < sheets.length; i++) {
    const s = sheets[i];
    const p = s.p;
    const v = s.v;
    const rest = bounds.floor + i * STACK_STEP;

    // Wind from the cursor: radial in the plane, lifting, curling.
    if (wind) {
      let dx = p[0] - wind.x;
      let dy = p[1] - wind.y;
      let d = Math.hypot(dx, dy);
      if (d < wind.radius) {
        if (d < 1e-6) {
          const a = s.seed * 2 * Math.PI;
          dx = Math.cos(a);
          dy = Math.sin(a);
          d = 1;
        }
        const fall = (1 - d / wind.radius) ** 2;
        const push = wind.strength * fall * h;
        v[0] += (dx / d) * push * 1.6;
        v[1] += (dy / d) * push * 1.6;
        v[2] += push * 0.9;
        s.curlV += push * 9 * (s.seed < 0.5 ? 1 : -1);
        s.spin += push * (s.seed - 0.5) * 6;
      }
    }

    const goal = target ? target(i, s) : null;

    if (goal) {
      for (let k = 0; k < 3; k++) v[k] += (TARGET_K * (goal[k] - p[k]) - TARGET_DAMP * v[k]) * h;
      if (goal.length === 4) {
        s.spin += (ROT_K * (goal[3] - s.rot) - 2 * Math.sqrt(ROT_K) * s.spin) * h;
      }
    } else {
      // Free: fall back to the desk, drift home if blown past the edge.
      if (p[2] > rest) v[2] -= GRAVITY * h;
      if (p[0] > halfW) v[0] -= WALL_K * (p[0] - halfW) * h;
      if (p[0] < -halfW) v[0] -= WALL_K * (p[0] + halfW) * h;
      if (p[1] > halfH) v[1] -= WALL_K * (p[1] - halfH) * h;
      if (p[1] < -halfH) v[1] -= WALL_K * (p[1] + halfH) * h;
      v[0] *= air;
      v[1] *= air;
    }

    p[0] += v[0] * h;
    p[1] += v[1] * h;
    p[2] += v[2] * h;

    if (!goal && p[2] <= rest) {
      p[2] = rest;
      if (v[2] < 0) v[2] = 0;
      v[0] *= friction;
      v[1] *= friction;
      s.spin *= friction;
    }
    if (p[2] < bounds.floor) {
      p[2] = bounds.floor;
      if (v[2] < 0) v[2] = 0;
    }

    s.spin *= spinDrag;
    s.rot += s.spin * h;

    s.curlV += (-CURL_K * s.curl - CURL_DAMP * s.curlV) * h;
    s.curl += s.curlV * h;
  }
}
