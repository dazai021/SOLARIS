import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { computeDisplayOrbitPosition } from "../../simulation/orbital/kepler";
import type { OrbitalElements } from "../../types/celestial";

interface OrbitPathProps {
  orbit: OrbitalElements;
  color?: string;
}

/**
 * Renders the elliptical, inclined display orbit path sampled directly from
 * the Keplerian orbital solver so paths match planet trajectories.
 */
export function OrbitPath({ orbit, color = "#475569" }: OrbitPathProps) {
  const lineLoop = useMemo(() => {
    const segments = 160;
    const points: THREE.Vector3[] = [];
    for (let i = 0; i < segments; i++) {
      const tDays = (i / segments) * orbit.periodDays;
      const [x, y, z] = computeDisplayOrbitPosition(orbit, tDays);
      points.push(new THREE.Vector3(x, y, z));
    }
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.LineBasicMaterial({
      color,
      transparent: true,
      opacity: 0.45,
    });
    return new THREE.LineLoop(geometry, material);
  }, [orbit, color]);

  useEffect(() => {
    return () => {
      lineLoop.geometry.dispose();
      (lineLoop.material as THREE.Material).dispose();
    };
  }, [lineLoop]);

  return <primitive object={lineLoop} />;
}
