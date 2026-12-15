import { describe, expect, it } from 'vitest';
import type { CaseSlug } from '../../lib/content/cases';
import { STAMP_INK, stamps, stampsFor } from '../../lib/stamps';

const SYSTEMS: CaseSlug[] = ['argus', 'prism', 'sommelier', 'sarathi'];

describe('the stamp dataset', () => {
  it('names the repository and file every stamp comes from', () => {
    for (const stamp of stamps) {
      expect(stamp.source.repo).toMatch(/^silverbolt08\/(Argus|Prism|Sommelier|Sarathi)$/);
      expect(stamp.source.repo.split('/')[1].toLowerCase()).toBe(stamp.system);
      expect(stamp.source.path.trim().length).toBeGreaterThan(0);
    }
  });

  it('gives every stamp a unique id', () => {
    const ids = stamps.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('has at least three stamps for every system', () => {
    for (const system of SYSTEMS) expect(stampsFor(system).length).toBeGreaterThanOrEqual(3);
  });

  it('covers every outcome for Argus', () => {
    expect(new Set(stampsFor('argus').map((s) => s.kind))).toEqual(new Set(['approved', 'held', 'rejected']));
  });

  it('shows every system both passing and stopping something', () => {
    for (const system of SYSTEMS) {
      const kinds = stampsFor(system).map((s) => s.kind);
      expect(kinds).toContain('approved');
      expect(kinds.some((k) => k !== 'approved')).toBe(true);
    }
  });

  it('fits every stamp on a sheet', () => {
    for (const stamp of stamps) {
      expect(stamp.verdict.length, stamp.id).toBeLessThanOrEqual(22);
      expect(stamp.reason.length, stamp.id).toBeLessThanOrEqual(48);
    }
  });

  it('inks each kind in its colour', () => {
    expect(STAMP_INK).toEqual({ approved: '#1D2BD8', rejected: '#D2281C', held: '#000000' });
  });
});
