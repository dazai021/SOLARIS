import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { simulationClock } from "../../simulation/clock/simulationClock";
import { rotationController } from "../../simulation/rotation/rotationState";
import { requestBodyFocus, selectBody } from "../../store/selectionStore";
import type { CelestialBody } from "../../types/celestial";
import { SUN_DISPLAY_RADIUS } from "../../utils/scale";
import { createSunSurfaceTexture } from "../materials/proceduralTextures";
import {
  createCoronalLoopMaterial,
  createSunCoronaBillboardMaterial,
  createSunPhotosphereMaterial,
} from "../materials/sunShaders";
import { useAsyncTexture } from "../materials/textureLoader";

interface SunProps {
  body: CelestialBody;
  effectsEnabled?: boolean;
}

interface CoronalLoopDef {
  geometry: THREE.TubeGeometry;
  material: THREE.ShaderMaterial;
}

function buildCoronalLoops(radius: number): CoronalLoopDef[] {
  const loopConfigs = [
    { lat: 0.28, lon: 0.2, span: 0.28, height: 1.14, tilt: 0.25, speed: 1.4 },
    { lat: -0.24, lon: 1.0, span: 0.30, height: 1.16, tilt: -0.2, speed: 1.7 },
    { lat: 0.20, lon: 1.9, span: 0.26, height: 1.12, tilt: 0.3, speed: 1.3 },
    { lat: -0.32, lon: 2.8, span: 0.28, height: 1.15, tilt: -0.3, speed: 1.6 },
    { lat: 0.26, lon: 3.7, span: 0.27, height: 1.14, tilt: 0.2, speed: 1.5 },
    { lat: -0.18, lon: 4.6, span: 0.25, height: 1.12, tilt: -0.2, speed: 1.8 },
    { lat: 0.34, lon: 5.4, span: 0.26, height: 1.13, tilt: 0.25, speed: 1.4 },
    { lat: -0.26, lon: 6.0, span: 0.28, height: 1.14, tilt: -0.15, speed: 1.6 },
  ];

  return loopConfigs.map((cfg, idx) => {
    const pStart = new THREE.Vector3().setFromSphericalCoords(
      radius * 0.99,
      Math.PI / 2 - cfg.lat,
      cfg.lon - cfg.span * 0.5
    );
    const pEnd = new THREE.Vector3().setFromSphericalCoords(
      radius * 0.99,
      Math.PI / 2 - (cfg.lat + cfg.tilt * 0.22),
      cfg.lon + cfg.span * 0.5
    );
    const pMid = pStart
      .clone()
      .add(pEnd)
      .multiplyScalar(0.5)
      .normalize()
      .multiplyScalar(radius * cfg.height);
    const pQ1 = pStart
      .clone()
      .lerp(pMid, 0.55)
      .normalize()
      .multiplyScalar(radius * (1 + (cfg.height - 1) * 0.72));
    const pQ3 = pEnd
      .clone()
      .lerp(pMid, 0.55)
      .normalize()
      .multiplyScalar(radius * (1 + (cfg.height - 1) * 0.72));

    const curve = new THREE.CatmullRomCurve3([pStart, pQ1, pMid, pQ3, pEnd]);
    const geometry = new THREE.TubeGeometry(curve, 24, radius * 0.012, 6, false);
    const material = createCoronalLoopMaterial(cfg.speed, idx * 1.1);
    return { geometry, material };
  });
}

/**
 * Renders a spherical active Sun with swirling plasma convection, magnetic
 * contour lines, bright active regions, sunspots, 3D coronal loops, and a
 * 360-degree feathery radial corona with solar prominences.
 */
export function Sun({ body, effectsEnabled = true }: SunProps) {
  const { camera } = useThree();
  const photosphereRef = useRef<THREE.Mesh>(null);
  const coronaBillboardRef = useRef<THREE.Mesh>(null);
  const loopsGroupRef = useRef<THREE.Group>(null);

  const fallbackTexture = useMemo(() => createSunSurfaceTexture(body), [body]);
  const photosphereTexture = useAsyncTexture(
    "/textures/2k_sun.jpg",
    fallbackTexture,
    { srgb: true }
  );

  const sunMaterial = useMemo(
    () => createSunPhotosphereMaterial(photosphereTexture),
    [photosphereTexture]
  );
  const coronaBillboardMaterial = useMemo(
    () => createSunCoronaBillboardMaterial(),
    []
  );
  const coronalLoops = useMemo(
    () => buildCoronalLoops(SUN_DISPLAY_RADIUS),
    []
  );

  useEffect(() => {
    return () => {
      fallbackTexture.dispose();
    };
  }, [fallbackTexture]);

  useEffect(() => {
    return () => {
      sunMaterial.dispose();
    };
  }, [sunMaterial]);

  useEffect(() => {
    return () => {
      coronaBillboardMaterial.dispose();
      for (const loop of coronalLoops) {
        loop.geometry.dispose();
        loop.material.dispose();
      }
    };
  }, [coronaBillboardMaterial, coronalLoops]);

  useFrame((_, delta) => {
    if (coronaBillboardRef.current) {
      coronaBillboardRef.current.quaternion.copy(camera.quaternion);
    }

    if (!simulationClock.isPlaying()) {
      return;
    }
    const clampedDelta = Math.min(delta, 0.1);
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (!reducedMotion) {
      const sunMat = photosphereRef.current?.material as
        | THREE.ShaderMaterial
        | undefined;
      const coronaMat = coronaBillboardRef.current?.material as
        | THREE.ShaderMaterial
        | undefined;

      if (sunMat?.uniforms?.uTime) {
        sunMat.uniforms.uTime.value += clampedDelta;
      }
      if (coronaMat?.uniforms?.uTime) {
        coronaMat.uniforms.uTime.value += clampedDelta;
      }
      if (loopsGroupRef.current) {
        for (const child of loopsGroupRef.current.children) {
          const mesh = child as THREE.Mesh;
          const mat = mesh.material as THREE.ShaderMaterial | undefined;
          if (mat?.uniforms?.uTime) {
            mat.uniforms.uTime.value += clampedDelta;
          }
        }
      }
    }

    const axialAngle = rotationController.getBodyRotationAngleRad(
      body.id,
      body.rotation?.periodHours ?? 609.12
    );
    if (photosphereRef.current) {
      photosphereRef.current.rotation.y = axialAngle * 0.25;
    }
    if (loopsGroupRef.current) {
      loopsGroupRef.current.rotation.y = axialAngle * 0.25;
    }
  });

  const coronaQuadSize = SUN_DISPLAY_RADIUS * 3.4;

  const handleSelect = (event: ThreeEvent<MouseEvent>) => {
    if (event.delta > 5) {
      return;
    }
    event.stopPropagation();
    selectBody(body.id);
  };

  const handleDoubleFocus = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    requestBodyFocus(body.id);
  };

  return (
    <group name={body.id}>
      <pointLight
        position={[0, 0, 0]}
        intensity={3.8}
        distance={0}
        decay={0}
        color="#fff5e4"
      />

      {/* Spherical active photosphere */}
      <mesh
        ref={photosphereRef}
        material={sunMaterial}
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
        <sphereGeometry args={[SUN_DISPLAY_RADIUS, 64, 64]} />
      </mesh>

      {/* 360-degree feathery radial corona, prominences & 3D magnetic loops */}
      {effectsEnabled && (
        <>
          <group ref={loopsGroupRef}>
            {coronalLoops.map((loop, idx) => (
              <mesh
                key={idx}
                geometry={loop.geometry}
                material={loop.material}
              />
            ))}
          </group>
          <mesh
            ref={coronaBillboardRef}
            material={coronaBillboardMaterial}
            raycast={() => null}
          >
            <planeGeometry args={[coronaQuadSize, coronaQuadSize]} />
          </mesh>
        </>
      )}
    </group>
  );
}
