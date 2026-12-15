import { describe, expect, it } from 'vitest';
import { mulberry32 } from '../../lib/paper/rng';
import { MAX_DT, createSheets, stepSheets, type Bounds, type Sheet, type Wind } from '../../lib/paper/sim';

const bounds: Bounds = { w: 4, h: 3, floor: 0 };
const step = (sheets: Sheet[], n: number, wind: Wind = null, target = null as Parameters<typeof stepSheets>[4]) => {
  for (let i = 0; i < n; i++) stepSheets(sheets, 1 / 60, bounds, wind, target);
};
const dist2d = (s: Sheet, x: number, y: number) => Math.hypot(s.p[0] - x, s.p[1] - y);

describe('mulberry32', () => {
  it('repeats for a seed and differs across seeds', () => {
    const a = mulberry32(1);
    const b = mulberry32(1);
    const c = mulberry32(2);
    const first = [a(), a(), a()];
    expect([b(), b(), b()]).toEqual(first);
    expect(c()).not.toBe(first[0]);
  });
});

describe('the paper simulation', () => {
  it('is deterministic for a seed', () => {
    expect(createSheets(50, 7, bounds, 7)).toEqual(createSheets(50, 7, bounds, 7));
    expect(createSheets(50, 8, bounds, 7)).not.toEqual(createSheets(50, 7, bounds, 7));
  });

  it('assigns every sheet a paperwork kind in range', () => {
    for (const s of createSheets(80, 3, bounds, 7)) {
      expect(s.kind).toBeGreaterThanOrEqual(0);
      expect(s.kind).toBeLessThan(7);
    }
  });

  it('settles without wind and never sinks through the desk', () => {
    const sheets = createSheets(60, 1, bounds, 7);
    step(sheets, 600);
    for (const s of sheets) {
      expect(Math.hypot(...s.v)).toBeLessThan(1e-3);
      expect(s.p[2]).toBeGreaterThanOrEqual(bounds.floor);
    }
  });

  it('pushes sheets away from the cursor', () => {
    const sheets = createSheets(200, 2, bounds, 7);
    step(sheets, 300);
    const wind: Wind = { x: 0, y: 0, strength: 6, radius: 0.9 };
    const near = sheets.filter((s) => dist2d(s, 0, 0) < 0.6);
    const before = near.map((s) => dist2d(s, 0, 0));
    step(sheets, 10, wind);
    const after = near.map((s) => dist2d(s, 0, 0));
    expect(near.length).toBeGreaterThan(0);
    after.forEach((d, i) => expect(d).toBeGreaterThan(before[i]));
  });

  it('lifts and curls the sheets the wind reaches', () => {
    const sheets = createSheets(200, 4, bounds, 7);
    step(sheets, 300);
    const wind: Wind = { x: 0, y: 0, strength: 6, radius: 0.9 };
    const near = sheets.filter((s) => dist2d(s, 0, 0) < 0.6);
    step(sheets, 6, wind);
    const meanCurl = near.reduce((sum, s) => sum + Math.abs(s.curl), 0) / near.length;
    expect(meanCurl).toBeGreaterThan(0);
    expect(Math.max(...near.map((s) => s.p[2]))).toBeGreaterThan(bounds.floor);
  });

  it('survives a huge frame gap', () => {
    const sheets = createSheets(60, 5, bounds, 7);
    stepSheets(sheets, 5, bounds, { x: 0, y: 0, strength: 6, radius: 0.9 }, null);
    const limit = 3 * Math.max(bounds.w, bounds.h);
    for (const s of sheets) {
      for (const c of [...s.p, ...s.v, s.rot, s.curl]) expect(Number.isFinite(c)).toBe(true);
      for (const c of s.p) expect(Math.abs(c)).toBeLessThan(limit);
    }
    expect(MAX_DT).toBeCloseTo(1 / 30);
  });

  it('pulls sheets to where a scene wants them', () => {
    const sheets = createSheets(60, 6, bounds, 7);
    step(sheets, 300, null, () => [0, 0, 0]);
    const mean = sheets.reduce((sum, s) => sum + Math.hypot(...s.p), 0) / sheets.length;
    expect(mean).toBeLessThan(0.05);
  });
});
