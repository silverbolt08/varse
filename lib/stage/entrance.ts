/** Session flag so the entrance plays once per visit, not on every page. */
const KEY = 'varse:entrance';

export function shouldPlayEntrance(storage: Pick<Storage, 'getItem'>): boolean {
  try {
    return storage.getItem(KEY) === null;
  } catch {
    return true;
  }
}

export function markEntrancePlayed(storage: Pick<Storage, 'setItem'>): void {
  try {
    storage.setItem(KEY, '1');
  } catch {
    // Storage blocked: the entrance will play again next page. Harmless.
  }
}
