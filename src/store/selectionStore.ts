import { useSyncExternalStore } from "react";
import { MOONS_DATA } from "../data/moons/moons.ts";
import { PLANETS_DATA } from "../data/planets/planets.ts";
import type { CelestialBody } from "../types/celestial.ts";

const SELECTABLE_BODIES: CelestialBody[] = [...PLANETS_DATA, ...MOONS_DATA];
const SELECTABLE_MAP = new Map<string, CelestialBody>(
  SELECTABLE_BODIES.map((body) => [body.id, body])
);

let selectedBodyId: string | null = null;
let overviewResetVersion = 0;
const listeners = new Set<() => void>();

function emitChange(): void {
  for (const listener of listeners) {
    listener();
  }
}

export function subscribeSelection(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getSelectedBodyId(): string | null {
  return selectedBodyId;
}

export function getSelectableBodyById(id: string | null): CelestialBody | null {
  if (!id) {
    return null;
  }
  return SELECTABLE_MAP.get(id) ?? null;
}

export function selectBody(id: string | null): void {
  if (id !== null && !SELECTABLE_MAP.has(id)) {
    return;
  }
  if (selectedBodyId === id) {
    return;
  }
  selectedBodyId = id;
  emitChange();
}

export function clearSelection(): void {
  selectBody(null);
}

export function requestOverviewReset(): void {
  selectedBodyId = null;
  overviewResetVersion += 1;
  emitChange();
}

export function getOverviewResetVersion(): number {
  return overviewResetVersion;
}

export function useOverviewResetVersion(): number {
  return useSyncExternalStore(
    subscribeSelection,
    getOverviewResetVersion,
    getOverviewResetVersion
  );
}

export function useSelectedBodyId(): string | null {
  return useSyncExternalStore(
    subscribeSelection,
    getSelectedBodyId,
    getSelectedBodyId
  );
}

export function useSelectedBody(): CelestialBody | null {
  const id = useSelectedBodyId();
  return getSelectableBodyById(id);
}
