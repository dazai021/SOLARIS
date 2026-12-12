# SOLARIS --- TODO and Issue Tracker

This file tracks actionable work. Keep tasks small and verifiable.

## Current status

-   [x] Repository inspection completed.
-   [x] Existing architecture documented.
-   [x] First implementation phase approved.

## Backlog

### Foundation

-   [x] Inspect repository and package scripts.
-   [x] Confirm framework and existing application entry point.
-   [x] Confirm current build and test status.
-   [x] Establish or reconcile application shell.
-   [x] Establish 3D canvas and loading state.

### 3D Solar System

-   [x] Implement Sun.
-   [x] Implement Mercury.
-   [x] Implement Venus.
-   [x] Implement Earth.
-   [x] Implement Mars.
-   [x] Implement Jupiter.
-   [x] Implement Saturn and rings.
-   [x] Implement Uranus.
-   [x] Implement Neptune.
-   [x] Add starfield and lighting.
-   [ ] Add camera controls.

### Simulation

-   [x] Define coordinate and unit conventions.
-   [x] Define simulation epoch and time model.
-   [x] Implement centralized simulation clock.
-   [x] Implement orbital calculations.
-   [x] Implement planetary rotation.
-   [x] Implement play, pause, speed and reset.
-   [x] Add orbital calculation tests.

### Moons

-   [x] Add typed moon data.
-   [x] Implement parent-relative transforms.
-   [x] Add Earth's Moon.
-   [x] Add Phobos and Deimos.
-   [x] Add Jupiter's Galilean moons.
-   [x] Add selected Saturnian moons.
-   [x] Add selected Uranian moons.
-   [x] Add Triton.
-   [x] Add moon visibility and selection.

### Interaction and information

-   [x] Implement celestial-body selection.
-   [x] Implement selection highlighting.
-   [x] Implement camera focus transitions.
-   [x] Implement overview reset.
-   [x] Implement search.
-   [x] Implement planet information panel.
-   [x] Implement moon information panel.
-   [x] Add units and source notes.

### Responsive and quality

-   [x] Implement mobile touch navigation.
-   [x] Refine mobile information panel.
-   [x] Add keyboard accessibility.
-   [x] Add reduced-motion support.
-   [x] Add adaptive rendering quality.
-   [ ] Profile desktop performance. (Release limitation: pending manual browser FPS profiling; see `DEVELOPMENT_PROGRESS.md` Section 3A)
-   [ ] Profile mobile performance. (Release limitation: pending manual device FPS profiling; see `DEVELOPMENT_PROGRESS.md` Section 3A)
-   [x] Test production build. (Verified after 2D draggable 3-mode control panel: 12/12 unit tests, `tsc -b && vite build`, 0-warning `oxlint`, and live browser verification at `1280×800`, `393×852`, `390×844`, and `440×956`)

## Bugs

Add issues using this format:

-   [ ] **BUG-001 --- Short title**
    -   Reproduction:
    -   Expected:
    -   Actual:
    -   Severity:
    -   Status:

## Decisions needed

-   [x] Confirm existing repository stack before changing dependencies. (Greenfield: Vite + React + TypeScript + Three.js / R3F)
-   [x] Select and verify planetary texture sources and licenses. (Deterministic procedural CanvasTextures; zero external asset licensing issues)
-   [x] Choose documented visualization scale. (Power-law radius & orbit compression documented in `src/utils/scale.ts`)
-   [x] Choose supported browser and reference-device matrix. (Modern WebGL2 desktop & mobile browsers; documented in `README.md` and `DEVELOPMENT_PROGRESS.md` Section 3A)

## Completion rule

Only check a task when its implementation has been inspected and the
relevant verification has passed. Move completed tasks into
`DEVELOPMENT_PROGRESS.md` when useful.
