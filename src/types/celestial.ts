export type CelestialBodyKind = "star" | "planet" | "moon";

export interface DataSource {
  name: string;
  url: string;
  accessedAt: string;
  notes?: string;
}

export interface OrbitalElements {
  semiMajorAxisKm: number;
  eccentricity: number;
  inclinationDeg: number;
  longitudeAscendingNodeDeg?: number;
  argumentPeriapsisDeg?: number;
  meanAnomalyAtEpochDeg?: number;
  periodDays: number;
  epoch?: string;
}

export interface RotationData {
  periodHours: number;
  axialTiltDeg: number;
}

export interface VisualAppearance {
  baseColor: string;
  secondaryColor: string;
  accentColor: string;
  roughness: number;
  metalness?: number;
  emissiveColor?: string;
  emissiveIntensity?: number;
  hasRings?: boolean;
  hasAtmosphere?: boolean;
  atmosphereColor?: string;
  hasClouds?: boolean;
  initialAngleDeg: number;
}

export interface ScientificProfile {
  meanDensityGcm3: number | null;
  surfaceGravityMs2: number | null;
  atmosphereSummary: string | null;
  discovery: string | null;
}

export interface CelestialBody {
  id: string;
  name: string;
  kind: CelestialBodyKind;
  parentId?: string;
  classification: string;
  meanRadiusKm: number;
  massKg: number | null;
  rotation?: RotationData;
  orbit?: OrbitalElements;
  scientificProfile: ScientificProfile;
  appearance: VisualAppearance;
  notableCharacteristics?: string[];
  sources: DataSource[];
}

export interface MoonData extends CelestialBody {
  kind: "moon";
  parentId: string;
  orbit: OrbitalElements;
}
