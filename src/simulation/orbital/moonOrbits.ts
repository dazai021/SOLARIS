import type { CelestialBody, MoonData } from "../../types/celestial.ts";
import {
  getMoonOrbitDisplayRadius,
  getPlanetDisplayRadius,
} from "../../utils/scale.ts";
import {
  computeDisplayOrbitPosition,
  computePhysicalOrbitPositionKm,
  type Vector3Tuple,
} from "./kepler.ts";

/**
 * SOLARIS Moon Orbital Mechanics
 *
 * Computes elliptical lunar positions relative to each moon's parent planet
 * by reusing the two-body Keplerian solver in `kepler.ts`, and combines them
 * with the parent planet's heliocentric display position to yield scene coords.
 *
 * Simplified assumptions & limitations:
 * - Unperturbed two-body Keplerian motion around the parent planet.
 * - Fixed orbital elements (no nodal precession, solar perturbations, or
 *   planet oblateness J2 terms).
 * - Retrograde moons (e.g., Triton) use negative `periodDays`.
 * - Display positions apply compressed parent-relative scaling so moons remain
 *   visible outside their parent's sphere and Saturn's ring disk.
 */

function getMoonOrbitWithPhase(moon: MoonData) {
  return {
    ...moon.orbit,
    meanAnomalyAtEpochDeg:
      moon.orbit.meanAnomalyAtEpochDeg ?? moon.appearance.initialAngleDeg,
  };
}

/**
 * Computes a moon's physical [x, y, z] position in kilometers relative to its
 * parent planet at `simulationDaysSinceEpoch`.
 */
export function computeMoonRelativePositionKm(
  moon: MoonData,
  simulationDaysSinceEpoch: number
): Vector3Tuple {
  return computePhysicalOrbitPositionKm(
    getMoonOrbitWithPhase(moon),
    simulationDaysSinceEpoch
  );
}

/**
 * Computes a moon's compressed display-space [x, y, z] position relative to
 * its parent planet's center.
 */
export function computeMoonRelativeDisplayPosition(
  moon: MoonData,
  parentPlanet: CelestialBody,
  simulationDaysSinceEpoch: number
): Vector3Tuple {
  const [xKm, yKm, zKm] = computeMoonRelativePositionKm(
    moon,
    simulationDaysSinceEpoch
  );
  const parentDisplayRadius = getPlanetDisplayRadius(parentPlanet.meanRadiusKm);
  const displaySemiMajor = getMoonOrbitDisplayRadius(
    moon.orbit.semiMajorAxisKm,
    parentPlanet.meanRadiusKm,
    parentDisplayRadius
  );
  const scaleFactor = displaySemiMajor / moon.orbit.semiMajorAxisKm;
  return [xKm * scaleFactor, yKm * scaleFactor, zKm * scaleFactor];
}

/**
 * Computes a moon's combined [x, y, z] scene coordinates by adding its
 * parent-relative display position to its parent planet's display position.
 */
export function computeMoonScenePosition(
  moon: MoonData,
  parentPlanet: CelestialBody,
  simulationDaysSinceEpoch: number
): Vector3Tuple {
  const parentPos: Vector3Tuple = parentPlanet.orbit
    ? computeDisplayOrbitPosition(parentPlanet.orbit, simulationDaysSinceEpoch)
    : [0, 0, 0];
  const relPos = computeMoonRelativeDisplayPosition(
    moon,
    parentPlanet,
    simulationDaysSinceEpoch
  );
  return [
    parentPos[0] + relPos[0],
    parentPos[1] + relPos[1],
    parentPos[2] + relPos[2],
  ];
}
