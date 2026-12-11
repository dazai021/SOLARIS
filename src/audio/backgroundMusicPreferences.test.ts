import {
  clampVolume,
  computeEffectiveVolume,
  DEFAULT_MUSIC_PREFERENCES,
  loadMusicPreferences,
  MUSIC_PREFERENCES_STORAGE_KEY,
  parseMusicPreferences,
  saveMusicPreferences,
} from "./backgroundMusicPreferences.ts";

function assert(condition: boolean, message: string): void {
  if (!condition) {
    throw new Error(`Assertion failed: ${message}`);
  }
}

// 1. Volume clamping
assert(clampVolume(-0.5) === 0, "Negative volume should clamp to 0");
assert(clampVolume(1.7) === 1, "Volume > 1 should clamp to 1");
assert(clampVolume(0.65) === 0.65, "Valid volume should be preserved");
assert(
  clampVolume(Number.NaN) === DEFAULT_MUSIC_PREFERENCES.volume,
  "NaN volume should fall back to default"
);

// 2. Parsing valid & invalid JSON
const valid = parseMusicPreferences(
  JSON.stringify({ enabled: true, muted: true, volume: 0.8 })
);
assert(valid.enabled === true && valid.muted === true && valid.volume === 0.8, "Valid JSON parsed");

const corrupted = parseMusicPreferences("{not-json");
assert(
  corrupted.enabled === DEFAULT_MUSIC_PREFERENCES.enabled &&
    corrupted.volume === DEFAULT_MUSIC_PREFERENCES.volume,
  "Corrupted JSON falls back to defaults"
);

// 3. Storage round-trip
const backing = new Map<string, string>();
const mockStorage = {
  getItem: (key: string) => backing.get(key) ?? null,
  setItem: (key: string, value: string) => {
    backing.set(key, value);
  },
};

saveMusicPreferences({ enabled: true, muted: false, volume: 1.5 }, mockStorage);
assert(backing.has(MUSIC_PREFERENCES_STORAGE_KEY), "Preferences saved under expected key");
const loaded = loadMusicPreferences(mockStorage);
assert(loaded.enabled === true && loaded.muted === false && loaded.volume === 1, "Loaded clamped volume");

// 4. Effective volume
assert(computeEffectiveVolume({ muted: true, volume: 0.7 }) === 0, "Muted effective volume is 0");
assert(computeEffectiveVolume({ muted: false, volume: 0.7 }) === 0.7, "Unmuted effective volume matches");

console.log("backgroundMusicPreferences.test.ts: all assertions passed");
