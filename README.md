# SOLARIS — 3D Solar System Explorer

SOLARIS is an interactive, scientifically grounded 3D Solar System exploration web application built with React, TypeScript, Vite, Three.js, and React Three Fiber.

## Project Preview

![SOLARIS 3D Solar System Explorer Overview](screenshots/solaris-overview.jpg)

## Features

- **Sun & Eight Planets:** Photographic-textured Sun with layered corona, prominences, and point lighting, plus Mercury, Venus, Earth (clouds, night lights, normal/specular maps, Fresnel atmosphere), Mars, Jupiter, Saturn (radial C/B/A rings + Cassini Division), Uranus, and Neptune, set inside a 3D Milky Way and deep-space starfield.
- **18 Major Moons:** Parent-relative orbital mechanics and scene-graph hierarchy for Earth's Moon, Phobos, Deimos, the Galilean moons, five Saturnian moons, five Uranian moons, and retrograde Triton, with a `Moons` visibility toggle.
- **Centralized Keplerian Simulation:** Frame-rate-independent `SimulationClock` with Play/Pause, speed presets (`1d/s`–`200d/s`), Reset to J2000.0, simulated UTC date display, and elliptical orbital paths.
- **Selection, Search & Camera Focus:** Pointer/touch selection with geometric highlights, case-insensitive partial-name search across all 26 bodies, smooth camera focus/tracking, and `Overview` reset.
- **Scientific Information Panels:** Responsive desktop drawer / mobile bottom sheet organized into Overview, Physical Properties, Orbital Information, Moons (distinguishing NASA/JPL officially recognized moon counts from SOLARIS's 18 modeled moons), Fun Fact, Composition & Atmosphere, and NASA/JPL references.
- **Background Music:** Seamless looping ambient audio with Play/Pause, Mute/Unmute, volume slider, smooth fade-in/out, user-interaction autoplay compliance, and `localStorage` preference persistence.
- **Performance & Accessibility:** Lazy-loaded 3D engine, adaptive DPR, `Effects` toggle, portrait overview framing, keyboard search navigation (`ArrowUp`/`ArrowDown`/`Enter`/`Escape`), and `prefers-reduced-motion` support.

## Technology Stack

- React 19, TypeScript, Vite 8
- Three.js & React Three Fiber
- Oxlint

## Installation & Development

```bash
npm install
npm run dev
```

On Windows PowerShell with restricted script execution, use `npm.cmd` instead of `npm`.

## Production Build & Deployment

```bash
npm run build
npm run preview
```

`npm run build` runs `tsc -b && vite build` and outputs a static bundle to `dist/` suitable for any static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages).

## Scientific Accuracy & Credits

- **Educational Approximation:** Planetary and lunar positions use an unperturbed two-body Keplerian model fixed at the J2000.0 epoch, not a research-grade ephemeris.
- **Display Scale:** Planet radii and orbital distances use documented power-law compression (`src/utils/scale.ts`) so the entire Solar System is viewable together; underlying physical values remain separate.
- **Data Sources:** NASA GSFC Planetary & Sun Fact Sheets, NASA JPL Approximate Positions of the Planets, and NASA JPL Planetary Satellite Physical & Mean Orbital Parameters.
- **Visual Assets:** 2K planetary, lunar, cloud, ring, Sun, and Milky Way textures from [Solar System Scope](https://www.solarsystemscope.com/textures/) (CC BY 4.0); Earth normal and specular maps from [Three.js](https://github.com/mrdoob/three.js/tree/dev/examples/textures/planets) (MIT); remaining lunar textures, procedural fallbacks, and GLSL shaders generated at runtime.
