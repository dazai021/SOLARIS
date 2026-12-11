import { PLANETS_DATA } from "../../data/planets/planets.ts";
import {
  daysSinceJ2000,
  j2000DaysToDate,
} from "../clock/simulationTime.ts";
import {
  computeDisplayOrbitPosition,
  computePhysicalOrbitPositionKm,
  solveKeplerEquation,
} from "./kepler.ts";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) {
    throw new Error(message);
  }
}

// 1. Verify Kepler equation solver residual M = E - e * sin(E)
for (const e of [0, 0.0167, 0.2056, 0.7]) {
  for (const deg of [0, 45, 135, 225, 315]) {
    const M = (deg * Math.PI) / 180;
    const E = solveKeplerEquation(M, e);
    const residual = Math.abs(E - e * Math.sin(E) - M);
    assert(
      residual < 1e-7,
      `Kepler residual too large for e=${e}, M=${deg}: ${residual}`
    );
  }
}

// 2. Verify simulation epoch round-trip
const epochDays = daysSinceJ2000(new Date("2000-01-01T12:00:00.000Z"));
assert(epochDays === 0, `Expected J2000 epoch days to be 0, got ${epochDays}`);
const yearLaterIso = j2000DaysToDate(365.25).toISOString();
assert(
  yearLaterIso === "2000-12-31T18:00:00.000Z",
  `Unexpected J2000+365.25d ISO date: ${yearLaterIso}`
);

// 3. Verify finite, bounded Keplerian positions for all 8 planets
const sampleDays = [0, 100, 1000, -365.25, 9500];

for (const planet of PLANETS_DATA) {
  const orbit = planet.orbit;
  assert(orbit, `${planet.name} must define orbital elements`);
  const { semiMajorAxisKm: a, eccentricity: e, periodDays } = orbit;
  const minR = a * (1 - e);
  const maxR = a * (1 + e);

  for (const t of sampleDays) {
    const phys = computePhysicalOrbitPositionKm(orbit, t);
    const disp = computeDisplayOrbitPosition(orbit, t);

    for (const val of [...phys, ...disp]) {
      assert(Number.isFinite(val), `${planet.name} produced non-finite coordinate`);
    }

    const r = Math.hypot(phys[0], phys[1], phys[2]);
    assert(
      r >= minR * 0.999999 && r <= maxR * 1.000001,
      `${planet.name} radius ${r} km out of bounds [${minR}, ${maxR}]`
    );
  }

  // Verify periodicity after one full orbital period
  const p0 = computePhysicalOrbitPositionKm(orbit, 0);
  const pPeriod = computePhysicalOrbitPositionKm(orbit, periodDays);
  const diff = Math.hypot(
    p0[0] - pPeriod[0],
    p0[1] - pPeriod[1],
    p0[2] - pPeriod[2]
  );
  assert(
    diff < a * 1e-6,
    `${planet.name} position did not repeat after one period: diff=${diff}`
  );
}

console.log(
  `Verified Keplerian orbital math for all ${PLANETS_DATA.length} planets across ${sampleDays.length} epochs.`
);
