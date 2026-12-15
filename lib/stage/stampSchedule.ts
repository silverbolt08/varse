import type { Stamp } from '../stamps';

/** How much of the split's progress one stamp takes to land. */
const RAMP = 0.012;

/** Stream sheet k is sheet 2k + 1 (see `streamIndex` in lib/scroll/layouts). */
export function streamSheet(k: number): number {
  return 2 * k + 1;
}

/**
 * Which stream sheets carry a stamp at split progress t. Sheet k reaches the
 * middle of the screen at t = k / streamCount, and is stamped as it gets there.
 */
export function scheduleStamps(
  t: number,
  streamCount: number,
  pool: Stamp[],
): { sheet: number; stamp: Stamp; amount: number }[] {
  const out: { sheet: number; stamp: Stamp; amount: number }[] = [];
  if (pool.length === 0) return out;
  for (let k = 0; k < streamCount; k++) {
    const due = k / streamCount;
    if (t <= due) break;
    out.push({ sheet: streamSheet(k), stamp: pool[k % pool.length], amount: Math.min(1, (t - due) / RAMP) });
  }
  return out;
}

/** Deal the pool round-robin by kind (approved, held, rejected), so outcomes alternate. */
export function interleaveKinds(pool: Stamp[]): Stamp[] {
  const order: Stamp['kind'][] = ['approved', 'held', 'rejected'];
  const queues = order.map((kind) => pool.filter((s) => s.kind === kind));
  const out: Stamp[] = [];
  while (queues.some((q) => q.length > 0)) {
    for (const q of queues) {
      const next = q.shift();
      if (next) out.push(next);
    }
  }
  return out;
}
