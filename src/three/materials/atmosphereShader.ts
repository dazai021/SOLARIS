import * as THREE from "three";

const ATMOSPHERE_VERTEX_SHADER = /* glsl */ `
  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;

  void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPosition.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const ATMOSPHERE_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  uniform float uIntensity;

  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;

  void main() {
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    vec3 normal = normalize(vWorldNormal);
    vec3 sunDir = normalize(-vWorldPos);

    // Fresnel limb brightening on the backside shell
    float fresnel = pow(1.0 - max(0.0, dot(-viewDir, normal)), 2.8);
    // Weight glow toward the Sun-illuminated hemisphere
    float sunFactor = smoothstep(-0.35, 0.75, dot(normal, sunDir));
    float alpha = fresnel * (0.28 + 0.72 * sunFactor) * uIntensity;

    gl_FragColor = vec4(uColor, clamp(alpha, 0.0, 0.65));
  }
`;

/**
 * Creates a lightweight Fresnel atmospheric rim ShaderMaterial illuminated
 * relative to the Sun at world origin (0, 0, 0).
 */
export function createAtmosphereMaterial(
  colorHex: string,
  intensity = 0.75
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: ATMOSPHERE_VERTEX_SHADER,
    fragmentShader: ATMOSPHERE_FRAGMENT_SHADER,
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
      uIntensity: { value: intensity },
    },
    transparent: true,
    side: THREE.BackSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
}
