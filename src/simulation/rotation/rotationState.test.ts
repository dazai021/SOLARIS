import { RotationController } from "./rotationState.ts";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) {
    throw new Error(message);
  }
}

const ctrl = new RotationController();

// 1. Initial angle is 0
assert(ctrl.getBodyRotationAngleRad("earth", 23.93) === 0, "Initial angle should be 0");

// 2. Prograde vs retrograde direction
ctrl.advance(0.1, 10);
ctrl.advance(0.1, 10);
const earthAngle = ctrl.getBodyRotationAngleRad("earth", 23.93);
const venusAngle = ctrl.getBodyRotationAngleRad("venus", -5832.5);
const uranusAngle = ctrl.getBodyRotationAngleRad("uranus", -17.24);
const tritonAngle = ctrl.getBodyRotationAngleRad("triton", -5.877 * 24);
assert(earthAngle > 0, "Earth should rotate prograde (+)");
assert(venusAngle < 0, "Venus should rotate retrograde (-)");
assert(uranusAngle < 0, "Uranus should rotate retrograde (-)");
assert(tritonAngle < 0, "Triton should rotate retrograde (-)");

// 3. Continuous 360+ degree rotation
for (let i = 0; i < 250; i++) {
  ctrl.advance(0.1, 10);
}
assert(
  ctrl.getBodyRotationAngleRad("earth", 23.93) > Math.PI * 2,
  "Earth should complete >360 degrees of continuous rotation"
);

// 4. Global pause freezes all bodies
ctrl.setPlaying(false);
const pausedEarth = ctrl.getBodyRotationAngleRad("earth", 23.93);
ctrl.advance(0.1, 10);
assert(
  ctrl.getBodyRotationAngleRad("earth", 23.93) === pausedEarth,
  "Paused controller must freeze rotation"
);

// 5. Individual body pause freezes only that body while others resume
ctrl.setPlaying(true);
ctrl.toggleBodyPaused("mars");
const frozenMars = ctrl.getBodyRotationAngleRad("mars", 24.62);
const beforeEarth = ctrl.getBodyRotationAngleRad("earth", 23.93);
ctrl.advance(0.1, 10);
assert(
  ctrl.getBodyRotationAngleRad("mars", 24.62) === frozenMars,
  "Individually paused Mars must stay frozen"
);
assert(
  ctrl.getBodyRotationAngleRad("earth", 23.93) > beforeEarth,
  "Unpaused Earth must continue rotating"
);

// 6. Speed multiplier affects rotation rate
ctrl.setSpeedMultiplier(4);
const fastBefore = ctrl.getBodyRotationAngleRad("earth", 23.93);
ctrl.advance(0.1, 10);
const fastDelta = ctrl.getBodyRotationAngleRad("earth", 23.93) - fastBefore;
ctrl.setSpeedMultiplier(1);
const normalBefore = ctrl.getBodyRotationAngleRad("earth", 23.93);
ctrl.advance(0.1, 10);
const normalDelta = ctrl.getBodyRotationAngleRad("earth", 23.93) - normalBefore;
assert(fastDelta > normalDelta * 3.5, "4x rotation speed should rotate ~4x faster");

// 7. Reset restores all angles to 0 and clears per-body pauses
ctrl.reset();
assert(ctrl.getBodyRotationAngleRad("earth", 23.93) === 0, "Reset should zero Earth angle");
assert(ctrl.getBodyRotationAngleRad("mars", 24.62) === 0, "Reset should zero Mars angle");
assert(!ctrl.isBodyPaused("mars"), "Reset should clear per-body pause");

console.log("Verified RotationController 360-degree, retrograde, pause, speed, and reset behavior.");
