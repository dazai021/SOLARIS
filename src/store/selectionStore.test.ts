import { MOONS_DATA } from "../data/moons/moons.ts";
import { PLANETS_DATA, SUN_DATA } from "../data/planets/planets.ts";
import { SimulationClock } from "../simulation/clock/simulationClock.ts";
import {
  clearSelection,
  getSelectableBodyById,
  getSelectedBodyId,
  selectBody,
} from "./selectionStore.ts";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) {
    throw new Error(message);
  }
}

const allBodies = [SUN_DATA, ...PLANETS_DATA, ...MOONS_DATA];
assert(
  allBodies.length === 27,
  `Expected 27 selectable bodies (Sun + 8 planets + 18 moons), got ${allBodies.length}`
);

// 1. Test selecting every planet and moon
for (const body of allBodies) {
  selectBody(body.id);
  assert(
    getSelectedBodyId() === body.id,
    `Failed to select ${body.id}`
  );
  const resolved = getSelectableBodyById(body.id);
  assert(
    resolved?.name === body.name,
    `Resolved body mismatch for ${body.id}`
  );
}

// 2. Test changing and clearing selection
selectBody("saturn");
assert(getSelectedBodyId() === "saturn", "Expected saturn to be selected");
selectBody("titan");
assert(getSelectedBodyId() === "titan", "Expected titan to be selected");
clearSelection();
assert(getSelectedBodyId() === null, "clearSelection must reset to null");

// 3. Confirm simulation clock continues advancing while a body is selected
const clock = new SimulationClock(0, 10, true);
selectBody("earth");
const tBefore = clock.getSimulationDays();
const tAfter = clock.advance(0.05);
assert(
  tAfter > tBefore && getSelectedBodyId() === "earth",
  "Simulation must continue running while an object is selected"
);
clearSelection();

console.log(
  `Verified selection state for all ${allBodies.length} celestial bodies.`
);
