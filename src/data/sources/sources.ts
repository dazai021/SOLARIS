import type { DataSource } from "../../types/celestial";

export const NASA_PLANETARY_FACT_SHEET: DataSource = {
  name: "NASA GSFC Planetary Fact Sheet",
  url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/",
  accessedAt: "2026-12-11",
  notes: "Mean radius, mass, semi-major axis, orbital period, eccentricity, inclination, rotation period, gravity, temperature, and obliquity.",
};

export const NASA_SCIENCE_PLANETS: DataSource = {
  name: "NASA Science — Planets",
  url: "https://science.nasa.gov/solar-system/planets/",
  accessedAt: "2026-12-12",
  notes: "Planetary overviews, classifications, atmospheres, and physical characteristics.",
};

export const NASA_SCIENCE_SUN: DataSource = {
  name: "NASA Science — Sun Facts",
  url: "https://science.nasa.gov/sun/facts/",
  accessedAt: "2026-12-12",
  notes: "Solar age, photosphere and core temperatures, composition, and differential rotation.",
};

export const NASA_SCIENCE_MOONS: DataSource = {
  name: "NASA Science — Moons",
  url: "https://science.nasa.gov/solar-system/moons/",
  accessedAt: "2026-12-12",
  notes: "Known astronomical moon counts and planetary satellite overviews.",
};

export const NASA_JPL_PHYS_PAR: DataSource = {
  name: "NASA JPL Planetary Physical Parameters",
  url: "https://ssd.jpl.nasa.gov/planets/phys_par.html",
  accessedAt: "2026-12-12",
  notes: "Physical constants, mean radii, and masses.",
};

export const NASA_SUN_FACT_SHEET: DataSource = {
  name: "NASA GSFC Sun Fact Sheet",
  url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html",
  accessedAt: "2026-12-11",
  notes: "Solar volumetric mean radius and mass.",
};

export const NASA_JPL_APPROX_POSITIONS: DataSource = {
  name: "NASA JPL Approximate Positions of the Planets (J2000)",
  url: "https://ssd.jpl.nasa.gov/planets/approx_pos.html",
  accessedAt: "2026-12-11",
  notes: "J2000 Keplerian orientation elements (longitude of ascending node, argument of periapsis, mean anomaly at epoch) for educational two-body approximation.",
};

export const NASA_JPL_SATELLITE_DATA: DataSource = {
  name: "NASA JPL Planetary Satellite Physical & Mean Orbital Parameters",
  url: "https://ssd.jpl.nasa.gov/sats/phys_par/",
  accessedAt: "2026-12-11",
  notes: "Mean radius, mass, semi-major axis, eccentricity, inclination (relative to parent planet equator/Laplace plane), and sidereal orbital period; negative period indicates retrograde orbit.",
};

export const SOLAR_SYSTEM_SCOPE_TEXTURES: DataSource = {
  name: "Solar System Scope Textures (2K)",
  url: "https://www.solarsystemscope.com/textures/",
  accessedAt: "2026-12-11",
  notes: "CC BY 4.0 licensed 2K planetary, lunar, cloud, ring, Sun, and Milky Way textures.",
};

export const THREEJS_EARTH_MAPS: DataSource = {
  name: "Three.js Planetary Example Maps (Earth Normal & Specular)",
  url: "https://github.com/mrdoob/three.js/tree/dev/examples/textures/planets",
  accessedAt: "2026-12-11",
  notes: "MIT licensed 2K Earth normal and ocean specular maps.",
};

export const PROCEDURAL_ASSETS_SOURCE: DataSource = {
  name: "SOLARIS Procedural Canvas Textures",
  url: "internal://src/three/materials/proceduralTextures.ts",
  accessedAt: "2026-12-11",
  notes: "Deterministic procedural CanvasTexture surfaces, Earth clouds, and Saturn rings generated at runtime; no external texture files.",
};
