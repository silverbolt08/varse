/** Sound is opt-in, and the choice is remembered across visits. */
const KEY = 'varse:sound';

export function readSound(storage: Pick<Storage, 'getItem'>): boolean {
  try {
    return storage.getItem(KEY) === 'on';
  } catch {
    return false;
  }
}

export function writeSound(storage: Pick<Storage, 'setItem'>, on: boolean): void {
  try {
    storage.setItem(KEY, on ? 'on' : 'off');
  } catch {
    // Storage blocked: the choice lasts for this page only.
  }
}
