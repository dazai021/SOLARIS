import { MOONS_DATA } from "../data/moons/moons.ts";
import { PLANETS_DATA, SUN_DATA } from "../data/planets/planets.ts";
import type { CelestialBodyKind } from "../types/celestial.ts";

export interface SearchBodyResult {
  id: string;
  name: string;
  kind: CelestialBodyKind;
  parentId?: string;
  parentName?: string;
}

const planetsById = new Map(PLANETS_DATA.map((p) => [p.id, p]));

const ALL_SEARCHABLE_BODIES: SearchBodyResult[] = [
  {
    id: SUN_DATA.id,
    name: SUN_DATA.name,
    kind: SUN_DATA.kind,
  },
  ...PLANETS_DATA.map((planet) => ({
    id: planet.id,
    name: planet.name,
    kind: planet.kind,
  })),
  ...MOONS_DATA.map((moon) => ({
    id: moon.id,
    name: moon.name,
    kind: moon.kind,
    parentId: moon.parentId,
    parentName: planetsById.get(moon.parentId)?.name,
  })),
];

/**
 * Searches all eight planets and 18 moons using case-insensitive partial
 * name matching, prioritizing prefix matches.
 */
export function searchCelestialBodies(query: string): SearchBodyResult[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return ALL_SEARCHABLE_BODIES;
  }

  const prefixMatches: SearchBodyResult[] = [];
  const substringMatches: SearchBodyResult[] = [];

  for (const body of ALL_SEARCHABLE_BODIES) {
    const lowerName = body.name.toLowerCase();
    if (lowerName.startsWith(normalized)) {
      prefixMatches.push(body);
    } else if (lowerName.includes(normalized)) {
      substringMatches.push(body);
    }
  }

  return [...prefixMatches, ...substringMatches];
}
