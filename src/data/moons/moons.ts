import type { MoonData } from "../../types/celestial";
import {
  NASA_JPL_SATELLITE_DATA,
  PROCEDURAL_ASSETS_SOURCE,
  SOLAR_SYSTEM_SCOPE_TEXTURES,
} from "../sources/sources.ts";

/**
 * Sourced physical and orbital parameters for the initial 18 major moons
 * across Earth, Mars, Jupiter, Saturn, Uranus, and Neptune.
 *
 * Units:
 * - meanRadiusKm: kilometers (km)
 * - massKg: kilograms (kg)
 * - orbit.semiMajorAxisKm: kilometers (km) from parent planet center
 * - orbit.inclinationDeg: degrees (deg) relative to parent reference plane
 * - orbit.periodDays: Earth days (negative denotes retrograde revolution)
 */
export const MOONS_DATA: MoonData[] = [
  // Earth
  {
    id: "moon",
    name: "Moon",
    kind: "moon",
    parentId: "earth",
    classification: "Natural Satellite",
    meanRadiusKm: 1_737.4,
    massKg: 7.342e22,
    orbit: {
      semiMajorAxisKm: 384_400,
      eccentricity: 0.0549,
      inclinationDeg: 5.145,
      periodDays: 27.3217,
      epoch: "J2000",
    },
    appearance: {
      baseColor: "#b8b5ad",
      secondaryColor: "#7e7b74",
      accentColor: "#dedad2",
      roughness: 0.94,
      initialAngleDeg: 35,
    },
    scientificProfile: {
      meanDensityGcm3: 3.344,
      surfaceGravityMs2: 1.62,
      atmosphereSummary: null,
      discovery: "Known since antiquity",
    },
    notableCharacteristics: [
      "Largest natural satellite relative to its host planet among major Solar System planets.",
      "Tidally locked to Earth with heavily cratered highlands and dark basaltic maria.",
    ],
    sources: [
      NASA_JPL_SATELLITE_DATA,
      SOLAR_SYSTEM_SCOPE_TEXTURES,
      PROCEDURAL_ASSETS_SOURCE,
    ],
  },

  // Mars
  {
    id: "phobos",
    name: "Phobos",
    kind: "moon",
    parentId: "mars",
    classification: "Natural Satellite",
    meanRadiusKm: 11.27,
    massKg: 1.06e16,
    orbit: {
      semiMajorAxisKm: 9_376,
      eccentricity: 0.0151,
      inclinationDeg: 1.093,
      periodDays: 0.3189,
      epoch: "J2000",
    },
    appearance: {
      baseColor: "#8a796b",
      secondaryColor: "#5c4f45",
      accentColor: "#ad9b8c",
      roughness: 0.96,
      initialAngleDeg: 60,
    },
    scientificProfile: {
      meanDensityGcm3: 1.872,
      surfaceGravityMs2: 0.0057,
      atmosphereSummary: null,
      discovery: "Asaph Hall, 1877",
    },
    notableCharacteristics: [
      "Innermost and larger of Mars's two moons, orbiting faster than Mars rotates.",
    ],
    sources: [
      NASA_JPL_SATELLITE_DATA,
      SOLAR_SYSTEM_SCOPE_TEXTURES,
      PROCEDURAL_ASSETS_SOURCE,
    ],
  },
  {
    id: "deimos",
    name: "Deimos",
    kind: "moon",
    parentId: "mars",
    classification: "Natural Satellite",
    meanRadiusKm: 6.2,
    massKg: 1.48e15,
    orbit: {
      semiMajorAxisKm: 23_463.2,
      eccentricity: 0.00033,
      inclinationDeg: 0.93,
      periodDays: 1.263,
      epoch: "J2000",
    },
    appearance: {
      baseColor: "#9c8d7d",
      secondaryColor: "#6d6054",
      accentColor: "#bfb0a0",
      roughness: 0.95,
      initialAngleDeg: 210,
    },
    scientificProfile: {
      meanDensityGcm3: 1.471,
      surfaceGravityMs2: 0.003,
      atmosphereSummary: null,
      discovery: "Asaph Hall, 1877",
    },
    notableCharacteristics: [
      "Smaller and outermost of Mars's two natural satellites.",
    ],
    sources: [
      NASA_JPL_SATELLITE_DATA,
      SOLAR_SYSTEM_SCOPE_TEXTURES,
      PROCEDURAL_ASSETS_SOURCE,
    ],
  },

  // Jupiter (Galilean moons)
  {
    id: "io",
    name: "Io",
    kind: "moon",
    parentId: "jupiter",
    classification: "Galilean Satellite",
    meanRadiusKm: 1_821.6,
    massKg: 8.9319e22,
    orbit: {
      semiMajorAxisKm: 421_700,
      eccentricity: 0.0041,
      inclinationDeg: 0.05,
      periodDays: 1.7691,
      epoch: "J2000",
    },
    appearance: {
      baseColor: "#e6c84f",
      secondaryColor: "#b87424",
      accentColor: "#f7e89b",
      roughness: 0.85,
      initialAngleDeg: 20,
    },
    scientificProfile: {
      meanDensityGcm3: 3.528,
      surfaceGravityMs2: 1.796,
      atmosphereSummary: "Trace sulfur dioxide",
      discovery: "Galileo Galilei, 1610",
    },
    notableCharacteristics: [
      "Most volcanically active body in the Solar System due to tidal heating from Jupiter.",
    ],
    sources: [
      NASA_JPL_SATELLITE_DATA,
      SOLAR_SYSTEM_SCOPE_TEXTURES,
      PROCEDURAL_ASSETS_SOURCE,
    ],
  },
  {
    id: "europa",
    name: "Europa",
    kind: "moon",
    parentId: "jupiter",
    classification: "Galilean Satellite",
    meanRadiusKm: 1_560.8,
    massKg: 4.7998e22,
    orbit: {
      semiMajorAxisKm: 671_034,
      eccentricity: 0.009,
      inclinationDeg: 0.47,
      periodDays: 3.5512,
      epoch: "J2000",
    },
    appearance: {
      baseColor: "#dfd8cc",
      secondaryColor: "#a88d73",
      accentColor: "#f4f1ea",
      roughness: 0.62,
      initialAngleDeg: 110,
    },
    scientificProfile: {
      meanDensityGcm3: 3.013,
      surfaceGravityMs2: 1.314,
      atmosphereSummary: "Trace molecular oxygen",
      discovery: "Galileo Galilei, 1610",
    },
    notableCharacteristics: [
      "Smooth water-ice crust believed to conceal a global subsurface saltwater ocean.",
    ],
    sources: [
      NASA_JPL_SATELLITE_DATA,
      SOLAR_SYSTEM_SCOPE_TEXTURES,
      PROCEDURAL_ASSETS_SOURCE,
    ],
  },
  {
    id: "ganymede",
    name: "Ganymede",
    kind: "moon",
    parentId: "jupiter",
    classification: "Galilean Satellite",
    meanRadiusKm: 2_634.1,
    massKg: 1.4819e23,
    orbit: {
      semiMajorAxisKm: 1_070_412,
      eccentricity: 0.0013,
      inclinationDeg: 0.2,
      periodDays: 7.1546,
      epoch: "J2000",
    },
    appearance: {
      baseColor: "#a69c8e",
      secondaryColor: "#6d655b",
      accentColor: "#cfc7ba",
      roughness: 0.82,
      initialAngleDeg: 205,
    },
    scientificProfile: {
      meanDensityGcm3: 1.936,
      surfaceGravityMs2: 1.428,
      atmosphereSummary: "Trace molecular oxygen",
      discovery: "Galileo Galilei, 1610",
    },
    notableCharacteristics: [
      "Largest moon in the Solar System and the only moon known to generate its own magnetosphere.",
    ],
    sources: [
      NASA_JPL_SATELLITE_DATA,
      SOLAR_SYSTEM_SCOPE_TEXTURES,
      PROCEDURAL_ASSETS_SOURCE,
    ],
  },
  {
    id: "callisto",
    name: "Callisto",
    kind: "moon",
    parentId: "jupiter",
    classification: "Galilean Satellite",
    meanRadiusKm: 2_410.3,
    massKg: 1.0759e23,
    orbit: {
      semiMajorAxisKm: 1_882_709,
      eccentricity: 0.0074,
      inclinationDeg: 0.192,
      periodDays: 16.689,
      epoch: "J2000",
    },
    appearance: {
      baseColor: "#7c7267",
      secondaryColor: "#4c453e",
      accentColor: "#b8aea2",
      roughness: 0.9,
      initialAngleDeg: 300,
    },
    scientificProfile: {
      meanDensityGcm3: 1.834,
      surfaceGravityMs2: 1.235,
      atmosphereSummary: "Trace carbon dioxide & oxygen",
      discovery: "Galileo Galilei, 1610",
    },
    notableCharacteristics: [
      "Outermost Galilean moon with one of the oldest, most heavily cratered surfaces known.",
    ],
    sources: [
      NASA_JPL_SATELLITE_DATA,
      SOLAR_SYSTEM_SCOPE_TEXTURES,
      PROCEDURAL_ASSETS_SOURCE,
    ],
  },

  // Saturn
  {
    id: "enceladus",
    name: "Enceladus",
    kind: "moon",
    parentId: "saturn",
    classification: "Natural Satellite",
    meanRadiusKm: 252.1,
    massKg: 1.0802e20,
    orbit: {
      semiMajorAxisKm: 237_948,
      eccentricity: 0.0047,
      inclinationDeg: 0.019,
      periodDays: 1.3702,
      epoch: "J2000",
    },
    appearance: {
      baseColor: "#edf2f7",
      secondaryColor: "#cbd5e1",
      accentColor: "#ffffff",
      roughness: 0.45,
      initialAngleDeg: 15,
    },
    scientificProfile: {
      meanDensityGcm3: 1.609,
      surfaceGravityMs2: 0.113,
      atmosphereSummary: "Water vapor plumes (trace)",
      discovery: "William Herschel, 1789",
    },
    notableCharacteristics: [
      "Bright icy moon with south-polar cryovolcanic plumes feeding Saturn's E ring.",
    ],
    sources: [
      NASA_JPL_SATELLITE_DATA,
      SOLAR_SYSTEM_SCOPE_TEXTURES,
      PROCEDURAL_ASSETS_SOURCE,
    ],
  },
  {
    id: "dione",
    name: "Dione",
    kind: "moon",
    parentId: "saturn",
    classification: "Natural Satellite",
    meanRadiusKm: 561.4,
    massKg: 1.0955e21,
    orbit: {
      semiMajorAxisKm: 377_396,
      eccentricity: 0.0022,
      inclinationDeg: 0.019,
      periodDays: 2.7369,
      epoch: "J2000",
    },
    appearance: {
      baseColor: "#d5d9df",
      secondaryColor: "#9aa2ad",
      accentColor: "#f1f5f9",
      roughness: 0.78,
      initialAngleDeg: 85,
    },
    scientificProfile: {
      meanDensityGcm3: 1.478,
      surfaceGravityMs2: 0.232,
      atmosphereSummary: null,
      discovery: "Giovanni Domenico Cassini, 1684",
    },
    notableCharacteristics: [
      "Icy Saturnian moon featuring bright tectonic ice cliffs on its trailing hemisphere.",
    ],
    sources: [
      NASA_JPL_SATELLITE_DATA,
      SOLAR_SYSTEM_SCOPE_TEXTURES,
      PROCEDURAL_ASSETS_SOURCE,
    ],
  },
  {
    id: "rhea",
    name: "Rhea",
    kind: "moon",
    parentId: "saturn",
    classification: "Natural Satellite",
    meanRadiusKm: 763.8,
    massKg: 2.3065e21,
    orbit: {
      semiMajorAxisKm: 527_108,
      eccentricity: 0.00126,
      inclinationDeg: 0.345,
      periodDays: 4.5182,
      epoch: "J2000",
    },
    appearance: {
      baseColor: "#c8ccd1",
      secondaryColor: "#8f959e",
      accentColor: "#e2e8f0",
      roughness: 0.82,
      initialAngleDeg: 160,
    },
    scientificProfile: {
      meanDensityGcm3: 1.236,
      surfaceGravityMs2: 0.264,
      atmosphereSummary: null,
      discovery: "Giovanni Domenico Cassini, 1672",
    },
    notableCharacteristics: [
      "Second-largest moon of Saturn, composed primarily of water ice and rock.",
    ],
    sources: [
      NASA_JPL_SATELLITE_DATA,
      SOLAR_SYSTEM_SCOPE_TEXTURES,
      PROCEDURAL_ASSETS_SOURCE,
    ],
  },
  {
    id: "titan",
    name: "Titan",
    kind: "moon",
    parentId: "saturn",
    classification: "Natural Satellite",
    meanRadiusKm: 2_574.73,
    massKg: 1.3452e23,
    orbit: {
      semiMajorAxisKm: 1_221_870,
      eccentricity: 0.0288,
      inclinationDeg: 0.3485,
      periodDays: 15.945,
      epoch: "J2000",
    },
    appearance: {
      baseColor: "#d9a45b",
      secondaryColor: "#a87735",
      accentColor: "#f0c987",
      roughness: 0.72,
      hasAtmosphere: true,
      atmosphereColor: "#eab308",
      initialAngleDeg: 240,
    },
    scientificProfile: {
      meanDensityGcm3: 1.88,
      surfaceGravityMs2: 1.352,
      atmosphereSummary: "Nitrogen (~97%), Methane (~2.7%), Hydrogen (~0.2%)",
      discovery: "Christiaan Huygens, 1655",
    },
    notableCharacteristics: [
      "Largest moon of Saturn and the only moon with a dense nitrogen-rich atmosphere and surface liquid lakes.",
    ],
    sources: [
      NASA_JPL_SATELLITE_DATA,
      SOLAR_SYSTEM_SCOPE_TEXTURES,
      PROCEDURAL_ASSETS_SOURCE,
    ],
  },
  {
    id: "iapetus",
    name: "Iapetus",
    kind: "moon",
    parentId: "saturn",
    classification: "Natural Satellite",
    meanRadiusKm: 734.5,
    massKg: 1.8056e21,
    orbit: {
      semiMajorAxisKm: 3_560_820,
      eccentricity: 0.0276,
      inclinationDeg: 15.47,
      periodDays: 79.3215,
      epoch: "J2000",
    },
    appearance: {
      baseColor: "#c9c4ba",
      secondaryColor: "#4a423b",
      accentColor: "#ebe7df",
      roughness: 0.86,
      initialAngleDeg: 320,
    },
    scientificProfile: {
      meanDensityGcm3: 1.088,
      surfaceGravityMs2: 0.223,
      atmosphereSummary: null,
      discovery: "Giovanni Domenico Cassini, 1671",
    },
    notableCharacteristics: [
      "Known for its stark two-tone albedo dichotomy and prominent equatorial ridge.",
    ],
    sources: [
      NASA_JPL_SATELLITE_DATA,
      SOLAR_SYSTEM_SCOPE_TEXTURES,
      PROCEDURAL_ASSETS_SOURCE,
    ],
  },

  // Uranus
  {
    id: "miranda",
    name: "Miranda",
    kind: "moon",
    parentId: "uranus",
    classification: "Natural Satellite",
    meanRadiusKm: 235.8,
    massKg: 6.4e19,
    orbit: {
      semiMajorAxisKm: 129_390,
      eccentricity: 0.0013,
      inclinationDeg: 4.232,
      periodDays: 1.4135,
      epoch: "J2000",
    },
    appearance: {
      baseColor: "#b8bec4",
      secondaryColor: "#7e858c",
      accentColor: "#dde2e7",
      roughness: 0.88,
      initialAngleDeg: 30,
    },
    scientificProfile: {
      meanDensityGcm3: 1.2,
      surfaceGravityMs2: 0.077,
      atmosphereSummary: null,
      discovery: "Gerard Kuiper, 1948",
    },
    notableCharacteristics: [
      "Smallest and innermost of Uranus's five major round moons, featuring dramatic fault canyons.",
    ],
    sources: [
      NASA_JPL_SATELLITE_DATA,
      SOLAR_SYSTEM_SCOPE_TEXTURES,
      PROCEDURAL_ASSETS_SOURCE,
    ],
  },
  {
    id: "ariel",
    name: "Ariel",
    kind: "moon",
    parentId: "uranus",
    classification: "Natural Satellite",
    meanRadiusKm: 578.9,
    massKg: 1.251e21,
    orbit: {
      semiMajorAxisKm: 191_020,
      eccentricity: 0.0012,
      inclinationDeg: 0.26,
      periodDays: 2.5204,
      epoch: "J2000",
    },
    appearance: {
      baseColor: "#c8cfd6",
      secondaryColor: "#8e97a1",
      accentColor: "#e6ebf0",
      roughness: 0.8,
      initialAngleDeg: 100,
    },
    scientificProfile: {
      meanDensityGcm3: 1.592,
      surfaceGravityMs2: 0.249,
      atmosphereSummary: null,
      discovery: "William Lassell, 1851",
    },
    notableCharacteristics: [
      "Brightest of Uranus's major moons with extensive rift valleys.",
    ],
    sources: [
      NASA_JPL_SATELLITE_DATA,
      SOLAR_SYSTEM_SCOPE_TEXTURES,
      PROCEDURAL_ASSETS_SOURCE,
    ],
  },
  {
    id: "umbriel",
    name: "Umbriel",
    kind: "moon",
    parentId: "uranus",
    classification: "Natural Satellite",
    meanRadiusKm: 584.7,
    massKg: 1.275e21,
    orbit: {
      semiMajorAxisKm: 266_300,
      eccentricity: 0.0039,
      inclinationDeg: 0.128,
      periodDays: 4.1442,
      epoch: "J2000",
    },
    appearance: {
      baseColor: "#787d84",
      secondaryColor: "#4f5359",
      accentColor: "#a2a8b0",
      roughness: 0.92,
      initialAngleDeg: 175,
    },
    scientificProfile: {
      meanDensityGcm3: 1.39,
      surfaceGravityMs2: 0.25,
      atmosphereSummary: null,
      discovery: "William Lassell, 1851",
    },
    notableCharacteristics: [
      "Darkest of the five major Uranian moons.",
    ],
    sources: [
      NASA_JPL_SATELLITE_DATA,
      SOLAR_SYSTEM_SCOPE_TEXTURES,
      PROCEDURAL_ASSETS_SOURCE,
    ],
  },
  {
    id: "titania",
    name: "Titania",
    kind: "moon",
    parentId: "uranus",
    classification: "Natural Satellite",
    meanRadiusKm: 788.4,
    massKg: 3.4e21,
    orbit: {
      semiMajorAxisKm: 435_910,
      eccentricity: 0.0011,
      inclinationDeg: 0.34,
      periodDays: 8.7062,
      epoch: "J2000",
    },
    appearance: {
      baseColor: "#b9b3ae",
      secondaryColor: "#827c78",
      accentColor: "#dcd7d2",
      roughness: 0.85,
      initialAngleDeg: 250,
    },
    scientificProfile: {
      meanDensityGcm3: 1.711,
      surfaceGravityMs2: 0.367,
      atmosphereSummary: null,
      discovery: "William Herschel, 1787",
    },
    notableCharacteristics: [
      "Largest moon of Uranus, composed of roughly equal parts ice and rock.",
    ],
    sources: [
      NASA_JPL_SATELLITE_DATA,
      SOLAR_SYSTEM_SCOPE_TEXTURES,
      PROCEDURAL_ASSETS_SOURCE,
    ],
  },
  {
    id: "oberon",
    name: "Oberon",
    kind: "moon",
    parentId: "uranus",
    classification: "Natural Satellite",
    meanRadiusKm: 761.4,
    massKg: 3.076e21,
    orbit: {
      semiMajorAxisKm: 583_520,
      eccentricity: 0.0014,
      inclinationDeg: 0.058,
      periodDays: 13.4632,
      epoch: "J2000",
    },
    appearance: {
      baseColor: "#a89d98",
      secondaryColor: "#716863",
      accentColor: "#cfc4be",
      roughness: 0.88,
      initialAngleDeg: 325,
    },
    scientificProfile: {
      meanDensityGcm3: 1.63,
      surfaceGravityMs2: 0.354,
      atmosphereSummary: null,
      discovery: "William Herschel, 1787",
    },
    notableCharacteristics: [
      "Outermost and second-largest of Uranus's major moons.",
    ],
    sources: [
      NASA_JPL_SATELLITE_DATA,
      SOLAR_SYSTEM_SCOPE_TEXTURES,
      PROCEDURAL_ASSETS_SOURCE,
    ],
  },

  // Neptune
  {
    id: "triton",
    name: "Triton",
    kind: "moon",
    parentId: "neptune",
    classification: "Natural Satellite",
    meanRadiusKm: 1_353.4,
    massKg: 2.139e22,
    orbit: {
      semiMajorAxisKm: 354_759,
      eccentricity: 0.000016,
      inclinationDeg: 156.885,
      periodDays: -5.8769,
      epoch: "J2000",
    },
    appearance: {
      baseColor: "#d9cbc4",
      secondaryColor: "#9c877f",
      accentColor: "#f2e8e3",
      roughness: 0.72,
      initialAngleDeg: 140,
    },
    scientificProfile: {
      meanDensityGcm3: 2.061,
      surfaceGravityMs2: 0.779,
      atmosphereSummary: "Trace nitrogen with methane",
      discovery: "William Lassell, 1846",
    },
    notableCharacteristics: [
      "Largest moon of Neptune; orbits in a retrograde path, indicating likely capture from the Kuiper Belt.",
    ],
    sources: [
      NASA_JPL_SATELLITE_DATA,
      SOLAR_SYSTEM_SCOPE_TEXTURES,
      PROCEDURAL_ASSETS_SOURCE,
    ],
  },
];

export function getMoonsByParentId(parentId: string): MoonData[] {
  return MOONS_DATA.filter((moon) => moon.parentId === parentId);
}
