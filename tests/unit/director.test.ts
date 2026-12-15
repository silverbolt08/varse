import { describe, expect, it } from 'vitest';
import { sceneAt, type SceneRange } from '../../lib/scroll/director';

const ranges: SceneRange[] = [
  { id: 'old-way', start: 1000, end: 2000 },
  { id: 'hero', start: 0, end: 1000 },
  { id: 'split', start: 2000, end: 4000 },
  { id: 'close', start: 5000, end: 6000 },
];

describe('sceneAt', () => {
  it('holds the first scene at its start before the page begins', () => {
    expect(sceneAt(-200, ranges)).toEqual({ id: 'hero', t: 0 });
  });

  it('holds the last scene at its end after the page ends', () => {
    expect(sceneAt(9000, ranges)).toEqual({ id: 'close', t: 1 });
  });

  it('reports progress through the scene it is in, whatever order the ranges came in', () => {
    expect(sceneAt(1250, ranges)).toEqual({ id: 'old-way', t: 0.25 });
    expect(sceneAt(3000, ranges)).toEqual({ id: 'split', t: 0.5 });
  });

  it('holds the previous scene finished across a gap', () => {
    expect(sceneAt(4500, ranges)).toEqual({ id: 'split', t: 1 });
  });
});
