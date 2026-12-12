import { MOONS_DATA } from "../../data/moons/moons.ts";
import { PLANETS_DATA } from "../../data/planets/planets.ts";
import {
  computeDisplayOrbitPosition,
  type Vector3Tuple,
} from "../../simulation/orbital/kepler.ts";
import { computeMoonScenePosition } from "../../simulation/orbital/moonOrbits.ts";
import {
  getMoonDisplayRadius,
  getPlanetDisplayRadius,
  SUN_DISPLAY_RADIUS,
} from "../../utils/scale.ts";

export const OVERVIEW_CAMERA_POSITION: Vector3Tuple = [0, 14, 44];
export const OVERVIEW_TARGET: Vector3Tuple = [0, 0, 0];

export interface CameraControlTuning {
  rotateSpeed: number;
  zoomSpeed: number;
  panSpeed: number;
  dampingFactor: number;
  enablePan: boolean;
}

/**
 * Returns touch-tuned camera sensitivities for mobile/coarse pointers so
 * one-finger orbit, two-finger pinch zoom, and two-finger pan feel precise,
 * while preserving responsive desktop mouse navigation.
 */
export function getCameraControlTuning(isTouchDevice: boolean): CameraControlTuning {
  if (isTouchDevice) {
    return {
      rotateSpeed: 0.4,
      zoomSpeed: 0.52,
      panSpeed: 0.52,
      dampingFactor: 0.085,
      enablePan: true,
    };
  }
  return {
    rotateSpeed: 0.85,
    zoomSpeed: 0.9,
    panSpeed: 0.8,
    dampingFactor: 0.06,
    enablePan: true,
  };
}

/**
 * Returns an aspect-aware overview camera position so outer planets remain
 * visible even on narrow portrait mobile viewports.
 */
export function getOverviewCameraPosition(aspect?: number): Vector3Tuple {
  const ratio =
    aspect ??
    (typeof window !== "undefined" && window.innerHeight > 0
      ? window.innerWidth / window.innerHeight
      : 1.6);
  if (ratio >= 1) {
    return OVERVIEW_CAMERA_POSITION;
  }
  const factor = Math.min(2.1, 1 / Math.max(0.48, ratio));
  return [0, Math.round(14 * factor), Math.round(44 * factor)];
}

const planetsById = new Map(PLANETS_DATA.map((p) => [p.id, p]));
const moonsById = new Map(MOONS_DATA.map((m) => [m.id, m]));

/**
 * Computes the current display-space [x, y, z] world coordinates for any
 * selectable planet or moon at `simulationDaysSinceEpoch`.
 */
export function getBodyFocusWorldPosition(
  bodyId: string,
  simulationDaysSinceEpoch: number
): Vector3Tuple | null {
  if (bodyId === "sun") {
    return [0, 0, 0];
  }

  const planet = planetsById.get(bodyId);
  if (planet?.orbit) {
    return computeDisplayOrbitPosition(planet.orbit, simulationDaysSinceEpoch);
  }

  const moon = moonsById.get(bodyId);
  if (moon) {
    const parent = planetsById.get(moon.parentId);
    if (parent) {
      return computeMoonScenePosition(moon, parent, simulationDaysSinceEpoch);
    }
  }

  return null;
}

/**
 * Computes an appropriate camera orbit distance based on the selected body's
 * display radius (accounting for Saturn's ring span).
 */
export function getFocusDistance(bodyId: string): number {
  if (bodyId === "sun") {
    return SUN_DISPLAY_RADIUS * 3.4;
  }

  const planet = planetsById.get(bodyId);
  if (planet) {
    const r = getPlanetDisplayRadius(planet.meanRadiusKm);
    if (planet.appearance.hasRings) {
      return Math.max(4.5, r * 6.2);
    }
    return Math.max(2.6, r * 5.2);
  }

  const moon = moonsById.get(bodyId);
  if (moon) {
    const parent = planetsById.get(moon.parentId);
    if (parent) {
      const parentR = getPlanetDisplayRadius(parent.meanRadiusKm);
      const moonR = getMoonDisplayRadius(
        moon.meanRadiusKm,
        parent.meanRadiusKm,
        parentR
      );
      return Math.max(1.2, moonR * 6.5);
    }
  }

  return 12;
}
