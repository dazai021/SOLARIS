import { useEffect, useMemo } from "react";
import { getBodyScientificRecord } from "../../data/scientificProfile";
import { SIMULATION_MODEL_NOTE } from "../../simulation/clock/simulationTime";
import {
  clearSelection,
  useSelectedBodyId,
} from "../../store/selectionStore";
import { formatScientificMeasurement } from "../../utils/formatScientificValue";
import "./BodyInfoPanel.css";

function formatTemperatureC(value: number | null): string {
  if (value === null || !Number.isFinite(value)) {
    return "Not available";
  }
  return `${value.toLocaleString("en-US")} °C`;
}

/**
 * Responsive scientific information panel displaying sourced physical,
 * orbital, moon-count, fun-fact, and atmospheric data in a consistent
 * section order for the Sun, all eight planets, and modeled moons.
 */
export function BodyInfoPanel() {
  const selectedId = useSelectedBodyId();
  const record = useMemo(
    () => (selectedId ? getBodyScientificRecord(selectedId) : null),
    [selectedId]
  );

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

  if (!record) {
    return null;
  }

  const isStar = record.kind === "star" && record.solarMetrics !== null;
  const isPlanet = record.kind === "planet";
  const thumbnailUrl = record.thumbnailPath
    ? `${import.meta.env.BASE_URL}${record.thumbnailPath}`
    : null;

  return (
    <aside
      className="body-info-panel"
      aria-label={`${record.name} scientific information`}
    >
      {/* 1. Overview */}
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
          <div>
            <h2 className="body-info-title">{record.name}</h2>
            <p className="body-info-subtitle">
              {record.classification}
              {record.parentBodyName ? ` · Orbits ${record.parentBodyName}` : ""}
            </p>
          </div>
        </div>
        <button
          type="button"
          className="body-info-close"
          aria-label="Close information panel"
          onClick={clearSelection}
        >
          Close
        </button>
      </header>

      {record.introduction && (
        <section className="body-info-overview" aria-label="Overview">
          <span className="body-info-section-heading">Overview</span>
          <p className="body-info-intro">{record.introduction}</p>
        </section>
      )}

      {/* 2. Physical Properties */}
      <section className="body-info-section" aria-label="Physical Properties">
        <span className="body-info-section-heading">Physical Properties</span>
        {isStar && record.solarMetrics ? (
          <dl className="body-info-grid">
            <div className="body-info-card">
              <dt className="body-info-label">Age</dt>
              <dd className="body-info-value">{record.solarMetrics.age}</dd>
            </div>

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
              <dt className="body-info-label">Surface Temp.</dt>
              <dd className="body-info-value">
                ~{formatTemperatureC(record.solarMetrics.surfaceTemperatureC)}
              </dd>
            </div>

            <div className="body-info-card">
              <dt className="body-info-label">Core Temp.</dt>
              <dd className="body-info-value">
                ~{formatTemperatureC(record.solarMetrics.coreTemperatureC)}
              </dd>
            </div>

            <div className="body-info-card body-info-item-wide">
              <dt className="body-info-label">Rotation Period</dt>
              <dd className="body-info-value">
                {formatScientificMeasurement(record.rotationPeriod)} ·{" "}
                {record.solarMetrics.rotationDetail}
              </dd>
            </div>
          </dl>
        ) : (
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

            {isPlanet && (
              <div className="body-info-card body-info-item-wide">
                <dt className="body-info-label">Average Temperature</dt>
                <dd className="body-info-value">
                  {formatTemperatureC(record.averageTemperature.value)}
                </dd>
                {record.temperatureNote && (
                  <span className="body-info-subvalue">{record.temperatureNote}</span>
                )}
              </div>
            )}
          </dl>
        )}
      </section>

      {/* 3. Orbital Information (planets & moons) */}
      {!isStar && (
        <section className="body-info-section" aria-label="Orbital Information">
          <span className="body-info-section-heading">Orbital Information</span>
          <dl className="body-info-grid">
            <div className="body-info-card body-info-item-wide">
              <dt className="body-info-label">
                {isPlanet ? "Distance from the Sun" : "Avg. Orbital Distance"}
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
                {formatScientificMeasurement(record.rotationPeriod, {
                  noteRetrograde: true,
                })}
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
        </section>
      )}

      {/* 4. Moons */}
      {record.knownMoons !== null && (
        <section className="body-info-section" aria-label="Moons">
          <span className="body-info-section-heading">Moons</span>
          <div className="body-info-moons-card">
            <div className="body-info-moons-metrics">
              <div className="body-info-moons-stat">
                <span className="body-info-label">
                  {isStar ? "Known Natural Satellites" : "Known Moons"}
                </span>
                <span className="body-info-moons-count">{record.knownMoons.count}</span>
              </div>
              <div className="body-info-moons-stat">
                <span className="body-info-label">Modeled in SOLARIS</span>
                <span className="body-info-moons-modeled">{record.modeledMoonsCount}</span>
              </div>
            </div>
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
          </div>
        </section>
      )}

      {/* 5. Fun Fact (immediately above Composition & Atmosphere) */}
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

      {/* 6. Composition & Atmosphere */}
      <section className="body-info-section" aria-label="Composition and Atmosphere">
        <span className="body-info-section-heading">Composition &amp; Atmosphere</span>
        <p className="body-info-value">
          {record.compositionAndAtmosphere ?? "None / not available"}
        </p>
      </section>

      {record.discovery && (
        <section className="body-info-section">
          <span className="body-info-label">Discovery</span>
          <p className="body-info-value">{record.discovery}</p>
        </section>
      )}

      {record.notableCharacteristics.length > 0 && (
        <section className="body-info-section">
          <span className="body-info-label">Notable Facts</span>
          <ul className="body-info-list">
            {record.notableCharacteristics.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </section>
      )}

      <section className="body-info-section">
        <span className="body-info-label">Sources &amp; Notes</span>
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
    </aside>
  );
}
