/**
 * Restrained ambient and hemisphere fill lighting so planetary day/night
 * terminators remain dramatic while night sides stay faintly readable.
 */
export function SolarLighting() {
  return (
    <>
      <ambientLight intensity={0.08} />
      <hemisphereLight args={["#93c5fd", "#05070d", 0.08]} />
    </>
  );
}
