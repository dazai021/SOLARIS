/**
 * SOLARIS Simulation Epoch & Time Conventions
 *
 * - Reference epoch: J2000.0 (2000-01-01T12:00:00.000Z).
 * - Simulation time unit: Julian/solar days relative to J2000.0.
 * - Educational approximation: planetary orbital elements are fixed at J2000.0
 *   without secular rate terms or N-body perturbations.
 */

export const MS_PER_DAY = 86_400_000;
export const J2000_EPOCH_MS = Date.UTC(2000, 0, 1, 12, 0, 0, 0);

export const SIMULATION_MODEL_NOTE =
  "Educational two-body Keplerian approximation (J2000.0 epoch, unperturbed); not a high-precision ephemeris.";

/**
 * Converts a JavaScript Date (or UTC timestamp in ms) to days since J2000.0.
 */
export function daysSinceJ2000(dateOrMs: Date | number): number {
  const ms = typeof dateOrMs === "number" ? dateOrMs : dateOrMs.getTime();
  return (ms - J2000_EPOCH_MS) / MS_PER_DAY;
}

/**
 * Converts days since J2000.0 back to a UTC Date.
 */
export function j2000DaysToDate(daysSinceEpoch: number): Date {
  return new Date(J2000_EPOCH_MS + daysSinceEpoch * MS_PER_DAY);
}
