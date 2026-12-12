import { Suspense, useMemo, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { ErrorBoundary } from "../../components/layout/ErrorBoundary";
import { LoadingOverlay } from "../../components/layout/LoadingOverlay";
import { SelectionBadge } from "../../components/navigation/SelectionBadge";
import { BodyInfoPanel } from "../../components/panels/BodyInfoPanel";
import { PLANETS_DATA, SUN_DATA } from "../../data/planets/planets";
import { simulationClock } from "../../simulation/clock/simulationClock";
import { rotationController } from "../../simulation/rotation/rotationState";
import { clearSelection } from "../../store/selectionStore";
import { CameraControls } from "../camera/CameraControls";
import { getOverviewCameraPosition } from "../camera/cameraFocus";
import { Starfield } from "../effects/Starfield";
import { SolarLighting } from "../lighting/SolarLighting";
import { OrbitPath } from "../planets/OrbitPath";
import { Planet } from "../planets/Planet";
import { Sun } from "../planets/Sun";

function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

/**
 * Advances the centralized simulation clock once per animation frame
 * without triggering React component re-renders.
 */
function SimulationDriver() {
  useFrame((_, delta) => {
    simulationClock.advance(delta);
    rotationController.advance(delta, simulationClock.getSpeedDaysPerSecond());
  });
  return null;
}

/**
 * Phase 7A Solar System scene: Starfield, animated Sun, Fresnel atmospheres,
 * Earth clouds, Saturn's rings, orbital paths, and 18 parent-relative moons.
 */
function SolarSystemScene({
  showMoons,
  effectsEnabled,
  isCompactViewport,
}: {
  showMoons: boolean;
  effectsEnabled: boolean;
  isCompactViewport: boolean;
}) {
  return (
    <>
      <color attach="background" args={["#05070d"]} />
      <SimulationDriver />
      <SolarLighting />
      {effectsEnabled && <Starfield count={isCompactViewport ? 2400 : 4800} />}
      <Sun body={SUN_DATA} effectsEnabled={effectsEnabled} />
      {PLANETS_DATA.map((planet) => (
        <group key={planet.id}>
          {planet.orbit && <OrbitPath orbit={planet.orbit} />}
          <Planet
            body={planet}
            showMoons={showMoons}
            effectsEnabled={effectsEnabled}
          />
        </group>
      ))}
      <CameraControls />
    </>
  );
}

interface SolarisCanvasProps {
  showMoons?: boolean;
  effectsEnabled?: boolean;
}

/**
 * Responsive React Three Fiber Canvas with WebGL detection, loading state,
 * and error boundary protection.
 */
export function SolarisCanvas({
  showMoons = true,
  effectsEnabled = true,
}: SolarisCanvasProps) {
  const webglSupported = useMemo(() => detectWebGLSupport(), []);
  const [isCanvasReady, setIsCanvasReady] = useState(false);
  const isCompactViewport = useMemo(
    () => typeof window !== "undefined" && window.innerWidth <= 640,
    []
  );
  const initialCameraPos = useMemo(() => getOverviewCameraPosition(), []);
  const dprRange: [number, number] = effectsEnabled
    ? isCompactViewport
      ? [1, 1.5]
      : [1, 2]
    : [1, 1.25];

  if (!webglSupported) {
    return (
      <div className="solaris-status-card" role="alert">
        <h2 className="solaris-status-title">WebGL Not Supported</h2>
        <p className="solaris-status-message">
          SOLARIS requires WebGL to render the 3D Solar System. Please enable
          hardware acceleration or use a WebGL-capable browser.
        </p>
      </div>
    );
  }

  return (
    <ErrorBoundary fallbackTitle="3D Scene Error">
      {!isCanvasReady && <LoadingOverlay />}
      <SelectionBadge />
      <BodyInfoPanel />
      <Suspense fallback={<LoadingOverlay />}>
        <Canvas
          dpr={dprRange}
          camera={{ position: initialCameraPos, fov: 45, near: 0.1, far: 1500 }}
          gl={{
            antialias: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08,
          }}
          onCreated={() => setIsCanvasReady(true)}
          onPointerMissed={(event) => {
            if (event.type === "click") {
              clearSelection();
            }
          }}
        >
          <SolarSystemScene
            showMoons={showMoons}
            effectsEnabled={effectsEnabled}
            isCompactViewport={isCompactViewport}
          />
        </Canvas>
      </Suspense>
    </ErrorBoundary>
  );
}
