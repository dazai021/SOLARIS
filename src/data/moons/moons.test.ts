import { PLANETS_DATA } from "../planets/planets.ts";
import { getMoonsByParentId, MOONS_DATA } from "./moons.ts";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) {
    throw new Error(message);
  }
}

const EXPECTED_MOON_IDS = [
  "moon",
  "phobos",
  "deimos",
  "io",
  "europa",
  "ganymede",
  "callisto",
  "titan",
  "enceladus",
  "rhea",
  "iapetus",
  "dione",
  "titania",
  "oberon",
  "umbriel",
  "ariel",
  "miranda",
  "triton",
];

const planetIds = new Set(PLANETS_DATA.map((p) => p.id));
const moonIds = new Set(MOONS_DATA.map((m) => m.id));

assert(
  MOONS_DATA.length === EXPECTED_MOON_IDS.length,
  `Expected ${EXPECTED_MOON_IDS.length} moons, found ${MOONS_DATA.length}`
);

for (const id of EXPECTED_MOON_IDS) {
  assert(moonIds.has(id), `Missing expected moon: ${id}`);
}

for (const moon of MOONS_DATA) {
  assert(moon.kind === "moon", `${moon.name} must have kind === "moon"`);
  assert(
    planetIds.has(moon.parentId),
    `${moon.name} references unknown parentId "${moon.parentId}"`
  );
  assert(
    Number.isFinite(moon.meanRadiusKm) && moon.meanRadiusKm > 0,
    `${moon.name} meanRadiusKm must be positive and finite`
  );
  if (moon.massKg !== null) {
    assert(
      Number.isFinite(moon.massKg) && moon.massKg > 0,
      `${moon.name} massKg must be positive and finite`
    );
  }
  assert(
    Number.isFinite(moon.orbit.semiMajorAxisKm) &&
      moon.orbit.semiMajorAxisKm > 0,
    `${moon.name} semiMajorAxisKm must be positive and finite`
  );
  assert(
    Number.isFinite(moon.orbit.eccentricity) &&
      moon.orbit.eccentricity >= 0 &&
      moon.orbit.eccentricity < 1,
    `${moon.name} eccentricity must be in [0, 1)`
  );
  assert(
    Number.isFinite(moon.orbit.inclinationDeg),
    `${moon.name} inclinationDeg must be finite`
  );
  assert(
    Number.isFinite(moon.orbit.periodDays) && moon.orbit.periodDays !== 0,
    `${moon.name} periodDays must be non-zero and finite`
  );
  assert(moon.sources.length > 0, `${moon.name} must include data sources`);
}

assert(getMoonsByParentId("earth").length === 1, "Earth should have 1 moon");
assert(getMoonsByParentId("mars").length === 2, "Mars should have 2 moons");
assert(
  getMoonsByParentId("jupiter").length === 4,
  "Jupiter should have 4 Galilean moons"
);
assert(getMoonsByParentId("saturn").length === 5, "Saturn should have 5 moons");
assert(getMoonsByParentId("uranus").length === 5, "Uranus should have 5 moons");
assert(
  getMoonsByParentId("neptune").length === 1,
  "Neptune should have 1 moon"
);

console.log(
  `Validated all ${MOONS_DATA.length} moons, parent relationships, and orbital/physical parameters.`
);
