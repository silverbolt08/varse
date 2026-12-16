import { describe, expect, it } from 'vitest';
import { STREAM_MAX, layoutFor, pageWidth, streamIndex, streamX } from '../../lib/scroll/layouts';
import { createSheets, type Bounds } from '../../lib/paper/sim';

const bounds: Bounds = { w: 5.2, h: 3.2, floor: 0 };
const COUNT = 120;
const sheets = createSheets(COUNT, 9, bounds, 7);

function targets(id: Parameters<typeof layoutFor>[0]['id'], t: number) {
  const target = layoutFor({ id, t }, COUNT, bounds);
  if (!target) return null;
  // Copy: layouts may reuse one scratch tuple between calls.
  return sheets.map((s, i) => {
    const p = target(i, s);
    return p ? [...p] : null;
  });
}

describe('streamIndex', () => {
  it('takes every other sheet into the stream, up to the cap', () => {
    expect(streamIndex(0)).toBe(-1);
    expect(streamIndex(1)).toBe(0);
    expect(streamIndex(3)).toBe(1);
    expect(streamIndex(2 * STREAM_MAX + 1)).toBe(-1);
  });
});

describe('layoutFor', () => {
  it('leaves the hero pile free', () => {
    expect(layoutFor({ id: 'hero', t: 0.5 }, COUNT, bounds)).toBeNull();
  });

  it('gathers the old way onto one desk', () => {
    const pts = targets('old-way', 0.3)!;
    const xs = pts.map((p) => p![0]);
    const ys = pts.map((p) => p![1]);
    expect(Math.max(...xs) - Math.min(...xs)).toBeLessThanOrEqual(0.45 * bounds.w);
    expect(Math.max(...ys) - Math.min(...ys)).toBeLessThanOrEqual(0.7 * bounds.h);
  });

  it('splits the pile: chaos on one side, an ordered stream on the other', () => {
    const pts = targets('split', 1)!;
    const stream = pts.filter((_, i) => streamIndex(i) >= 0);
    const chaos = pts.filter((_, i) => streamIndex(i) < 0);
    for (const p of chaos) expect(p![0]).toBeLessThan(0);
    for (const p of stream) {
      expect(p![0]).toBeGreaterThan(0);
      expect(p![0]).toBeCloseTo(stream[0]![0], 6);
    }
    const ys = stream.map((p) => p![1]).sort((a, b) => a - b);
    const gaps = ys.slice(1).map((y, k) => y - ys[k]);
    for (const g of gaps) expect(g).toBeCloseTo(gaps[0], 6);
  });

  it('brings each stream sheet to the middle as its turn comes', () => {
    const target = layoutFor({ id: 'split', t: 5 / STREAM_MAX }, COUNT, bounds)!;
    expect(target(11, sheets[11])![1]).toBeCloseTo(0, 6); // sheet 11 is stream index 5
  });

  it('files the paper away while the reader reads', () => {
    for (const id of ['changes', 'piles', 'process'] as const) {
      for (const p of targets(id, 0.5)!) expect(Math.abs(p![0])).toBeGreaterThan(bounds.w / 2);
    }
  });

  it('clears the close down to one sheet in the middle', () => {
    const pts = targets('close', 1)!;
    expect(pts[0]![0]).toBeCloseTo(0, 6);
    expect(pts[0]![1]).toBeCloseTo(0, 6);
    for (const p of pts.slice(1)) {
      const outside = Math.abs(p![0]) > bounds.w / 2 || Math.abs(p![1]) > bounds.h / 2;
      expect(outside).toBe(true);
    }
  });
});

describe('streamAt', () => {
  it('finds the stream sheet under a point in the split', async () => {
    const { streamAt, streamX } = await import('../../lib/scroll/layouts');
    const t = 5 / STREAM_MAX;
    expect(streamAt(streamX(bounds), 0, t, bounds)).toBe(5);
  });

  it('finds nothing away from the stream', async () => {
    const { streamAt } = await import('../../lib/scroll/layouts');
    expect(streamAt(-1.5, 0, 0.5, bounds)).toBe(-1);
  });
});

describe('the page frame', () => {
  it('is the whole width up to 1440px, then stays 1440px wide', () => {
    expect(pageWidth(10, 1280)).toBe(10);
    expect(pageWidth(10, 1440)).toBe(10);
    expect(pageWidth(10, 2880)).toBe(5);
  });

  it('keeps the old desk in the left half of the frame on an ultra-wide screen', () => {
    const wide: Bounds = { w: 10.4, h: 3.2, floor: 0, page: 5.2 };
    const target = layoutFor({ id: 'old-way', t: 0.3 }, COUNT, wide)!;
    for (let i = 0; i < COUNT - 1; i++) {
      const [x] = [...target(i, sheets[i])!];
      expect(x).toBeGreaterThanOrEqual(-wide.page! / 2);
      expect(x).toBeLessThanOrEqual(0);
    }
  });

  it('runs the stream where the frame puts it, not where the window does', () => {
    expect(streamX({ w: 10.4, h: 3.2, floor: 0, page: 5.2 })).toBeCloseTo(streamX({ w: 5.2, h: 3.2, floor: 0 }));
  });
});
