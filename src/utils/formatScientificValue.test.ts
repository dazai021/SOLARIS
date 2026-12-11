import { getBodyScientificRecord } from "../data/scientificProfile.ts";
import { formatScientificMeasurement } from "./formatScientificValue.ts";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) {
    throw new Error(message);
  }
}

// 1. Null values display honestly without inventing data
assert(
  formatScientificMeasurement({ value: null, unit: "hours" }) === "Not available",
  "Null measurement must return 'Not available'"
);

// 2. Units and retrograde notes are preserved
const venus = getBodyScientificRecord("venus");
assert(venus, "Missing Venus record");
const venusRot = formatScientificMeasurement(venus.rotationPeriod, {
  noteRetrograde: true,
});
assert(
  venusRot.includes("hours") && venusRot.includes("retrograde"),
  `Unexpected Venus rotation formatting: ${venusRot}`
);

const earth = getBodyScientificRecord("earth");
assert(earth, "Missing Earth record");
const earthMass = formatScientificMeasurement(earth.mass, { scientific: true });
assert(
  earthMass.includes("10^24") && earthMass.includes("kg"),
  `Unexpected Earth mass formatting: ${earthMass}`
);

console.log("Verified scientific value formatting and null handling.");
