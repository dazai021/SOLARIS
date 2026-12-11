import { MOONS_DATA } from "../../data/moons/moons.ts";
import { PLANETS_DATA } from "../../data/planets/planets.ts";
import { computeDisplayOrbitPosition } from "./kepler.ts";
import {
  computeMoonRelativeDisplayPosition,
  computeMoonRelativePositionKm,
  computeMoonScenePosition,
} from "./moonOrbits.ts";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) {
    throw new Error(message);
  }
}

const planetsById = new Map(PLANETS_DATA.map((p) => [p.id, p]));
const sampleDays = [0, 0.5, 5, 27.3217, -12.5];

for (const moon of MOONS_DATA) {
  const parent = planetsById.get(moon.parentId);
  assert(parent && parent.orbit, `Missing parent planet for ${moon.name}`);

  const { semiMajorAxisKm: a, eccentricity: e, periodDays } = moon.orbit;
  const minR = a * (1 - e);
  const maxR = a * (1 + e);

  for (const t of sampleDays) {
    const relKm = computeMoonRelativePositionKm(moon, t);
    const relDisp = computeMoonRelativeDisplayPosition(moon, parent, t);
    const scenePos = computeMoonScenePosition(moon, parent, t);
    const parentPos = computeDisplayOrbitPosition(parent.orbit, t);

    for (const val of [...relKm, ...relDisp, ...scenePos]) {
      assert(
        Number.isFinite(val),
        `${moon.name} produced non-finite coordinate at t=${t}`
      );
    }

    const rKm = Math.hypot(relKm[0], relKm[1], relKm[2]);
    assert(
      rKm >= minR * 0.999999 && rKm <= maxR * 1.000001,
      `${moon.name} relative radius ${rKm} km out of bounds [${minR}, ${maxR}]`
    );

    // Verify scene position equals parent position + relative display position
    const combinedDiff = Math.hypot(
      scenePos[0] - (parentPos[0] + relDisp[0]),
      scenePos[1] - (parentPos[1] + relDisp[1]),
      scenePos[2] - (parentPos[2] + relDisp[2])
    );
    assert(
      combinedDiff < 1e-12,
      `${moon.name} scene position mismatch: diff=${combinedDiff}`
    );
  }

  // Verify 1-period orbital periodicity around parent
  const p0 = computeMoonRelativePositionKm(moon, 0);
  const pPeriod = computeMoonRelativePositionKm(moon, periodDays);
  const periodDiff = Math.hypot(
    p0[0] - pPeriod[0],
    p0[1] - pPeriod[1],
    p0[2] - pPeriod[2]
  );
  assert(
    periodDiff < a * 1e-6,
    `${moon.name} relative position did not repeat after one period: diff=${periodDiff}`
  );
}

console.log(
  `Verified parent-relative and scene orbital math for all ${MOONS_DATA.length} moons across ${sampleDays.length} epochs.`
);
