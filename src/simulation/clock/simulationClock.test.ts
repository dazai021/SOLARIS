import { PLANETS_DATA } from "../../data/planets/planets.ts";
import { computeDisplayOrbitPosition } from "../orbital/kepler.ts";
import { SimulationClock } from "./simulationClock.ts";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) {
    throw new Error(message);
  }
}

const clock = new SimulationClock(0, 10, true);

// 1. Continuous advance updates simulation time and planet positions
const t1 = clock.advance(0.05); // +0.5 days at 10 days/sec
assert(Math.abs(t1 - 0.5) < 1e-9, `Expected 0.5 days, got ${t1}`);

const earth = PLANETS_DATA.find((p) => p.id === "earth");
assert(earth?.orbit, "Earth orbital elements missing");
const earthPos1 = computeDisplayOrbitPosition(earth.orbit, clock.getSimulationDays());

// 2. Pausing freezes simulation time and orbital position
clock.pause();
const tPaused = clock.advance(0.05);
assert(tPaused === t1, `Paused clock should freeze at ${t1}, got ${tPaused}`);
const earthPosPaused = computeDisplayOrbitPosition(
  earth.orbit,
  clock.getSimulationDays()
);
assert(
  earthPos1[0] === earthPosPaused[0] &&
    earthPos1[1] === earthPosPaused[1] &&
    earthPos1[2] === earthPosPaused[2],
  "Paused planet position must remain identical"
);

// 3. Resuming and changing speed scales progression proportionally
clock.play();
clock.setSpeed(100);
const tFaster = clock.advance(0.05); // +5.0 days -> total 5.5 days
assert(Math.abs(tFaster - 5.5) < 1e-9, `Expected 5.5 days, got ${tFaster}`);
const earthPosFaster = computeDisplayOrbitPosition(
  earth.orbit,
  clock.getSimulationDays()
);
assert(
  earthPosFaster[0] !== earthPos1[0] || earthPosFaster[2] !== earthPos1[2],
  "Earth position must advance after resuming"
);

// 4. Reset restores initial simulation day
clock.reset(0);
assert(clock.getSimulationDays() === 0, "Reset must restore day 0");

console.log("Verified SimulationClock play, pause, speed, and reset behavior.");
