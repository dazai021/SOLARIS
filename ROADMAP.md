# SOLARIS --- Development Roadmap

**Delivery approach:** Incremental, verified phases\
**AI environment:** Google Antigravity --- Gemini 4 Hydrogen Medium

## Working rules

-   Implement only the currently approved phase.
-   Inspect the relevant files before editing.
-   Prefer direct, bounded file changes over large generated
    explanations.
-   Do not regenerate working features.
-   Do not start the next phase automatically.
-   Run relevant checks before declaring a task complete.
-   Update `DEVELOPMENT_PROGRESS.md` and `TODO.md` after each task.
-   If context is running low, save a checkpoint and stop safely.

## Phase 0 --- Repository discovery

**Goal:** Understand the existing project before changing it.

Tasks: - Inspect repository structure and package manifest. - Identify
framework, entry points, scripts and existing features. - Check current
build and test status. - Identify reusable components and risks. -
Compare existing implementation with `PRD.md`. - Propose the smallest
safe first change.

Exit criteria: - Repository assessment documented. - `ARCHITECTURE.md`
reconciled with reality. - No unnecessary files or dependencies added.

## Phase 1 --- Foundation

**Goal:** Establish a working application shell and 3D rendering
foundation.

Tasks: - Configure or confirm React, TypeScript and Vite. - Add Three.js
/ React Three Fiber only if missing. - Establish basic scene and
renderer. - Create the main SOLARIS layout. - Add loading and error
states. - Establish shared styling tokens.

Exit criteria: - App starts and builds. - 3D canvas renders. - Layout
works at desktop and mobile widths.

## Phase 2 --- Sun and planets

**Goal:** Render the core Solar System.

Tasks: - Add the Sun and eight planets. - Create reusable celestial-body
components. - Add sourced texture assets. - Add lighting and
starfield. - Add camera orbit and zoom. - Add initial orbital paths.

Exit criteria: - All nine primary scene objects render. - Objects are
distinguishable. - Camera controls work. - Assets have recorded
provenance.

## Phase 3 --- Orbital simulation

**Goal:** Move from decorative animation to a centralized simulation.

Tasks: - Implement simulation clock. - Implement time scale, pause,
resume and reset. - Implement planetary rotation. - Implement orbital
position calculations. - Support elliptical orbital paths where data is
available. - Add simulation controls and date display.

Exit criteria: - Motion is driven by simulation time. - Speed changes
work consistently. - Pause and reset behave correctly. - Orbital math
has unit tests.

## Phase 4 --- Moon systems

**Goal:** Add the initial moon catalogue and correct parent
relationships.

Tasks: - Add typed moon data. - Add reusable moon rendering. - Implement
parent-relative orbital transforms. - Add moon visibility controls. -
Add selection support for moons.

Exit criteria: - Each implemented moon orbits its correct parent. - Moon
data is sourced. - Moon selection works.

## Phase 5 --- Selection and exploration

**Goal:** Make the scene explorable.

Tasks: - Add pointer and touch selection. - Add selected-object
highlighting. - Add smooth camera focus. - Add return-to-overview
behavior. - Add celestial-body search. - Handle rapid selection changes
safely.

Exit criteria: - Supported bodies can be selected. - Camera transitions
work. - Search and overview behavior work on desktop and mobile.

## Phase 6 --- Information system

**Goal:** Present useful astronomical information.

Tasks: - Build planet detail panel. - Build moon detail panel. - Display
values with units. - Add source and approximation notes where useful. -
Make panels responsive and dismissible.

Exit criteria: - Data matches selected body. - Missing values are
handled honestly. - Panels remain usable on narrow screens.

## Phase 7 --- Visual refinement

**Goal:** Improve fidelity without compromising usability.

Tasks: - Refine planetary materials. - Add atmospheric effects where
appropriate. - Add Saturn's rings. - Add Earth's cloud layer. - Refine
lighting and shadows. - Add optional effects with quality controls.

Exit criteria: - Effects are visually coherent. - Lower-performance
devices have a usable fallback. - No major regression in interaction or
performance.

## Phase 8 --- Mobile, accessibility and performance

**Goal:** Prepare the application for broad device support.

Tasks: - Tune touch controls. - Refine mobile information panels. - Add
keyboard and accessible labels. - Respect reduced-motion preferences. -
Add adaptive pixel ratio and quality settings. - Profile and optimize
bottlenecks. - Test on reference desktop and mobile devices.

Exit criteria: - Core journeys work on supported devices. - No essential
hover-only interactions. - Performance targets are measured and
documented. *(Note: Phase 8B–8C automated checks and bundle splitting passed;
desktop/mobile FPS profiling and Phase 7A/8A live browser inspection
remain pending manual inspection — see `DEVELOPMENT_PROGRESS.md` Section
3A.)*

## Phase 9 --- Release validation

**Goal:** Deliver a stable version 1.0.

Tasks: - Run unit and integration tests. - Run production build. - Test
all acceptance criteria in `PRD.md`. - Check console and network
errors. - Verify asset licensing and attribution. - Review
documentation. - Record known limitations.

Exit criteria: - All P0 acceptance criteria pass or have explicitly
approved exceptions. - Known issues are documented. - Release notes are
prepared. *(Phase 9B–9C status: automated tests, lint, and production build passed;
all 10 manual acceptance items in `DEVELOPMENT_PROGRESS.md` Section 3A
are recorded as `Not tested` pending user inspection.)*

## Change control

If scope or priorities change: 1. Record the requested change. 2.
Identify affected requirements and phases. 3. Explain impact on effort,
performance and scientific accuracy. 4. Update `PRD.md` and this roadmap
only after approval.

## Session handoff checklist

Before ending a development session: - \[ \] Save all working changes. -
\[ \] Run relevant checks. - \[ \] Update `DEVELOPMENT_PROGRESS.md`. -
\[ \] Update `TODO.md`. - \[ \] Record incomplete work and blockers. -
\[ \] State the exact next task.
