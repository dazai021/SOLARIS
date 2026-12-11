import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useAsyncTexture } from "../materials/textureLoader";

interface StarfieldProps {
  count?: number;
}

const STARFIELD_VERTEX_SHADER = /* glsl */ `
  attribute float aSize;
  attribute float aBrightness;
  attribute float aPhase;

  uniform float uPixelRatio;
  uniform float uTime;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = color;
    float twinkle = 0.90 + 0.10 * sin(uTime * 0.75 + aPhase);
    vAlpha = aBrightness * twinkle;

    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = clamp(aSize * uPixelRatio * (240.0 / max(1.0, -mvPosition.z)), 1.0, 9.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const STARFIELD_FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 c = gl_PointCoord - vec2(0.5);
    float dist = length(c) * 2.0;
    if (dist > 1.0) {
      discard;
    }

    float core = exp(-dist * dist * 18.0);
    float halo = exp(-dist * 5.0) * 0.22;
    float intensity = (core + halo) * vAlpha;

    gl_FragColor = vec4(vColor, clamp(intensity, 0.0, 1.0));
  }
`;

const MILKY_WAY_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vLocalDir;

  void main() {
    vUv = uv;
    vLocalDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const MILKY_WAY_FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uMap;
  varying vec2 vUv;
  varying vec3 vLocalDir;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise2(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm2(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise2(p);
      p *= 2.05;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 tex = texture2D(uMap, vUv).rgb;
    float galacticBand = exp(-pow(vLocalDir.y * 3.4, 2.0));

    // Irregular interstellar dust lanes + subtle cosmic nebula wisps on the 360° sky
    float dust1 = fbm2(vUv * vec2(22.0, 10.0));
    float dust2 = fbm2(vUv * vec2(44.0, 20.0) + vec2(dust1 * 1.6));
    float dustRift = smoothstep(0.45, 0.75, dust2) * galacticBand;
    float nebulaWisp = fbm2(vUv * vec2(8.0, 4.0) + vec2(0.3, 0.7));

    vec3 boosted = pow(max(tex, vec3(0.001)), vec3(0.86)) * 1.6;
    vec3 skyBase = vec3(0.004, 0.006, 0.012);
    vec3 cosmicTint = mix(vec3(0.03, 0.04, 0.08), vec3(0.06, 0.04, 0.09), nebulaWisp) * galacticBand;
    vec3 color = skyBase + boosted * vec3(1.03, 1.0, 0.98) + cosmicTint * 0.45;
    color *= 1.0 - dustRift * 0.58;

    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

function createStarfieldMaterial(pixelRatio: number): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: STARFIELD_VERTEX_SHADER,
    fragmentShader: STARFIELD_FRAGMENT_SHADER,
    uniforms: {
      uPixelRatio: { value: pixelRatio },
      uTime: { value: 0 },
    },
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
}

function createMilkyWayMaterial(map: THREE.Texture): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: MILKY_WAY_VERTEX_SHADER,
    fragmentShader: MILKY_WAY_FRAGMENT_SHADER,
    uniforms: {
      uMap: { value: map },
    },
    side: THREE.BackSide,
    depthWrite: false,
  });
}

function createFallbackSkyTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 4;
  canvas.height = 4;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#05070d";
    ctx.fillRect(0, 0, 4, 4);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildStarPopulationGeometry(
  count: number,
  seedInit: number,
  minRadius: number,
  maxRadius: number,
  minSize: number,
  maxSize: number,
  includeClusters: boolean
): THREE.BufferGeometry {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const brightness = new Float32Array(count);
  const phases = new Float32Array(count);

  let seed = seedInit >>> 0;
  const nextRand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const spectralPalette = [
    new THREE.Color("#9bb8ff"),
    new THREE.Color("#dbeafe"),
    new THREE.Color("#ffffff"),
    new THREE.Color("#fff3d1"),
    new THREE.Color("#ffd09b"),
    new THREE.Color("#ffb499"),
  ];

  // Four open star-cluster centers near the galactic band
  const clusterCenters = [
    [0.8, 0.08, -0.58],
    [-0.65, -0.05, 0.75],
    [0.25, 0.12, 0.96],
    [-0.92, 0.04, -0.38],
  ].map(([cx, cy, cz]) => {
    const len = Math.hypot(cx, cy, cz);
    return [cx / len, cy / len, cz / len] as const;
  });

  // Steep diagonal galactic tilt (~60 deg) matching observatory reference
  const tiltZ = -1.05;
  const tiltY = 0.35;
  const cosZ = Math.cos(tiltZ);
  const sinZ = Math.sin(tiltZ);
  const cosY = Math.cos(tiltY);
  const sinY = Math.sin(tiltY);

  for (let i = 0; i < count; i++) {
    let x: number;
    let yRaw: number;
    let zRaw: number;
    const radius = minRadius + nextRand() * (maxRadius - minRadius);

    if (includeClusters && i % 14 === 0) {
      const center = clusterCenters[i % clusterCenters.length];
      const spread = 0.09;
      const dx = (nextRand() + nextRand() - 1) * spread;
      const dy = (nextRand() + nextRand() - 1) * spread;
      const dz = (nextRand() + nextRand() - 1) * spread;
      const nx = center[0] + dx;
      const ny = center[1] + dy;
      const nz = center[2] + dz;
      const norm = Math.hypot(nx, ny, nz) || 1;
      x = (nx / norm) * radius;
      yRaw = (ny / norm) * radius;
      zRaw = (nz / norm) * radius;
    } else {
      const theta = 2 * Math.PI * nextRand();
      const isGalactic = i % 10 < 7;
      const u = isGalactic
        ? 0.5 + (nextRand() + nextRand() - 1.0) * 0.16
        : nextRand();
      const phi = Math.acos(Math.min(1, Math.max(-1, 2 * u - 1)));
      x = radius * Math.sin(phi) * Math.cos(theta);
      yRaw = radius * Math.cos(phi);
      zRaw = radius * Math.sin(phi) * Math.sin(theta);
    }

    const xRotZ = x * cosZ - yRaw * sinZ;
    const yRotZ = x * sinZ + yRaw * cosZ;
    positions[i * 3] = xRotZ * cosY + zRaw * sinY;
    positions[i * 3 + 1] = yRotZ;
    positions[i * 3 + 2] = -xRotZ * sinY + zRaw * cosY;

    const tint = spectralPalette[Math.floor(nextRand() * spectralPalette.length)];
    colors[i * 3] = tint.r;
    colors[i * 3 + 1] = tint.g;
    colors[i * 3 + 2] = tint.b;

    const mag = Math.pow(nextRand(), 5.0);
    sizes[i] = minSize + mag * (maxSize - minSize);
    brightness[i] = 0.22 + mag * 0.78;
    phases[i] = nextRand() * Math.PI * 2;
  }

  const buf = new THREE.BufferGeometry();
  buf.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  buf.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  buf.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  buf.setAttribute("aBrightness", new THREE.BufferAttribute(brightness, 1));
  buf.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
  return buf;
}

/**
 * Multi-layered deep-space environment with a dust-laned Milky Way skybox,
 * open star clusters, and two parallax star populations.
 */
export function Starfield({ count = 4800 }: StarfieldProps) {
  const distantRef = useRef<THREE.Points>(null);
  const foregroundRef = useRef<THREE.Points>(null);

  const fallbackSky = useMemo(() => createFallbackSkyTexture(), []);
  const milkyWayTexture = useAsyncTexture(
    "/textures/2k_stars_milky_way.jpg",
    fallbackSky,
    { srgb: true }
  );
  const milkyWayMaterial = useMemo(
    () => createMilkyWayMaterial(milkyWayTexture),
    [milkyWayTexture]
  );

  const distantCount = Math.round(count * 1.6);
  const foregroundCount = Math.round(count * 0.28);

  const distantGeometry = useMemo(
    () =>
      buildStarPopulationGeometry(
        distantCount,
        133742,
        260,
        420,
        2.4,
        6.5,
        true
      ),
    [distantCount]
  );
  const foregroundGeometry = useMemo(
    () =>
      buildStarPopulationGeometry(
        foregroundCount,
        987654,
        175,
        260,
        3.4,
        9.2,
        false
      ),
    [foregroundCount]
  );

  const pixelRatio =
    typeof window !== "undefined" ? Math.min(2, window.devicePixelRatio || 1) : 1;
  const distantMaterial = useMemo(
    () => createStarfieldMaterial(pixelRatio),
    [pixelRatio]
  );
  const foregroundMaterial = useMemo(
    () => createStarfieldMaterial(pixelRatio),
    [pixelRatio]
  );

  useEffect(() => {
    return () => {
      distantGeometry.dispose();
      foregroundGeometry.dispose();
      distantMaterial.dispose();
      foregroundMaterial.dispose();
      fallbackSky.dispose();
    };
  }, [
    distantGeometry,
    foregroundGeometry,
    distantMaterial,
    foregroundMaterial,
    fallbackSky,
  ]);

  useEffect(() => {
    return () => {
      milkyWayMaterial.dispose();
    };
  }, [milkyWayMaterial]);

  useFrame((_, delta) => {
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      return;
    }

    const clamped = Math.min(delta, 0.1);
    const dMat = distantRef.current?.material as
      | THREE.ShaderMaterial
      | undefined;
    const fMat = foregroundRef.current?.material as
      | THREE.ShaderMaterial
      | undefined;

    if (dMat?.uniforms?.uTime) {
      dMat.uniforms.uTime.value += clamped;
    }
    if (fMat?.uniforms?.uTime) {
      fMat.uniforms.uTime.value += clamped;
    }
  });

  return (
    <group name="starfield">
      <mesh
        rotation={[0, 0.35, -1.05]}
        material={milkyWayMaterial}
        raycast={() => null}
      >
        <sphereGeometry args={[460, 32, 32]} />
      </mesh>

      <points
        ref={distantRef}
        geometry={distantGeometry}
        material={distantMaterial}
      />
      <points
        ref={foregroundRef}
        geometry={foregroundGeometry}
        material={foregroundMaterial}
      />
    </group>
  );
}
