import {
  getAllScientificRecords,
  getBodyScientificRecord,
  SCIENTIFIC_UNITS,
} from "./scientificProfile.ts";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) {
    throw new Error(message);
  }
}

const records = getAllScientificRecords();
assert(
  records.length === 27,
  `Expected 27 scientific records (Sun + 8 planets + 18 moons), got ${records.length}`
);

for (const record of records) {
  assert(record.name.length > 0, `Record ${record.id} missing name`);
  assert(
    record.sources.length > 0,
    `Record ${record.id} must include source references`
  );
  assert(
    record.meanRadius.value !== null &&
      Number.isFinite(record.meanRadius.value) &&
      record.meanRadius.value > 0 &&
      record.meanRadius.unit === SCIENTIFIC_UNITS.meanRadius,
    `${record.id} invalid meanRadius`
  );

  if (record.mass.value !== null) {
    assert(
      Number.isFinite(record.mass.value) &&
        record.mass.value > 0 &&
        record.mass.unit === SCIENTIFIC_UNITS.mass,
      `${record.id} invalid mass`
    );
  }

  if (record.meanDensity.value !== null) {
    assert(
      Number.isFinite(record.meanDensity.value) &&
        record.meanDensity.value > 0 &&
        record.meanDensity.unit === SCIENTIFIC_UNITS.meanDensity,
      `${record.id} invalid meanDensity`
    );
  }

  if (record.surfaceGravity.value !== null) {
    assert(
      Number.isFinite(record.surfaceGravity.value) &&
        record.surfaceGravity.value > 0 &&
        record.surfaceGravity.unit === SCIENTIFIC_UNITS.surfaceGravity,
      `${record.id} invalid surfaceGravity`
    );
  }

  if (record.kind === "star") {
    assert(record.parentBodyName === null, "Sun should have null parentBodyName");
    assert(
      record.orbitalPeriod.value === null &&
        record.averageOrbitalDistance.value === null,
      "Sun should have null heliocentric orbital fields"
    );
  } else if (record.kind === "planet") {
    assert(
      record.parentBodyName === "Sun",
      `${record.id} parentBodyName must be Sun`
    );
    assert(
      record.orbitalPeriod.value !== null &&
        record.averageOrbitalDistance.value !== null,
      `${record.id} must have orbitalPeriod and averageOrbitalDistance`
    );
  } else if (record.kind === "moon") {
    assert(
      record.parentBodyName !== null && record.parentBodyName !== "Sun",
      `${record.id} moon must reference a parent planet`
    );
    assert(
      record.orbitalPeriod.value !== null &&
        record.averageOrbitalDistance.value !== null,
      `${record.id} moon must have orbitalPeriod and averageOrbitalDistance`
    );
  }
}

const titan = getBodyScientificRecord("titan");
assert(
  titan?.parentBodyName === "Saturn" &&
    titan.atmosphereSummary !== null &&
    titan.discovery === "Christiaan Huygens, 1655",
  "Titan scientific record check failed"
);

const expectedMoonCounts: Record<string, number> = {
  sun: 0,
  mercury: 0,
  venus: 0,
  earth: 1,
  mars: 2,
  jupiter: 115,
  saturn: 293,
  uranus: 29,
  neptune: 16,
};

let totalModeledMoons = 0;
const seenFunFacts = new Set<string>();
for (const [bodyId, expectedCount] of Object.entries(expectedMoonCounts)) {
  const rec = getBodyScientificRecord(bodyId);
  assert(rec !== null, `Missing record for ${bodyId}`);
  assert(rec.thumbnailPath !== null && rec.thumbnailPath.startsWith("textures/"), `${bodyId} missing thumbnailPath`);
  assert(rec.introduction !== null && rec.introduction.length > 20, `${bodyId} missing introduction`);
  assert(
    rec.compositionAndAtmosphere !== null && rec.compositionAndAtmosphere.length > 10,
    `${bodyId} missing compositionAndAtmosphere`
  );
  assert(rec.funFact !== null && rec.funFact.length > 10, `${bodyId} missing funFact`);
  assert(!seenFunFacts.has(rec.funFact), `Duplicate funFact for ${bodyId}`);
  seenFunFacts.add(rec.funFact);
  assert(
    rec.knownMoons !== null &&
      rec.knownMoons.count === expectedCount &&
      rec.knownMoons.referenceDate.length > 0 &&
      rec.knownMoons.source.length > 0,
    `${bodyId} knownMoons mismatch: expected ${expectedCount}`
  );
  totalModeledMoons += rec.modeledMoonsCount;
}

assert(
  totalModeledMoons === 18,
  `Expected 18 modeled moons across planets, got ${totalModeledMoons}`
);

const sun = getBodyScientificRecord("sun");
assert(sun !== null && sun.solarMetrics !== null, "Sun record and solarMetrics must exist");
assert(
  sun.solarMetrics.surfaceTemperatureC === 5500 &&
    sun.solarMetrics.coreTemperatureC === 15000000 &&
    sun.funFact === "The Sun contains approximately 99.8% of the total mass of the Solar System.",
  "Sun educational profile check failed"
);

const seenAllFunFacts = new Set<string>();
for (const record of records) {
  assert(
    record.introduction !== null && record.introduction.length > 15,
    `${record.id} missing introduction`
  );
  assert(
    record.funFact !== null && record.funFact.length > 10,
    `${record.id} missing funFact`
  );
  assert(!seenAllFunFacts.has(record.funFact), `Duplicate funFact for ${record.id}`);
  seenAllFunFacts.add(record.funFact);
  assert(
    record.modeledMoons.length === record.modeledMoonsCount,
    `${record.id} modeledMoons length mismatch`
  );
}

console.log(
  `Validated scientific data schema and units for all ${records.length} celestial bodies.`
);
