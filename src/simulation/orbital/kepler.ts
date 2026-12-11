import type { OrbitalElements } from "../../types/celestial";
import { getOrbitDisplayRadius } from "../../utils/scale.ts";

const DEG_TO_RAD = Math.PI / 180;
const TWO_PI = Math.PI * 2;

export type Vector3Tuple = [number, number, number];

function normalizeRadians(rad: number): number {
  const mod = rad % TWO_PI;
  return mod < 0 ? mod + TWO_PI : mod;
}

/**
 * Solves Kepler's equation M = E - e * sin(E) for eccentric anomaly E (radians)
 * using Newton-Raphson iteration.
 */
export function solveKeplerEquation(
  meanAnomalyRad: number,
  eccentricity: number
): number {
  const M = normalizeRadians(meanAnomalyRad);
  const e = Math.min(0.99, Math.max(0, eccentricity));
  let E = e < 0.8 ? M : Math.PI;

  for (let i = 0; i < 16; i++) {
    const f = E - e * Math.sin(E) - M;
    const fPrime = 1 - e * Math.cos(E);
    const delta = f / fPrime;
    E -= delta;
    if (Math.abs(delta) < 1e-8) {
      break;
    }
  }

  return E;
}

/**
 * Computes a body's physical 3D heliocentric position in kilometers at
 * `simulationDaysSinceEpoch` (days since J2000.0) using a two-body Keplerian
 * approximation.
 *
 * World coordinate mapping:
 * - Ecliptic X -> Three.js +X
 * - Ecliptic Y -> Three.js -Z (right-handed XZ ecliptic plane)
 * - Ecliptic Z (north) -> Three.js +Y
 *
 * Limitations: Uses fixed J2000.0 elements without secular rates or
 * interplanetary perturbations; intended for educational visualization only.
 */
export function computePhysicalOrbitPositionKm(
  orbit: OrbitalElements,
  simulationDaysSinceEpoch: number
): Vector3Tuple {
  const {
    semiMajorAxisKm: a,
    eccentricity: e,
    inclinationDeg,
    longitudeAscendingNodeDeg = 0,
    argumentPeriapsisDeg = 0,
    meanAnomalyAtEpochDeg = 0,
    periodDays,
  } = orbit;

  const meanMotionRadPerDay = TWO_PI / periodDays;
  const meanAnomalyRad =
    meanAnomalyAtEpochDeg * DEG_TO_RAD +
    meanMotionRadPerDay * simulationDaysSinceEpoch;

  const eccentricAnomaly = solveKeplerEquation(meanAnomalyRad, e);

  // Position in the orbital plane (perifocal frame)
  const xOrb = a * (Math.cos(eccentricAnomaly) - e);
  const yOrb = a * Math.sqrt(1 - e * e) * Math.sin(eccentricAnomaly);

  const omega = argumentPeriapsisDeg * DEG_TO_RAD;
  const Omega = longitudeAscendingNodeDeg * DEG_TO_RAD;
  const inc = inclinationDeg * DEG_TO_RAD;

  const cosO = Math.cos(Omega);
  const sinO = Math.sin(Omega);
  const cosw = Math.cos(omega);
  const sinw = Math.sin(omega);
  const cosi = Math.cos(inc);
  const sini = Math.sin(inc);

  // Transform perifocal (xOrb, yOrb, 0) to ecliptic (xEcl, yEcl, zEcl)
  const xEcl =
    (cosO * cosw - sinO * sinw * cosi) * xOrb +
    (-cosO * sinw - sinO * cosw * cosi) * yOrb;
  const yEcl =
    (sinO * cosw + cosO * sinw * cosi) * xOrb +
    (-sinO * sinw + cosO * cosw * cosi) * yOrb;
  const zEcl = sinw * sini * xOrb + cosw * sini * yOrb;

  // Map ecliptic coordinates into Three.js world coordinates (XZ plane, +Y north)
  return [xEcl, zEcl, -yEcl];
}

/**
 * Computes a compressed display-space [x, y, z] position from the physical
 * Keplerian position while preserving orbital shape and inclination.
 */
export function computeDisplayOrbitPosition(
  orbit: OrbitalElements,
  simulationDaysSinceEpoch: number
): Vector3Tuple {
  const [xKm, yKm, zKm] = computePhysicalOrbitPositionKm(
    orbit,
    simulationDaysSinceEpoch
  );
  const physicalDistanceKm = Math.hypot(xKm, yKm, zKm);
  if (physicalDistanceKm === 0) {
    return [0, 0, 0];
  }

  const displaySemiMajor = getOrbitDisplayRadius(orbit.semiMajorAxisKm);
  const scaleFactor = displaySemiMajor / orbit.semiMajorAxisKm;
  return [xKm * scaleFactor, yKm * scaleFactor, zKm * scaleFactor];
}
