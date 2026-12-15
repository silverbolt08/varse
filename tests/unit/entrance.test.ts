import { describe, expect, it } from 'vitest';
import { markEntrancePlayed, shouldPlayEntrance } from '../../lib/stage/entrance';

function memory(): Storage {
  const map = new Map<string, string>();
  return {
    getItem: (k) => map.get(k) ?? null,
    setItem: (k, v) => void map.set(k, v),
  } as Storage;
}

describe('entrance', () => {
  it('plays on the first visit of a session', () => {
    expect(shouldPlayEntrance(memory())).toBe(true);
  });

  it('does not play again once marked', () => {
    const s = memory();
    markEntrancePlayed(s);
    expect(s.getItem('varse:entrance')).not.toBeNull();
    expect(shouldPlayEntrance(s)).toBe(false);
  });

  it('plays when storage throws, rather than breaking the page', () => {
    const broken = { getItem: () => { throw new Error('blocked'); } };
    expect(shouldPlayEntrance(broken)).toBe(true);
  });
});
