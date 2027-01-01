import { Capacitor } from '@capacitor/core';
import { Preferences } from '@capacitor/preferences';
import { SAVE_KEY } from './game/save';

/** iOS may clear a web view's localStorage when the device runs low on space, so the iPhone app keeps a native copy. */
const ios = Capacitor.getPlatform() === 'ios';

/** Puts the native copy back when localStorage has no save. Call before loadProgress(). */
export async function restoreSave(): Promise<void> {
  if (!ios) return;
  try {
    if (localStorage.getItem(SAVE_KEY)) return;
    const { value } = await Preferences.get({ key: SAVE_KEY });
    if (value) localStorage.setItem(SAVE_KEY, value);
  } catch (error) { console.error('Cannot restore the saved progress:', error); }
}

export function backUpSave(progress: unknown): void {
  if (ios) void Preferences.set({ key: SAVE_KEY, value: JSON.stringify(progress) })
    .catch((error) => console.error('Cannot back up the saved progress:', error));
}
