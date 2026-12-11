import * as THREE from "three";
import type { CelestialBody } from "../../types/celestial";

function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createNoise2D(seed: number) {
  const rand = createSeededRandom(seed);
  const size = 64;
  const grid = new Float32Array(size * size);
  for (let i = 0; i < grid.length; i++) {
    grid[i] = rand();
  }

  const sample = (x: number, y: number): number => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const xf = x - xi;
    const yf = y - yi;

    const u = xf * xf * (3 - 2 * xf);
    const v = yf * yf * (3 - 2 * yf);

    const x0 = ((xi % size) + size) % size;
    const x1 = (x0 + 1) % size;
    const y0 = ((yi % size) + size) % size;
    const y1 = (y0 + 1) % size;

    const a = grid[y0 * size + x0];
    const b = grid[y0 * size + x1];
    const c = grid[y1 * size + x0];
    const d = grid[y1 * size + x1];

    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };

  return (x: number, y: number, octaves = 4): number => {
    let value = 0;
    let amplitude = 0.5;
    let frequency = 1;
    let norm = 0;
    for (let i = 0; i < octaves; i++) {
      value += sample(x * frequency, y * frequency) * amplitude;
      norm += amplitude;
      amplitude *= 0.5;
      frequency *= 2;
    }
    return value / norm;
  };
}

function hexToRgb(hex: string): [number, number, number] {
  const color = new THREE.Color(hex);
  return [
    Math.round(color.r * 255),
    Math.round(color.g * 255),
    Math.round(color.b * 255),
  ];
}

function mixRgb(
  c1: [number, number, number],
  c2: [number, number, number],
  t: number
): [number, number, number] {
  const clamped = Math.min(1, Math.max(0, t));
  return [
    Math.round(c1[0] + (c2[0] - c1[0]) * clamped),
    Math.round(c1[1] + (c2[1] - c1[1]) * clamped),
    Math.round(c1[2] + (c2[2] - c1[2]) * clamped),
  ];
}

/**
 * Generates a deterministic procedural solar granulation CanvasTexture for the Sun.
 */
export function createSunSurfaceTexture(
  body: CelestialBody
): THREE.CanvasTexture {
  const width = 512;
  const height = 256;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return new THREE.CanvasTexture(canvas);
  }

  const imageData = ctx.createImageData(width, height);
  const data = imageData.data;
  const noise = createNoise2D(104729);

  const base = hexToRgb(body.appearance.baseColor);
  const secondary = hexToRgb(body.appearance.secondaryColor);
  const accent = hexToRgb(body.appearance.accentColor);

  for (let y = 0; y < height; y++) {
    const v = y / (height - 1);
    for (let x = 0; x < width; x++) {
      const u = x / width;
      const gran = noise(u * 14, v * 7, 4);
      let rgb = mixRgb(secondary, base, gran);
      if (gran > 0.62) {
        rgb = mixRgb(rgb, accent, (gran - 0.62) / 0.38);
      }
      const idx = (y * width + x) * 4;
      data[idx] = rgb[0];
      data[idx + 1] = rgb[1];
      data[idx + 2] = rgb[2];
      data[idx + 3] = 255;
    }
  }

  ctx.putImageData(imageData, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.needsUpdate = true;
  return texture;
}

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Generates a deterministic procedural surface CanvasTexture for an inner planet.
 */
export function createPlanetSurfaceTexture(
  body: CelestialBody
): THREE.CanvasTexture {
  const width = 512;
  const height = 256;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return new THREE.CanvasTexture(canvas);
  }

  const imageData = ctx.createImageData(width, height);
  const data = imageData.data;
  const noise = createNoise2D(hashString(body.id));

  const base = hexToRgb(body.appearance.baseColor);
  const secondary = hexToRgb(body.appearance.secondaryColor);
  const accent = hexToRgb(body.appearance.accentColor);

  for (let y = 0; y < height; y++) {
    const v = y / (height - 1);
    const lat = (v - 0.5) * Math.PI;
    const polarFactor = Math.abs(v - 0.5) * 2;

    for (let x = 0; x < width; x++) {
      const u = x / width;
      const n = noise(u * 8, v * 4, 4);
      let rgb: [number, number, number];

      if (body.id === "earth") {
        const land = noise(u * 6, v * 3.5, 5);
        if (polarFactor > 0.86 - n * 0.08) {
          rgb = accent;
        } else if (land > 0.53) {
          const highland = Math.min(1, (land - 0.53) / 0.28);
          rgb = mixRgb(secondary, [172, 152, 108], highland * 0.75);
        } else {
          rgb = mixRgb([12, 42, 92], base, land / 0.53);
        }
      } else if (body.id === "jupiter" || body.id === "saturn") {
        const bandFreq = body.id === "jupiter" ? 18 : 14;
        const turbulence = (n - 0.5) * 0.6;
        const band =
          Math.sin((v * bandFreq + turbulence) * Math.PI) * 0.5 + 0.5;
        rgb = mixRgb(secondary, base, band);
        if (band > 0.72) {
          rgb = mixRgb(rgb, accent, (band - 0.72) / 0.28);
        }
        if (body.id === "jupiter") {
          const dx = (u - 0.62) * 3.2;
          const dy = (v - 0.63) * 6.5;
          const spotDist = Math.sqrt(dx * dx + dy * dy);
          if (spotDist < 0.28) {
            const spotMix = 1 - spotDist / 0.28;
            rgb = mixRgb(rgb, [188, 76, 48], spotMix * 0.85);
          }
        }
      } else if (body.id === "uranus" || body.id === "neptune") {
        const band =
          Math.sin((v * 8 + (n - 0.5) * 0.35) * Math.PI) * 0.5 + 0.5;
        rgb = mixRgb(secondary, base, band);
        if (body.id === "neptune" && n > 0.68) {
          rgb = mixRgb(rgb, accent, ((n - 0.68) / 0.32) * 0.7);
        }
      } else if (body.id === "venus") {
        const swirl = noise(u * 5 + Math.sin(lat) * 0.8, v * 4, 4);
        rgb = mixRgb(secondary, base, swirl);
        if (swirl > 0.65) {
          rgb = mixRgb(rgb, accent, (swirl - 0.65) / 0.35);
        }
      } else {
        const detail = noise(u * 12, v * 6, 5);
        rgb = mixRgb(secondary, base, detail);
        if (detail > 0.65) {
          rgb = mixRgb(rgb, accent, ((detail - 0.65) / 0.35) * 0.75);
        }
        if (body.id === "mars" && polarFactor > 0.91 - n * 0.04) {
          rgb = [235, 228, 224];
        }
      }

      const idx = (y * width + x) * 4;
      data[idx] = rgb[0];
      data[idx + 1] = rgb[1];
      data[idx + 2] = rgb[2];
      data[idx + 3] = 255;
    }
  }

  ctx.putImageData(imageData, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a subtle translucent cloud texture for Earth.
 */
export function createEarthCloudsTexture(): THREE.CanvasTexture {
  const width = 512;
  const height = 256;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return new THREE.CanvasTexture(canvas);
  }

  const imageData = ctx.createImageData(width, height);
  const data = imageData.data;
  const noise = createNoise2D(hashString("earth-clouds"));

  for (let y = 0; y < height; y++) {
    const v = y / (height - 1);
    for (let x = 0; x < width; x++) {
      const u = x / width;
      const n = noise(u * 9, v * 5, 5);
      const alpha =
        n > 0.54 ? Math.min(255, Math.round(((n - 0.54) / 0.46) * 210)) : 0;
      const idx = (y * width + x) * 4;
      data[idx] = 248;
      data[idx + 1] = 250;
      data[idx + 2] = 252;
      data[idx + 3] = alpha;
    }
  }

  ctx.putImageData(imageData, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a 1D radial ring texture for Saturn (u = 0 inner edge, u = 1 outer edge).
 */
export function createSaturnRingsTexture(): THREE.CanvasTexture {
  const width = 512;
  const height = 16;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return new THREE.CanvasTexture(canvas);
  }

  const imageData = ctx.createImageData(width, height);
  const data = imageData.data;
  const rand = createSeededRandom(hashString("saturn-rings"));

  for (let x = 0; x < width; x++) {
    const r = x / (width - 1);
    const fine = 0.85 + rand() * 0.15;

    let alpha = 0;
    let color: [number, number, number] = [218, 198, 158];

    if (r > 0.08 && r < 0.24) {
      alpha = 0.28 * fine;
      color = [175, 158, 132];
    } else if (r >= 0.24 && r < 0.62) {
      const band = Math.sin(r * 75) * 0.12 + 0.88;
      alpha = 0.85 * band * fine;
      color = [232, 214, 176];
    } else if (r >= 0.62 && r < 0.68) {
      alpha = 0.06;
    } else if (r >= 0.68 && r < 0.94) {
      const encke = r > 0.86 && r < 0.88 ? 0.18 : 1;
      alpha = 0.62 * fine * encke;
      color = [212, 194, 160];
    }

    const aByte = Math.round(Math.min(1, Math.max(0, alpha)) * 255);
    for (let y = 0; y < height; y++) {
      const idx = (y * width + x) * 4;
      data[idx] = color[0];
      data[idx + 1] = color[1];
      data[idx + 2] = color[2];
      data[idx + 3] = aByte;
    }
  }

  ctx.putImageData(imageData, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a compact, deterministic procedural CanvasTexture for a moon.
 */
export function createMoonSurfaceTexture(
  body: CelestialBody
): THREE.CanvasTexture {
  const width = 256;
  const height = 128;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return new THREE.CanvasTexture(canvas);
  }

  const imageData = ctx.createImageData(width, height);
  const data = imageData.data;
  const noise = createNoise2D(hashString(body.id));

  const base = hexToRgb(body.appearance.baseColor);
  const secondary = hexToRgb(body.appearance.secondaryColor);
  const accent = hexToRgb(body.appearance.accentColor);

  for (let y = 0; y < height; y++) {
    const v = y / (height - 1);
    for (let x = 0; x < width; x++) {
      const u = x / width;
      const n = noise(u * 10, v * 5, 4);
      let rgb: [number, number, number];

      if (body.id === "iapetus") {
        // Two-tone leading/trailing hemisphere dichotomy
        const hemi = Math.sin(u * Math.PI * 2) * 0.5 + 0.5;
        rgb = mixRgb(secondary, base, Math.min(1, Math.max(0, hemi * 0.85 + n * 0.25)));
      } else if (body.id === "europa") {
        // Icy crust with subtle reddish-brown lineae
        const lineae = Math.abs(noise(u * 14, v * 10, 3) - 0.5);
        rgb = lineae < 0.045 ? mixRgb(secondary, base, 0.35) : mixRgb(base, accent, n);
      } else {
        rgb = mixRgb(secondary, base, n);
        if (n > 0.68) {
          rgb = mixRgb(rgb, accent, ((n - 0.68) / 0.32) * 0.75);
        }
      }

      const idx = (y * width + x) * 4;
      data[idx] = rgb[0];
      data[idx + 1] = rgb[1];
      data[idx + 2] = rgb[2];
      data[idx + 3] = 255;
    }
  }

  ctx.putImageData(imageData, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.needsUpdate = true;
  return texture;
}
