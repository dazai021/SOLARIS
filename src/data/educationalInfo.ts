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
  moon: {
    thumbnailPath: "textures/2k_moon.jpg",
    introduction:
      "Earth's Moon is the fifth-largest natural satellite in the Solar System, stabilizing Earth's axial tilt and driving ocean tides.",
    averageTemperatureC: -23,
    temperatureNote: "Approximate mean; sunlit equator reaches ~127 °C and night drops to ~-173 °C",
    compositionAndAtmosphere:
      "Silicate crust and mantle around a small iron-rich core; surrounded by an ultra-thin exosphere.",
    knownMoons: { count: 0, referenceDate: KNOWN_MOONS_REFERENCE_DATE, source: KNOWN_MOONS_SOURCE, sourceUrl: KNOWN_MOONS_SOURCE_URL },
    funFact: "The Moon always shows nearly the same face to Earth because its rotation period matches its orbital period.",
    additionalSources: [NASA_SCIENCE_MOONS],
  },
  phobos: {
    thumbnailPath: "",
    introduction:
      "Phobos is the larger and closer of Mars's two small, irregularly shaped moons, heavily scarred by the Stickney impact crater.",
    averageTemperatureC: -40,
    temperatureNote: "Approximate mean surface temperature (ranges from ~-4 °C sunlit to ~-112 °C dark side)",
    compositionAndAtmosphere:
      "Carbonaceous chondrite-like porous rock and regolith; no atmosphere.",
    knownMoons: { count: 0, referenceDate: KNOWN_MOONS_REFERENCE_DATE, source: KNOWN_MOONS_SOURCE, sourceUrl: KNOWN_MOONS_SOURCE_URL },
    funFact: "Phobos orbits Mars faster than Mars rotates, rising in the west and setting in the east.",
    additionalSources: [NASA_SCIENCE_MOONS],
  },
  deimos: {
    thumbnailPath: "",
    introduction:
      "Deimos is the smaller and outermost of Mars's two moons, covered in a thick blanket of fine regolith that softens its craters.",
    averageTemperatureC: -40,
    temperatureNote: "Approximate mean surface temperature on airless regolith",
    compositionAndAtmosphere:
      "Carbon-rich rock and ice-poor regolith similar to C-type asteroids; no atmosphere.",
    knownMoons: { count: 0, referenceDate: KNOWN_MOONS_REFERENCE_DATE, source: KNOWN_MOONS_SOURCE, sourceUrl: KNOWN_MOONS_SOURCE_URL },
    funFact: "Deimos takes about 30.3 hours to orbit Mars, slightly longer than a Martian day.",
    additionalSources: [NASA_SCIENCE_MOONS],
  },
  io: {
    thumbnailPath: "",
    introduction:
      "Io is the innermost of Jupiter's four Galilean moons and the most volcanically active body in the Solar System.",
    averageTemperatureC: -143,
    temperatureNote: "Mean surface ~-143 °C outside active silicate lava calderas (~1,600 °C)",
    compositionAndAtmosphere:
      "Silicate rock and molten iron/iron-sulfide core with a sulfur-coated crust and tenuous sulfur dioxide atmosphere.",
    knownMoons: { count: 0, referenceDate: KNOWN_MOONS_REFERENCE_DATE, source: KNOWN_MOONS_SOURCE, sourceUrl: KNOWN_MOONS_SOURCE_URL },
    funFact: "Tidal flexing from Jupiter and neighboring moons powers hundreds of active volcanoes on Io.",
    additionalSources: [NASA_SCIENCE_MOONS],
  },
  europa: {
    thumbnailPath: "",
    introduction:
      "Europa is an icy Galilean moon of Jupiter with one of the smoothest surfaces in the Solar System, crisscrossed by reddish fractures.",
    averageTemperatureC: -160,
    temperatureNote: "Approximate mean surface ~-160 °C (equator) down to ~-220 °C at poles",
    compositionAndAtmosphere:
      "Water-ice shell over a global subsurface liquid ocean and silicate mantle; tenuous molecular oxygen exosphere.",
    knownMoons: { count: 0, referenceDate: KNOWN_MOONS_REFERENCE_DATE, source: KNOWN_MOONS_SOURCE, sourceUrl: KNOWN_MOONS_SOURCE_URL },
    funFact: "Beneath Europa's frozen crust lies a global salty ocean estimated to hold twice as much water as Earth's oceans.",
    additionalSources: [NASA_SCIENCE_MOONS],
  },
  ganymede: {
    thumbnailPath: "",
    introduction:
      "Ganymede is Jupiter's largest moon and the largest natural satellite in the Solar System, even larger than the planet Mercury.",
    averageTemperatureC: -163,
    temperatureNote: "Approximate mean surface ~-163 °C (daytime highs around -113 °C)",
    compositionAndAtmosphere:
      "Water-ice crust, subsurface ocean, silicate mantle, and molten iron core; tenuous oxygen exosphere.",
    knownMoons: { count: 0, referenceDate: KNOWN_MOONS_REFERENCE_DATE, source: KNOWN_MOONS_SOURCE, sourceUrl: KNOWN_MOONS_SOURCE_URL },
    funFact: "Ganymede is the only known moon in the Solar System to generate its own intrinsic magnetic field.",
    additionalSources: [NASA_SCIENCE_MOONS],
  },
  callisto: {
    thumbnailPath: "",
    introduction:
      "Callisto is the outermost Galilean moon of Jupiter, bearing one of the oldest and most heavily cratered icy surfaces known.",
    averageTemperatureC: -139,
    temperatureNote: "Approximate mean surface ~-139 °C",
    compositionAndAtmosphere:
      "Roughly equal mixture of water ice and rocky material; extremely thin carbon dioxide and oxygen exosphere.",
    knownMoons: { count: 0, referenceDate: KNOWN_MOONS_REFERENCE_DATE, source: KNOWN_MOONS_SOURCE, sourceUrl: KNOWN_MOONS_SOURCE_URL },
    funFact: "Callisto's ancient Valhalla basin is surrounded by concentric rings spanning nearly 3,800 kilometers.",
    additionalSources: [NASA_SCIENCE_MOONS],
  },
  titan: {
    thumbnailPath: "",
    introduction:
      "Titan is Saturn's largest moon and the only moon in the Solar System with a dense atmosphere and stable liquid lakes on its surface.",
    averageTemperatureC: -179,
    temperatureNote: "Surface temperature ~-179 °C (triple point of methane)",
    compositionAndAtmosphere:
      "Water-ice crust over a subsurface ocean; dense atmosphere of ~95% nitrogen and ~5% methane with orange hydrocarbon haze.",
    knownMoons: { count: 0, referenceDate: KNOWN_MOONS_REFERENCE_DATE, source: KNOWN_MOONS_SOURCE, sourceUrl: KNOWN_MOONS_SOURCE_URL },
    funFact: "Titan has rivers, rain, and seas made of liquid methane and ethane instead of water.",
    additionalSources: [NASA_SCIENCE_MOONS],
  },
  enceladus: {
    thumbnailPath: "",
    introduction:
      "Enceladus is a bright, geologically active moon of Saturn coated in fresh, clean water ice.",
    averageTemperatureC: -198,
    temperatureNote: "Mean surface ~-198 °C (warmer along south polar tiger-stripe fractures)",
    compositionAndAtmosphere:
      "Water-ice shell over a global subsurface ocean and rocky core; water-vapor plumes at the south pole.",
    knownMoons: { count: 0, referenceDate: KNOWN_MOONS_REFERENCE_DATE, source: KNOWN_MOONS_SOURCE, sourceUrl: KNOWN_MOONS_SOURCE_URL },
    funFact: "Geysers near Enceladus's south pole spray water ice and vapor into space, feeding Saturn's E ring.",
    additionalSources: [NASA_SCIENCE_MOONS],
  },
  rhea: {
    thumbnailPath: "",
    introduction:
      "Rhea is Saturn's second-largest moon, a cold, heavily cratered world with bright icy cliffside fractures.",
    averageTemperatureC: -174,
    temperatureNote: "Sunlit surface ~-174 °C; shaded surface drops below -200 °C",
    compositionAndAtmosphere:
      "Approximately 75% water ice and 25% rocky core; ultra-thin oxygen and carbon dioxide exosphere.",
    knownMoons: { count: 0, referenceDate: KNOWN_MOONS_REFERENCE_DATE, source: KNOWN_MOONS_SOURCE, sourceUrl: KNOWN_MOONS_SOURCE_URL },
    funFact: "Rhea's bright wispy terrain consists of tectonic ice cliffs hundreds of meters high.",
    additionalSources: [NASA_SCIENCE_MOONS],
  },
  iapetus: {
    thumbnailPath: "",
    introduction:
      "Iapetus is Saturn's third-largest moon, famous for its dramatic two-tone bright and dark hemispheres and equatorial mountain ridge.",
    averageTemperatureC: -143,
    temperatureNote: "Dark hemisphere warms to ~-143 °C; bright icy hemisphere stays near ~-173 °C",
    compositionAndAtmosphere:
      "Mostly water ice (~80%) with ~20% rock and dark carbon-rich surface lag; no significant atmosphere.",
    knownMoons: { count: 0, referenceDate: KNOWN_MOONS_REFERENCE_DATE, source: KNOWN_MOONS_SOURCE, sourceUrl: KNOWN_MOONS_SOURCE_URL },
    funFact: "A massive mountain ridge up to 20 km high runs along Iapetus's equator, giving it a walnut-like shape.",
    additionalSources: [NASA_SCIENCE_MOONS],
  },
  dione: {
    thumbnailPath: "",
    introduction:
      "Dione is a mid-sized icy moon of Saturn marked by bright tectonic ice cliffs along its trailing hemisphere.",
    averageTemperatureC: -186,
    temperatureNote: "Mean surface ~-186 °C",
    compositionAndAtmosphere:
      "Water ice over a dense silicate rock core; very tenuous molecular oxygen ion exosphere.",
    knownMoons: { count: 0, referenceDate: KNOWN_MOONS_REFERENCE_DATE, source: KNOWN_MOONS_SOURCE, sourceUrl: KNOWN_MOONS_SOURCE_URL },
    funFact: "Dione shares its orbit with two tiny co-orbital moons, Helene and Polydeuces, at its Lagrange points.",
    additionalSources: [NASA_SCIENCE_MOONS],
  },
  titania: {
    thumbnailPath: "",
    introduction:
      "Titania is the largest moon of Uranus, scarred by giant fault canyons and impact craters across an icy-rocky crust.",
    averageTemperatureC: -203,
    temperatureNote: "Approximate mean surface ~-203 °C",
    compositionAndAtmosphere:
      "Roughly equal parts water ice and rocky silicate material; trace seasonal carbon dioxide exosphere.",
    knownMoons: { count: 0, referenceDate: KNOWN_MOONS_REFERENCE_DATE, source: KNOWN_MOONS_SOURCE, sourceUrl: KNOWN_MOONS_SOURCE_URL },
    funFact: "Titania's Messina Chasmata fault canyon stretches roughly 1,500 km across its southern hemisphere.",
    additionalSources: [NASA_SCIENCE_MOONS],
  },
  oberon: {
    thumbnailPath: "",
    introduction:
      "Oberon is the outermost and second-largest major moon of Uranus, with ancient, dark-floored craters.",
    averageTemperatureC: -198,
    temperatureNote: "Approximate mean surface ~-198 °C",
    compositionAndAtmosphere:
      "Approximately half water ice and half rock; no confirmed atmosphere.",
    knownMoons: { count: 0, referenceDate: KNOWN_MOONS_REFERENCE_DATE, source: KNOWN_MOONS_SOURCE, sourceUrl: KNOWN_MOONS_SOURCE_URL },
    funFact: "Several of Oberon's largest craters have dark floors that may be ancient mixtures of ice and carbonaceous material.",
    additionalSources: [NASA_SCIENCE_MOONS],
  },
  umbriel: {
    thumbnailPath: "",
    introduction:
      "Umbriel is the darkest of Uranus's major moons, preserving a primitive, heavily cratered icy surface.",
    averageTemperatureC: -198,
    temperatureNote: "Approximate mean surface ~-198 °C",
    compositionAndAtmosphere:
      "Water ice and rocky silicate interior; no confirmed atmosphere.",
    knownMoons: { count: 0, referenceDate: KNOWN_MOONS_REFERENCE_DATE, source: KNOWN_MOONS_SOURCE, sourceUrl: KNOWN_MOONS_SOURCE_URL },
    funFact: "Umbriel reflects less than half as much sunlight as Ariel, yet features a mysterious bright ring inside Wunda crater.",
    additionalSources: [NASA_SCIENCE_MOONS],
  },
  ariel: {
    thumbnailPath: "",
    introduction:
      "Ariel is the brightest and fourth-largest moon of Uranus, reshaped by extensive fault valleys and smooth icy plains.",
    averageTemperatureC: -213,
    temperatureNote: "Approximate mean surface ~-213 °C",
    compositionAndAtmosphere:
      "Roughly 50% water ice and 50% silicate rock; trace carbon dioxide detected on the surface.",
    knownMoons: { count: 0, referenceDate: KNOWN_MOONS_REFERENCE_DATE, source: KNOWN_MOONS_SOURCE, sourceUrl: KNOWN_MOONS_SOURCE_URL },
    funFact: "Ariel has the youngest-looking surface among Uranus's five major moons, with fewer large craters and wide graben canyons.",
    additionalSources: [NASA_SCIENCE_MOONS],
  },
  miranda: {
    thumbnailPath: "",
    introduction:
      "Miranda is the smallest and innermost of Uranus's five rounded moons, displaying one of the most extreme, patchwork terrains in the Solar System.",
    averageTemperatureC: -187,
    temperatureNote: "Approximate mean surface ~-187 °C",
    compositionAndAtmosphere:
      "Water ice (~60%) mixed with silicate rock and organic compounds; no atmosphere.",
    knownMoons: { count: 0, referenceDate: KNOWN_MOONS_REFERENCE_DATE, source: KNOWN_MOONS_SOURCE, sourceUrl: KNOWN_MOONS_SOURCE_URL },
    funFact: "Miranda's Verona Rupes is the tallest known cliff in the Solar System, towering roughly 20 kilometers high.",
    additionalSources: [NASA_SCIENCE_MOONS],
  },
  triton: {
    thumbnailPath: "",
    introduction:
      "Triton is Neptune's largest moon and the only large moon in the Solar System with a retrograde orbit, likely a captured Kuiper Belt object.",
    averageTemperatureC: -235,
    temperatureNote: "Surface ~-235 °C (38 K), one of the coldest measured surfaces in the Solar System",
    compositionAndAtmosphere:
      "Nitrogen- and water-ice crust over a rocky core; thin nitrogen atmosphere with trace methane and active nitrogen geysers.",
    knownMoons: { count: 0, referenceDate: KNOWN_MOONS_REFERENCE_DATE, source: KNOWN_MOONS_SOURCE, sourceUrl: KNOWN_MOONS_SOURCE_URL },
    funFact: "Triton orbits Neptune backward (retrograde) and erupts nitrogen-gas geysers across its frozen nitrogen plains.",
    additionalSources: [NASA_SCIENCE_MOONS],
  },
};
