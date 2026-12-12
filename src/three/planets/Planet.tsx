import { useEffect, useMemo, useRef } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { getMoonsByParentId } from "../../data/moons/moons";
import { simulationClock } from "../../simulation/clock/simulationClock";
import { rotationController } from "../../simulation/rotation/rotationState";
import { computeDisplayOrbitPosition } from "../../simulation/orbital/kepler";
import {
  requestBodyFocus,
  selectBody,
  useSelectedBodyId,
} from "../../store/selectionStore";
import type { CelestialBody } from "../../types/celestial";
import { getPlanetDisplayRadius } from "../../utils/scale";
import { createAtmosphereMaterial } from "../materials/atmosphereShader";
import { createEarthMaterial } from "../materials/earthShader";
import {
  BODY_TEXTURE_URLS,
  EARTH_EXTRA_TEXTURE_URLS,
  SATURN_RING_TEXTURE_URL,
} from "../materials/planetTexturesMap";
import {
  createEarthCloudsTexture,
  createPlanetSurfaceTexture,
  createSaturnRingsTexture,
} from "../materials/proceduralTextures";
import { useAsyncTexture } from "../materials/textureLoader";
import { Moon } from "../moons/Moon";

interface PlanetProps {
  body: CelestialBody;
  showMoons?: boolean;
  effectsEnabled?: boolean;
}

function createRadialRingGeometry(
  innerRadius: number,
  outerRadius: number
): THREE.RingGeometry {
  const geometry = new THREE.RingGeometry(innerRadius, outerRadius, 128, 1);
  const pos = geometry.attributes.position;
  const uv = geometry.attributes.uv;
  const v3 = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v3.fromBufferAttribute(pos, i);
    const radius = v3.length();
    const u = (radius - innerRadius) / (outerRadius - innerRadius);
    uv.setXY(i, u, 0.5);
  }
  uv.needsUpdate = true;
  return geometry;
}

/**
 * Reusable data-driven planet component supporting procedural surface
 * materials, axial tilt, Earth clouds/atmosphere, and Saturn's rings.
 */
export function Planet({
  body,
  showMoons = true,
  effectsEnabled = true,
}: PlanetProps) {
  const groupRef = useRef<THREE.Group>(null);
  const surfaceRef = useRef<THREE.Mesh>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);
  const displayRadius = getPlanetDisplayRadius(body.meanRadiusKm);
  const moons = useMemo(() => getMoonsByParentId(body.id), [body.id]);
  const selectedId = useSelectedBodyId();
  const isSelected = selectedId === body.id;

  const handleSelect = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    if (event.delta <= 6) {
      selectBody(body.id);
    }
  };

  const handleDoubleFocus = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    requestBodyFocus(body.id);
  };

  const initialPosition = useMemo<[number, number, number]>(() => {
    if (!body.orbit) {
      return [0, 0, 0];
    }
    return computeDisplayOrbitPosition(
      body.orbit,
      simulationClock.getSimulationDays()
    );
  }, [body.orbit]);

  useFrame(() => {
    if (!body.orbit || !groupRef.current) {
      return;
    }
    const [x, y, z] = computeDisplayOrbitPosition(
      body.orbit,
      simulationClock.getSimulationDays()
    );
    groupRef.current.position.set(x, y, z);

    const axialAngle = rotationController.getBodyRotationAngleRad(
      body.id,
      body.rotation?.periodHours ?? 24
    );
    if (surfaceRef.current) {
      surfaceRef.current.rotation.y = axialAngle;
    }
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y = axialAngle * 1.25;
    }
  });

  const axialTiltRad = useMemo(
    () => ((body.rotation?.axialTiltDeg ?? 0) * Math.PI) / 180,
    [body.rotation?.axialTiltDeg]
  );

  const fallbackSurface = useMemo(() => createPlanetSurfaceTexture(body), [body]);
  const surfaceTexture = useAsyncTexture(
    BODY_TEXTURE_URLS[body.id] ?? null,
    fallbackSurface,
    { srgb: true }
  );

  const fallbackClouds = useMemo(
    () => (body.appearance.hasClouds ? createEarthCloudsTexture() : null),
    [body.appearance.hasClouds]
  );
  const cloudsTexture = useAsyncTexture(
    body.appearance.hasClouds ? EARTH_EXTRA_TEXTURE_URLS.clouds : null,
    fallbackClouds ?? fallbackSurface,
    { srgb: true }
  );

  const earthNightTexture = useAsyncTexture(
    body.id === "earth" ? EARTH_EXTRA_TEXTURE_URLS.night : null,
    fallbackSurface,
    { srgb: true }
  );
  const earthNormalTexture = useAsyncTexture(
    body.id === "earth" ? EARTH_EXTRA_TEXTURE_URLS.normal : null,
    fallbackSurface,
    { srgb: false }
  );
  const earthSpecularTexture = useAsyncTexture(
    body.id === "earth" ? EARTH_EXTRA_TEXTURE_URLS.specular : null,
    fallbackSurface,
    { srgb: false }
  );

  const earthMaterial = useMemo(
    () =>
      body.id === "earth"
        ? createEarthMaterial(
            surfaceTexture,
            earthNightTexture,
            earthNormalTexture,
            earthSpecularTexture,
            earthNormalTexture !== fallbackSurface,
            earthSpecularTexture !== fallbackSurface
          )
        : null,
    [
      body.id,
      surfaceTexture,
      earthNightTexture,
      earthNormalTexture,
      earthSpecularTexture,
      fallbackSurface,
    ]
  );

  const fallbackRings = useMemo(
    () => (body.appearance.hasRings ? createSaturnRingsTexture() : null),
    [body.appearance.hasRings]
  );
  const ringsTexture = useAsyncTexture(
    body.appearance.hasRings ? SATURN_RING_TEXTURE_URL : null,
    fallbackRings ?? fallbackSurface,
    { srgb: true, clampU: true }
  );
  const ringGeometry = useMemo(
    () =>
      body.appearance.hasRings
        ? createRadialRingGeometry(displayRadius * 1.32, displayRadius * 2.35)
        : null,
    [body.appearance.hasRings, displayRadius]
  );

  const atmosphereMaterial = useMemo(() => {
    if (!body.appearance.hasAtmosphere) {
      return null;
    }
    const intensityByBody: Record<string, number> = {
      earth: 0.92,
      venus: 0.62,
      neptune: 0.45,
      uranus: 0.38,
      mars: 0.32,
      jupiter: 0.26,
    };
    return createAtmosphereMaterial(
      body.appearance.atmosphereColor ?? "#60a5fa",
      intensityByBody[body.id] ?? 0.4
    );
  }, [body.id, body.appearance.hasAtmosphere, body.appearance.atmosphereColor]);

  useEffect(() => {
    return () => {
      fallbackSurface.dispose();
      fallbackClouds?.dispose();
      fallbackRings?.dispose();
      ringGeometry?.dispose();
      earthMaterial?.dispose();
      atmosphereMaterial?.dispose();
    };
  }, [
    fallbackSurface,
    fallbackClouds,
    fallbackRings,
    ringGeometry,
    earthMaterial,
    atmosphereMaterial,
  ]);

  return (
    <group ref={groupRef} name={body.id} position={initialPosition}>
      <group rotation={[0, 0, axialTiltRad]}>
        <mesh
          ref={surfaceRef}
          material={earthMaterial ?? undefined}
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
          <sphereGeometry args={[displayRadius, 64, 64]} />
          {!earthMaterial && (
            <meshStandardMaterial
              map={surfaceTexture}
              bumpMap={
                body.id === "mercury" || body.id === "mars"
                  ? surfaceTexture
                  : undefined
              }
              bumpScale={body.id === "mercury" ? 0.015 : 0.012}
              roughness={body.appearance.roughness}
              metalness={body.appearance.metalness ?? 0.04}
            />
          )}
        </mesh>

        {effectsEnabled && body.appearance.hasClouds && (
          <mesh ref={cloudsRef}>
            <sphereGeometry args={[displayRadius * 1.018, 48, 48]} />
            <meshStandardMaterial
              map={cloudsTexture}
              alphaMap={
                cloudsTexture !== fallbackClouds ? cloudsTexture : undefined
              }
              transparent
              opacity={0.78}
              roughness={0.92}
              metalness={0}
              depthWrite={false}
            />
          </mesh>
        )}

        {effectsEnabled && atmosphereMaterial && (
          <mesh material={atmosphereMaterial}>
            <sphereGeometry args={[displayRadius * 1.065, 32, 32]} />
          </mesh>
        )}

        {ringGeometry && body.appearance.hasRings && (
          <mesh geometry={ringGeometry} rotation={[-Math.PI / 2, 0, 0]}>
            <meshStandardMaterial
              map={ringsTexture}
              emissive="#d6c096"
              emissiveMap={ringsTexture}
              emissiveIntensity={0.18}
              transparent
              alphaTest={0.01}
              side={THREE.DoubleSide}
              depthWrite={false}
              roughness={0.82}
            />
          </mesh>
        )}
      </group>

      {isSelected && (
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry
            args={[
              body.appearance.hasRings
                ? displayRadius * 2.44
                : displayRadius * 1.38,
              body.appearance.hasRings
                ? displayRadius * 2.54
                : displayRadius * 1.48,
              64,
            ]}
          />
          <meshBasicMaterial
            color="#38bdf8"
            transparent
            opacity={0.72}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      )}

      {showMoons &&
        moons.map((moon) => (
          <Moon key={moon.id} moon={moon} parentPlanet={body} />
        ))}
    </group>
  );
}
