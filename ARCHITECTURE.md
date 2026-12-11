# SOLARIS --- Technical Architecture

**Status:** Confirmed for greenfield implementation (empty repository inspected on 2026-12-11).

## 1. Architecture principles

-   Keep astronomical data independent of rendering.
-   Keep simulation calculations independent of React components.
-   Keep scene objects reusable and data-driven.
-   Centralize simulation time and shared selection state.
-   Prefer small, testable modules.
-   Preserve the existing project structure when it is already sound.

## 2. Recommended technology

  Technology                        Responsibility
  --------------------------------- --------------------------------
  React                             Interface composition
  TypeScript                        Types and safer refactoring
  Vite                              Development server and build
  Three.js                          3D rendering
  React Three Fiber                 React integration for Three.js
  Drei                              Common R3F helpers
  Zustand                           Shared UI and simulation state
  CSS Modules or existing styling   Interface styling

Do not add a dependency until the existing project and its package
manifest have been inspected.

## 3. Suggested source structure

``` text
src/
  app/
    App.tsx
    providers/
  components/
    layout/
    panels/
    controls/
    navigation/
  three/
    scene/
    camera/
    lighting/
    planets/
    moons/
    materials/
    effects/
  simulation/
    clock/
    orbital/
    rotation/
    systems/
  data/
    planets/
    moons/
    sources/
  store/
  hooks/
  services/
  utils/
  styles/
  types/
```

This is a target structure, not an instruction to reorganize the
repository wholesale.

## 4. Major subsystems

### 4.1 Scene subsystem

Owns the Three.js scene, renderer configuration, camera, lighting,
starfield and scene-level performance settings.

### 4.2 Celestial body subsystem

Renders reusable Sun, planet and moon components from typed
configuration. Components should not contain duplicated astronomical
constants.

### 4.3 Astronomical data subsystem

Stores source values, units, metadata, source references and data
caveats. Keep physical values distinct from display-scale values.

### 4.4 Simulation subsystem

Owns simulation time, time scale, orbital position calculations and body
rotation. It must not depend on React rendering internals.

### 4.5 Interaction subsystem

Owns selection, hover where useful, camera focus requests, search and
visibility preferences.

### 4.6 UI subsystem

Displays navigation, information panels, simulation controls, loading
states and settings. It reads state and issues actions without owning
orbital calculations.

## 5. Data model sketch

``` ts
type Vector3Tuple = [number, number, number];

interface DataSource {
  name: string;
  url: string;
  accessedAt: string;
  notes?: string;
}

interface OrbitalElements {
  semiMajorAxisKm: number;
  eccentricity: number;
  inclinationDeg: number;
  longitudeAscendingNodeDeg?: number;
  argumentPeriapsisDeg?: number;
  meanAnomalyAtEpochDeg?: number;
  periodDays: number;
  epoch?: string;
}

interface RotationData {
  periodHours: number;
  axialTiltDeg?: number;
}

interface CelestialBody {
  id: string;
  name: string;
  kind: "star" | "planet" | "moon" | "dwarf-planet";
  parentId?: string;
  meanRadiusKm: number;
  massKg?: number;
  rotation?: RotationData;
  orbit?: OrbitalElements;
  texture?: {
    color?: string;
    normal?: string;
    roughness?: string;
  };
  sources: DataSource[];
}
```

Adapt the model as required by actual data sources. Do not fill
unavailable fields with fabricated values.

## 6. Simulation design

Use one centralized simulation clock.

Suggested flow:

1.  The clock stores simulation time and playback rate.
2.  Each frame computes the current simulation time.
3.  Orbital functions calculate positions from time and orbital
    elements.
4.  Rotation functions calculate body orientation.
5.  The rendering layer applies the resulting transforms.

Use delta time for frame-rate-independent animation. Pause must stop
simulation-time advancement, not merely hide the controls.

For an initial Keplerian model: - Compute mean anomaly from epoch and
mean motion. - Solve Kepler's equation for eccentric anomaly. - Derive
true anomaly and orbital radius. - Transform the orbital-plane position
using inclination and orientation angles.

Document assumptions, units and epoch. Add tests for known reference
cases.

## 7. Moon hierarchy

A moon's transform must be relative to its parent planet. The scene
graph should reflect parent-child relationships, while the simulation
model retains the moon's own orbital parameters.

Avoid treating moons as if they orbit the Sun directly.

## 8. Scale and coordinate conventions

Document: - World coordinate axes. - Distance unit. - Time unit. - Angle
unit. - Planet-size scale. - Distance compression or non-linear display
mapping. - Camera near/far limits.

Never mix physical distances and display distances in the same data
field. Provide explicit conversion functions.

## 9. State management

Zustand may hold: - Selected body ID. - Simulation play state. -
Simulation speed. - Simulation date/time. - Visibility preferences. -
Camera focus request. - Search query.

Avoid storing per-frame positions in global React state. Keep
high-frequency animation updates in the simulation/rendering layer to
prevent unnecessary React re-renders.

## 10. Asset management

For every texture or model, record: - Asset name. - Source URL. -
Creator or provider. - License and attribution requirements. -
Resolution. - Intended map type. - Loading fallback.

Do not assume an image is public domain merely because it appears on a
NASA-related page. Verify the specific asset's usage terms.

## 11. Performance strategy

-   Set a device-aware pixel ratio cap.
-   Use texture sizes appropriate to device capability.
-   Lazy-load nonessential assets.
-   Use frustum culling.
-   Avoid excessive dynamic shadows and post-processing.
-   Reuse geometries and materials where appropriate.
-   Dispose of textures, geometries and materials when no longer needed.
-   Provide quality presets or adaptive settings.
-   Profile before optimizing speculative bottlenecks.

## 12. Testing strategy

-   Unit tests for orbital calculations and unit conversions.
-   Data validation tests for required astronomical fields.
-   Component tests for panels and controls where practical.
-   Browser tests for selection and simulation workflows.
-   Production build verification.
-   Manual mobile touch testing on real devices.

## 13. Architecture decision log

Record important decisions here using this format:

  -----------------------------------------------------------------------
  Date              Decision          Reason            Consequence
  ----------------- ----------------- ----------------- -----------------
  2026-12-11        Adopt proposed    Empty repository  Proceed with Vite +
                    React + TS +      inspected; no     React + TS + R3F
                    R3F + Zustand     existing code to  foundation in Phase 1
                    architecture      reconcile         

  2026-12-11        Phase 9D          Photorealism      Added lazy-loaded CC BY 4.0
                    photorealistic    upgrade requested Solar System Scope 2K
                    textures &        by user           textures + MIT Three.js
                    shaders                             Earth normal/specular maps
                                                        with procedural fallbacks,
                                                        Earth day/night shader,
                                                        Sun limb/corona shaders,
                                                        and Milky Way skybox           

  -----------------------------------------------------------------------
