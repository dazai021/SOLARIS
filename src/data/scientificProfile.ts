import type { CelestialBody, CelestialBodyKind, DataSource } from "../types/celestial.ts";
import {
  EDUCATIONAL_PROFILES,
  type KnownMoonCountInfo,
  type SolarSpecificMetrics,
} from "./educationalInfo.ts";
import { MOONS_DATA } from "./moons/moons.ts";
import { PLANETS_DATA, SUN_DATA } from "./planets/planets.ts";

const KM_PER_AU = 149_597_870.7;

export const SCIENTIFIC_UNITS = {
  meanRadius: "km",
  diameter: "km",
  mass: "kg",
  meanDensity: "g/cm³",
  surfaceGravity: "m/s²",
  rotationPeriod: "hours",
  orbitalPeriod: "days",
  orbitalDistance: "km",
  orbitalDistanceAU: "AU",
  temperature: "°C",
} as const;

export interface ScientificMeasurement<T> {
  value: T | null;
  unit: string | null;
}

export interface ModeledMoonSummary {
  id: string;
  name: string;
  diameterKm: number;
  orbitalPeriodDays: number;
  distanceFromParentKm: number;
}

export interface BodyScientificRecord {
  id: string;
  name: string;
  kind: CelestialBodyKind;
  classification: string;
  parentBodyName: string | null;
  thumbnailPath: string | null;
  introduction: string | null;
  diameter: ScientificMeasurement<number>;
  meanRadius: ScientificMeasurement<number>;
  mass: ScientificMeasurement<number>;
  meanDensity: ScientificMeasurement<number>;
  surfaceGravity: ScientificMeasurement<number>;
  rotationPeriod: ScientificMeasurement<number>;
  orbitalPeriod: ScientificMeasurement<number>;
  averageOrbitalDistance: ScientificMeasurement<number>;
  averageDistanceAU: ScientificMeasurement<number>;
  averageTemperature: ScientificMeasurement<number>;
  temperatureNote: string | null;
  atmosphereSummary: string | null;
  compositionAndAtmosphere: string | null;
  discovery: string | null;
  knownMoons: KnownMoonCountInfo | null;
  modeledMoonsCount: number;
  modeledMoons: ModeledMoonSummary[];
  solarMetrics: SolarSpecificMetrics | null;
  funFact: string | null;
  notableCharacteristics: string[];
  sources: DataSource[];
}

const ALL_BODIES: CelestialBody[] = [SUN_DATA, ...PLANETS_DATA, ...MOONS_DATA];
const BODIES_BY_ID = new Map<string, CelestialBody>(
  ALL_BODIES.map((body) => [body.id, body])
);
const MODELED_MOONS_BY_PARENT = new Map<string, ModeledMoonSummary[]>();
for (const moon of MOONS_DATA) {
  const list = MODELED_MOONS_BY_PARENT.get(moon.parentId) ?? [];
  list.push({
    id: moon.id,
    name: moon.name,
    diameterKm: Math.round(moon.meanRadiusKm * 2 * 10) / 10,
    orbitalPeriodDays: moon.orbit.periodDays,
    distanceFromParentKm: moon.orbit.semiMajorAxisKm,
  });
  MODELED_MOONS_BY_PARENT.set(moon.parentId, list);
}

function mergeSources(base: DataSource[], extra: DataSource[]): DataSource[] {
  const seen = new Set<string>();
  const merged: DataSource[] = [];
  for (const source of [...base, ...extra]) {
    if (!seen.has(source.url)) {
      seen.add(source.url);
      merged.push(source);
    }
  }
  return merged;
}

/**
 * Derives a consistent scientific information record with explicit units
 * and `null` for unavailable values, without duplicating source records.
 */
export function getBodyScientificRecord(
  bodyId: string
): BodyScientificRecord | null {
  const body = BODIES_BY_ID.get(bodyId);
  if (!body) {
    return null;
  }

  const parent = body.parentId ? BODIES_BY_ID.get(body.parentId) ?? null : null;
  const educational = EDUCATIONAL_PROFILES[body.id] ?? null;

  const rawThumb =
    educational?.thumbnailPath || (body.id === "moon" ? "textures/2k_moon.jpg" : "");
  const thumbnailPath = rawThumb.length > 0 ? rawThumb : null;
  const modeledMoons = MODELED_MOONS_BY_PARENT.get(body.id) ?? [];

  const avgDistanceAU =
    body.kind === "planet" && body.orbit
      ? Number((body.orbit.semiMajorAxisKm / KM_PER_AU).toFixed(2))
      : null;

  return {
    id: body.id,
    name: body.name,
    kind: body.kind,
    classification: body.classification,
    parentBodyName:
      body.kind === "moon" ? (parent?.name ?? null) : body.kind === "planet" ? SUN_DATA.name : null,
    thumbnailPath,
    introduction: educational?.introduction ?? null,
    diameter: {
      value: Math.round(body.meanRadiusKm * 2 * 10) / 10,
      unit: SCIENTIFIC_UNITS.diameter,
    },
    meanRadius: {
      value: body.meanRadiusKm,
      unit: SCIENTIFIC_UNITS.meanRadius,
    },
    mass: {
      value: body.massKg,
      unit: SCIENTIFIC_UNITS.mass,
    },
    meanDensity: {
      value: body.scientificProfile.meanDensityGcm3,
      unit: SCIENTIFIC_UNITS.meanDensity,
    },
    surfaceGravity: {
      value: body.scientificProfile.surfaceGravityMs2,
      unit: SCIENTIFIC_UNITS.surfaceGravity,
    },
    rotationPeriod: {
      value: body.rotation?.periodHours ?? null,
      unit: body.rotation ? SCIENTIFIC_UNITS.rotationPeriod : null,
    },
    orbitalPeriod: {
      value: body.orbit?.periodDays ?? null,
      unit: body.orbit ? SCIENTIFIC_UNITS.orbitalPeriod : null,
    },
    averageOrbitalDistance: {
      value: body.orbit?.semiMajorAxisKm ?? null,
      unit: body.orbit ? SCIENTIFIC_UNITS.orbitalDistance : null,
    },
    averageDistanceAU: {
      value: avgDistanceAU,
      unit: avgDistanceAU !== null ? SCIENTIFIC_UNITS.orbitalDistanceAU : null,
    },
    averageTemperature: {
      value: educational?.averageTemperatureC ?? null,
      unit:
        educational?.averageTemperatureC !== null &&
        educational?.averageTemperatureC !== undefined
          ? SCIENTIFIC_UNITS.temperature
          : null,
    },
    temperatureNote: educational?.temperatureNote ?? null,
    atmosphereSummary: body.scientificProfile.atmosphereSummary,
    compositionAndAtmosphere:
      educational?.compositionAndAtmosphere ??
      body.scientificProfile.atmosphereSummary,
    discovery: body.scientificProfile.discovery,
    knownMoons: educational?.knownMoons ?? null,
    modeledMoonsCount: modeledMoons.length,
    modeledMoons,
    solarMetrics: educational?.solarMetrics ?? null,
    funFact: educational?.funFact ?? null,
    notableCharacteristics: body.notableCharacteristics ?? [],
    sources: mergeSources(body.sources, educational?.additionalSources ?? []),
  };
}

export function getAllScientificRecords(): BodyScientificRecord[] {
  return ALL_BODIES.map((body) => getBodyScientificRecord(body.id)).filter(
    (record): record is BodyScientificRecord => record !== null
  );
}
