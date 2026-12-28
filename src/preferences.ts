import { callable } from "@decky/api";

// Preferences are saved in the plugin's settings folder (preferences.json) and
// mirrored in memory, so the playback code can read them synchronously.
const getPreferences = callable<[], Record<string, string>>("get_preferences");
const savePreferences = callable<[values: Record<string, string>], void>("save_preferences");

const PREFIX = "themedeck:";
const values = new Map<string, string>();
const changed = new Set<string>();
const pending = new Map<string, string>();
let saving = false;

// One write at a time, so dragging a slider can't save values out of order.
const flush = async () => {
  if (saving) return;
  saving = true;
  while (pending.size) {
    const batch = Object.fromEntries(pending);
    pending.clear();
    try {
      await savePreferences(batch);
    } catch (error) {
      console.error("[ThemeDeck] unable to save preferences", error);
    }
  }
  saving = false;
};

export const preferenceStore = {
  getItem: (key: string): string | null => values.get(key) ?? null,
  setItem: (key: string, value: string) => {
    values.set(key, value);
    changed.add(key);
    pending.set(key, value);
    void flush();
  },
};

// Versions before preferences.json kept these in Steam's browser storage.
const readBrowserPreferences = (): Record<string, string> => {
  const found: Record<string, string> = {};
  try {
    const storage = window.localStorage;
    for (let index = 0; index < storage.length; index += 1) {
      const key = storage.key(index);
      const value = key?.startsWith(PREFIX) ? storage.getItem(key) : null;
      if (key && value !== null) found[key] = value;
    }
  } catch (error) {
    console.error("[ThemeDeck] unable to read browser preferences", error);
  }
  return found;
};

// Loads saved preferences, moving any still in browser storage into the file.
// The browser copy is only removed once the file is known to hold the values.
export const loadPreferences = async (): Promise<void> => {
  const legacy = readBrowserPreferences();
  let stored: Record<string, string> | null = null;
  try {
    stored = await getPreferences();
  } catch (error) {
    console.error("[ThemeDeck] unable to load preferences", error);
  }
  for (const [key, value] of Object.entries({ ...legacy, ...stored })) {
    if (!changed.has(key)) values.set(key, value);
  }
  if (!stored || !Object.keys(legacy).length) return;
  try {
    const missing = Object.entries(legacy).filter(
      ([key]) => !(key in stored) && !changed.has(key)
    );
    if (missing.length) await savePreferences(Object.fromEntries(missing));
    Object.keys(legacy).forEach((key) => window.localStorage.removeItem(key));
  } catch (error) {
    console.error("[ThemeDeck] unable to move browser preferences", error);
  }
};
