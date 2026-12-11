import { MOONS_DATA } from "../../data/moons/moons.ts";
import { PLANETS_DATA } from "../../data/planets/planets.ts";
import {
  getBodyFocusWorldPosition,
  getFocusDistance,
  getOverviewCameraPosition,
  OVERVIEW_CAMERA_POSITION,
  OVERVIEW_TARGET,
} from "./cameraFocus.ts";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) {
    throw new Error(message);
  }
}

assert(OVERVIEW_CAMERA_POSITION.length === 3, "Overview position must be 3D");
assert(OVERVIEW_TARGET.length === 3, "Overview target must be 3D");

for (const body of [...PLANETS_DATA, ...MOONS_DATA]) {
  const pos = getBodyFocusWorldPosition(body.id, 12.5);
  assert(pos !== null, `Missing focus position for ${body.id}`);
  assert(
    pos.every((v) => Number.isFinite(v)),
    `Non-finite focus position for ${body.id}`
  );

  const dist = getFocusDistance(body.id);
  assert(
    Number.isFinite(dist) && dist > 0,
    `Invalid focus distance for ${body.id}: ${dist}`
  );
}

// Saturn's ring-aware focus distance should exceed smaller terrestrial planets
assert(
  getFocusDistance("saturn") > getFocusDistance("earth"),
  "Saturn focus distance should exceed Earth's"
);
assert(
  getFocusDistance("jupiter") > getFocusDistance("europa"),
  "Planet focus distance should exceed moon focus distance"
);

const portraitCam = getOverviewCameraPosition(0.6);
assert(
  portraitCam[2] > OVERVIEW_CAMERA_POSITION[2],
  "Portrait overview camera should pull back further than landscape"
);

console.log("Verified camera focus positions and distances for all 26 bodies.");
