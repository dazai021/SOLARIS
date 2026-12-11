import type { DataSource } from "../types/celestial";
import {
  NASA_JPL_PHYS_PAR,
  NASA_SCIENCE_MOONS,
  NASA_SCIENCE_PLANETS,
  NASA_SCIENCE_SUN,
} from "./sources/sources.ts";

export interface KnownMoonCountInfo {
  /** Total known astronomical moons (distinct from moons rendered in SOLARIS). */
  count: number;
  /** Reference date for the confirmed moon count. */
  referenceDate: string;
  /** Source label for the moon count. */
  source: string;
  /** Reference URL for the moon count. */
  sourceUrl: string;
}

export interface SolarSpecificMetrics {
  age: string;
  surfaceTemperatureC: number;
  coreTemperatureC: number;
  composition: string;
  rotationDetail: string;
}

export interface EducationalBodyProfile {
  /** Relative path under public/ for the high-resolution preview thumbnail. */
  thumbnailPath: string;
  /** Short scientific introduction displayed beneath the object title. */
  introduction: string;
  /** Average temperature in degrees Celsius (1-bar level for gas/ice giants). */
  averageTemperatureC: number | null;
  /** Optional context on temperature range or measurement level. */
  temperatureNote: string | null;
  /** Detailed composition and atmospheric structure summary. */
  compositionAndAtmosphere: string;
  /** Known astronomical moon count metadata. */
  knownMoons: KnownMoonCountInfo;
  /** Solar-specific fields replacing orbital parameters for the Sun. */
  solarMetrics?: SolarSpecificMetrics;
  /** Dedicated fun fact displayed at the bottom of the information panel. */
  funFact: string;
  /** Additional NASA/JPL educational sources. */
  additionalSources: DataSource[];
}

export const KNOWN_MOONS_REFERENCE_DATE = "2026-12-12";
export const KNOWN_MOONS_SOURCE = "NASA JPL Solar System Dynamics (IAU-recognized)";
export const KNOWN_MOONS_SOURCE_URL = "https://ssd.jpl.nasa.gov/sats/discovery.html";

/**
 * Known astronomical moon counts for the Sun and all eight planets.
 * Update counts and `KNOWN_MOONS_REFERENCE_DATE` here as new moons are confirmed.
 */
export const KNOWN_MOON_COUNTS: Record<string, KnownMoonCountInfo> = {
  sun: {
    count: 0,
    referenceDate: KNOWN_MOONS_REFERENCE_DATE,
    source: KNOWN_MOONS_SOURCE,
    sourceUrl: KNOWN_MOONS_SOURCE_URL,
  },
  mercury: {
    count: 0,
    referenceDate: KNOWN_MOONS_REFERENCE_DATE,
    source: KNOWN_MOONS_SOURCE,
    sourceUrl: KNOWN_MOONS_SOURCE_URL,
  },
  venus: {
    count: 0,
    referenceDate: KNOWN_MOONS_REFERENCE_DATE,
    source: KNOWN_MOONS_SOURCE,
    sourceUrl: KNOWN_MOONS_SOURCE_URL,
  },
  earth: {
    count: 1,
    referenceDate: KNOWN_MOONS_REFERENCE_DATE,
    source: KNOWN_MOONS_SOURCE,
    sourceUrl: KNOWN_MOONS_SOURCE_URL,
  },
  mars: {
    count: 2,
    referenceDate: KNOWN_MOONS_REFERENCE_DATE,
    source: KNOWN_MOONS_SOURCE,
    sourceUrl: KNOWN_MOONS_SOURCE_URL,
  },
  jupiter: {
    count: 115,
    referenceDate: KNOWN_MOONS_REFERENCE_DATE,
    source: KNOWN_MOONS_SOURCE,
    sourceUrl: KNOWN_MOONS_SOURCE_URL,
  },
  saturn: {
    count: 293,
    referenceDate: KNOWN_MOONS_REFERENCE_DATE,
    source: KNOWN_MOONS_SOURCE,
    sourceUrl: KNOWN_MOONS_SOURCE_URL,
  },
  uranus: {
    count: 29,
    referenceDate: KNOWN_MOONS_REFERENCE_DATE,
    source: KNOWN_MOONS_SOURCE,
    sourceUrl: KNOWN_MOONS_SOURCE_URL,
  },
  neptune: {
    count: 16,
    referenceDate: KNOWN_MOONS_REFERENCE_DATE,
    source: KNOWN_MOONS_SOURCE,
    sourceUrl: KNOWN_MOONS_SOURCE_URL,
  },
};

export const EDUCATIONAL_PROFILES: Record<string, EducationalBodyProfile> = {
  sun: {
    thumbnailPath: "textures/2k_sun.jpg",
    introduction:
      "The Sun is a yellow dwarf (G2V) main-sequence star at the center of the Solar System whose gravitational pull binds all planets, moons, asteroids, and comets in orbit.",
    averageTemperatureC: 5500,
    temperatureNote: "Photosphere (~5,500 °C); core reaches ~15,000,000 °C",
    compositionAndAtmosphere:
      "Plasma composed of ~73.4% hydrogen, ~25.0% helium, and ~1.6% heavier elements (oxygen, carbon, neon, iron), structured into photosphere, chromosphere, and corona.",
    knownMoons: KNOWN_MOON_COUNTS.sun,
    solarMetrics: {
      age: "~4.6 billion years",
      surfaceTemperatureC: 5500,
      coreTemperatureC: 15000000,
      composition: "Hydrogen (~73.4%), Helium (~25.0%), heavier elements (~1.6%)",
      rotationDetail: "~25.05 days at equator (~609.12 h); ~34.4 days near poles",
    },
    funFact: "The Sun contains approximately 99.8% of the total mass of the Solar System.",
    additionalSources: [NASA_SCIENCE_SUN, NASA_SCIENCE_MOONS],
  },
  mercury: {
    thumbnailPath: "textures/2k_mercury.jpg",
    introduction:
      "Mercury is the smallest and innermost planet in the Solar System, a dense rocky world scarred by ancient impact craters and extreme day-to-night temperature swings.",
    averageTemperatureC: 167,
    temperatureNote: "Mean ~167 °C; surface ranges from -173 °C (night) to 427 °C (day)",
    compositionAndAtmosphere:
      "Large iron-rich metallic core (~85% of radius) beneath a silicate crust; surrounded by an ultra-thin exosphere of oxygen, sodium, hydrogen, helium, and potassium.",
    knownMoons: KNOWN_MOON_COUNTS.mercury,
    funFact: "One solar day on Mercury lasts longer than its year.",
    additionalSources: [NASA_SCIENCE_PLANETS, NASA_JPL_PHYS_PAR, NASA_SCIENCE_MOONS],
  },
  venus: {
    thumbnailPath: "textures/2k_venus_atmosphere.jpg",
    introduction:
      "Venus is Earth's closest planetary neighbor in size and mass, shrouded in thick sulfuric acid clouds above a scorching volcanic landscape driven by a runaway greenhouse effect.",
    averageTemperatureC: 464,
    temperatureNote: "Mean surface ~464 °C (hottest planet in the Solar System)",
    compositionAndAtmosphere:
      "Silicate mantle and iron core; crushing atmosphere of ~96.5% carbon dioxide and ~3.5% nitrogen with dense sulfuric acid cloud decks.",
    knownMoons: KNOWN_MOON_COUNTS.venus,
    funFact: "Venus rotates in the opposite direction to most planets.",
    additionalSources: [NASA_SCIENCE_PLANETS, NASA_JPL_PHYS_PAR, NASA_SCIENCE_MOONS],
  },
  earth: {
    thumbnailPath: "textures/2k_earth_daymap.jpg",
    introduction:
      "Earth is the largest terrestrial planet and the third from the Sun, featuring liquid surface oceans, active plate tectonics, and a protective magnetosphere.",
    averageTemperatureC: 15,
    temperatureNote: "Global mean ~15 °C (surface extremes roughly -89 °C to 56 °C)",
    compositionAndAtmosphere:
      "Iron-nickel core, silicate mantle and crust (~71% water-covered); breathable atmosphere of ~78% nitrogen, ~21% oxygen, ~0.9% argon, and trace gases.",
    knownMoons: KNOWN_MOON_COUNTS.earth,
    funFact: "Earth is the only known world with life.",
    additionalSources: [NASA_SCIENCE_PLANETS, NASA_JPL_PHYS_PAR, NASA_SCIENCE_MOONS],
  },
  mars: {
    thumbnailPath: "textures/2k_mars.jpg",
    introduction:
      "Mars is a cold desert world with iron-oxide-rich soil, polar water- and carbon-dioxide-ice caps, ancient river valleys, and the tallest shield volcanoes in the Solar System.",
    averageTemperatureC: -65,
    temperatureNote: "Mean ~-65 °C (ranges from ~-140 °C at poles to ~20 °C at equator)",
    compositionAndAtmosphere:
      "Rocky basaltic crust and iron-sulfide core; thin atmosphere of ~95.3% carbon dioxide, ~2.6% nitrogen, and ~1.9% argon.",
    knownMoons: KNOWN_MOON_COUNTS.mars,
    funFact: "Olympus Mons on Mars is the largest known volcano in the Solar System.",
    additionalSources: [NASA_SCIENCE_PLANETS, NASA_JPL_PHYS_PAR, NASA_SCIENCE_MOONS],
  },
  jupiter: {
    thumbnailPath: "textures/2k_jupiter.jpg",
    introduction:
      "Jupiter is the largest planet in the Solar System—more than twice as massive as all other planets combined—distinguished by turbulent cloud belts and centuries-old anticyclonic storms.",
    averageTemperatureC: -110,
    temperatureNote: "Cloud-top mean ~-110 °C (at 1-bar atmospheric pressure level)",
    compositionAndAtmosphere:
      "Primarily hydrogen (~90%) and helium (~10%) surrounding a deep metallic-hydrogen mantle and dense core, with ammonia and ammonium hydrosulfide cloud bands.",
    knownMoons: KNOWN_MOON_COUNTS.jupiter,
    funFact: "Jupiter's Great Red Spot is a gigantic, long-lasting storm.",
    additionalSources: [NASA_SCIENCE_PLANETS, NASA_JPL_PHYS_PAR, NASA_SCIENCE_MOONS],
  },
  saturn: {
    thumbnailPath: "textures/2k_saturn.jpg",
    introduction:
      "Saturn is a gas giant famed for its expansive, bright ring system of water ice and rocky debris, orbiting with a rapid rotation that noticeably flattens its poles.",
    averageTemperatureC: -140,
    temperatureNote: "Cloud-top mean ~-140 °C (at 1-bar atmospheric pressure level)",
    compositionAndAtmosphere:
      "Mostly hydrogen (~96%) and helium (~3%) over a liquid metallic-hydrogen layer and rocky/icy core, with subtle golden ammonia cloud bands.",
    knownMoons: KNOWN_MOON_COUNTS.saturn,
    funFact: "Saturn's average density is lower than water's.",
    additionalSources: [NASA_SCIENCE_PLANETS, NASA_JPL_PHYS_PAR, NASA_SCIENCE_MOONS],
  },
  uranus: {
    thumbnailPath: "textures/2k_uranus.jpg",
    introduction:
      "Uranus is an ice giant with a pale cyan hue caused by atmospheric methane, distinguished by an extreme 97.8° axial tilt that causes it to roll along its orbital path.",
    averageTemperatureC: -195,
    temperatureNote: "Cloud-top mean ~-195 °C (minimum ~-224 °C, coldest planetary atmosphere)",
    compositionAndAtmosphere:
      "Mantle of dense water, ammonia, and methane ices beneath an atmosphere of ~83% hydrogen, ~15% helium, and ~2.3% methane.",
    knownMoons: KNOWN_MOON_COUNTS.uranus,
    funFact: "Uranus rotates almost on its side.",
    additionalSources: [NASA_SCIENCE_PLANETS, NASA_JPL_PHYS_PAR, NASA_SCIENCE_MOONS],
  },
  neptune: {
    thumbnailPath: "textures/2k_neptune.jpg",
    introduction:
      "Neptune is the outermost major planet in the Solar System, a dark, cold, and supersonically windy ice giant discovered through mathematical prediction before it was telescopically observed.",
    averageTemperatureC: -200,
    temperatureNote: "Cloud-top mean ~-200 °C (at 1-bar atmospheric pressure level)",
    compositionAndAtmosphere:
      "Supercritical water, ammonia, and methane ice mantle beneath a dynamic atmosphere of ~80% hydrogen, ~19% helium, and ~1.5% methane.",
    knownMoons: KNOWN_MOON_COUNTS.neptune,
    funFact: "Neptune has extremely fast winds.",
    additionalSources: [NASA_SCIENCE_PLANETS, NASA_JPL_PHYS_PAR, NASA_SCIENCE_MOONS],
  },
};
