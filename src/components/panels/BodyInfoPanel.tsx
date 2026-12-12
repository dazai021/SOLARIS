import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { getBodyScientificRecord } from "../../data/scientificProfile";
import { SIMULATION_MODEL_NOTE } from "../../simulation/clock/simulationTime";
import {
  clearSelection,
  selectBody,
  useSelectedBodyId,
} from "../../store/selectionStore";
import { formatScientificMeasurement } from "../../utils/formatScientificValue";
import "./BodyInfoPanel.css";

type MobileSheetState = "expanded" | "collapsed" | "minimized";

const DRAG_THRESHOLD_PX = 48;

function formatTemperatureC(value: number | null): string {
  if (value === null || !Number.isFinite(value)) {
    return "Not available";
  }
  return `${value.toLocaleString("en-US")} °C`;
}

/**
 * Responsive scientific information panel:
 * - Desktop: fixed right-hand glassmorphic card with independent scroll body.
 * - Mobile (<= 640px): draggable 3-state bottom sheet (expanded / collapsed / minimized)
 *   so users can swipe down to reveal the 3D celestial body or swipe up to read all 9 sections.
 */
export function BodyInfoPanel() {
  const selectedId = useSelectedBodyId();
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [sheetStateByBody, setSheetStateByBody] = useState<{
    bodyId: string | null;
    state: MobileSheetState;
  }>({ bodyId: null, state: "expanded" });
  const [moonsListOpenByBody, setMoonsListOpenByBody] = useState<{
    bodyId: string | null;
    open: boolean;
  }>({ bodyId: null, open: true });
  const [dragOffsetY, setDragOffsetY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const dragSessionRef = useRef<{
    pointerId: number;
    startY: number;
    currentDeltaY: number;
  } | null>(null);

  const sheetState: MobileSheetState =
    sheetStateByBody.bodyId === selectedId ? sheetStateByBody.state : "expanded";
  const setSheetState = useCallback(
    (next: MobileSheetState) => {
      setSheetStateByBody({ bodyId: selectedId, state: next });
    },
    [selectedId]
  );

  const moonsListOpen =
    moonsListOpenByBody.bodyId === selectedId ? moonsListOpenByBody.open : true;
  const toggleMoonsList = useCallback(() => {
    setMoonsListOpenByBody((prev) => {
      const currentOpen = prev.bodyId === selectedId ? prev.open : true;
      return { bodyId: selectedId, open: !currentOpen };
    });
  }, [selectedId]);

  const record = useMemo(
    () => (selectedId ? getBodyScientificRecord(selectedId) : null),
    [selectedId]
  );

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [selectedId]);

  useEffect(() => {
    if (!selectedId) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        clearSelection();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedId]);

  const handleDragPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    // Only activate drag gestures on mobile viewports where bottom-sheet mode is active.
    if (typeof window !== "undefined" && window.innerWidth > 640) {
      return;
    }
    if ((event.target as HTMLElement).closest("button")) {
      return;
    }
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    dragSessionRef.current = {
      pointerId: event.pointerId,
      startY: event.clientY,
      currentDeltaY: 0,
    };
    setIsDragging(true);
    setDragOffsetY(0);
  };

  const handleDragPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const session = dragSessionRef.current;
    if (!session || session.pointerId !== event.pointerId) {
      return;
    }
    event.stopPropagation();
    const rawDelta = event.clientY - session.startY;
    // Clamp live drag offset so the sheet feels responsive without flying off-screen.
    const clampedDelta =
      sheetState === "expanded"
        ? Math.max(-24, Math.min(260, rawDelta))
        : sheetState === "collapsed"
          ? Math.max(-220, Math.min(120, rawDelta))
          : Math.max(-220, Math.min(24, rawDelta));
    session.currentDeltaY = clampedDelta;
    setDragOffsetY(clampedDelta);
  };

  const finishDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const session = dragSessionRef.current;
    if (!session || session.pointerId !== event.pointerId) {
      return;
    }
    event.stopPropagation();
    const delta = session.currentDeltaY;
    dragSessionRef.current = null;
    setIsDragging(false);
    setDragOffsetY(0);

    if (delta >= DRAG_THRESHOLD_PX) {
      if (sheetState === "expanded") {
        setSheetState("collapsed");
      } else if (sheetState === "collapsed") {
        setSheetState("minimized");
      }
    } else if (delta <= -DRAG_THRESHOLD_PX) {
      if (sheetState === "minimized") {
        setSheetState("collapsed");
      } else if (sheetState === "collapsed") {
        setSheetState("expanded");
      }
    }
  };

  if (!record) {
    return null;
  }

  const isStar = record.kind === "star" && record.solarMetrics !== null;
  const isPlanet = record.kind === "planet";
  const isMoon = record.kind === "moon";
  const thumbnailUrl = record.thumbnailPath
    ? `${import.meta.env.BASE_URL}${record.thumbnailPath}`
    : null;

  const sheetTransformStyle =
    isDragging && dragOffsetY !== 0
      ? { transform: `translateY(${dragOffsetY}px)` }
      : undefined;

  return (
    <aside
      className={`body-info-panel body-info-sheet-${sheetState}${isDragging ? " body-info-dragging" : ""}`}
      style={sheetTransformStyle}
      aria-label={`${record.name} scientific information`}
      data-sheet-state={sheetState}
    >
      {/* Mobile Drag Handle + Pinned Header */}
      <div
        className="body-info-drag-zone"
        onPointerDown={handleDragPointerDown}
        onPointerMove={handleDragPointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
      >
        <div
          className="body-info-drag-handle-bar"
          role="slider"
          aria-label="Drag panel up to expand or down to collapse"
          aria-valuemin={0}
          aria-valuemax={2}
          aria-valuenow={sheetState === "expanded" ? 2 : sheetState === "collapsed" ? 1 : 0}
          aria-valuetext={sheetState}
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown") {
              event.preventDefault();
              setSheetState(sheetState === "expanded" ? "collapsed" : "minimized");
            } else if (event.key === "ArrowUp") {
              event.preventDefault();
              setSheetState(sheetState === "minimized" ? "collapsed" : "expanded");
            }
          }}
        >
          <span className="body-info-drag-pill" aria-hidden="true" />
        </div>

        <header className="body-info-header">
          <div className="body-info-identity">
            {thumbnailUrl && (
              <div
                className={`body-info-thumb-wrap${record.id === "sun" ? " body-info-thumb-sun" : ""}`}
              >
                <img
                  src={thumbnailUrl}
                  alt={`${record.name} surface preview`}
                  className="body-info-thumb"
                  loading="lazy"
                />
                <span className="body-info-thumb-shade" aria-hidden="true" />
              </div>
            )}
            <div className="body-info-title-group">
              <h2 className="body-info-title">{record.name}</h2>
              <p className="body-info-subtitle">
                {record.classification}
                {record.parentBodyName ? ` · Orbits ${record.parentBodyName}` : ""}
              </p>
            </div>
          </div>

          <div className="body-info-header-actions">
            {sheetState === "expanded" && (
              <button
                type="button"
                className="body-info-action-btn body-info-mobile-only"
                aria-label="Collapse information panel to view 3D object"
                onClick={() => setSheetState("collapsed")}
              >
                Collapse
              </button>
            )}
            {sheetState === "collapsed" && (
              <>
                <button
                  type="button"
                  className="body-info-action-btn body-info-mobile-only"
                  aria-label="Expand information panel"
                  onClick={() => setSheetState("expanded")}
                >
                  Expand
                </button>
                <button
                  type="button"
                  className="body-info-action-btn body-info-mobile-only"
                  aria-label="Minimize information panel"
                  onClick={() => setSheetState("minimized")}
                >
                  Minimize
                </button>
              </>
            )}
            {sheetState === "minimized" && (
              <button
                type="button"
                className="body-info-action-btn body-info-mobile-only"
                aria-label="Reopen information panel"
                onClick={() => setSheetState("expanded")}
              >
                Expand
              </button>
            )}
            <button
              type="button"
              className="body-info-close"
              aria-label="Close information panel"
              onClick={() => {
                setSheetState("expanded");
                clearSelection();
              }}
            >
              Close
            </button>
          </div>
        </header>
      </div>

      {/* Independently Scrollable Scientific Content (Exact 9-Section Order) */}
      <div ref={scrollRef} className="body-info-scroll">
        {/* 1. Overview */}
        <section className="body-info-overview" aria-label="Overview">
          <span className="body-info-section-heading">Overview</span>
          <p className="body-info-intro">
            {record.introduction ??
              `${record.name} is a ${record.classification.toLowerCase()}${record.parentBodyName ? ` orbiting ${record.parentBodyName}` : ""}.`}
          </p>
        </section>

        {/* 2. Physical Properties (Strictly Diameter, Mass, Surface Gravity, Mean Density) */}
        <section className="body-info-section" aria-label="Physical Properties">
          <span className="body-info-section-heading">Physical Properties</span>
          <dl className="body-info-grid">
            <div className="body-info-card">
              <dt className="body-info-label">Diameter</dt>
              <dd className="body-info-value">
                {formatScientificMeasurement(record.diameter)}
              </dd>
            </div>

            <div className="body-info-card">
              <dt className="body-info-label">Mass</dt>
              <dd className="body-info-value">
                {formatScientificMeasurement(record.mass, { scientific: true })}
              </dd>
            </div>

            <div className="body-info-card">
              <dt className="body-info-label">Surface Gravity</dt>
              <dd className="body-info-value">
                {formatScientificMeasurement(record.surfaceGravity)}
              </dd>
            </div>

            <div className="body-info-card">
              <dt className="body-info-label">Mean Density</dt>
              <dd className="body-info-value">
                {formatScientificMeasurement(record.meanDensity)}
              </dd>
            </div>
          </dl>
        </section>

        {/* 3. Moons / Natural Satellites */}
        <section className="body-info-section" aria-label="Moons and Natural Satellites">
          <span className="body-info-section-heading">
            Moons / Natural Satellites
          </span>
          <div className="body-info-moons-card">
            {isMoon ? (
              <>
                <div className="body-info-moons-metrics">
                  <div className="body-info-moons-stat">
                    <span className="body-info-label">Parent Planet</span>
                    <span className="body-info-moons-modeled">
                      {record.parentBodyName ?? "Unknown"}
                    </span>
                  </div>
                  <div className="body-info-moons-stat">
                    <span className="body-info-label">Natural Satellites</span>
                    <span className="body-info-moons-count">0</span>
                  </div>
                </div>
                <p className="body-info-moons-meta">
                  No confirmed natural satellites (submoons).
                </p>
              </>
            ) : (
              <>
                <div className="body-info-moons-metrics">
                  <div className="body-info-moons-stat">
                    <span className="body-info-label">
                      {isStar ? "Known Natural Satellites" : "Known Moons"}
                    </span>
                    <span className="body-info-moons-count">
                      {record.knownMoons?.count ?? 0}
                    </span>
                  </div>
                  <div className="body-info-moons-stat">
                    <span className="body-info-label">Modeled in SOLARIS</span>
                    <span className="body-info-moons-modeled">
                      {record.modeledMoonsCount}
                    </span>
                  </div>
                </div>
                {record.knownMoons && (
                  <p className="body-info-moons-meta">
                    Verified {record.knownMoons.referenceDate} ·{" "}
                    <a
                      href={record.knownMoons.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="body-info-source-link"
                    >
                      {record.knownMoons.source}
                    </a>
                  </p>
                )}

                {record.modeledMoons.length > 0 && (
                  <div className="body-info-moons-list-wrap">
                    <button
                      type="button"
                      className="body-info-moons-toggle"
                      aria-expanded={moonsListOpen}
                      onClick={toggleMoonsList}
                    >
                      <span>
                        Modeled Moons ({record.modeledMoons.length})
                      </span>
                      <span>{moonsListOpen ? "Hide" : "Show"}</span>
                    </button>

                    {moonsListOpen && (
                      <ul className="body-info-moons-list">
                        {record.modeledMoons.map((moon) => (
                          <li key={moon.id} className="body-info-moon-item">
                            <button
                              type="button"
                              className="body-info-moon-btn"
                              onClick={() => selectBody(moon.id)}
                            >
                              <span className="body-info-moon-name">
                                {moon.name}
                              </span>
                              <span className="body-info-moon-meta">
                                Ø {moon.diameterKm.toLocaleString("en-US")} km ·{" "}
                                {Math.abs(moon.orbitalPeriodDays).toFixed(2)} d
                                {moon.orbitalPeriodDays < 0 ? " (retrograde)" : ""} ·{" "}
                                {moon.distanceFromParentKm.toLocaleString("en-US")} km
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </section>

        {/* 4. Fun Fact */}
        {record.funFact && (
          <section className="body-info-funfact" aria-label="Fun Fact">
            <div className="body-info-funfact-header">
              <svg
                className="body-info-funfact-icon"
                viewBox="0 0 16 16"
                width="14"
                height="14"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="8" cy="8" r="3.2" fill="currentColor" stroke="none" />
                <ellipse
                  cx="8"
                  cy="8"
                  rx="6.8"
                  ry="2.3"
                  transform="rotate(-24 8 8)"
                />
              </svg>
              <span className="body-info-funfact-label">Fun Fact</span>
            </div>
            <p className="body-info-funfact-text">{record.funFact}</p>
          </section>
        )}

        {/* 5. Average Temperature */}
        <section className="body-info-section" aria-label="Average Temperature">
          <span className="body-info-section-heading">Average Temperature</span>
          {isStar && record.solarMetrics ? (
            <dl className="body-info-grid">
              <div className="body-info-card">
                <dt className="body-info-label">Surface (Photosphere)</dt>
                <dd className="body-info-value">
                  ~{formatTemperatureC(record.solarMetrics.surfaceTemperatureC)}
                </dd>
              </div>
              <div className="body-info-card">
                <dt className="body-info-label">Core</dt>
                <dd className="body-info-value">
                  ~{formatTemperatureC(record.solarMetrics.coreTemperatureC)}
                </dd>
              </div>
            </dl>
          ) : (
            <div className="body-info-card">
              <span className="body-info-value">
                {record.averageTemperature.value !== null
                  ? formatTemperatureC(record.averageTemperature.value)
                  : "Not available in current dataset"}
              </span>
              {record.temperatureNote && (
                <span className="body-info-subvalue">{record.temperatureNote}</span>
              )}
            </div>
          )}
        </section>

        {/* 6. Orbital Information */}
        <section className="body-info-section" aria-label="Orbital Information">
          <span className="body-info-section-heading">Orbital Information</span>
          {isStar && record.solarMetrics ? (
            <dl className="body-info-grid">
              <div className="body-info-card">
                <dt className="body-info-label">Solar Age</dt>
                <dd className="body-info-value">{record.solarMetrics.age}</dd>
              </div>
              <div className="body-info-card">
                <dt className="body-info-label">Rotation Period</dt>
                <dd className="body-info-value">
                  {formatScientificMeasurement(record.rotationPeriod)}
                </dd>
              </div>
              <div className="body-info-card body-info-item-wide">
                <dt className="body-info-label">Heliocentric Orbit</dt>
                <dd className="body-info-value">
                  Not applicable (central star) · {record.solarMetrics.rotationDetail}
                </dd>
              </div>
            </dl>
          ) : (
            <dl className="body-info-grid">
              <div className="body-info-card body-info-item-wide">
                <dt className="body-info-label">
                  {isPlanet
                    ? "Distance from the Sun"
                    : `Distance from ${record.parentBodyName ?? "Parent"}`}
                </dt>
                <dd className="body-info-value">
                  {formatScientificMeasurement(record.averageOrbitalDistance)}
                  {record.averageDistanceAU.value !== null
                    ? ` (${record.averageDistanceAU.value} ${record.averageDistanceAU.unit})`
                    : ""}
                </dd>
              </div>

              <div className="body-info-card">
                <dt className="body-info-label">Rotation Period</dt>
                <dd className="body-info-value">
                  {record.rotationPeriod.value !== null
                    ? formatScientificMeasurement(record.rotationPeriod, {
                        noteRetrograde: true,
                      })
                    : isMoon
                      ? "Synchronous / tidally locked"
                      : "Not available"}
                </dd>
              </div>

              <div className="body-info-card">
                <dt className="body-info-label">Orbital Period</dt>
                <dd className="body-info-value">
                  {formatScientificMeasurement(record.orbitalPeriod, {
                    noteRetrograde: true,
                  })}
                </dd>
              </div>
            </dl>
          )}
        </section>

        {/* 7. Composition & Atmosphere */}
        <section className="body-info-section" aria-label="Composition and Atmosphere">
          <span className="body-info-section-heading">
            Composition &amp; Atmosphere
          </span>
          <p className="body-info-value">
            {record.compositionAndAtmosphere ?? "None / not available"}
          </p>
        </section>

        {/* 8. Discovery */}
        <section className="body-info-section" aria-label="Discovery">
          <span className="body-info-section-heading">Discovery</span>
          <p className="body-info-value">
            {record.discovery ?? "Not applicable / unrecorded"}
          </p>
        </section>

        {/* 9. Sources & Notes */}
        <section className="body-info-section" aria-label="Sources and Notes">
          <span className="body-info-section-heading">Sources &amp; Notes</span>
          <div className="body-info-sources">
            {record.sources
              .filter((src) => src.url.startsWith("https://"))
              .map((src) => (
                <a
                  key={src.url}
                  href={src.url}
                  target="_blank"
                  rel="noreferrer"
                  className="body-info-source-link"
                >
                  {src.name} ({src.accessedAt})
                </a>
              ))}
          </div>
          <p className="body-info-note">{SIMULATION_MODEL_NOTE}</p>
        </section>
      </div>
    </aside>
  );
}
