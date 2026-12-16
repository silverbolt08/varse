import { describe, expect, it } from 'vitest';
import { cases } from '../../lib/content/cases';

const HOME = ['argus', 'prism', 'sommelier', 'sarathi', 'picasso', 'gravity-os', 'kubera', 'hestia'];
const MORE = ['rorschach', 'crescendo', 'metronome', 'echo', 'herald', 'janus', 'daedalus', 'atlas'];

describe('case studies', () => {
  it('runs in the order the spec fixes', () => {
    expect(cases.map((entry) => entry.slug)).toEqual([...HOME, ...MORE]);
  });

  it('is ordered by its own order field, not by array position alone', () => {
    const orders = cases.map((entry) => entry.order);
    expect(orders).toEqual([...orders].sort((a, b) => a - b));
    expect(new Set(orders).size).toBe(cases.length);
  });

  it('states a real programme and a real guarantee for every system', () => {
    for (const entry of cases) {
      expect(entry.programme.trim().length).toBeGreaterThan(0);
      expect(entry.guarantee.trim().length).toBeGreaterThan(0);
      expect(entry.domain.trim().length).toBeGreaterThan(0);
    }
  });

  it('puts eight piles on the home page and the rest on the work index only', () => {
    expect(cases.filter((entry) => entry.home).map((entry) => entry.slug)).toEqual(HOME);
  });

  it('names every system and the public repository it comes from', () => {
    for (const entry of cases) {
      expect(entry.name.trim().length, entry.slug).toBeGreaterThan(0);
      expect(entry.repo, entry.slug).toMatch(/^(silverbolt08|prakhar23381)\/[\w.-]+$/);
    }
    expect(cases.find((entry) => entry.slug === 'kubera')!.repo).toBe('prakhar23381/invoice-desk');
    expect(cases.find((entry) => entry.slug === 'hestia')!.repo).toBe('prakhar23381/hotel-autopilot');
  });

  it('links Argus to its live Railway deployment and claims no other live demo', () => {
    const argus = cases.find((entry) => entry.slug === 'argus');
    expect(argus!.liveUrl).toBe(
      'https://vendor-trust-engine-production-f7e3491e.up.railway.app',
    );
    expect(cases.filter((entry) => entry.liveUrl !== undefined)).toHaveLength(1);
  });

  it('never attributes a system to a client, partner or endorser', () => {
    for (const entry of cases) {
      expect(entry.programme).toMatch(/^Built (for|against|independently|to an outside brief)\b/);
      expect(`${entry.programme} ${entry.guarantee}`).not.toMatch(
        /\bclient\b|\bpartner\b|trusted by|in partnership/i,
      );
    }
  });
});
