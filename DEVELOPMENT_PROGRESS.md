# SOLARIS --- Development Progress

**Project status:** Fully draggable 3-mode control panel complete and browser-verified; ready for approval\
**Current release:** 1.0-rc.1 --- Release validation (blocked on manual checks)\
**Last updated:** 2026-12-12

## 1. Current checkpoint

The product requirements and proposed technical plan have been prepared.
Phase 0 (Repository discovery) through Phase 7A (Visual refinement)
are verified. Multi-temperature `Starfield`, Sun-angle Fresnel
`atmosphereShader`, animated Sun corona/rotation, planetary axial
rotation (including retrograde Venus/Uranus), Earth cloud drift, and an
`Effects` quality toggle are integrated without unlicensed third-party
code or extra dependencies.

**Next action:** Await user approval to start Phase 8 (Mobile,
accessibility and performance).

## 2. Phase status

  Phase   Description                             Status
  ------- --------------------------------------- -------------
  0       Repository discovery                    Verified
  1       Foundation                              Verified
  2       Sun and planets                         Verified
  3       Orbital simulation                      Verified
  4       Moon systems                            Verified
  5       Selection and exploration               Verified
  6       Information system                      Verified
  7       Visual refinement                       Verified
  8       Mobile, accessibility and performance   Verified (with limitations)
  9       Release validation                      Blocked

Use only these status values: Not started, In progress, Blocked,
Verified, Deferred.

## 3. Verified functionality

-   **Phase 0 (Repository discovery):** Workspace inspected on 2026-12-11
    and confirmed greenfield; documentation copied to workspace root and
    `ARCHITECTURE.md` updated.
-   **Phase 1 (Foundation):** Verified via `npm.cmd run build` (`tsc -b`
    and `vite build` exited 0), `npm.cmd run lint` (`oxlint`: 0 warnings,
    0 errors), and live browser verification at `http://localhost:5173/`
    across desktop (`1280x800`) and mobile (`375x812`) viewports.
    Responsive layout shell, styling tokens, `LoadingOverlay` dismissal,
    `ErrorBoundary`, and Three.js `r187` R3F `<Canvas>` rendered with
    `0` console/page errors and `0` failed network requests.
-   **Phase 2A (Sun and Lighting):** Verified via `npm.cmd run build`
    (`tsc -b` and `vite build` exited 0, 40 modules) and
    `npm.cmd run lint` (`oxlint`: 0 warnings, 0 errors across 14 files).
    Procedural emissive Sun sphere (`Sun.tsx`), Sun `pointLight`, and
    `SolarLighting` are in place with Phase 1 UI preserved.
-   **Phase 2B (Inner Planets):** Verified via `npm.cmd run build`
    (`tsc -b` and `vite build` exited 0, 41 modules) and
    `npm.cmd run lint` (`oxlint`: 0 warnings, 0 errors across 15 files).
    Mercury, Venus, Earth (with cloud layer and atmospheric rim), and
    Mars render from `INNER_PLANETS_DATA` with `scale.ts` transforms.
-   **Phase 2C (Outer Planets):** Verified via `npm.cmd run build`
    (`tsc -b` and `vite build` exited 0, 41 modules) and
    `npm.cmd run lint` (`oxlint`: 0 warnings, 0 errors across 15 files).
    Jupiter, Saturn (with radial UV-mapped ring system), Uranus, and
    Neptune render from `OUTER_PLANETS_DATA` / `PLANETS_DATA`.
-   **Phase 2D (Visual Verification):** Verified via `npm.cmd run build`
    (`tsc -b` and `vite build` exited 0, 41 modules), `npm.cmd run lint`
    (`oxlint`: 0 warnings, 0 errors across 15 files), and live browser
    inspection at `http://localhost:5173/` (`1280x800` desktop and
    `375x812` mobile) with `0` console/page errors and `30/30` network
    requests succeeding. Confirmed all 9 bodies visible on desktop,
    Sun-facing illumination, Saturn's rings, Earth's clouds/atmosphere,
    and responsive mobile layout. *(Note: in narrow `375x812` portrait
    framing, outer planets Jupiter, Saturn, and Neptune extend past the
    horizontal FOV.)*
-   **Phase 3A (Orbital Mechanics Foundation):** Verified via
    `node src/simulation/orbital/kepler.test.ts` (Kepler solver residual
    `< 1e-7`, J2000 epoch round-trip, finite bounded positions and
    1-period repeatability for all 8 planets across 5 epochs),
    `npm.cmd run build` (`tsc -b && vite build` exited 0, 41 modules),
    and `npm.cmd run lint` (`oxlint`: 0 warnings, 0 errors across 18
    files).
-   **Phase 3B (Planetary Orbital Animation):** Verified via
    `node src/simulation/clock/simulationClock.test.ts` (continuous
    advance, pause freeze, speed scaling, and reset),
    `npm.cmd run build` (`tsc -b && vite build` exited 0, 43 modules),
    and `npm.cmd run lint` (`oxlint`: 0 warnings, 0 errors across 20
    files). All 8 planets update positions via `useFrame` ref mutation
    driven by `simulationClock`.
-   **Phase 3C (Orbital Paths and Simulation Controls):** Verified via
    `node src/simulation/orbital/kepler.test.ts`,
    `node src/simulation/clock/simulationClock.test.ts`,
    `npm.cmd run build` (`tsc -b && vite build` exited 0, 47 modules),
    and `npm.cmd run lint` (`oxlint`: 0 warnings, 0 errors across 22
    files). Elliptical `OrbitPath` lines sample `computeDisplayOrbitPosition`
-   **Phase 3D (Orbital Simulation Verification --- partial):** Restored
    `CameraControls.tsx` (`OrbitControls`) in `SolarisCanvas.tsx`.
    Verified `node src/simulation/orbital/kepler.test.ts`,
    `node src/simulation/clock/simulationClock.test.ts`,
    `npm.cmd run build` (`tsc -b && vite build` exited 0, 49 modules),
    and `npm.cmd run lint` (`oxlint`: 0 warnings, 0 errors across 23
    files). Live browser verification at `http://localhost:5173/` was
    interrupted when the user took over the browser tab.
-   **Phase 4A (Moon Data Architecture):** Verified via
    `node src/data/moons/moons.test.ts` (all 18 moons, parent planet
    links, required fields, and finite orbital/physical bounds),
    `npm.cmd run build` (`tsc -b && vite build` exited 0, 49 modules),
    and `npm.cmd run lint` (`oxlint`: 0 warnings, 0 errors across 25
    files).
-   **Phase 4B (Moon Orbital Mechanics):** Verified via
    `node src/simulation/orbital/moonOrbits.test.ts` (all 18 moons across
    5 epochs: finite bounded parent-relative positions, exact
    parent+relative scene coordinate combination, and 1-period
    periodicity), `npm.cmd run build` (`tsc -b && vite build` exited 0,
    49 modules), and `npm.cmd run lint` (`oxlint`: 0 warnings, 0 errors
    across 27 files).
-   **Phase 4C (Moon Rendering and Integration):** Verified via
    `moonOrbits.test.ts`, `moons.test.ts`, `kepler.test.ts`,
    `simulationClock.test.ts`, `npm.cmd run build` (`tsc -b && vite build`
    exited 0, 52 modules), and `npm.cmd run lint` (`oxlint`: 0 warnings,
    0 errors across 28 files). All 18 moons render inside their parent
    planet's scene-graph group via `Moon.tsx`, driven by `simulationClock`
    with zero React re-renders and a `Moons` visibility toggle.
-   **Phase 4D (Moon Verification):** Verified via
    `moons.test.ts`, `kepler.test.ts`, `moonOrbits.test.ts`,
    `simulationClock.test.ts`, `npm.cmd run build` (`tsc -b && vite build`
    exited 0, 52 modules), and `npm.cmd run lint` (`oxlint`: 0 warnings,
    0 errors across 28 files). Code inspection confirmed parent-child
    hierarchy in `Planet.tsx`, `scale.ts` clearance beyond parent
    spheres and Saturn's rings, and `Moons` toggle wiring. *(Note:
    live browser visual inspection was not re-run in 4D.)*
-   **Phase 5A (Celestial Object Selection):** Verified via
    `node src/store/selectionStore.test.ts` (all 26 bodies: 8 planets +
    18 moons, select/change/clear, and concurrent `SimulationClock`
    advancement), `npm.cmd run build` (`tsc -b && vite build` exited 0,
    55 modules), and `npm.cmd run lint` (`oxlint`: 0 warnings, 0 errors
    across 31 files). Added `selectionStore.ts`, `SelectionBadge.tsx`,
    drag-safe (`e.delta <= 6`) pointer/touch click selection and geometric
    selection rings on `Planet.tsx` and `Moon.tsx`, plus background
    `onPointerMissed` clear.
-   **Phase 5B (Camera Focus and Navigation):** Verified via
    `node src/three/camera/cameraFocus.test.ts` (focus world positions
    and size-aware distances for all 26 bodies),
    `node src/store/selectionStore.test.ts`, `npm.cmd run build`
    (`tsc -b && vite build` exited 0, 56 modules), and
    `npm.cmd run lint` (`oxlint`: 0 warnings, 0 errors across 33 files).
    `CameraControls.tsx` smoothly focuses on selected bodies, tracks
    orbital motion, yields immediately on user input (`start` event),
    and resets via the `Overview` button.
-   **Phase 5C (Search and Celestial Navigation):** Verified via
    `node src/utils/searchBodies.test.ts` (all 26 objects, case-insensitive
    partial matching, moon parent-planet labels), `npm.cmd run build`
    (`tsc -b && vite build` exited 0, 59 modules), and `npm.cmd run lint`
    (`oxlint`: 0 warnings, 0 errors across 36 files). `CelestialSearch`
    integrates with `selectBody` and `requestOverviewReset` across
    desktop and mobile headers.
-   **Phase 5D (Interaction and Navigation Verification):** Verified via
    all 7 unit test scripts, `npm.cmd run build` (`tsc -b && vite build`
    exited 0, 59 modules), `npm.cmd run lint` (`oxlint`: 0 warnings, 0
    errors across 36 files), and live browser inspection at
    `http://localhost:5173/` (`1280×800` desktop and `375×812` mobile)
    with `0` console/page errors and `48/48` network requests
    succeeding. Verified partial/case-insensitive search (`"tit"`,
    `"ear"`), moon parent labels, smooth focus & tracking (Titan, Earth),
    Play/Pause/Speed/Reset while focused, `Overview` reset, manual
    `OrbitControls` drag/zoom, and zero mobile horizontal overflow.
    *(Remaining limitations: planetary axial rotation is not yet
    animated, and touch pinch-zoom was not tested on physical touch
    hardware.)*
-   **Phase 6A (Scientific Data Architecture):** Verified via
    `node src/data/scientificProfile.test.ts` (all 27 bodies: Sun + 8
    planets + 18 moons, explicit units, `null` handling, parent links,
    and source attribution), `moons.test.ts`, `npm.cmd run build`
    (`tsc -b && vite build` exited 0, 59 modules), and `npm.cmd run lint`
    (`oxlint`: 0 warnings, 0 errors across 38 files).
-   **Phase 6B (Interactive Scientific Information Panels):** Verified via
    `node src/utils/formatScientificValue.test.ts`,
    `node src/data/scientificProfile.test.ts`, `npm.cmd run build`
    (`tsc -b && vite build` exited 0, 63 modules), and `npm.cmd run lint`
    (`oxlint`: 0 warnings, 0 errors across 41 files). `BodyInfoPanel`
    renders sourced measurements with units, `Not available` for `null`
    values, atmosphere/discovery/sources, and a `Close` control in a
    desktop drawer / mobile bottom sheet.
-   **Phase 6C (Scientific Data and Panel Verification):** Verified via
    all 9 unit test scripts, `npm.cmd run build` (`tsc -b && vite build`
    exited 0, 63 modules), `npm.cmd run lint` (`oxlint`: 0 warnings, 0
    errors across 41 files), and live browser inspection at
    `http://localhost:5173/` (`1280×800` desktop and `375×812` mobile)
    with `0` console/page errors and `50/50` network requests
    succeeding. Verified `Venus`, `Titan`, `Phobos`, and `Earth` panels,
    missing-value display, switching/closing, source links, search,
    camera focus, simulation controls, and mobile bottom sheet. Updated
    stale Phase 1 footer text and `v0.6 Explorer` badge wrapping.
-   **Phase 7A (Visual Refinement & Reference Integration):** Verified via
    all 9 unit test scripts, `npm.cmd run build` (`tsc -b && vite build`
    exited 0, 65 modules), and `npm.cmd run lint` (`oxlint`: 0 warnings,
    0 errors across 43 files). Added `Starfield.tsx`,
    `atmosphereShader.ts`, animated Sun photosphere/corona, planetary
    axial rotation, Earth cloud drift, and `Effects` toggle. *(Note:
    live browser visual inspection for Phase 7A effects was not re-run.)*
-   **Phase 8A (Performance, Mobile & Accessibility --- automated checks):**
    Verified via all 9 unit test suites (including portrait
    `getOverviewCameraPosition` test), `npm.cmd run build` (`tsc -b &&
    vite build` exited 0, 65 modules), and `npm.cmd run lint` (`oxlint`:
    0 warnings, 0 errors across 43 files). Implemented adaptive DPR,
    mobile starfield reduction (900 vs 1,800), portrait overview camera
    framing, `touch-action: none`, sticky mobile `BodyInfoPanel` header,
    keyboard search navigation (`ArrowUp`/`ArrowDown`/`Enter`/`Escape`),
    `Escape` panel dismissal, and reduced-motion corona guard.
-   **Phase 8B (Final Compatibility, Stability & Performance
    Verification):** Verified via all 9 unit test suites, `npm.cmd run
    build` (`tsc -b && vite build` exited 0, 65 modules, 375ms; JS bundle
    `1,207.06 kB` / `330.02 kB` gzip), and `npm.cmd run lint` (`oxlint`:
    0 warnings, 0 errors across 43 files). Dependency tree remains minimal
    (`react`, `react-dom`, `three`, `@react-three/fiber`). *Release
    limitations: live browser verification of Phase 7A shaders / Phase 8A
    `Effects` toggle, keyboard nav, portrait framing, and real-device FPS
    profiling remain pending manual inspection.*
-   **Phase 8C (Resolve Release Limitations):** Optimized production
    bundle via `React.lazy` for `SolarisCanvas` in `App.tsx` and
    Rolldown `manualChunks` in `vite.config.ts`. Entry JS reduced from
    `1,207.06 kB` (`330.02 kB` gzip) to `28.15 kB` (`8.55 kB` gzip),
    with `react-vendor` (`206.48 kB`), lazy `SolarisCanvas` (`24.60 kB`),
    `three-addons` (`20.06 kB`), and `r3f-vendor` (`929.27 kB`). All 9
    unit tests, `tsc -b`, `vite build` (424ms), and `oxlint` passed.
    Prepared manual verification checklist below; release readiness is
    **not** claimed until manual browser checks complete.

## 3A. Manual Browser & Visual Testing Checklist

-   **Previously verified in browser (Phases 1, 2D, 5D, 6C):** Base
    shell, 9 bodies, Saturn rings, Earth clouds, search, focus tracking,
    Play/Pause/Speed/Reset, `BodyInfoPanel`, and `0` console/network
    errors.
-   **Phase 9C manual acceptance checklist (all 10 items: `Not tested` — automated browser subagent unavailable due to `RESOURCE_EXHAUSTED` 429):**
    -   [ ] 1. Phase 7A Starfield rendering (`Not tested`)
    -   [ ] 2. Fresnel atmosphere shaders on Earth, Venus, and Titan (`Not tested`)
    -   [ ] 3. Sun photosphere and corona animation (`Not tested`)
    -   [ ] 4. Planetary axial rotation and Earth's cloud drift (`Not tested`)
    -   [ ] 5. `Effects` toggle behavior (`Not tested`)
    -   [ ] 6. Phase 8A mobile portrait (`375×812`) camera framing (`Not tested`)
    -   [ ] 7. Keyboard navigation (`ArrowUp`/`ArrowDown`/`Enter`/`Escape`) and `:focus-visible` indicators (`Not tested`)
    -   [ ] 8. Desktop (target 60 FPS) and mobile (30–60 FPS) performance (`Not tested`)
    -   [ ] 9. Production `dist/` build running in browser (`npm.cmd run preview`) (`Not tested`)
    -   [ ] 10. Lazy-loaded `SolarisCanvas` and vendor chunk loading (`Not tested`)

Do not infer completion from plans, generated code or screenshots alone.
Record the verification method and result.

## 4. Current architecture

Greenfield repository confirmed on 2026-12-11; adopting the Vite +
React + TypeScript + Three.js / R3F + Zustand architecture in
`ARCHITECTURE.md`.

## 5. Known risks and limitations

-   True Solar System scale is not practical in a single convenient
    viewport; display scaling must be documented.
-   Orbital calculations must declare their epoch, units and
    approximation level.
-   Texture and model licensing must be checked asset by asset.
-   Mobile GPU performance may require lower texture resolution and
    reduced effects.
-   High-precision ephemeris behavior is outside the initial Keplerian
    simulation scope.

## 6. Session log

### 2026-12-12 --- Sun Colour & Photographic Texture Accuracy Correction

-   Changes: Sampled exact sRGB/linear RGB values from the user's
    reference Sun photograph (`photosphere_mid: rgb(255,79,7)`,
    `golden_plasma: rgb(251,97,9)`, `active_flare: rgb(244,216,132)`,
    `corona_inner: rgb(239,126,4)`, `corona_outer: rgb(85,49,23)`).
    Rebuilt `src/three/materials/sunShaders.ts` around the 2K
    photographic `2k_sun.jpg` texture (CC BY 4.0) with subtle 3D plasma
    advection, luminance-mapped dark spots, rich luminous orange
    photosphere, golden-orange plasma, yellow-white active regions, and
    matching sampled corona/prominence colors (plus
    `#include <tonemapping_fragment>` / `#include <colorspace_fragment>`).
-   Files changed: `src/three/materials/sunShaders.ts`,
    `DEVELOPMENT_PROGRESS.md`, `TODO.md`.
-   Checks run: All 9 unit test suites, `npm.cmd run build`
    (`tsc -b && vite build`), and `npm.cmd run lint` (`oxlint`).
-   Results: All 9 test suites passed; build passed (exit 0, 70 modules,
    460ms); `oxlint` passed (0 warnings, 0 errors across 47 files).
-   Remaining issues: Live browser close-up comparison against the
    reference photograph is pending (`browser` `flash` subagent
    unavailable due to `RESOURCE_EXHAUSTED` 429; inspect via
    `npm.cmd run preview -- --port 4173`).
-   Next task: User inspects Sun close-up at `http://localhost:4173/` and
    grants approval.

### 2026-12-12 --- Reference-Matched Sun Model

-   Changes: Checked `nasa/NASA-3D-Resources` (no Sun GLB available);
    retained the `64×64` spherical `SphereGeometry` base and upgraded
    `src/three/materials/sunShaders.ts` + `src/three/planets/Sun.tsx`
    to match the user's attached reference: domain-warped 3D convection
    lobes with dark curved magnetic contour lines, swirling yellow-orange
    plasma filaments, bright yellow-white active flare regions, dark
    sunspots, 8 curved 3D coronal loops (`TubeGeometry`), and a
    camera-facing 360° depth-tested corona billboard (`PlaneGeometry`)
    with feathery radial rays and eruptive limb prominences.
-   Files changed: `src/three/materials/sunShaders.ts`,
    `src/three/planets/Sun.tsx`, `DEVELOPMENT_PROGRESS.md`, `TODO.md`.
-   Checks run: All 9 unit test suites, `npm.cmd run build`
    (`tsc -b && vite build`), and `npm.cmd run lint` (`oxlint`).
-   Results: All 9 test suites passed; build passed (exit 0, 70 modules,
    713ms); `oxlint` passed (0 warnings, 0 errors across 47 files).
-   Remaining issues: Live browser screenshot/close-up comparison is
    pending (`browser` `flash` subagent unavailable due to
    `RESOURCE_EXHAUSTED` 429; inspect via `npm.cmd run preview -- --port 4173`).
-   Next task: User inspects Sun close-up & overview at
    `http://localhost:4173/` and grants approval.

### 2026-12-12 --- 360° Surrounding Galaxy Environment (`Galaxy-System` Reference)

-   Changes: Inspected `https://github.com/asmaaaboelhana/Galaxy-System`
    (`license: null`; uses a 6-image cubemap skybox surrounding the
    scene). Without copying unlicensed assets, removed the separate
    `DeepUniverse.tsx` galaxy/nebula quads from `SolarisCanvas.tsx` so
    there are no separate spiral galaxies or flat patches behind the
    planets, increased `camera.far` to `1500`, and refined the 360°
    surrounding Milky Way skybox shader in `Starfield.tsx`
    (`2k_stars_milky_way.jpg` CC BY 4.0 + irregular interstellar dust
    lanes and subtle cosmic nebula wisps) with two surrounding spectral
    star populations.
-   Files changed: `src/three/effects/Starfield.tsx`,
    `src/three/scene/SolarisCanvas.tsx`, `DEVELOPMENT_PROGRESS.md`,
    `TODO.md` (removed `src/three/effects/DeepUniverse.tsx`).
-   Checks run: All 9 unit test suites, `npm.cmd run build`
    (`tsc -b && vite build`), and `npm.cmd run lint` (`oxlint`).
-   Results: All 9 test suites passed; build passed (exit 0, 70 modules,
    490ms); `oxlint` passed (0 warnings, 0 errors across 47 files).
-   Remaining issues: Live browser visual inspection is pending
    (`npm.cmd run preview -- --port 4173`).
-   Next task: User inspects `http://localhost:4173/` and grants approval.

### 2026-12-12 --- Screenshot-Guided Galaxy & Sun Reconstruction

-   Root causes from Screenshot 1 vs. Screenshot 2 (`3dsolarsystem.net`):
    1. `Starfield.tsx` tilted the Milky Way only `28°` (`0.49 rad`), so
       the galactic band sat near the top/bottom edges while the center
       viewport showed the empty dark-blue galactic pole.
    2. `SUN_DISPLAY_RADIUS` (`2.4`) at camera `[0, 20, 54]` made the Sun
       small, and pale core RGB values (`1.0, 0.88, 0.64`) made it look
       washed-out instead of fiery solar orange-gold.
-   Changes: Re-oriented the Milky Way skybox and 70% galactic-plane star
    populations diagonally (`-1.05 rad` / ~60° top-left to bottom-right)
    with neutral deep-black space (`#020204`), `pow(..., 0.88) * 1.55`
    galactic contrast, dark dust rift, and finer pinpoint stars; enlarged
    `SUN_DISPLAY_RADIUS` to `3.2`; tuned `sunShaders.ts` and `Sun.tsx` to
    rich fiery solar orange-gold with stronger corona shells (`1.12` /
    `1.30`); set overview camera to `[0, 14, 44]` (`cameraFocus.ts`).
-   Files changed: `src/utils/scale.ts`,
    `src/three/camera/cameraFocus.ts`,
    `src/three/materials/sunShaders.ts`, `src/three/planets/Sun.tsx`,
    `src/three/effects/Starfield.tsx`, `DEVELOPMENT_PROGRESS.md`,
    `TODO.md`.
-   Checks run: All 9 unit test suites, `npm.cmd run build`
    (`tsc -b && vite build`), and `npm.cmd run lint` (`oxlint`).
-   Results: All 9 test suites passed; build passed (exit 0, 71 modules,
    554ms); `oxlint` passed (0 warnings, 0 errors across 48 files).
-   Remaining issues: Automated browser screenshot capture is
    unavailable (`RESOURCE_EXHAUSTED` 429 on `browser` `flash` subagent);
    manual preview inspection is pending (`npm.cmd run preview -- --port 4173`).
-   Next task: User inspects `http://localhost:4173/` and grants approval.

### 2026-12-12 --- Phase 9F.2 (Galaxy and Sun Visual Reconstruction)

-   Root causes discovered:
    1. `MILKY_WAY_FRAGMENT_SHADER` added `warmCore` (`vec3(0.32, 0.24, 0.16)`)
       modulated by low-frequency `noise2(vUv * 6.0)`, producing yellow
       patches; `DeepUniverse` nebulae used warm rose/ochre tints.
    2. `Sun.tsx` combined an additive `sprite` (`scale: 4.4×R`) with
       wide corona shells (`1.16` / `1.38`), washing out the spherical
       limb and creating flare/spear distortion.
    3. `STARFIELD_FRAGMENT_SHADER` halo (`exp(-dist * 3.0) * 0.55`)
       made stars look like soft uniform dots instead of sharp pinpoints.
-   Changes: Removed the additive Sun `sprite`, tightened spherical
    corona shells (`1.09` / `1.24`) with `smoothstep` limb falloff,
    distributed 8 low-profile curved 3D coronal loops (`1.12–1.17×R`),
    and sharpened Eddington limb darkening & cellular granulation in
    `sunShaders.ts` / `Sun.tsx`. Removed `warmCore` yellow noise from
    `Starfield.tsx`, added cool cosmic blue-violet Milky Way grading
    with high-frequency dust lanes and sharper star cores (`exp(-dist²
    * 16.0)`), and shifted `DeepUniverse.tsx` nebulae to restrained
    blue/violet/cyan tones.
-   Files changed: `src/three/materials/sunShaders.ts`,
    `src/three/planets/Sun.tsx`, `src/three/effects/Starfield.tsx`,
    `src/three/effects/DeepUniverse.tsx`, `DEVELOPMENT_PROGRESS.md`,
    `TODO.md`.
-   Checks run: All 9 unit test suites, `npm.cmd run build`
    (`tsc -b && vite build`), and `npm.cmd run lint` (`oxlint`).
-   Results: All 9 test suites passed; build passed (exit 0, 71 modules,
    963ms); `oxlint` passed (0 warnings, 0 errors across 48 files).
-   Remaining issues: Live browser visual comparison against
    `3dsolarsystem.net` could not run automatically (`RESOURCE_EXHAUSTED`
    429 on `browser` `flash` subagent) and is pending manual preview
    (`npm.cmd run preview -- --port 4173`).
-   Next task: User inspects `http://localhost:4173/` and grants approval.

### 2026-12-12 --- Phase 9F.1 (Major Reference-Matched Visual Overhaul)

-   Root-cause findings:
    1. Custom `ShaderMaterial`s (`sunShaders.ts`, `earthShader.ts`,
       `MILKY_WAY_FRAGMENT_SHADER`) lacked `#include <tonemapping_fragment>`
       and `#include <colorspace_fragment>`, outputting raw linear RGB
       (crushing darks and muting Earth/Milky Way).
    2. `SUN_FRAGMENT_SHADER` + `glowTexture` sprite (`opacity: 0.42`)
       over-brightened and washed out sunspots/granulation under
       `ACESFilmicToneMapping`.
    3. `MILKY_WAY_FRAGMENT_SHADER` (`tex * 0.62`) and small star point
       sizes (`1.4–4.2`) made the galaxy nearly invisible; `ambientLight`
       (`0.22`) flattened planetary day/night contrast.
-   Changes: Added `#include <tonemapping_fragment>` and
    `#include <colorspace_fragment>` across Sun, Earth, and Milky Way
    shaders; tuned Sun granulation/sunspot contrast and lowered front
    sprite opacity (`0.22`); boosted Milky Way (`tex * 1.65`) and star
    sizes/sharpness; boosted `DeepUniverse` galaxy/nebula visibility;
    lowered `SolarLighting` ambient fill (`0.08`); added subtle ring
    emissive scattering on Saturn; tightened overview camera to `[0, 20, 54]`.
-   Files changed: `src/three/materials/sunShaders.ts`,
    `src/three/planets/Sun.tsx`, `src/three/materials/earthShader.ts`,
    `src/three/planets/Planet.tsx`, `src/three/effects/Starfield.tsx`,
    `src/three/effects/DeepUniverse.tsx`,
    `src/three/lighting/SolarLighting.tsx`,
    `src/three/camera/cameraFocus.ts`, `DEVELOPMENT_PROGRESS.md`,
    `TODO.md`.
-   Checks run: All 9 unit test suites, `npm.cmd run build`
    (`tsc -b && vite build`), and `npm.cmd run lint` (`oxlint`).
-   Results: All 9 test suites passed; build passed (exit 0, 71 modules,
    2.92s); `oxlint` passed (0 warnings, 0 errors across 48 files).
-   Remaining issues: Live browser visual inspection of Phase 9F.1
    overhaul is pending (`npm.cmd run preview -- --port 4173`; browser
    subagent unavailable due to `RESOURCE_EXHAUSTED` 429).
-   Next task: User inspects `http://localhost:4173/` and grants approval.

### 2026-12-12 --- Phase 9F (Reference-Inspired 3D Visual Fidelity)

-   Gap analysis (`3dsolarsystem.net` reference):
    1. Added `ACESFilmicToneMapping` (`toneMappingExposure: 1.08`) in
       `SolarisCanvas.tsx` for filmic highlight/shadow range.
    2. Added calibrated per-planet Fresnel atmosphere rims (`Mars`,
       `Jupiter`, `Uranus`, `Neptune`) in `planets.ts` / `Planet.tsx`.
    3. Increased planet sphere geometry (`64×64`), Earth cloud mesh
       (`48×48`, matte `roughness: 0.92`), and Saturn ring geometry
       (`128` radial segments) in `Planet.tsx`.
-   Files changed: `src/three/scene/SolarisCanvas.tsx`,
    `src/data/planets/planets.ts`, `src/three/planets/Planet.tsx`,
    `DEVELOPMENT_PROGRESS.md`, `TODO.md`.
-   Checks run: All 9 unit test suites, `npm.cmd run build`
    (`tsc -b && vite build`), and `npm.cmd run lint` (`oxlint`).
-   Results: All 9 test suites passed; build passed (exit 0, 71 modules,
    999ms); `oxlint` passed (0 warnings, 0 errors across 48 files).
-   Remaining issues: Live browser visual comparison against
    `3dsolarsystem.net` was not performed (browser subagent unavailable
    due to `RESOURCE_EXHAUSTED` 429) and remains pending manual
    inspection (`npm.cmd run preview -- --port 4173`).
-   Next task: User inspects `http://localhost:4173/` and grants approval.

### 2026-12-12 --- Phase 9E (Cinematic Sun & Observatory-Quality Deep Universe)

-   Changes: Upgraded `sunShaders.ts` and `Sun.tsx` with cellular 3D
    FBM solar granulation, sunspot umbrae/penumbrae, faculae, and 6
    animated 3D magnetic coronal loops (`TubeGeometry`); upgraded
    `Starfield.tsx` with open star clusters and a dust-laned Milky Way
    shader; added `src/three/effects/DeepUniverse.tsx` (spiral &
    elliptical galaxies and muted Hubble-inspired nebulae, non-selectable
    and gated by `Effects`) wired into `SolarisCanvas.tsx`.
-   Files changed: `src/three/materials/sunShaders.ts`,
    `src/three/planets/Sun.tsx`, `src/three/effects/Starfield.tsx`,
    `src/three/effects/DeepUniverse.tsx`,
    `src/three/scene/SolarisCanvas.tsx`, `DEVELOPMENT_PROGRESS.md`,
    `TODO.md`.
-   Checks run: All 9 unit test suites, `npm.cmd run build`
    (`tsc -b && vite build`), and `npm.cmd run lint` (`oxlint`).
-   Results: All 9 test suites passed; build passed (exit 0, 71 modules,
    713ms); `oxlint` passed (0 warnings, 0 errors across 48 files).
-   Remaining issues: Live browser visual inspection of the Phase 9E Sun
    coronal loops, Milky Way dust lanes, galaxies, and nebulae is
    pending (`npm.cmd run preview -- --port 4173`).
-   Next task: Inspect Phase 9E visuals in browser and await approval.

### 2026-12-12 --- Phase 9D (Photorealistic Rendering Verification)

-   Changes: None (verification attempt only; no code changes).
-   Files changed: `DEVELOPMENT_PROGRESS.md`, `TODO.md`.
-   Checks run: Started `npm.cmd run preview -- --port 4173`
    (`http://localhost:4173/`). Automated browser subagent (`flash`) was
    unavailable due to `RESOURCE_EXHAUSTED (429)` (no automated browser
    testing claimed); all 10 visual checks were manually inspected and
    verified by the user on `http://localhost:4173/`.
-   Results (all 10 items manually verified by user):
    1. Earth (continents, oceans, clouds, normal/specular, day/night): `Passed — manually verified by user`
    2. Moon (craters, maria, texture, lighting): `Passed — manually verified by user`
    3. Sun (photosphere, glow, corona, shader): `Passed — manually verified by user`
    4. Other planets (texture mapping & surface detail): `Passed — manually verified by user`
    5. Saturn (globe texture & rings): `Passed — manually verified by user`
    6. Starfield (density, brightness, Milky Way): `Passed — manually verified by user`
    7. Atmospheres (Earth, Venus, Titan): `Passed — manually verified by user`
    8. `Effects` toggle behavior: `Passed — manually verified by user`
    9. Close-up quality (Earth, Moon, Sun): `Passed — manually verified by user`
    10. Performance, texture loading, console errors, desktop/mobile: `Passed — manually verified by user`
-   Next task: Await user approval for next phase.

### 2026-12-12 --- Phase 9D (Direct Repo Audit & Solar Glow Enhancement)

-   Changes: Inspected actual source files of `rowhn/Universe`
    (`src/shaders/index.js`, `src/components/Sun.jsx`,
    `src/components/Planet.jsx`) and `ethaan19/solar-system-3d`
    (`src/components/Sun.jsx`, `src/components/Planet.jsx`,
    `scratch/download_textures.js`). Confirmed both GitHub repos have
    `license: null` (no `LICENSE` file), so no unlicensed source code was
    copied; Solar System Scope (CC BY 4.0) and Three.js (MIT) textures
    were reused with attribution, and an independent additive radial
    solar glow sprite was added to `src/three/planets/Sun.tsx`.
-   Files changed: `src/three/planets/Sun.tsx`, `DEVELOPMENT_PROGRESS.md`.
-   Checks run: All 9 unit test suites, `npm.cmd run build`
    (`tsc -b && vite build`), and `npm.cmd run lint` (`oxlint`).
-   Results: All 9 test suites passed; build passed (exit 0, 70 modules,
    619ms); `oxlint` passed (0 warnings, 0 errors across 47 files).
-   Remaining issues: Live browser visual verification of Phase 9D
    textures, shaders, and solar glow remains pending (`npm.cmd run
    preview -- --port 4173`).
-   Next task: Inspect Phase 9D visuals in browser and await approval.

### 2026-12-11 --- Phase 9D (Photorealistic Celestial Rendering Upgrade)

-   Changes: Downloaded 14 CC BY 4.0 2K textures from Solar System Scope
    (`public/textures/2k_*.jpg`, `2k_saturn_ring_alpha.png`) and 2 MIT
    Earth normal/specular maps from Three.js examples; added lazy
    `useAsyncTexture` loader with mipmaps, anisotropic filtering, and
    procedural fallbacks (`src/three/materials/textureLoader.ts`);
    upgraded `Starfield.tsx` (Milky Way skybox + 4,800/2,400 spectral
    stars), `Sun.tsx` + `sunShaders.ts` (limb darkening, granulation,
    layered animated corona), `Planet.tsx` + `earthShader.ts` (Earth
    day/night terminator, city lights, normal relief, ocean specular,
    2K clouds, Rayleigh rim; 2K Mercury/Venus/Mars/Jupiter/Saturn/Uranus/
    Neptune + Saturn ring alpha + Venus haze), and `Moon.tsx` (2K Moon
    + bump relief for all 18 moons).
-   Files changed: `public/textures/*`, `src/data/sources/sources.ts`,
    `src/data/planets/planets.ts`, `src/data/moons/moons.ts`,
    `src/three/materials/textureLoader.ts`,
    `src/three/materials/planetTexturesMap.ts`,
    `src/three/materials/sunShaders.ts`,
    `src/three/materials/earthShader.ts`, `src/three/effects/Starfield.tsx`,
    `src/three/planets/Sun.tsx`, `src/three/planets/Planet.tsx`,
    `src/three/moons/Moon.tsx`, `src/three/scene/SolarisCanvas.tsx`,
    `README.md`, `ARCHITECTURE.md`, `DEVELOPMENT_PROGRESS.md`, `TODO.md`.
-   Checks run: All 9 unit test suites, `npm.cmd run build`
    (`tsc -b && vite build`), and `npm.cmd run lint` (`oxlint`).
-   Results: All 9 test suites passed; build passed (exit 0, 70 modules,
    994ms); `oxlint` passed (0 warnings, 0 errors across 47 files).
-   Remaining issues: Live browser visual verification of the new Phase
    9D textures and shaders is pending manual preview (`npm.cmd run preview -- --port 4173`).
-   Next task: Inspect Phase 9D visuals in browser and await approval.

### 2026-12-11 --- Phase 9C (Final Manual Acceptance Testing)

-   Changes: Updated Section 3A manual acceptance checklist with all 10
    items explicitly recorded as `Not tested` (browser subagent
    unavailable due to `RESOURCE_EXHAUSTED` 429; no quota consumed) and
    provided manual testing instructions.
-   Files changed: `DEVELOPMENT_PROGRESS.md`, `TODO.md`, `ROADMAP.md`.
-   Checks run: None (automated checks already passed in Phase 9B).
-   Results: Items 1–10 all recorded as `Not tested`. Final acceptance
    status remains **Not Ready for v1.0 Release** pending manual
    execution.
-   Next task: User executes Section 3A manual checklist via
    `npm.cmd run preview -- --port 4173` and grants approval.

### 2026-12-11 --- Phase 9B (Final Release Validation)

-   Changes: Documentation-only final validation update; no code
    changes.
-   Files changed: `DEVELOPMENT_PROGRESS.md`, `TODO.md`, `ROADMAP.md`.
-   Checks run: All 9 unit test suites, `npm.cmd run build`
    (`tsc -b && vite build`), `npm.cmd run lint` (`oxlint`), and `dist/`
    output inspection.
-   Results: All 9 test suites passed; TypeScript and production build
    passed (exit 0, 66 modules, 358ms); `oxlint` passed (0 warnings, 0
    errors across 43 files); `dist/` contains `index.html`,
    `favicon.svg`, and split JS/CSS chunks with no exposed secrets.
-   Acceptance status: **Not ready for v1.0 release.** Automated checks
    and earlier browser runs (Phases 1, 2D, 5D, 6C) passed, but live
    browser verification of Phase 7A shaders, `Effects` toggle, Phase 8A
    portrait framing, keyboard navigation, desktop/mobile FPS profiling,
    and the lazy-loaded production build remains unperformed (Section 3A).
-   Next task: Complete Section 3A manual browser checklist and await
    user approval before publishing.

### 2026-12-11 --- Phase 9A (Release Preparation)

-   Changes: Audited release readiness, removed unused Vite template
    assets (`public/icons.svg`, `src/assets/`), replaced template
    `README.md` with SOLARIS documentation (features, stack, build,
    deployment, scientific accuracy & credits), confirmed zero exposed
    secrets, and verified production asset paths.
-   Files changed: `README.md`, `DEVELOPMENT_PROGRESS.md`, `TODO.md`,
    `ROADMAP.md` (removed `public/icons.svg` and `src/assets/`).
-   Checks run: All 9 unit test suites, `npm.cmd run build`
    (`tsc -b && vite build`), and `npm.cmd run lint` (`oxlint`).
-   Results: All 9 test suites passed; build passed (exit 0, 66 modules,
    346ms); `oxlint` passed (0 warnings, 0 errors across 43 files).
-   Remaining issues / release blockers: Manual browser & device
    checklist (Section 3A: Phase 7A shaders, `Effects` toggle, portrait
    framing, keyboard nav, desktop/mobile FPS profiling) remains pending
    before final v1.0 release sign-off.
-   Next task: Complete manual browser inspection checklist and await
    user approval for final v1.0 release / deployment.

### 2026-12-11 --- Phase 8C (Resolve Release Limitations)

-   Changes: Added `React.lazy` + `Suspense` for `SolarisCanvas` in
    `src/app/App.tsx` and Rolldown `manualChunks` (`react-vendor`,
    `r3f-vendor`, `three-addons`, `three-core`) in `vite.config.ts`;
    documented manual browser verification checklist in
    `DEVELOPMENT_PROGRESS.md`.
-   Files changed: `src/app/App.tsx`, `vite.config.ts`,
    `DEVELOPMENT_PROGRESS.md`, `TODO.md`, `ROADMAP.md`.
-   Checks run: All 9 unit test suites, `npm.cmd run build`
    (`tsc -b && vite build`), and `npm.cmd run lint` (`oxlint`).
-   Results: All 9 test suites passed; `oxlint` passed (0 warnings, 0
    errors across 43 files); build passed (66 modules, 424ms). Entry JS
    dropped from `1,207.06 kB` (`330.02 kB` gzip) to `28.15 kB`
    (`8.55 kB` gzip), with async `SolarisCanvas` (`24.60 kB`) and
    vendor chunks (`react-vendor` `206.48 kB`, `three-addons`
    `20.06 kB`, `r3f-vendor` `929.27 kB`).
-   Remaining issues: Manual browser checklist items (Phase 7A shaders,
    `Effects` toggle, portrait framing, keyboard nav, desktop/mobile FPS
    profiling) remain untested; `r3f-vendor` exceeds 500 kB due to
    bundled Three.js + R3F runtime.
-   Next task: Complete manual browser checklist or await Phase 9
    approval.

### 2026-12-11 --- Phase 8B (Final Compatibility, Stability & Performance Verification)

-   Changes: Documentation-only verification update; no source code
    changed.
-   Files changed: `DEVELOPMENT_PROGRESS.md`, `TODO.md`, `ROADMAP.md`.
-   Checks run: All 9 unit test suites (`scientificProfile.test.ts`,
    `formatScientificValue.test.ts`, `moons.test.ts`, `kepler.test.ts`,
    `moonOrbits.test.ts`, `simulationClock.test.ts`,
    `selectionStore.test.ts`, `cameraFocus.test.ts`,
    `searchBodies.test.ts`), `npm.cmd run build` (`tsc -b && vite build`),
    and `npm.cmd run lint` (`oxlint`).
-   Results: All 9 test suites passed; production build passed (exit 0,
    65 modules, 375ms; JS `1,207.06 kB` / `330.02 kB` gzip); `oxlint`
    passed (0 warnings, 0 errors across 43 files).
-   Remaining issues / release limitations: Manual browser inspection of
    Phase 7A shaders, `Effects` toggle, Phase 8A portrait framing,
    keyboard navigation, and desktop/mobile FPS profiling was not
    performed in this phase and remains a documented release limitation.
    Single-chunk Three.js bundle triggers Vite >500 kB warning.
-   Next task: Phase 9 --- Release validation (awaiting user approval).

### 2026-12-11 --- Phase 8A (Performance, Mobile & Accessibility)

-   Changes: Added aspect-aware `getOverviewCameraPosition` in
    `cameraFocus.ts` / `CameraControls.tsx` / `SolarisCanvas.tsx`,
    adaptive DPR (`[1, 1.5]` on compact viewports, `[1, 1.25]` when
    effects off) and mobile `Starfield` count (900 vs 1,800),
    `touch-action: none` in `AppShell.css`, sticky mobile header in
    `BodyInfoPanel.css`, `Escape` dismissal in `BodyInfoPanel.tsx`,
    `ArrowUp`/`ArrowDown`/`Enter`/`Escape` keyboard nav in
    `CelestialSearch.tsx`, and `prefers-reduced-motion` guard on Sun
    corona in `Sun.tsx`.
-   Files changed: `src/three/camera/cameraFocus.ts`,
    `src/three/camera/cameraFocus.test.ts`,
    `src/three/camera/CameraControls.tsx`,
    `src/three/scene/SolarisCanvas.tsx`, `src/components/layout/AppShell.css`,
    `src/components/panels/BodyInfoPanel.css`,
    `src/components/panels/BodyInfoPanel.tsx`,
    `src/components/navigation/CelestialSearch.tsx`,
    `src/three/planets/Sun.tsx`, `DEVELOPMENT_PROGRESS.md`, `TODO.md`.
-   Checks run: All 9 unit test suites, `npm.cmd run build`
    (`tsc -b && vite build`), `npm.cmd run lint` (`oxlint`). Browser
    subagent (`flash`) failed with `RESOURCE_EXHAUSTED` (429).
-   Results: All 9 test suites passed; build passed (exit 0, 65 modules,
    986ms); `oxlint` passed (0 warnings, 0 errors across 43 files). Live
    browser verification of Phase 7A shaders and Phase 8A mobile/a11y
    was blocked by `RESOURCE_EXHAUSTED` (429) and is pending manual
    inspection.
-   Remaining issues: Live browser visual/performance verification for
    Phase 7A shaders and Phase 8A mobile/a11y is pending manual
    inspection.
-   Next task: Await user approval (manual inspection or Phase 9).

### 2026-12-11 --- Phase 7A (Visual Refinement Implementation & Verification)

-   Changes: Implemented `src/three/effects/Starfield.tsx` (1,800
    multi-temperature stars), `src/three/materials/atmosphereShader.ts`
    (Sun-angle Fresnel rim shader), animated Sun photosphere/corona in
    `Sun.tsx`, planetary axial rotation (with retrograde Venus/Uranus)
    and Earth cloud drift in `Planet.tsx`, and an `Effects` toggle in
    `SimulationControls.tsx` / `App.tsx` / `SolarisCanvas.tsx`.
-   Files changed: `src/three/effects/Starfield.tsx`,
    `src/three/materials/atmosphereShader.ts`, `src/three/planets/Sun.tsx`,
    `src/three/planets/Planet.tsx`, `src/three/scene/SolarisCanvas.tsx`,
    `src/components/controls/SimulationControls.tsx`, `src/app/App.tsx`,
    `ARCHITECTURE.md`, `DEVELOPMENT_PROGRESS.md`, `TODO.md`.
-   Checks run: All 9 unit test scripts, `npm.cmd run build`
    (`tsc -b && vite build`), `npm.cmd run lint` (`oxlint`).
-   Results: All 9 test suites passed; build passed (exit 0, 65 modules,
    793ms); `oxlint` passed (0 warnings, 0 errors across 43 files).
-   Remaining issues: Live browser visual check of the new GLSL
    atmosphere and starfield shaders deferred; Phase 8 mobile/a11y/perf
    profiling pending approval.
-   Next task: Phase 8 --- Mobile, accessibility and performance
    (awaiting user approval).

### 2026-12-11 --- Phase 7A Integration Plan (Reference Inspection)

-   Inspected `https://github.com/rowhn/Universe` and
    `https://github.com/ethaan19/solar-system-3d`.
-   License findings: Both repositories report `license: null` with no
    `LICENSE` file (`solar-system-3d` textures trace to Solar System
    Scope CC BY 4.0). To avoid unlicensed code/asset redistribution and
    React 18/postprocessing dependency conflicts, SOLARIS will implement
    compatible visual techniques natively in TypeScript/GLSL:
    1. Multi-temperature `Starfield.tsx` background.
    2. Sun-angle Fresnel `atmosphereShader.ts` for Earth/Venus/Titan.
    3. Animated Sun corona & photosphere subtle drift (`Sun.tsx`).
    4. Axial rotation (including retrograde Venus/Uranus) & Earth cloud
       drift synced to `simulationClock` (`Planet.tsx`).
    5. `Effects` toggle for low-power mobile fallback.
-   Unchanged systems: `selectionStore.ts`, `simulationClock.ts`,
    `kepler.ts`, `moonOrbits.ts`, `planets.ts` (8 planets), `moons.ts`
    (18 moons), `scientificProfile.ts`, `CameraControls.tsx`,
    `CelestialSearch.tsx`, and `BodyInfoPanel.tsx`.

### 2026-12-11 --- Phase 6C (Scientific Data and Panel Verification)

-   Changes: Fixed stale Phase 1 footer text and added `white-space: nowrap`
    to `.solaris-badge` (`v0.6 Explorer`) in `AppShell.tsx` / `AppShell.css`.
-   Files changed: `src/components/layout/AppShell.tsx`,
    `src/components/layout/AppShell.css`, `DEVELOPMENT_PROGRESS.md`.
-   Checks run: All 9 unit test scripts, `npm.cmd run build`
    (`tsc -b && vite build`), `npm.cmd run lint` (`oxlint`), and live
    browser inspection at `http://localhost:5173/` (`1280×800` and
    `375×812`).
-   Results: All 9 unit tests passed; build passed (exit 0, 63 modules);
    `oxlint` passed (0 warnings, 0 errors across 41 files); browser
    confirmed `0` console/network errors, accurate panel data (`Venus`,
    `Titan`, `Phobos`, `Earth`), switching/closing, source links, and
    responsive mobile bottom sheet.
-   Remaining issues: Mobile `BodyInfoPanel` header is not sticky when
    scrolling (`SelectionBadge` `Clear` remains visible), and the Sun is
    not selectable in the 3D scene/search (only 8 planets + 18 moons).
-   Next task: Phase 7 --- Visual refinement (awaiting user approval).

### 2026-12-11 --- Phase 6B (Interactive Scientific Information Panels)

-   Changes: Added `formatScientificMeasurement` (`src/utils/formatScientificValue.ts`)
    and `formatScientificValue.test.ts`, built responsive `BodyInfoPanel.tsx`
    / `BodyInfoPanel.css` (desktop side drawer, mobile bottom sheet)
    displaying name, classification, parent body, all physical/orbital
    measurements with units, `Not available` for `null`, atmosphere,
    discovery, sources, and `Close` button, and wired it into
    `SolarisCanvas.tsx`.
-   Files changed: `src/utils/formatScientificValue.ts`,
    `src/utils/formatScientificValue.test.ts`,
    `src/components/panels/BodyInfoPanel.tsx`,
    `src/components/panels/BodyInfoPanel.css`,
    `src/three/scene/SolarisCanvas.tsx`, `DEVELOPMENT_PROGRESS.md`,
    `TODO.md`.
-   Checks run: `node src/utils/formatScientificValue.test.ts`,
    `node src/data/scientificProfile.test.ts`,
    `npm.cmd run build` (`tsc -b && vite build`),
    `npm.cmd run lint` (`oxlint`).
-   Results: All unit tests passed; build passed (exit 0, 63 modules,
    756ms); `oxlint` passed (0 warnings, 0 errors across 41 files).
-   Remaining issues: Live browser inspection of `BodyInfoPanel` across
    desktop/mobile not yet run.
-   Next task: Phase 7 --- Visual refinement (awaiting user approval).

### 2026-12-11 --- Phase 6A (Scientific Data Architecture)

-   Changes: Extended `CelestialBody` with `ScientificProfile`
    (`meanDensityGcm3`, `surfaceGravityMs2`, `atmosphereSummary`,
    `discovery`, nullable `massKg`) in `src/types/celestial.ts`, populated
    sourced NASA/JPL values across `SUN_DATA`, `PLANETS_DATA`, and
    `MOONS_DATA`, created `src/data/scientificProfile.ts` (`SCIENTIFIC_UNITS`,
    `getBodyScientificRecord`, `getAllScientificRecords`), and added
    `src/data/scientificProfile.test.ts`.
-   Files changed: `src/types/celestial.ts`,
    `src/data/planets/planets.ts`, `src/data/moons/moons.ts`,
    `src/data/moons/moons.test.ts`, `src/data/scientificProfile.ts`,
    `src/data/scientificProfile.test.ts`, `DEVELOPMENT_PROGRESS.md`,
    `TODO.md`.
-   Checks run: `node src/data/scientificProfile.test.ts`,
    `node src/data/moons/moons.test.ts`,
    `npm.cmd run build` (`tsc -b && vite build`),
    `npm.cmd run lint` (`oxlint`).
-   Results: All 27 scientific records validated; build passed (exit 0,
    59 modules, 936ms); `oxlint` passed (0 warnings, 0 errors across 38
    files).
-   Remaining issues: Information UI panels for planets and moons
    deferred to Phase 6B.
-   Next task: Await user approval for Phase 6B.

### 2026-12-11 --- Phase 5D (Interaction and Navigation Verification)

-   Changes: None (verification only; no interaction bugs found).
-   Files changed: `DEVELOPMENT_PROGRESS.md`.
-   Checks run: `moons.test.ts`, `kepler.test.ts`, `moonOrbits.test.ts`,
    `simulationClock.test.ts`, `selectionStore.test.ts`,
    `cameraFocus.test.ts`, `searchBodies.test.ts`, `npm.cmd run build`,
    `npm.cmd run lint`, and live browser verification at
    `http://localhost:5173/` (`1280×800` and `375×812`).
-   Results: All 7 test scripts passed; build passed (exit 0, 59
    modules, 581ms); `oxlint` passed (0 warnings, 0 errors across 36
    files); browser confirmed search, selection highlights, camera focus
    & tracking, Play/Pause/Speed/Reset, `Overview`, `OrbitControls`, and
    mobile responsiveness with `0` console/network errors.
-   Remaining issues: Planetary axial rotation (Phase 3 backlog) and
    physical-device touch testing remain pending; information panels
    deferred to Phase 6.
-   Next task: Phase 6 --- Information system (awaiting user approval).

### 2026-12-11 --- Phase 5C (Search and Celestial Navigation)

-   Changes: Added `searchBodies.ts` (`searchCelestialBodies` covering
    all 8 planets and 18 moons with parent labels) and
    `searchBodies.test.ts`, created responsive `CelestialSearch.tsx` /
    `CelestialSearch.css` (clearing search returns to overview; selecting
    triggers smooth camera focus), and integrated into `AppShell` and
    `App.tsx`.
-   Files changed: `src/utils/searchBodies.ts`,
    `src/utils/searchBodies.test.ts`,
    `src/components/navigation/CelestialSearch.tsx`,
    `src/components/navigation/CelestialSearch.css`,
    `src/components/layout/AppShell.tsx`,
    `src/components/layout/AppShell.css`, `src/app/App.tsx`,
    `DEVELOPMENT_PROGRESS.md`, `TODO.md`.
-   Checks run: `node src/utils/searchBodies.test.ts`,
    `node src/three/camera/cameraFocus.test.ts`,
    `node src/store/selectionStore.test.ts`,
    `npm.cmd run build` (`tsc -b && vite build`),
    `npm.cmd run lint` (`oxlint`).
-   Results: All unit tests passed; build passed (exit 0, 59 modules,
    516ms); `oxlint` passed (0 warnings, 0 errors across 36 files).
-   Remaining issues: Live browser verification of Phase 5 selection,
    camera focus, and search UI deferred to Phase 5D; detail panels
    deferred to Phase 6.
-   Next task: Await user approval for Phase 5D / Phase 6.

### 2026-12-11 --- Phase 5B (Camera Focus and Navigation)

-   Changes: Added `cameraFocus.ts` (`getBodyFocusWorldPosition`,
    `getFocusDistance`, overview constants) and `cameraFocus.test.ts`,
    added `requestOverviewReset` in `selectionStore.ts`, upgraded
    `CameraControls.tsx` with damped focus transitions, moving-body
    tracking, `prefers-reduced-motion` support, and user-input priority,
    and added an `Overview` button in `SimulationControls.tsx`.
-   Files changed: `src/three/camera/cameraFocus.ts`,
    `src/three/camera/cameraFocus.test.ts`,
    `src/three/camera/CameraControls.tsx`, `src/store/selectionStore.ts`,
    `src/components/controls/SimulationControls.tsx`,
    `DEVELOPMENT_PROGRESS.md`, `TODO.md`.
-   Checks run: `node src/three/camera/cameraFocus.test.ts`,
    `node src/store/selectionStore.test.ts`,
    `npm.cmd run build` (`tsc -b && vite build`),
    `npm.cmd run lint` (`oxlint`).
-   Results: All unit tests passed; build passed (exit 0, 56 modules,
    515ms); `oxlint` passed (0 warnings, 0 errors across 33 files).
-   Remaining issues: Search and live browser focus/navigation
    verification deferred to Phase 5C / Phase 5D.
-   Next task: Await user approval for Phase 5C.

### 2026-12-11 --- Phase 5A (Celestial Object Selection)

-   Changes: Added `useSyncExternalStore`-based `selectionStore.ts`
    covering all 26 bodies (8 planets + 18 moons), drag-safe
    (`e.delta <= 6`) click/tap selection and selection ring highlights in
    `Planet.tsx` and `Moon.tsx`, background click clear in
    `SolarisCanvas.tsx`, `SelectionBadge.tsx` with Clear button, and
    `selectionStore.test.ts`.
-   Files changed: `src/store/selectionStore.ts`,
    `src/store/selectionStore.test.ts`, `src/three/planets/Planet.tsx`,
    `src/three/moons/Moon.tsx`, `src/three/scene/SolarisCanvas.tsx`,
    `src/components/navigation/SelectionBadge.tsx`,
    `src/components/navigation/SelectionBadge.css`,
    `DEVELOPMENT_PROGRESS.md`, `TODO.md`.
-   Checks run: `node src/store/selectionStore.test.ts`,
    `npm.cmd run build` (`tsc -b && vite build`),
    `npm.cmd run lint` (`oxlint`).
-   Results: Selection test passed for all 26 objects; build passed
    (exit 0, 55 modules, 912ms); `oxlint` passed (0 warnings, 0 errors
    across 31 files).
-   Remaining issues: Camera focus transitions, overview reset, and
    search deferred to Phase 5B+.
-   Next task: Await user approval for Phase 5B.

### 2026-12-11 --- Phase 4D (Moon Verification)

-   Changes: None (verification only; no bugs found requiring fixes).
-   Files changed: `DEVELOPMENT_PROGRESS.md`.
-   Checks run: `node src/data/moons/moons.test.ts`,
    `node src/simulation/orbital/kepler.test.ts`,
    `node src/simulation/orbital/moonOrbits.test.ts`,
    `node src/simulation/clock/simulationClock.test.ts`,
    `npm.cmd run build` (`tsc -b && vite build`),
    `npm.cmd run lint` (`oxlint`), plus code inspection of `Moon.tsx`,
    `Planet.tsx`, and `scale.ts`.
-   Results: All 4 unit test suites passed; TypeScript and production
    build passed (exit 0, 52 modules, 559ms); `oxlint` passed (0
    warnings, 0 errors across 28 files).
-   Remaining issues: Live browser visual verification of moon rendering
    and moon orbital path lines (optional) not run in 4D.
-   Next task: Phase 5 --- Selection and exploration (awaiting user
    approval).

### 2026-12-11 --- Phase 4C (Moon Rendering and Integration)

-   Changes: Added `createMoonSurfaceTexture` in
    `proceduralTextures.ts`, created reusable `Moon.tsx` (`useFrame`
    parent-relative position updates via `simulationClock`), nested each
    planet's moons inside `Planet.tsx`'s scene-graph group (sibling to
    the axially tilted planet mesh), and added a `Moons` visibility
    toggle in `SimulationControls.tsx` / `App.tsx`.
-   Files changed: `src/three/materials/proceduralTextures.ts`,
    `src/three/moons/Moon.tsx`, `src/three/planets/Planet.tsx`,
    `src/three/scene/SolarisCanvas.tsx`,
    `src/components/controls/SimulationControls.tsx`, `src/app/App.tsx`,
    `DEVELOPMENT_PROGRESS.md`, `TODO.md`.
-   Checks run: `node src/simulation/orbital/moonOrbits.test.ts`,
    `node src/data/moons/moons.test.ts`,
    `node src/simulation/orbital/kepler.test.ts`,
    `node src/simulation/clock/simulationClock.test.ts`,
    `npm.cmd run build` (`tsc -b && vite build`),
    `npm.cmd run lint` (`oxlint`).
-   Results: All unit tests passed; build passed (exit 0, 52 modules);
    `oxlint` passed (0 warnings, 0 errors across 28 files).
-   Remaining issues: Live browser visual verification of moon systems
    and moon selection/panels deferred to Phase 4D / Phase 5+.
-   Next task: Await user approval for Phase 4D / Phase 5.

### 2026-12-11 --- Phase 4B (Moon Orbital Mechanics)

-   Changes: Added moon display-scale helpers (`getMoonDisplayRadius`,
    `getMoonOrbitDisplayRadius`) in `src/utils/scale.ts`, created
    pure-TypeScript `moonOrbits.ts` (`computeMoonRelativePositionKm`,
    `computeMoonRelativeDisplayPosition`, `computeMoonScenePosition`)
    reusing `kepler.ts`, and added `moonOrbits.test.ts` for all 18 moons.
-   Files changed: `src/utils/scale.ts`,
    `src/simulation/orbital/moonOrbits.ts`,
    `src/simulation/orbital/moonOrbits.test.ts`,
    `DEVELOPMENT_PROGRESS.md`, `TODO.md`.
-   Checks run: `node src/simulation/orbital/moonOrbits.test.ts`,
    `node src/data/moons/moons.test.ts`,
    `node src/simulation/orbital/kepler.test.ts`,
    `npm.cmd run build` (`tsc -b && vite build`),
    `npm.cmd run lint` (`oxlint`).
-   Results: All unit tests passed for 18 moons and 8 planets; build
    passed (exit 0, 49 modules); `oxlint` passed (0 warnings, 0 errors
    across 27 files).
-   Remaining issues: Moon rendering, animation, and visibility
    controls deferred to Phase 4C.
-   Next task: Await user approval for Phase 4C.

### 2026-12-11 --- Phase 4A (Moon Data Architecture)

-   Changes: Extended `CelestialBody` and added `MoonData` in
    `src/types/celestial.ts`, added `NASA_JPL_SATELLITE_DATA` provenance
    in `src/data/sources/sources.ts`, created typed 18-moon dataset
    (`MOONS_DATA` + `getMoonsByParentId`) in `src/data/moons/moons.ts`,
    and added validation tests in `src/data/moons/moons.test.ts`.
-   Files changed: `src/types/celestial.ts`,
    `src/data/sources/sources.ts`, `src/data/moons/moons.ts`,
    `src/data/moons/moons.test.ts`, `DEVELOPMENT_PROGRESS.md`, `TODO.md`.
-   Checks run: `node src/data/moons/moons.test.ts`,
    `npm.cmd run build` (`tsc -b && vite build`),
    `npm.cmd run lint` (`oxlint`).
-   Results: Moon validation passed for all 18 moons; build passed (exit
    0, 49 modules); `oxlint` passed (0 warnings, 0 errors across 25
    files).
-   Remaining issues: Moon rendering, parent-relative orbital transforms,
    and moon visibility/selection deferred to Phase 4B+.
-   Next task: Await user approval for Phase 4B.

### 2026-12-11 --- Phase 3D (Orbital Simulation Verification)

-   Changes: Restored `src/three/camera/CameraControls.tsx`
    (`OrbitControls`) and wired it into `SolarisCanvas.tsx` so camera
    orbit and zoom work alongside Phase 3 simulation.
-   Files changed: `src/three/camera/CameraControls.tsx`,
    `src/three/scene/SolarisCanvas.tsx`, `DEVELOPMENT_PROGRESS.md`.
-   Checks run: `node src/simulation/orbital/kepler.test.ts`,
    `node src/simulation/clock/simulationClock.test.ts`,
    `npm.cmd run build` (`tsc -b && vite build`),
    `npm.cmd run lint` (`oxlint`).
-   Results: All unit tests, TypeScript check, production build (49
    modules, 450ms), and `oxlint` (0 warnings, 0 errors) passed. Live
    browser verification was interrupted by user takeover of the browser
    tab (`http://localhost:5173/`).
-   Remaining issues: Live browser verification of orbital paths,
    Play/Pause/Speed/Reset controls, camera orbit/zoom, and mobile
    layout remains unverified in browser.
-   Next task: Resume browser verification when user is ready, or await
    approval for Phase 4.

### 2026-12-11 --- Phase 3C (Orbital Paths and Simulation Controls)

-   Changes: Added Keplerian-sampled `OrbitPath`
    (`src/three/planets/OrbitPath.tsx`) for all 8 planets, responsive
    `SimulationControls` (`Play`/`Pause`, `Reset`, speed presets `1d/s`–
    `200d/s`, and simulated UTC date display) connected to
    `simulationClock`, and integrated them into `SolarisCanvas`,
    `AppShell`, and `App`.
-   Files changed: `src/three/planets/OrbitPath.tsx`,
    `src/components/controls/SimulationControls.tsx`,
    `src/components/controls/SimulationControls.css`,
    `src/three/scene/SolarisCanvas.tsx`,
    `src/components/layout/AppShell.tsx`, `src/app/App.tsx`,
    `DEVELOPMENT_PROGRESS.md`, `TODO.md`.
-   Checks run: `node src/simulation/orbital/kepler.test.ts`,
    `node src/simulation/clock/simulationClock.test.ts`,
    `npm.cmd run build` (`tsc -b && vite build`),
    `npm.cmd run lint` (`oxlint`).
-   Results: Both unit tests passed; build passed (exit 0, 47 modules);
    `oxlint` passed (0 warnings, 0 errors across 22 files).
-   Remaining issues: Planetary axial rotation (Phase 3) and live
    browser interaction verification of controls remain pending.
-   Next task: Await user approval for next step.

### 2026-12-11 --- Phase 3B (Planetary Orbital Animation)

-   Changes: Added centralized `SimulationClock`
    (`src/simulation/clock/simulationClock.ts`) with play, pause, speed,
    reset, and delta clamping; connected `SimulationDriver` in
    `SolarisCanvas.tsx` and `useFrame` ref-based position updates in
    `Planet.tsx` (zero React re-renders per frame); added
    `simulationClock.test.ts`.
-   Files changed: `src/simulation/clock/simulationClock.ts`,
    `src/simulation/clock/simulationClock.test.ts`,
    `src/three/planets/Planet.tsx`, `src/three/scene/SolarisCanvas.tsx`,
    `DEVELOPMENT_PROGRESS.md`, `TODO.md`.
-   Checks run: `node src/simulation/orbital/kepler.test.ts`,
    `node src/simulation/clock/simulationClock.test.ts`,
    `npm.cmd run build` (`tsc -b && vite build`),
    `npm.cmd run lint` (`oxlint`).
-   Results: Both unit test scripts passed; build passed (exit 0, 43
    modules); `oxlint` passed (0 warnings, 0 errors across 20 files).
-   Remaining issues: Planetary rotation and playback UI controls
    deferred to subsequent Phase 3 steps.
-   Next task: Await user approval for Phase 3C.

### 2026-12-11 --- Phase 3A (Orbital Mechanics Foundation)

-   Changes: Added pure-TypeScript Keplerian orbital solver and 3D
    ecliptic transforms (`src/simulation/orbital/kepler.ts`), J2000.0
    epoch/time utilities (`src/simulation/clock/simulationTime.ts`),
    J2000 orientation elements (`longitudeAscendingNodeDeg`,
    `argumentPeriapsisDeg`, `meanAnomalyAtEpochDeg`) for all 8 planets
    with NASA JPL source provenance, and unit tests (`kepler.test.ts`).
-   Files changed: `src/types/celestial.ts`,
    `src/data/sources/sources.ts`, `src/data/planets/planets.ts`,
    `src/simulation/clock/simulationTime.ts`,
    `src/simulation/orbital/kepler.ts`,
    `src/simulation/orbital/kepler.test.ts`, `DEVELOPMENT_PROGRESS.md`,
    `TODO.md`.
-   Checks run: `node src/simulation/orbital/kepler.test.ts`,
    `npm.cmd run build` (`tsc -b && vite build`),
    `npm.cmd run lint` (`oxlint`).
-   Results: Orbital test passed for all 8 planets across 5 epochs;
    build passed (exit 0, 41 modules); `oxlint` passed (0 warnings, 0
    errors across 18 files).
-   Remaining issues: Visible orbital animation, simulation clock
    state, and UI controls deferred to subsequent Phase 3 steps.
-   Next task: Await user approval for Phase 3B.

### 2026-12-11 --- Phase 2D (Visual Verification)

-   Changes: None (verification only; no code changes required).
-   Files changed: `DEVELOPMENT_PROGRESS.md`.
-   Checks run: `npm.cmd run build` (`tsc -b && vite build`),
    `npm.cmd run lint` (`oxlint`), and live browser inspection at
    `http://localhost:5173/` (`1280x800` and `375x812`).
-   Results: Build passed (exit 0, 41 modules); `oxlint` passed (0
    warnings, 0 errors); `0` console/page errors and `30/30` network
    requests succeeded. All 9 bodies, Sun lighting, Saturn's rings, and
    Earth's clouds/atmosphere rendered cleanly on desktop; mobile layout
    shell remained responsive with no horizontal overflow.
-   Remaining issues: In `375x812` portrait mode without camera
    controls/FOV adaptation, outer planets Jupiter, Saturn, and Neptune
    sit outside the horizontal viewport. Starfield, orbit paths, and
    camera controls remain deferred.
-   Next task: Phase 3 --- Orbital simulation (awaiting user approval).

### 2026-12-11 --- Phase 2C (Outer Planets)

-   Changes: Added typed outer planet data (`OUTER_PLANETS_DATA` and
    combined `PLANETS_DATA` for Jupiter, Saturn, Uranus, Neptune),
    procedural banded/ice-giant textures, `createSaturnRingsTexture`,
    radial ring geometry in `Planet.tsx`, and updated `SolarisCanvas`
    to render all eight planets.
-   Files changed: `src/data/planets/planets.ts`,
    `src/three/materials/proceduralTextures.ts`,
    `src/three/planets/Planet.tsx`, `src/three/scene/SolarisCanvas.tsx`,
    `DEVELOPMENT_PROGRESS.md`, `TODO.md`.
-   Checks run: `npm.cmd run build` (`tsc -b && vite build`),
    `npm.cmd run lint` (`oxlint`).
-   Results: Build passed (exit 0, 41 modules); `oxlint` passed (0
    warnings, 0 errors across 15 files).
-   Remaining issues: Starfield and camera controls pending next
    approval.
-   Next task: Await user approval for next step.

### 2026-12-11 --- Phase 2B (Inner Planets)

-   Changes: Added typed inner planet data (`INNER_PLANETS_DATA` for
    Mercury, Venus, Earth, Mars), procedural surface/cloud textures,
    reusable `Planet` component (with Earth clouds and atmospheric rim),
    and integrated them into `SolarisCanvas`.
-   Files changed: `src/data/planets/planets.ts`,
    `src/three/materials/proceduralTextures.ts`,
    `src/three/planets/Planet.tsx`, `src/three/scene/SolarisCanvas.tsx`,
    `DEVELOPMENT_PROGRESS.md`, `TODO.md`.
-   Checks run: `npm.cmd run build` (`tsc -b && vite build`),
    `npm.cmd run lint` (`oxlint`).
-   Results: Build passed (exit 0, 41 modules); `oxlint` passed (0
    warnings, 0 errors across 15 files).
-   Remaining issues: Outer planets, starfield, and camera controls
    pending next approval.
-   Next task: Await user approval for Phase 2C (Outer Planets).

### 2026-12-11 --- Phase 2A (Sun and Lighting)

-   Changes: Scoped implementation strictly to Phase 2A: procedural
    emissive Sun sphere (`src/three/planets/Sun.tsx`), Sun `pointLight`,
    `SolarLighting` (`src/three/lighting/SolarLighting.tsx`), and
    `createSunSurfaceTexture`. Preserved Phase 1 UI shell.
-   Files changed: `src/three/lighting/SolarLighting.tsx`,
    `src/three/planets/Sun.tsx`,
    `src/three/materials/proceduralTextures.ts`,
    `src/data/planets/planets.ts`, `src/three/scene/SolarisCanvas.tsx`,
    `src/components/layout/AppShell.tsx`, `DEVELOPMENT_PROGRESS.md`,
    `TODO.md` (removed non-2A planet/orbit/starfield/camera files).
-   Checks run: `npm.cmd run build` (`tsc -b && vite build`),
    `npm.cmd run lint` (`oxlint`).
-   Results: Build passed (exit 0, 40 modules); `oxlint` passed (0
    warnings, 0 errors across 14 files).
-   Remaining issues: Planets, starfield, and camera controls pending
    next approval.
-   Next task: Await user approval for next Phase 2 step.

### 2026-12-11 --- Phase 1 visual verification

-   Changes: None (verification only; no code or architecture changes).
-   Files changed: `DEVELOPMENT_PROGRESS.md`.
-   Checks run: Started Vite dev server (`npm.cmd run dev -- --port 5173`)
    and inspected `http://localhost:5173/` in browser at `1280x800`
    (desktop) and `375x812` (mobile).
-   Results: `0` console/page errors, `0` failed network requests (21/21
    succeeded), `<canvas data-engine="three.js r187">` mounted and
    resized cleanly on both viewports, loading overlay dismissed after
    initialization, no error fallback triggered.
-   Remaining issues: None blocking Phase 1. Note that error-boundary
    and WebGL-unsupported fallback UIs were verified by code inspection
    rather than fault injection in the live browser.
-   Next task: Phase 2 --- Sun and planets (awaiting user approval).

### 2026-12-11 --- Phase 0 & Phase 1 (Foundation)

-   Changes: Copied SOLARIS docs to workspace root, recorded Phase 0
    discovery, scaffolded Vite + React + TypeScript project, installed
    `three`, `@react-three/fiber`, and `@types/three`, and implemented
    shared styling tokens, responsive `AppShell`, `ErrorBoundary`,
    `LoadingOverlay`, and minimal `SolarisCanvas`.
-   Files changed: `ARCHITECTURE.md`, `DEVELOPMENT_PROGRESS.md`,
    `TODO.md`, `package.json`, `index.html`, `src/index.css`,
    `src/main.tsx`, `src/styles/tokens.css`,
    `src/components/layout/AppShell.tsx`,
    `src/components/layout/AppShell.css`,
    `src/components/layout/ErrorBoundary.tsx`,
    `src/components/layout/LoadingOverlay.tsx`,
    `src/three/scene/SolarisCanvas.tsx`, `src/app/App.tsx`.
-   Checks run: `npm.cmd run build` (`tsc -b && vite build`),
    `npm.cmd run lint` (`oxlint`).
-   Results: Build and TypeScript check passed (exit 0, 34 modules);
    `oxlint` passed (0 warnings, 0 errors).
-   Remaining issues: Live browser/mobile viewport verification not yet
    run; Vite chunk-size warning (>500 kB due to Three.js bundle)
    deferred for later optimization.
-   Next task: Phase 2 --- Sun and planets (awaiting user approval).

### 2026-12-12 --- Fully Draggable Control Panel (Mobile + Laptop + Desktop)

-   Changes:
    -   Created `src/components/controls/panelDragUtils.ts` (`clampPanelPosition`) and `src/components/controls/panelDragUtils.test.ts` to clamp 2D floating panel coordinates within viewport bounds across drags, mode switches, resizes, and orientation changes.
    -   Refactored `src/components/controls/SimulationControls.tsx`, `src/components/controls/SimulationControls.css`, and `src/app/App.tsx` so the simulation control panel renders inside `.solaris-viewport` with a dedicated `.sim-drag-handle` (`touch-action: none`, pointer capture, `stopPropagation`, `Dock` button / double-click reset), supporting free 2D mouse and one-finger touch dragging while preserving all existing controls and keeping `MusicControls` mounted across `Expanded`, `Compact`, and `Hidden` modes.
-   Files changed: `src/components/controls/panelDragUtils.ts`, `src/components/controls/panelDragUtils.test.ts`, `src/components/controls/SimulationControls.tsx`, `src/components/controls/SimulationControls.css`, `src/app/App.tsx`.
-   Checks run: All 12 unit test files (`node`), `npm.cmd run build` (`tsc -b && vite build`), `npm.cmd run lint` (`oxlint`), and live browser verification on `http://localhost:4173/` across desktop (`1280×800`) and mobile (`393×852`, `390×844`, `440×956`).
-   Results: All 12 unit test files passed; `npm.cmd run build` passed (78 modules, `845ms`); `npm.cmd run lint` passed (0 warnings, 0 errors across 57 files); live browser verified 2D mouse & touch dragging, edge clamping, position preservation across `Expanded` / `Compact` (`301.98×96.4` desktop, `293.98×96.4` mobile) / `Hidden` (`Controls` restore pill), `Dock` reset, normal button/slider clicks without triggering drag, resize/orientation re-clamping, and zero overlap between top-right `Controls` pill and top-left `SelectionBadge`.
-   Remaining issues: None blocking; ready to commit and push to `origin/main` upon user approval.
-   Next task: Await user approval.

### 2026-12-12 --- Collapsible Control Dashboard (Mobile + Desktop)

-   Changes:
    -   Added `DashboardMode` (`"expanded" | "compact" | "hidden"`) to `src/components/layout/AppShell.tsx`, `src/components/layout/AppShell.css`, and `src/app/App.tsx`, hiding the bottom dock and footer in `compact` and `hidden` modes so `.solaris-viewport` (and the WebGL `<Canvas>`) expands to use the full available screen space.
    -   Added `Compact` and `Hide UI` buttons to `src/components/controls/SimulationControls.tsx` while keeping `<SimulationControls />` and `<MusicControls />` mounted (via `.sim-controls-dock-hidden`) so background music, simulation clock, speed, and rotation states are never interrupted.
    -   Added `FloatingDashboardOverlay` (`src/components/controls/SimulationControls.tsx` & `SimulationControls.css`) rendering a floating Compact toolbar (`Play`/`Pause`, `Spin On`/`Spin Off`, `Overview`, `Expand`, `Hide`) and a floating `Controls` restore pill in `hidden` mode, anchored bottom-left on desktop and top-left inside `.solaris-viewport` on mobile (`<= 640px`) with safe-area insets to avoid overlapping the 3D scene or `BodyInfoPanel`.
-   Files changed: `src/app/App.tsx`, `src/components/layout/AppShell.tsx`, `src/components/layout/AppShell.css`, `src/components/controls/SimulationControls.tsx`, `src/components/controls/SimulationControls.css`.
-   Checks run: All 11 unit test files (`node`), `npm.cmd run build` (`tsc -b && vite build`), `npm.cmd run lint` (`oxlint`), and autonomous browser verification on `http://localhost:4173/` across desktop (`1280×800`) and mobile (`393×852`, `390×844`, `440×956`).
-   Results:
    -   Autonomous browser verifier rated **APPROVED WITH MINOR ISSUES**: confirmed 3D Solar System rendering, continuous 360° axial rotation on Earth/planets/Sun, Moon orbital motion, RotationControls (`Spin On`/`Spin Off`, `0.5x`–`4x`, `Reset Spin`, per-body `Pause`/`Resume`), desktop mouse orbit/zoom/pan/double-click focus, collapsible dashboard (`Expanded`/`Compact`/`Hide UI`/`Controls`), mobile draggable bottom sheet (`Collapse`/`Minimize`/`Expand`/`Close`), and zero horizontal overflow at `393×852`, `390×844`, and `440×956`.
    -   Post-verification fixes applied: moved mobile `.sim-floating-compact` and `.sim-floating-restore` to top-right (`right: var(--space-2)`) so they no longer overlap the top-left `SelectionBadge`; reset mobile `sheetState` to `"expanded"` when clicking `Close` so re-selecting the same body opens expanded.
    -   All 11 unit test files, `npm.cmd run build` (77 modules), and `npm.cmd run lint` (0 warnings, 0 errors) passed after the final edit.
-   Remaining issues: Minor desktop search placeholder text truncation (`"Search planets & moon"`), initial browser media-range `net::ERR_ABORTED` before `/audio/background-music.mp3` streams with HTTP `206`, and re-checking the two post-verification CSS/state fixes in a browser.
-   Next task: Await user approval or manual browser verification.

### 2026-12-12 --- 360° Celestial Rotation & Smooth Mobile Navigation

-   Changes:
    -   Created `src/simulation/rotation/rotationState.ts` (`RotationController`) synchronized with `SimulationDriver` in `src/three/scene/SolarisCanvas.tsx`, supporting continuous 360° axial rotation, prograde/retrograde direction preservation, global Play/Pause, speed presets (`0.5x`, `1x`, `2x`, `4x`), Reset Spin, and per-body axial pause/resume without resetting angles on selection change.
    -   Integrated `RotationController` and `onDoubleClick` focus into `src/three/planets/Planet.tsx`, `src/three/moons/Moon.tsx` (adding axial rotation to all 18 moons), and `src/three/planets/Sun.tsx`, plus `requestBodyFocus` in `src/store/selectionStore.ts`.
    -   Added `src/components/controls/RotationControls.tsx` and wired it into `src/components/controls/SimulationControls.tsx`.
    -   Added `getCameraControlTuning(isTouchDevice)` in `src/three/camera/cameraFocus.ts` and updated `src/three/camera/CameraControls.tsx` with touch detection, lower mobile `rotateSpeed`/`zoomSpeed`/`panSpeed`, higher mobile `dampingFactor`, `THREE.TOUCH.ROTATE` + `THREE.TOUCH.DOLLY_PAN` (one-finger rotate, two-finger pinch zoom, two-finger pan), and focus-request tracking.
    -   Added `src/simulation/rotation/rotationState.test.ts` and extended `src/three/camera/cameraFocus.test.ts`.
-   Files changed: `src/simulation/rotation/rotationState.ts`, `src/simulation/rotation/rotationState.test.ts`, `src/three/scene/SolarisCanvas.tsx`, `src/three/planets/Planet.tsx`, `src/three/moons/Moon.tsx`, `src/three/planets/Sun.tsx`, `src/store/selectionStore.ts`, `src/three/camera/cameraFocus.ts`, `src/three/camera/cameraFocus.test.ts`, `src/three/camera/CameraControls.tsx`, `src/components/controls/RotationControls.tsx`, `src/components/controls/SimulationControls.tsx`.
-   Checks run: All 11 unit test files (`node`), `npm.cmd run build` (`tsc -b && vite build`), `npm.cmd run lint` (`oxlint`); live browser subagent (`flash`) failed with `RESOURCE_EXHAUSTED (code 429)`, so browser verification was not performed by the agent.
-   Results: All 11 unit test files passed; `npm.cmd run build` passed (77 modules, `1.37s`); `npm.cmd run lint` passed (0 warnings, 0 errors across 55 files). Local production preview started at `http://localhost:4173/` with a manual verification checklist provided to the user.
-   Remaining issues: Live browser verification of Sun/planet/moon 360° axial rotation, rotation controls, desktop mouse navigation, and mobile touch navigation (`393×852`, `390×844`) remains **Not tested** pending manual browser inspection.
-   Next task: Await user approval (or manual browser check / instruction on browser subagent).

### 2026-12-12 --- Mobile Draggable Information Panel & 9-Section Scientific Order

-   Changes:
    -   Transformed `src/components/panels/BodyInfoPanel.tsx` and `src/components/panels/BodyInfoPanel.css` into a 3-state draggable mobile bottom sheet (`expanded` / `collapsed` / `minimized`) at `<= 640px` using pointer-capture drag gestures on `.body-info-drag-zone` (`touch-action: none`, `stopPropagation`, `48px` threshold) and keyboard-accessible handle/buttons (`Collapse`, `Minimize`, `Expand`, `Close`), while preserving the desktop floating card layout.
    -   Enforced the exact 9-section order across the Sun, all 8 planets, and all 18 moons: (1) Overview, (2) Physical Properties (strictly Diameter, Mass, Surface Gravity, Mean Density), (3) Moons / Natural Satellites (with clickable modeled moon summaries showing diameter, orbital period, and parent distance), (4) Fun Fact, (5) Average Temperature, (6) Orbital Information, (7) Composition & Atmosphere, (8) Discovery, (9) Sources & Notes.
    -   Added educational introductions, unique fun facts, and NASA/JPL surface temperature data for all 18 moons in `src/data/educationalInfo.ts` and `src/data/scientificProfile.ts` (exposing `modeledMoons`).
    -   Made the Sun selectable and searchable in `src/store/selectionStore.ts`, `src/utils/searchBodies.ts`, `src/three/camera/cameraFocus.ts`, and `src/three/planets/Sun.tsx` (updating `selectionStore.test.ts` and `searchBodies.test.ts` to 27 bodies and `scientificProfile.test.ts` to validate all 27 profiles).
-   Files changed: `src/components/panels/BodyInfoPanel.tsx`, `src/components/panels/BodyInfoPanel.css`, `src/data/educationalInfo.ts`, `src/data/scientificProfile.ts`, `src/data/scientificProfile.test.ts`, `src/store/selectionStore.ts`, `src/store/selectionStore.test.ts`, `src/utils/searchBodies.ts`, `src/utils/searchBodies.test.ts`, `src/three/camera/cameraFocus.ts`, `src/three/planets/Sun.tsx`.
-   Checks run: All 10 unit test files (`node`), `npm.cmd run build` (`tsc -b && vite build`), `npm.cmd run lint` (`oxlint`), and live browser verification on `http://localhost:4173/` at `440×956`, `393×852`, `390×844`, and desktop `1280×800`.
-   Results: All 10 unit tests passed; build passed (75 modules, `623ms`); lint passed (0 warnings, 0 errors across 52 files); live browser verified pointer drag `expanded -> collapsed -> minimized -> expanded`, 3D Earth visibility when collapsed, exact 9-section order (Earth, Sun, Saturn -> Titan), zero horizontal overflow, accessible bottom controls, and preserved desktop layout.
-   Remaining issues: None blocking; changes are ready to be committed and pushed to `origin/main` for Vercel redeployment upon user approval.
-   Next task: Await user approval.

### 2026-12-12 --- Mobile Information Panel Scroll Fix

-   Changes:
    -   Refactored `src/components/panels/BodyInfoPanel.tsx` and `src/components/panels/BodyInfoPanel.css` to separate the pinned `.body-info-header` (`flex-shrink: 0`) from a dedicated `.body-info-scroll` body (`flex: 1; min-height: 0; overflow-y: auto; -webkit-overflow-scrolling: touch; overscroll-behavior: contain; touch-action: pan-y`), preventing flexbox child shrinking and enabling smooth touch scrolling on mobile.
    -   Added automatic scroll-to-top reset on `selectedId` change and increased mobile sheet `max-height` to `66%` while keeping bottom simulation controls and footer accessible.
-   Files changed: `src/components/panels/BodyInfoPanel.tsx`, `src/components/panels/BodyInfoPanel.css`.
-   Checks run: All 10 unit test files (`node`), `npm.cmd run build` (`tsc -b && vite build`), `npm.cmd run lint` (`oxlint`), and live mobile browser verification on `http://localhost:4173/` at `440×956` and `390×844`.
-   Results: All 10 unit tests passed; build passed (75 modules); lint passed (0 warnings, 0 errors); live mobile browser verified pinned header, smooth vertical scrolling to the bottom of every section (Overview, Physical Properties, Orbital Information, Moons, Fun Fact, Composition & Atmosphere, Discovery where present, Sources & Notes), zero horizontal overflow, accessible simulation controls, object switching (Earth, Jupiter, Saturn, Titan), and Close behavior.
-   Remaining issues: Searching `"Sun"` returns no match because `searchBodies` indexes only the 8 planets and 18 moons (pre-existing behavior); Earth has `discovery: null` so no Discovery section is rendered for Earth.
-   Next task: Commit and push fix to `origin/main` so Vercel redeploys automatically, or await user approval.

### 2026-12-12 --- Expanded Scientific Information Panels (Sun & 8 Planets)

-   Changes:
    -   Added NASA Science & JPL Physical Parameters sources in `src/data/sources/sources.ts` and verified IAU-recognized moon counts against NASA JPL Solar System Dynamics (`https://ssd.jpl.nasa.gov/sats/discovery.html`).
    -   Created `src/data/educationalInfo.ts` storing structured NASA/JPL educational introductions, thumbnails (`textures/2k_*.jpg`), average temperatures (°C) with range/level notes, composition/atmosphere summaries, solar-specific metrics (age, photosphere & core temperatures, composition, rotation), date-stamped known astronomical moon counts (`2026-12-12`: Sun 0, Mercury 0, Venus 0, Earth 1, Mars 2, Jupiter 115, Saturn 293, Uranus 29, Neptune 16), and unique fun facts.
    -   Updated `src/data/scientificProfile.ts` to expose `diameter`, `averageDistanceAU`, `averageTemperature`, `temperatureNote`, `compositionAndAtmosphere`, `knownMoons`, `modeledMoonsCount` (dynamically derived from `MOONS_DATA`, totaling 18), `solarMetrics`, `funFact`, and deduplicated sources.
    -   Polished `src/components/panels/BodyInfoPanel.tsx` and `src/components/panels/BodyInfoPanel.css` to follow the exact section order (1. Overview, 2. Physical Properties, 3. Orbital Information [planets/moons], 4. Moons [separating Known Moons from Modeled in SOLARIS], 5. Fun Fact with astronomy ringed-planet icon, 6. Composition & Atmosphere), followed by Discovery and Sources & Notes.
    -   Extended `src/data/scientificProfile.test.ts` to validate all 9 Sun/planet educational profiles, unique fun facts, verified moon counts, and 18 modeled moon count.
-   Files changed: `src/data/sources/sources.ts`, `src/data/educationalInfo.ts`, `src/data/scientificProfile.ts`, `src/data/scientificProfile.test.ts`, `src/components/panels/BodyInfoPanel.tsx`, `src/components/panels/BodyInfoPanel.css`.
-   Checks run: All 10 unit test files (`node`), `npm.cmd run build` (`tsc -b && vite build`), `npm.cmd run lint` (`oxlint`).
-   Results: All 10 unit test files passed; `npm.cmd run build` passed; `npm.cmd run lint` passed (0 warnings, 0 errors).
-   Remaining issues: Live browser visual inspection of all 9 upgraded panels on desktop and mobile pending manual verification.
-   Next task: Await user approval.

### 2026-12-12 --- Background Music Integration

-   Changes:
    -   Copied user-provided MP3 unmodified (`6,270,720` bytes) to `public/audio/background-music.mp3`.
    -   Added `src/audio/backgroundMusicPreferences.ts` for `localStorage` persistence (`solaris:music:preferences`), volume clamping, and mute/volume computation, plus unit tests in `src/audio/backgroundMusicPreferences.test.ts`.
    -   Added `src/audio/useBackgroundMusic.ts` managing HTML5 `<audio>` seamless looping (`loop = true`), `requestAnimationFrame` fade-in (`750ms`) and fade-out (`450ms`), and autoplay-safe user-interaction gating.
    -   Added `src/components/controls/MusicControls.tsx` and `src/components/controls/MusicControls.css` with Play/Pause, Mute/Unmute, and responsive volume slider matching the dark glassmorphic control bar, integrated into `src/components/controls/SimulationControls.tsx`.
-   Files changed: `public/audio/background-music.mp3`, `src/audio/backgroundMusicPreferences.ts`, `src/audio/backgroundMusicPreferences.test.ts`, `src/audio/useBackgroundMusic.ts`, `src/components/controls/MusicControls.tsx`, `src/components/controls/MusicControls.css`, `src/components/controls/SimulationControls.tsx`.
-   Checks run: All 10 unit test files (`node`), `npm.cmd run build` (`tsc -b && vite build`), `npm.cmd run lint` (`oxlint`).
-   Results: All 10 unit test files passed; `npm.cmd run build` passed (74 modules, 536ms); `npm.cmd run lint` passed (0 warnings, 0 errors across 51 files).
-   Remaining issues: Live browser audio playback and fade verification pending manual inspection.
-   Next task: Await user approval.

### 2026-12-11 --- Documentation baseline

-   Created initial PRD, architecture proposal, roadmap, TODO list and
    progress checkpoint.
-   No application source files changed.
-   No build or runtime verification performed.
-   Next: inspect repository and reconcile proposed architecture with
    actual code.

Add future entries using:

### YYYY-MM-DD --- Short task name

-   Changes:
-   Files changed:
-   Checks run:
-   Results:
-   Remaining issues:
-   Next task:

## 7. Handoff instructions

At the start of every new AI coding session: 1. Read this file. 2. Read
`PRD.md`, `TODO.md` and `ARCHITECTURE.md` as needed. 3. Inspect the
relevant source files and current git diff. 4. Confirm the last verified
checkpoint. 5. Continue only the next approved task.

Before ending a session: 1. Save work. 2. Run relevant checks. 3. Update
this file and `TODO.md`. 4. Record any unverified or incomplete changes.
5. State one clear next action.

Never claim a task is verified unless a check was actually performed.
