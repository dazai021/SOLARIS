/**
 * SOLARIS Display Scale & Coordinate Conventions
 *
 * Coordinate system:
 * - Right-handed Three.js world coordinates.
 * - XZ plane represents the reference ecliptic plane; +Y points ecliptic north.
 * - Sun is centered at world origin (0, 0, 0).
 *
 * Scale policy (PRD Section 9):
 * True planetary radii vs. orbital distances cannot be viewed together in one
 * interactive viewport. Physical astronomical values remain untouched in
 * `src/data/planets/planets.ts`; this module provides explicit display transforms.
 */

export const KM_PER_AU = 149_597_870.7;
export const EARTH_MEAN_RADIUS_KM = 6_371;

export const SUN_DISPLAY_RADIUS = 3.2;

/**
 * Converts a planet's physical mean radius (km) into a visually
 * distinguishable display radius in scene units using power-law compression.
 */
export function getPlanetDisplayRadius(meanRadiusKm: number): number {
  const earthRatio = meanRadiusKm / EARTH_MEAN_RADIUS_KM;
  const scaled = 0.34 * Math.pow(earthRatio, 0.42);
  return Math.min(1.45, Math.max(0.2, scaled));
}

/**
 * Converts an orbital semi-major axis (km) into a compressed display radius
 * in scene units so all eight orbits fit comfortably in the overview camera.
 */
export function getOrbitDisplayRadius(semiMajorAxisKm: number): number {
  const au = semiMajorAxisKm / KM_PER_AU;
  return 4.2 + 9.5 * Math.pow(au, 0.52);
}

/**
 * Computes a static initial [x, y, z] position along a circular display orbit
 * for Phase 2 (before Phase 3 orbital motion is introduced).
 */
export function getInitialOrbitPosition(
  semiMajorAxisKm: number,
  angleDeg: number
): [number, number, number] {
  const radius = getOrbitDisplayRadius(semiMajorAxisKm);
  const rad = (angleDeg * Math.PI) / 180;
  return [Math.cos(rad) * radius, 0, Math.sin(rad) * radius];
}

/**
 * Computes a moon's display radius relative to its parent planet's display
 * radius so satellites remain visible without overshadowing their host.
 */
export function getMoonDisplayRadius(
  meanRadiusKm: number,
  parentMeanRadiusKm: number,
  parentDisplayRadius: number
): number {
  const ratio = meanRadiusKm / parentMeanRadiusKm;
  const scaled = parentDisplayRadius * 0.42 * Math.pow(ratio, 0.35);
  return Math.min(parentDisplayRadius * 0.34, Math.max(0.045, scaled));
}

/**
 * Computes a moon's compressed orbital display radius around its parent
 * planet center, ensuring clearance beyond the parent surface and Saturn's rings.
 */
export function getMoonOrbitDisplayRadius(
  semiMajorAxisKm: number,
  parentMeanRadiusKm: number,
  parentDisplayRadius: number
): number {
  const ratio = Math.max(1, semiMajorAxisKm / parentMeanRadiusKm);
  return parentDisplayRadius * (1.45 + 0.55 * Math.pow(ratio, 0.42));
}
