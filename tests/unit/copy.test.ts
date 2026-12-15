import { describe, expect, it } from 'vitest';
import { figureAllowlist } from '../../lib/copy/figures';
import { home } from '../../lib/copy/home';
import { process } from '../../lib/copy/process';
import { workCopy } from '../../lib/copy/work';

/** Every string in a value, depth first. */
function strings(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === 'object') return Object.values(value).flatMap(strings);
  return [];
}

const allCopy = [...strings(home), ...strings(process), ...strings(workCopy)];

describe('home copy', () => {
  it('leads with the approved hero line', () => {
    expect(home.hero.headline).toBe('We take the pile off your desk.');
    expect(home.hero.cta).toBe('Bring us your pile');
  });

  it('names the four ways the old way fails', () => {
    expect(home.oldWay.failures).toEqual([
      'Nobody checked it against the registry.',
      'Nobody wrote down why.',
      'It got answered anyway.',
      'It’ll happen again next month.',
    ]);
  });

  it('names four things that change', () => {
    expect(home.changes.map((c) => c.heading)).toEqual([
      'Every call has a reason you can read.',
      'Uncertain cases wait for a person, not a guess.',
      'Your rules, written down, applied the same way every time.',
      'Your people do the judging, not the reading.',
    ]);
  });

  it('runs the piles Argus, Prism, Sommelier, Sarathi', () => {
    expect(home.piles.items.map((p) => p.slug)).toEqual(['argus', 'prism', 'sommelier', 'sarathi']);
  });

  it('never ends button text with an arrow', () => {
    expect(home.hero.cta).not.toMatch(/[→>]\s*$/);
  });
});

describe('work copy', () => {
  it('covers every system with an old way and what it proves', () => {
    for (const slug of ['argus', 'prism', 'sommelier', 'sarathi'] as const) {
      expect(workCopy[slug].oldWay.trim().length).toBeGreaterThan(0);
      expect(workCopy[slug].proves.trim().length).toBeGreaterThan(0);
    }
  });
});

describe('process copy', () => {
  it('is a four-step sequence', () => {
    expect(process).toHaveLength(4);
  });
});

describe('honesty in the copy', () => {
  it('never implies endorsement', () => {
    for (const text of allCopy) {
      expect(text).not.toMatch(/\bclients?\b|\bpartners?\b|trusted by|in partnership/i);
    }
  });

  it('ships no figure that is not sourced', () => {
    const allowed = figureAllowlist.map((f) => f.text).join(' | ');
    for (const text of allCopy) {
      for (const run of text.match(/\d[\d,.]*/g) ?? []) {
        expect(allowed, `unsourced figure "${run}" in: ${text}`).toContain(run);
      }
    }
  });

  it('gives every allowed figure a source', () => {
    for (const figure of figureAllowlist) {
      expect(figure.source.trim().length).toBeGreaterThan(0);
    }
  });
});
