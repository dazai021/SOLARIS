import { useCallback, useEffect, useRef, useState } from "react";
import {
  clampVolume,
  computeEffectiveVolume,
  loadMusicPreferences,
  saveMusicPreferences,
  type MusicPreferences,
} from "./backgroundMusicPreferences";

const FADE_IN_MS = 750;
const FADE_OUT_MS = 450;

function easeInOutQuad(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

export interface BackgroundMusicController {
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  awaitingInteraction: boolean;
  togglePlay: () => void;
  toggleMute: () => void;
  setVolume: (nextVolume: number) => void;
}

/**
 * Manages background music playback with seamless looping, smooth fade-in/out,
 * browser autoplay compliance (playback only after user interaction), and
 * persisted preferences in localStorage.
 */
export function useBackgroundMusic(): BackgroundMusicController {
  const [prefs, setPrefs] = useState<MusicPreferences>(() => loadMusicPreferences());
  const [isPlaying, setIsPlaying] = useState(false);
  const [awaitingInteraction, setAwaitingInteraction] = useState(
    () => loadMusicPreferences().enabled
  );

  const prefsRef = useRef<MusicPreferences>(prefs);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRafRef = useRef<number | null>(null);
  const hasUserInteractedRef = useRef(false);

  const cancelFade = useCallback(() => {
    if (fadeRafRef.current !== null) {
      cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }
  }, []);

  const fadeTo = useCallback(
    (targetVolume: number, durationMs: number, onComplete?: () => void) => {
      const audio = audioRef.current;
      if (!audio) {
        onComplete?.();
        return;
      }

      cancelFade();

      const clampedTarget = clampVolume(targetVolume, 0);
      const startVolume = audio.volume;

      if (durationMs <= 0 || Math.abs(clampedTarget - startVolume) < 0.002) {
        audio.volume = clampedTarget;
        onComplete?.();
        return;
      }

      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        const eased = easeInOutQuad(progress);
        audio.volume = clampVolume(startVolume + (clampedTarget - startVolume) * eased, 0);

        if (progress < 1) {
          fadeRafRef.current = requestAnimationFrame(step);
        } else {
          fadeRafRef.current = null;
          onComplete?.();
        }
      };

      fadeRafRef.current = requestAnimationFrame(step);
    },
    [cancelFade]
  );

  const startPlaybackWithFade = useCallback(
    (targetPrefs: MusicPreferences) => {
      const audio = audioRef.current;
      if (!audio) {
        return;
      }

      cancelFade();
      if (audio.paused) {
        audio.volume = 0;
      }

      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setAwaitingInteraction(false);
            setIsPlaying(true);
            fadeTo(computeEffectiveVolume(targetPrefs), FADE_IN_MS);
          })
          .catch(() => {
            // Browser blocked playback before a valid user gesture; remain paused.
            setIsPlaying(false);
            setAwaitingInteraction(targetPrefs.enabled);
          });
      } else {
        setAwaitingInteraction(false);
        setIsPlaying(true);
        fadeTo(computeEffectiveVolume(targetPrefs), FADE_IN_MS);
      }
    },
    [cancelFade, fadeTo]
  );

  useEffect(() => {
    const audio = new Audio(`${import.meta.env.BASE_URL}audio/background-music.mp3`);
    audio.loop = true;
    audio.preload = "metadata";
    audio.volume = 0;
    audioRef.current = audio;

    const handleEnded = () => {
      setIsPlaying(false);
    };
    const handlePause = () => {
      setIsPlaying(false);
    };
    const handlePlay = () => {
      setIsPlaying(true);
    };

    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("play", handlePlay);

    const handleFirstInteraction = () => {
      hasUserInteractedRef.current = true;
      window.removeEventListener("pointerdown", handleFirstInteraction, true);
      window.removeEventListener("keydown", handleFirstInteraction, true);

      if (prefsRef.current.enabled && audio.paused) {
        startPlaybackWithFade(prefsRef.current);
      } else {
        setAwaitingInteraction(false);
      }
    };

    window.addEventListener("pointerdown", handleFirstInteraction, true);
    window.addEventListener("keydown", handleFirstInteraction, true);

    return () => {
      cancelFade();
      window.removeEventListener("pointerdown", handleFirstInteraction, true);
      window.removeEventListener("keydown", handleFirstInteraction, true);
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("play", handlePlay);
      audio.pause();
      audio.src = "";
      audioRef.current = null;
    };
  }, [cancelFade, startPlaybackWithFade]);

  const togglePlay = useCallback(() => {
    hasUserInteractedRef.current = true;
    const audio = audioRef.current;
    const current = prefsRef.current;

    // If audio is currently playing (or fading in), fade out and pause.
    const currentlyActive = audio ? !audio.paused && current.enabled : current.enabled;
    const nextEnabled = !currentlyActive;

    const nextPrefs: MusicPreferences = {
      ...current,
      enabled: nextEnabled,
    };
    prefsRef.current = nextPrefs;
    setPrefs(nextPrefs);
    saveMusicPreferences(nextPrefs);

    if (!audio) {
      return;
    }

    if (nextEnabled) {
      startPlaybackWithFade(nextPrefs);
    } else {
      setAwaitingInteraction(false);
      setIsPlaying(false);
      fadeTo(0, FADE_OUT_MS, () => {
        audio.pause();
      });
    }
  }, [fadeTo, startPlaybackWithFade]);

  const toggleMute = useCallback(() => {
    hasUserInteractedRef.current = true;
    const current = prefsRef.current;
    const nextPrefs: MusicPreferences = {
      ...current,
      muted: !current.muted,
    };
    prefsRef.current = nextPrefs;
    setPrefs(nextPrefs);
    saveMusicPreferences(nextPrefs);

    const audio = audioRef.current;
    if (audio && !audio.paused) {
      fadeTo(computeEffectiveVolume(nextPrefs), 250);
    }
  }, [fadeTo]);

  const setVolume = useCallback(
    (nextVolume: number) => {
      hasUserInteractedRef.current = true;
      const clamped = clampVolume(nextVolume);
      const current = prefsRef.current;
      const nextPrefs: MusicPreferences = {
        ...current,
        volume: clamped,
      };
      prefsRef.current = nextPrefs;
      setPrefs(nextPrefs);
      saveMusicPreferences(nextPrefs);

      const audio = audioRef.current;
      if (audio && !audio.paused) {
        cancelFade();
        audio.volume = computeEffectiveVolume(nextPrefs);
      }
    },
    [cancelFade]
  );

  return {
    isPlaying,
    isMuted: prefs.muted,
    volume: prefs.volume,
    awaitingInteraction,
    togglePlay,
    toggleMute,
    setVolume,
  };
}
