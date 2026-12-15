/**
 * Which scene the reader is in, and how far through it. Pure: the hook in
 * components/stage measures the sections and feeds this the scroll position.
 */
export type SceneId = 'hero' | 'old-way' | 'split' | 'changes' | 'piles' | 'process' | 'close';
export type SceneRange = { id: SceneId; start: number; end: number };
export type SceneState = { id: SceneId; t: number };

export function sceneAt(scrollY: number, ranges: SceneRange[]): SceneState {
  const sorted = [...ranges].sort((a, b) => a.start - b.start);
  if (sorted.length === 0) return { id: 'hero', t: 0 };
  if (scrollY < sorted[0].start) return { id: sorted[0].id, t: 0 };

  let current = sorted[0];
  for (const range of sorted) {
    if (scrollY < range.start) break;
    current = range;
  }
  const span = current.end - current.start;
  const t = span > 0 ? (scrollY - current.start) / span : 1;
  return { id: current.id, t: Math.min(1, Math.max(0, t)) };
}
