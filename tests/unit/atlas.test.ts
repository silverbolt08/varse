import { describe, expect, it } from 'vitest';
import { atlasGrid, uvRect } from '../../lib/paper/atlas';
import { PAPER_KINDS } from '../../lib/paper/kinds';

describe('the paperwork kinds', () => {
  it('has the seven kinds of paperwork the spec names', () => {
    expect(PAPER_KINDS).toHaveLength(7);
  });

  it('names no real organisation', () => {
    for (const kind of PAPER_KINDS) {
      expect(kind.title).not.toMatch(/\b(ltd|limited|pvt|inc|airtel|shl|hcl|gov)\b/i);
    }
  });
});

describe('the atlas layout', () => {
  it('fits seven sheets in four columns and two rows', () => {
    expect(atlasGrid(7)).toEqual({ cols: 4, rows: 2 });
  });

  it('starts at the top left', () => {
    const r = uvRect(0, 7);
    expect(r.u).toBe(0);
    expect(r.v + r.h).toBeCloseTo(1);
  });

  it('tiles the texture without overlapping', () => {
    const rects = Array.from({ length: 7 }, (_, i) => uvRect(i, 7));
    for (const r of rects) {
      expect(r.u).toBeGreaterThanOrEqual(0);
      expect(r.v).toBeGreaterThanOrEqual(0);
      expect(r.u + r.w).toBeLessThanOrEqual(1 + 1e-9);
      expect(r.v + r.h).toBeLessThanOrEqual(1 + 1e-9);
    }
    for (let i = 0; i < rects.length; i++) {
      for (let j = i + 1; j < rects.length; j++) {
        const a = rects[i];
        const b = rects[j];
        const overlap = a.u < b.u + b.w - 1e-9 && b.u < a.u + a.w - 1e-9 && a.v < b.v + b.h - 1e-9 && b.v < a.v + a.h - 1e-9;
        expect(overlap, `${i} overlaps ${j}`).toBe(false);
      }
    }
  });
});
