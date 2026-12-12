export const DEFAULT_ROTATION_SPEED_MULTIPLIER = 1;
export const ROTATION_SPEED_OPTIONS = [0.5, 1, 2, 4] as const;
const MAX_FRAME_DELTA_SEC = 0.1;
const BASE_RAD_PER_SEC = 0.35;

/**
 * Computes the angular velocity (rad/s) for a celestial body given its
 * sidereal rotation period in hours (negative = retrograde).
 */
export function computeAngularVelocityRadPerSec(
  periodHours: number,
  speedMultiplier: number,
  simSpeedDaysPerSec: number
): number {
  const safePeriod =
    Number.isFinite(periodHours) && Math.abs(periodHours) > 0.01
      ? periodHours
      : 24;
  const direction = safePeriod < 0 ? -1 : 1;
  const periodRatio = Math.max(
    0.2,
    Math.min(2.5, 24 / Math.abs(safePeriod))
  );
  // Gentle sublinear scaling with simulation speed so 1d/s..200d/s stays smooth.
  const simFactor = Math.max(0.5, Math.min(2.6, Math.pow(Math.max(1, simSpeedDaysPerSec) / 10, 0.25)));
  return BASE_RAD_PER_SEC * periodRatio * direction * speedMultiplier * simFactor;
}

/**
 * Centralized 360-degree axial rotation controller synchronized with the
 * simulation animation loop, independent of orbital revolution and React renders.
 */
export class RotationController {
  private playing = true;
  private speedMultiplier = DEFAULT_ROTATION_SPEED_MULTIPLIER;
  private globalRotationUnits = 0;
  private pausedBodyIds = new Set<string>();
  private frozenBodyUnits = new Map<string, number>();
  private bodyOffsets = new Map<string, number>();
  private listeners = new Set<() => void>();

  private emit(): void {
    for (const listener of this.listeners) {
      listener();
    }
  }

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  isPlaying(): boolean {
    return this.playing;
  }

  getSpeedMultiplier(): number {
    return this.speedMultiplier;
  }

  isBodyPaused(bodyId: string): boolean {
    return this.pausedBodyIds.has(bodyId);
  }

  setPlaying(next: boolean): void {
    if (this.playing === next) {
      return;
    }
    this.playing = next;
    this.emit();
  }

  togglePlaying(): void {
    this.setPlaying(!this.playing);
  }

  setSpeedMultiplier(next: number): void {
    if (!Number.isFinite(next) || next <= 0 || this.speedMultiplier === next) {
      return;
    }
    this.speedMultiplier = next;
    this.emit();
  }

  toggleBodyPaused(bodyId: string): void {
    if (this.pausedBodyIds.has(bodyId)) {
      const frozenAt = this.frozenBodyUnits.get(bodyId) ?? 0;
      const offset = frozenAt - this.globalRotationUnits;
      this.bodyOffsets.set(bodyId, offset);
      this.pausedBodyIds.delete(bodyId);
      this.frozenBodyUnits.delete(bodyId);
    } else {
      const currentUnits =
        this.globalRotationUnits + (this.bodyOffsets.get(bodyId) ?? 0);
      this.frozenBodyUnits.set(bodyId, currentUnits);
      this.pausedBodyIds.add(bodyId);
    }
    this.emit();
  }

  advance(deltaSeconds: number, simSpeedDaysPerSec = 10): number {
    if (!this.playing || deltaSeconds <= 0) {
      return this.globalRotationUnits;
    }
    const clampedDelta = Math.min(deltaSeconds, MAX_FRAME_DELTA_SEC);
    const simFactor = Math.max(
      0.5,
      Math.min(2.6, Math.pow(Math.max(1, simSpeedDaysPerSec) / 10, 0.25))
    );
    this.globalRotationUnits += clampedDelta * this.speedMultiplier * simFactor;
    return this.globalRotationUnits;
  }

  /**
   * Returns the continuous axial rotation angle in radians for `bodyId`.
   * Preserves prograde/retrograde direction and is never reset by selection changes.
   */
  getBodyRotationAngleRad(bodyId: string, periodHours: number): number {
    const safePeriod =
      Number.isFinite(periodHours) && Math.abs(periodHours) > 0.01
        ? periodHours
        : 24;
    const direction = safePeriod < 0 ? -1 : 1;
    const periodRatio = Math.max(
      0.2,
      Math.min(2.5, 24 / Math.abs(safePeriod))
    );
    const units = this.pausedBodyIds.has(bodyId)
      ? (this.frozenBodyUnits.get(bodyId) ?? 0)
      : this.globalRotationUnits + (this.bodyOffsets.get(bodyId) ?? 0);

    return units * BASE_RAD_PER_SEC * periodRatio * direction;
  }

  reset(): void {
    this.globalRotationUnits = 0;
    this.pausedBodyIds.clear();
    this.frozenBodyUnits.clear();
    this.bodyOffsets.clear();
    this.emit();
  }
}

export const rotationController = new RotationController();
