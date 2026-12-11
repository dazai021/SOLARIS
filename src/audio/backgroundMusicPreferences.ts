export interface MusicPreferences {
  /** Whether the user wants background music enabled (resumed after user interaction). */
  enabled: boolean;
  /** Whether audio output is currently muted. */
  muted: boolean;
  /** Normalized linear volume in [0, 1]. */
  volume: number;
}

export const MUSIC_PREFERENCES_STORAGE_KEY = "solaris:music:preferences";

export const DEFAULT_MUSIC_PREFERENCES: MusicPreferences = {
  enabled: false,
  muted: false,
  volume: 0.45,
};

/** Clamp a numeric volume value to [0, 1], falling back to the default if invalid. */
export function clampVolume(value: unknown, fallback = DEFAULT_MUSIC_PREFERENCES.volume): number {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return fallback;
  }
  return Math.min(1, Math.max(0, value));
}

/** Parse a raw JSON string into validated MusicPreferences. */
export function parseMusicPreferences(raw: string | null): MusicPreferences {
  if (!raw) {
    return { ...DEFAULT_MUSIC_PREFERENCES };
  }

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") {
      return { ...DEFAULT_MUSIC_PREFERENCES };
    }
    const candidate = parsed as Partial<Record<keyof MusicPreferences, unknown>>;
    return {
      enabled:
        typeof candidate.enabled === "boolean"
          ? candidate.enabled
          : DEFAULT_MUSIC_PREFERENCES.enabled,
      muted:
        typeof candidate.muted === "boolean"
          ? candidate.muted
          : DEFAULT_MUSIC_PREFERENCES.muted,
      volume: clampVolume(candidate.volume),
    };
  } catch {
    return { ...DEFAULT_MUSIC_PREFERENCES };
  }
}

/** Load persisted music preferences from localStorage safely. */
export function loadMusicPreferences(storage?: Pick<Storage, "getItem">): MusicPreferences {
  const target =
    storage ?? (typeof window !== "undefined" ? window.localStorage : undefined);
  if (!target) {
    return { ...DEFAULT_MUSIC_PREFERENCES };
  }
  try {
    return parseMusicPreferences(target.getItem(MUSIC_PREFERENCES_STORAGE_KEY));
  } catch {
    return { ...DEFAULT_MUSIC_PREFERENCES };
  }
}

/** Persist music preferences to localStorage safely. */
export function saveMusicPreferences(
  prefs: MusicPreferences,
  storage?: Pick<Storage, "setItem">
): void {
  const target =
    storage ?? (typeof window !== "undefined" ? window.localStorage : undefined);
  if (!target) {
    return;
  }
  try {
    const normalized: MusicPreferences = {
      enabled: Boolean(prefs.enabled),
      muted: Boolean(prefs.muted),
      volume: clampVolume(prefs.volume),
    };
    target.setItem(MUSIC_PREFERENCES_STORAGE_KEY, JSON.stringify(normalized));
  } catch {
    // Ignore storage quota or privacy mode errors.
  }
}

/** Compute the target HTMLAudioElement volume given mute state and user volume. */
export function computeEffectiveVolume(prefs: Pick<MusicPreferences, "muted" | "volume">): number {
  return prefs.muted ? 0 : clampVolume(prefs.volume);
}
