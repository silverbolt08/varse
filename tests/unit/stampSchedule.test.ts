import { describe, expect, it } from 'vitest';
import { scheduleStamps } from '../../lib/stage/stampSchedule';
import { stampsFor } from '../../lib/stamps';
import { streamIndex } from '../../lib/scroll/layouts';

const pool = stampsFor('argus');
const N = 24;

describe('scheduleStamps', () => {
  it('stamps nothing before the stream starts', () => {
    expect(scheduleStamps(0, N, pool)).toEqual([]);
  });

  it('has stamped every stream sheet fully by the end', () => {
    const all = scheduleStamps(1, N, pool);
    expect(all).toHaveLength(N);
    for (const s of all) expect(s.amount).toBe(1);
  });

  it('stamps a sheet as it reaches the middle, not before', () => {
    const k = 5;
    expect(scheduleStamps(k / N - 0.001, N, pool).some((s) => streamIndex(s.sheet) === k)).toBe(false);
    expect(scheduleStamps(k / N + 0.01, N, pool).some((s) => streamIndex(s.sheet) === k)).toBe(true);
  });

  it('returns stamps in stream order', () => {
    const order = scheduleStamps(0.7, N, pool).map((s) => streamIndex(s.sheet));
    expect(order).toEqual([...order].sort((a, b) => a - b));
  });

  it('only prints stamps from the pool it was given', () => {
    for (const s of scheduleStamps(1, N, pool)) expect(pool).toContain(s.stamp);
  });
});

describe('interleaveKinds', () => {
  it('alternates outcomes so the stream never runs one kind in a row', async () => {
    const { interleaveKinds } = await import('../../lib/stage/stampSchedule');
    const mixed = interleaveKinds(pool);
    expect(new Set(mixed)).toEqual(new Set(pool));
    expect(mixed).toHaveLength(pool.length);
    expect(mixed.slice(0, 3).map((s) => s.kind).sort()).toEqual(['approved', 'held', 'rejected']);
  });
});
