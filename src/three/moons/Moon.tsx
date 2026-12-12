import { useEffect, useMemo, useRef } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { simulationClock } from "../../simulation/clock/simulationClock";
import { computeMoonRelativeDisplayPosition } from "../../simulation/orbital/moonOrbits";
import { rotationController } from "../../simulation/rotation/rotationState";
import {
  requestBodyFocus,
  selectBody,
  useSelectedBodyId,
} from "../../store/selectionStore";
import type { CelestialBody, MoonData } from "../../types/celestial";
import {
  getMoonDisplayRadius,
  getPlanetDisplayRadius,
} from "../../utils/scale";
import { BODY_TEXTURE_URLS } from "../materials/planetTexturesMap";
import { createMoonSurfaceTexture } from "../materials/proceduralTextures";
import { useAsyncTexture } from "../materials/textureLoader";

interface MoonProps {
  moon: MoonData;
  parentPlanet: CelestialBody;
}

/**
 * Reusable data-driven moon component rendered inside its parent planet's
 * scene-graph group so it moves with its parent and orbits via simulationClock.
 */
export function Moon({ moon, parentPlanet }: MoonProps) {
  const groupRef = useRef<THREE.Group>(null);
  const surfaceRef = useRef<THREE.Mesh>(null);
  const parentDisplayRadius = getPlanetDisplayRadius(parentPlanet.meanRadiusKm);
  const displayRadius = getMoonDisplayRadius(
    moon.meanRadiusKm,
    parentPlanet.meanRadiusKm,
    parentDisplayRadius
  );

  const initialPosition = useMemo<[number, number, number]>(
    () =>
      computeMoonRelativeDisplayPosition(
        moon,
        parentPlanet,
        simulationClock.getSimulationDays()
      ),
    [moon, parentPlanet]
  );

  const selectedId = useSelectedBodyId();
  const isSelected = selectedId === moon.id;

  const handleSelect = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    if (event.delta <= 6) {
      selectBody(moon.id);
    }
  };

  const handleDoubleFocus = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    requestBodyFocus(moon.id);
  };

  const fallbackSurface = useMemo(() => createMoonSurfaceTexture(moon), [moon]);
  const surfaceTexture = useAsyncTexture(
    BODY_TEXTURE_URLS[moon.id] ?? null,
    fallbackSurface,
    { srgb: true }
  );

  useEffect(() => {
    return () => {
      fallbackSurface.dispose();
    };
  }, [fallbackSurface]);

  useFrame(() => {
    if (!groupRef.current) {
      return;
    }
    const [x, y, z] = computeMoonRelativeDisplayPosition(
      moon,
      parentPlanet,
      simulationClock.getSimulationDays()
    );
    groupRef.current.position.set(x, y, z);

    if (surfaceRef.current) {
      surfaceRef.current.rotation.y = rotationController.getBodyRotationAngleRad(
        moon.id,
        moon.rotation?.periodHours ?? moon.orbit.periodDays * 24
      );
    }
  });

  return (
    <group ref={groupRef} name={moon.id} position={initialPosition}>
      <mesh
        ref={surfaceRef}
        onClick={handleSelect}
        onDoubleClick={handleDoubleFocus}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        <sphereGeometry args={[displayRadius, 32, 32]} />
        <meshStandardMaterial
          map={surfaceTexture}
          bumpMap={surfaceTexture}
          bumpScale={moon.id === "moon" ? 0.018 : 0.01}
          roughness={moon.appearance.roughness}
          metalness={moon.appearance.metalness ?? 0.02}
        />
      </mesh>

      {moon.appearance.hasAtmosphere && (
        <mesh>
          <sphereGeometry args={[displayRadius * 1.08, 20, 20]} />
          <meshBasicMaterial
            color={moon.appearance.atmosphereColor ?? "#eab308"}
            transparent
            opacity={0.18}
            side={THREE.BackSide}
            depthWrite={false}
          />
        </mesh>
      )}
      {isSelected && (
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry
            args={[displayRadius * 1.45, displayRadius * 1.65, 32]}
          />
          <meshBasicMaterial
            color="#38bdf8"
            transparent
            opacity={0.78}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      )}
    </group>
  );
}
