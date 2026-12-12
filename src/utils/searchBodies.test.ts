import { MOONS_DATA } from "../data/moons/moons.ts";
import { PLANETS_DATA, SUN_DATA } from "../data/planets/planets.ts";
import { searchCelestialBodies } from "./searchBodies.ts";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) {
    throw new Error(message);
  }
}

// 1. Empty query returns all 27 objects (Sun + 8 planets + 18 moons)
const allResults = searchCelestialBodies("");
assert(
  allResults.length === 27,
  `Expected 27 searchable objects, got ${allResults.length}`
);

// 2. Sun, every planet, and every moon is individually searchable
for (const body of [SUN_DATA, ...PLANETS_DATA, ...MOONS_DATA]) {
  const matches = searchCelestialBodies(body.name);
  assert(
    matches.some((m) => m.id === body.id),
    `Search failed to match ${body.name}`
  );
}

// 3. Case-insensitive and partial-name matching
const earthMatches = searchCelestialBodies("eAr");
assert(
  earthMatches.some((m) => m.id === "earth"),
  "Case-insensitive partial search 'eAr' should match Earth"
);

const titMatches = searchCelestialBodies("TIT");
assert(
  titMatches.some((m) => m.id === "titan") &&
    titMatches.some((m) => m.id === "titania"),
  "Partial search 'TIT' should match both Titan and Titania"
);

// 4. Moon results include parent planet name
const titan = titMatches.find((m) => m.id === "titan");
assert(
  titan?.parentName === "Saturn",
  `Expected Titan parentName 'Saturn', got '${titan?.parentName}'`
);

const triton = searchCelestialBodies("trit").find((m) => m.id === "triton");
assert(
  triton?.parentName === "Neptune",
  `Expected Triton parentName 'Neptune', got '${triton?.parentName}'`
);

console.log("Verified celestial search across all 26 objects.");
