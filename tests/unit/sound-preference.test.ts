import { describe, expect, it } from 'vitest';
import { readSound, writeSound } from '../../lib/sound/preference';

function memory(): Storage {
  const map = new Map<string, string>();
  return { getItem: (k) => map.get(k) ?? null, setItem: (k, v) => void map.set(k, v) } as Storage;
}

describe('sound preference', () => {
  it('is off by default', () => {
    expect(readSound(memory())).toBe(false);
  });

  it('round-trips on and off', () => {
    const s = memory();
    writeSound(s, true);
    expect(readSound(s)).toBe(true);
    writeSound(s, false);
    expect(readSound(s)).toBe(false);
  });

  it('stays off when storage is blocked', () => {
    expect(readSound({ getItem: () => { throw new Error('blocked'); } })).toBe(false);
  });
});
