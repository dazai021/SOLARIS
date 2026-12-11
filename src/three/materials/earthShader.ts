import * as THREE from "three";

const EARTH_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;

  void main() {
    vUv = uv;
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPosition.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const EARTH_FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uDayMap;
  uniform sampler2D uNightMap;
  uniform sampler2D uNormalMap;
  uniform sampler2D uSpecularMap;
  uniform float uHasNormal;
  uniform float uHasSpecular;

  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;

  vec3 perturbNormal(vec3 N, vec3 pos, vec2 uv) {
    vec3 dp1 = dFdx(pos);
    vec3 dp2 = dFdy(pos);
    vec2 duv1 = dFdx(uv);
    vec2 duv2 = dFdy(uv);

    vec3 dp2perp = cross(dp2, N);
    vec3 dp1perp = cross(N, dp1);
    vec3 T = dp2perp * duv1.x + dp1perp * duv2.x;
    vec3 B = dp2perp * duv1.y + dp1perp * duv2.y;

    float invmax = inversesqrt(max(dot(T, T), dot(B, B)) + 1e-6);
    mat3 TBN = mat3(T * invmax, B * invmax, N);
    vec3 mapN = texture2D(uNormalMap, uv).xyz * 2.0 - 1.0;
    mapN.xy *= 0.65;
    return normalize(TBN * mapN);
  }

  void main() {
    vec3 geomNormal = normalize(vWorldNormal);
    vec3 N = uHasNormal > 0.5 ? perturbNormal(geomNormal, vWorldPos, vUv) : geomNormal;
    vec3 L = normalize(-vWorldPos); // Sun at world origin (0, 0, 0)
    vec3 V = normalize(cameraPosition - vWorldPos);

    float ndotlGeom = dot(geomNormal, L);
    float ndotl = max(0.0, dot(N, L));

    vec3 dayColor = texture2D(uDayMap, vUv).rgb;
    vec3 nightColor = texture2D(uNightMap, vUv).rgb;

    // Ocean specular reflection
    float specMask = uHasSpecular > 0.5 ? texture2D(uSpecularMap, vUv).r : 0.0;
    vec3 H = normalize(L + V);
    float spec = pow(max(0.0, dot(N, H)), 42.0) * specMask * 0.55 * smoothstep(0.0, 0.25, ndotlGeom);

    // Smooth day/night terminator + subtle twilight scattering
    float dayMix = smoothstep(-0.14, 0.22, ndotlGeom);
    float nightMix = 1.0 - smoothstep(-0.22, 0.08, ndotlGeom);
    float twilight = exp(-pow(ndotlGeom * 8.0, 2.0)) * 0.22;

    vec3 litDay = dayColor * (0.14 + 0.96 * ndotl) + vec3(1.0, 0.96, 0.9) * spec;
    vec3 litTwilight = vec3(0.95, 0.45, 0.18) * twilight;
    vec3 litNight = dayColor * 0.045 + nightColor * vec3(1.35, 1.1, 0.72) * nightMix;

    vec3 finalColor = mix(litNight, litDay, dayMix) + litTwilight;
    gl_FragColor = vec4(finalColor, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export function createEarthMaterial(
  dayMap: THREE.Texture,
  nightMap: THREE.Texture,
  normalMap: THREE.Texture,
  specularMap: THREE.Texture,
  hasNormal = false,
  hasSpecular = false
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: EARTH_VERTEX_SHADER,
    fragmentShader: EARTH_FRAGMENT_SHADER,
    uniforms: {
      uDayMap: { value: dayMap },
      uNightMap: { value: nightMap },
      uNormalMap: { value: normalMap },
      uSpecularMap: { value: specularMap },
      uHasNormal: { value: hasNormal ? 1 : 0 },
      uHasSpecular: { value: hasSpecular ? 1 : 0 },
    },
  });
}
