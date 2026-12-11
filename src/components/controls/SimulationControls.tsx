import { useEffect, useState } from "react";
import { simulationClock } from "../../simulation/clock/simulationClock";
import {
  j2000DaysToDate,
  SIMULATION_MODEL_NOTE,
} from "../../simulation/clock/simulationTime";
import { requestOverviewReset } from "../../store/selectionStore";
import { MusicControls } from "./MusicControls";
import "./SimulationControls.css";

const SPEED_OPTIONS = [
  { label: "1d/s", value: 1 },
  { label: "10d/s", value: 10 },
  { label: "50d/s", value: 50 },
  { label: "200d/s", value: 200 },
] as const;

function formatSimulationDate(daysSinceJ2000: number): string {
  return j2000DaysToDate(daysSinceJ2000).toISOString().slice(0, 10);
}

interface SimulationControlsProps {
  showMoons: boolean;
  onToggleMoons: () => void;
  effectsEnabled: boolean;
  onToggleEffects: () => void;
}

/**
 * Responsive simulation playback controls connected to the centralized
 * simulationClock without triggering per-frame React re-renders of the 3D scene.
 */
export function SimulationControls({
  showMoons,
  onToggleMoons,
  effectsEnabled,
  onToggleEffects,
}: SimulationControlsProps) {
  const [isPlaying, setIsPlaying] = useState(() => simulationClock.isPlaying());
  const [speed, setSpeed] = useState(() =>
    simulationClock.getSpeedDaysPerSecond()
  );
  const [displayDate, setDisplayDate] = useState(() =>
    formatSimulationDate(simulationClock.getSimulationDays())
  );

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setDisplayDate(formatSimulationDate(simulationClock.getSimulationDays()));
    }, 200);
    return () => window.clearInterval(intervalId);
  }, []);

  const handleTogglePlay = () => {
    const next = !isPlaying;
    simulationClock.setPlaying(next);
    setIsPlaying(next);
  };

  const handleSpeedChange = (nextSpeed: number) => {
    simulationClock.setSpeed(nextSpeed);
    setSpeed(nextSpeed);
  };

  const handleReset = () => {
    simulationClock.reset(0);
    setDisplayDate(formatSimulationDate(0));
  };

  return (
    <section
      className="sim-controls"
      aria-label="Simulation time controls"
      title={SIMULATION_MODEL_NOTE}
    >
      <div className="sim-controls-group">
        <button
          type="button"
          className="sim-btn"
          aria-pressed={isPlaying}
          aria-label={isPlaying ? "Pause simulation" : "Play simulation"}
          onClick={handleTogglePlay}
        >
          {isPlaying ? "Pause" : "Play"}
        </button>

        <button
          type="button"
          className="sim-btn"
          aria-label="Reset simulation to J2000 epoch"
          onClick={handleReset}
        >
          Reset
        </button>

        <button
          type="button"
          className="sim-btn"
          aria-pressed={showMoons}
          aria-label={showMoons ? "Hide moons" : "Show moons"}
          onClick={onToggleMoons}
        >
          Moons
        </button>

        <button
          type="button"
          className="sim-btn"
          aria-pressed={effectsEnabled}
          aria-label={effectsEnabled ? "Disable visual effects" : "Enable visual effects"}
          onClick={onToggleEffects}
        >
          Effects
        </button>

        <button
          type="button"
          className="sim-btn"
          aria-label="Reset camera to Solar System overview"
          onClick={requestOverviewReset}
        >
          Overview
        </button>
      </div>

      <div className="sim-controls-group" role="group" aria-label="Simulation speed">
        <span className="sim-speed-label">Speed</span>
        {SPEED_OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            className="sim-btn"
            aria-pressed={speed === option.value}
            aria-label={`Set simulation speed to ${option.value} days per second`}
            onClick={() => handleSpeedChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>

      <MusicControls />

      <div className="sim-date">
        <span className="sim-date-caption">Simulated Date (UTC)</span>
        <time dateTime={displayDate}>{displayDate}</time>
      </div>
    </section>
  );
}
