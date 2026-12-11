export const DEFAULT_SPEED_DAYS_PER_SEC = 10;
export const MAX_FRAME_DELTA_SEC = 0.1;

/**
 * Centralized simulation clock independent of React rendering.
 * High-frequency frame updates mutate internal state without triggering
 * React re-renders.
 */
export class SimulationClock {
  private simulationDays: number;
  private playing: boolean;
  private speedDaysPerSecond: number;

  constructor(
    initialDays = 0,
    speedDaysPerSecond = DEFAULT_SPEED_DAYS_PER_SEC,
    playing = true
  ) {
    this.simulationDays = initialDays;
    this.speedDaysPerSecond = speedDaysPerSecond;
    this.playing = playing;
  }

  advance(deltaSeconds: number): number {
    if (!this.playing || deltaSeconds <= 0) {
      return this.simulationDays;
    }
    const clampedDelta = Math.min(deltaSeconds, MAX_FRAME_DELTA_SEC);
    this.simulationDays += clampedDelta * this.speedDaysPerSecond;
    return this.simulationDays;
  }

  getSimulationDays(): number {
    return this.simulationDays;
  }

  isPlaying(): boolean {
    return this.playing;
  }

  getSpeedDaysPerSecond(): number {
    return this.speedDaysPerSecond;
  }

  play(): void {
    this.playing = true;
  }

  pause(): void {
    this.playing = false;
  }

  setPlaying(playing: boolean): void {
    this.playing = playing;
  }

  setSpeed(daysPerSecond: number): void {
    if (Number.isFinite(daysPerSecond) && daysPerSecond >= 0) {
      this.speedDaysPerSecond = daysPerSecond;
    }
  }

  reset(initialDays = 0): void {
    this.simulationDays = initialDays;
  }
}

export const simulationClock = new SimulationClock();
