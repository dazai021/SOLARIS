import { useBackgroundMusic } from "../../audio/useBackgroundMusic";
import "./MusicControls.css";

/**
 * Responsive background music controls (Play/Pause, Mute/Unmute, Volume slider)
 * styled to match the SOLARIS dark cinematic control bar.
 */
export function MusicControls() {
  const {
    isPlaying,
    isMuted,
    volume,
    awaitingInteraction,
    togglePlay,
    toggleMute,
    setVolume,
  } = useBackgroundMusic();

  const volumePercent = Math.round(volume * 100);

  return (
    <div className="music-controls" role="group" aria-label="Background music controls">
      <button
        type="button"
        className="sim-btn music-btn"
        aria-pressed={isPlaying}
        aria-label={isPlaying ? "Pause background music" : "Play background music"}
        title={
          awaitingInteraction && !isPlaying
            ? "Music will resume on your first interaction, or click to play now"
            : isPlaying
              ? "Pause background music"
              : "Play background music"
        }
        onClick={togglePlay}
      >
        <svg
          className="music-icon"
          viewBox="0 0 16 16"
          width="14"
          height="14"
          aria-hidden="true"
          fill="currentColor"
        >
          {isPlaying ? (
            <path d="M3.5 2.5h3v11h-3zm6 0h3v11h-3z" />
          ) : (
            <path d="M4 2.5v11l9-5.5z" />
          )}
        </svg>
        <span>{isPlaying ? "Music On" : "Music"}</span>
      </button>

      <button
        type="button"
        className="sim-btn music-btn music-btn-icon"
        aria-pressed={isMuted}
        aria-label={isMuted ? "Unmute background music" : "Mute background music"}
        title={isMuted ? "Unmute music" : "Mute music"}
        onClick={toggleMute}
      >
        <svg
          className="music-icon"
          viewBox="0 0 16 16"
          width="14"
          height="14"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2.5 6.2h2.6l3.4-2.8v9.2L5.1 9.8H2.5z" fill="currentColor" stroke="none" />
          {isMuted || volume === 0 ? (
            <>
              <path d="M11 6l3 4" />
              <path d="M14 6l-3 4" />
            </>
          ) : (
            <>
              <path d="M10.8 5.6a3.4 3.4 0 0 1 0 4.8" />
              {volume > 0.45 ? <path d="M12.7 3.9a5.8 5.8 0 0 1 0 8.2" /> : null}
            </>
          )}
        </svg>
      </button>

      <label className="music-volume-wrap" aria-label="Music volume">
        <input
          type="range"
          className="music-volume-slider"
          min={0}
          max={1}
          step={0.01}
          value={volume}
          aria-label="Background music volume"
          aria-valuetext={`${volumePercent}%`}
          onChange={(event) => setVolume(Number(event.target.value))}
        />
      </label>
    </div>
  );
}
