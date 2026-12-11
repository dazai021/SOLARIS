import * as THREE from "three";

const NOISE_GLSL = /* glsl */ `
  float hash31(vec3 p) {
    p = fract(p * vec3(443.8975, 397.2973, 491.1871));
    p += dot(p, p.yxz + 19.19);
    return fract((p.x + p.y) * p.z);
  }

  float noise3D(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);

    float n000 = hash31(i + vec3(0.0, 0.0, 0.0));
    float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
    float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
    float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
    float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
    float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
    float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
    float n111 = hash31(i + vec3(1.0, 1.0, 1.0));

    float nx00 = mix(n000, n100, f.x);
    float nx10 = mix(n010, n110, f.x);
    float nx01 = mix(n001, n101, f.x);
    float nx11 = mix(n011, n111, f.x);

    float nxy0 = mix(nx00, nx10, f.y);
    float nxy1 = mix(nx01, nx11, f.y);

    return mix(nxy0, nxy1, f.z);
  }

  float fbm3D(vec3 p) {
    float value = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 4; i++) {
      value += amp * noise3D(p);
      p = p * 2.03 + vec3(13.1, 7.7, 5.3);
      amp *= 0.5;
    }
    return value;
  }
`;

const SUN_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vLocalPos;
  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;

  void main() {
    vUv = uv;
    vLocalPos = normalize(position);
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPosition.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const SUN_FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uTime;

  varying vec2 vUv;
  varying vec3 vLocalPos;
  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;

  ${NOISE_GLSL}

  void main() {
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    vec3 normal = normalize(vWorldNormal);

    // Subtle 3D plasma micro-drift on the photographic 2k_sun.jpg texture
    vec3 drift = vec3(
      fbm3D(vLocalPos * 4.5 + vec3(uTime * 0.025, 0.0, 0.0)),
      fbm3D(vLocalPos * 4.5 + vec3(0.0, uTime * 0.02, 3.7)),
      0.0
    ) - 0.5;

    vec2 uvA = vUv + drift.xy * 0.008;
    vec2 uvB = vUv - drift.xy * 0.005 + vec2(0.002 * sin(uTime * 0.1), 0.0);
    vec3 photoA = texture2D(uMap, uvA).rgb;
    vec3 photoB = texture2D(uMap, uvB).rgb;
    vec3 photo = mix(photoA, photoB, 0.35);

    // Derive luminance from photographic granulation, sunspots & active regions
    float luma = dot(photo, vec3(0.299, 0.587, 0.114));
    float microConv = fbm3D(vLocalPos * 12.0 + vec3(uTime * 0.04, -uTime * 0.03, 0.0));
    float detail = clamp(luma * 1.15 + (microConv - 0.5) * 0.16, 0.0, 1.0);

    // Sampled linear RGB palette from the reference photograph:
    // dark reddish-brown sunspots -> rich luminous orange -> golden plasma -> yellow-white flares
    vec3 darkSpot = vec3(0.32, 0.022, 0.001);
    vec3 richOrange = vec3(1.0, 0.078, 0.001);
    vec3 goldenOrange = vec3(0.98, 0.165, 0.004);
    vec3 brightYellow = vec3(0.96, 0.44, 0.035);
    vec3 whiteHotActive = vec3(0.92, 0.70, 0.24);

    vec3 surface = mix(darkSpot, richOrange, smoothstep(0.08, 0.36, detail));
    surface = mix(surface, goldenOrange, smoothstep(0.36, 0.62, detail));
    surface = mix(surface, brightYellow, smoothstep(0.62, 0.80, detail));
    surface = mix(surface, whiteHotActive, smoothstep(0.80, 0.96, detail));

    // Blend subtle natural color variation from the original photograph
    surface = mix(surface, photo * vec3(1.15, 0.52, 0.10), 0.18);

    // Spherical limb darkening + warm golden limb rim
    float ndotv = max(0.0, dot(viewDir, normal));
    float limbDark = pow(ndotv, 0.34);
    float limbRim = pow(1.0 - ndotv, 3.2);
    vec3 finalColor = surface * mix(0.68, 1.0, limbDark) + vec3(0.96, 0.32, 0.02) * limbRim * 0.48;

    gl_FragColor = vec4(finalColor, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const CORONA_BILLBOARD_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const CORONA_BILLBOARD_FRAGMENT = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;

  ${NOISE_GLSL}

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p) * 1.7;
    if (r < 0.94 || r > 1.7) {
      discard;
    }

    float angle = atan(p.y, p.x);
    vec3 dir = vec3(cos(angle), sin(angle), 0.0);

    float ray1 = fbm3D(dir * 3.8 + vec3(0.0, 0.0, uTime * 0.06));
    float ray2 = noise3D(dir * 16.0 + vec3(uTime * 0.10, -uTime * 0.08, 0.0));
    float rays = 0.52 + 0.62 * ray1 + 0.32 * ray2;

    float promField = fbm3D(dir * 2.8 + vec3(2.4, -1.3, uTime * 0.04));
    float prominence = smoothstep(0.56, 0.80, promField) * exp(-max(0.0, r - 0.98) * 6.0);

    float distFromLimb = max(0.0, r - 0.98);
    float innerHalo = exp(-distFromLimb * 12.0) * 0.90;
    float outerRays = exp(-distFromLimb * 4.5) * rays * 0.58;
    float edgeFade = smoothstep(1.7, 1.32, r);

    float alpha = (innerHalo + outerRays + prominence * 0.80) * edgeFade;

    // Sampled warm golden-orange corona colors
    vec3 innerCol = vec3(0.90, 0.24, 0.008);
    vec3 outerCol = vec3(0.45, 0.08, 0.004);
    vec3 color = mix(innerCol, outerCol, clamp(distFromLimb * 2.2, 0.0, 1.0));
    color += vec3(0.95, 0.36, 0.04) * prominence * 0.5;

    gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.88));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const LOOP_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const LOOP_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uSpeed;
  uniform float uPhase;

  varying vec2 vUv;

  void main() {
    float archFade = sin(vUv.x * 3.14159265);
    float flow = 0.52 + 0.48 * sin(vUv.x * 14.0 - uTime * uSpeed + uPhase);
    float core = 1.0 - abs(vUv.y - 0.5) * 2.0;
    float alpha = pow(max(0.0, archFade), 0.75) * pow(max(0.0, core), 1.8) * flow * 0.72;

    vec3 color = mix(vec3(0.95, 0.14, 0.01), vec3(0.96, 0.48, 0.06), archFade * flow);
    gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.82));
  }
`;

export function createSunPhotosphereMaterial(
  texture: THREE.Texture
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: SUN_VERTEX_SHADER,
    fragmentShader: SUN_FRAGMENT_SHADER,
    uniforms: {
      uMap: { value: texture },
      uTime: { value: 0 },
    },
  });
}

export function createSunCoronaBillboardMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: CORONA_BILLBOARD_VERTEX,
    fragmentShader: CORONA_BILLBOARD_FRAGMENT,
    uniforms: {
      uTime: { value: 0 },
    },
    transparent: true,
    depthTest: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
}

export function createCoronalLoopMaterial(
  speed = 1.5,
  phase = 0
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: LOOP_VERTEX_SHADER,
    fragmentShader: LOOP_FRAGMENT_SHADER,
    uniforms: {
      uTime: { value: 0 },
      uSpeed: { value: speed },
      uPhase: { value: phase },
    },
    transparent: true,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
}
