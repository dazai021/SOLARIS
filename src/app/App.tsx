import { lazy, Suspense, useState } from "react";
import { SimulationControls } from "../components/controls/SimulationControls";
import { AppShell } from "../components/layout/AppShell";
import { LoadingOverlay } from "../components/layout/LoadingOverlay";
import { CelestialSearch } from "../components/navigation/CelestialSearch";

const SolarisCanvas = lazy(() =>
  import("../three/scene/SolarisCanvas").then((mod) => ({
    default: mod.SolarisCanvas,
  }))
);

/**
 * Root SOLARIS application component.
 */
export function App() {
  const [showMoons, setShowMoons] = useState(true);
  const [effectsEnabled, setEffectsEnabled] = useState(true);

  return (
    <AppShell
      headerRight={<CelestialSearch />}
      controls={
        <SimulationControls
          showMoons={showMoons}
          onToggleMoons={() => setShowMoons((prev) => !prev)}
          effectsEnabled={effectsEnabled}
          onToggleEffects={() => setEffectsEnabled((prev) => !prev)}
        />
      }
    >
      <Suspense fallback={<LoadingOverlay label="Loading 3D engine..." />}>
        <SolarisCanvas showMoons={showMoons} effectsEnabled={effectsEnabled} />
      </Suspense>
    </AppShell>
  );
}

export default App;
