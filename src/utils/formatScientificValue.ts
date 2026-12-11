import type { ScientificMeasurement } from "../data/scientificProfile.ts";

/**
 * Formats a nullable scientific measurement with explicit units, returning
 * "Not available" when the underlying value is `null`.
 */
export function formatScientificMeasurement(
  measurement: ScientificMeasurement<number>,
  options?: { scientific?: boolean; noteRetrograde?: boolean }
): string {
  if (measurement.value === null) {
    return "Not available";
  }

  const unitSuffix = measurement.unit ? ` ${measurement.unit}` : "";
  const val = measurement.value;

  if (options?.scientific) {
    const exp = val.toExponential(3).replace("e+", " × 10^");
    return `${exp}${unitSuffix}`;
  }

  const absVal = Math.abs(val);
  const formatted =
    absVal >= 1000
      ? val.toLocaleString("en-US", { maximumFractionDigits: 1 })
      : absVal >= 1
        ? val.toLocaleString("en-US", { maximumFractionDigits: 3 })
        : val.toLocaleString("en-US", { maximumFractionDigits: 4 });

  if (options?.noteRetrograde && val < 0) {
    return `${formatted}${unitSuffix} (retrograde)`;
  }

  return `${formatted}${unitSuffix}`;
}
