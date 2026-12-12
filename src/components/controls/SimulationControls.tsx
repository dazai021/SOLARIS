import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { simulationClock } from "../../simulation/clock/simulationClock";
import {
  j2000DaysToDate,
  SIMULATION_MODEL_NOTE,
} from "../../simulation/clock/simulationTime";
import { rotationController } from "../../simulation/rotation/rotationState";
import { requestOverviewReset } from "../../store/selectionStore";
import type { DashboardMode } from "../layout/AppShell";
import { MusicControls } from "./MusicControls";
import { clampPanelPosition, type PanelPosition } from "./panelDragUtils";
import { RotationControls } from "./RotationControls";
import "./SimulationControls.css";

const SPEED_OPTIONS = [
  { label: "1d/s", value: 1 },
  { label: "10d/s", value: 10 },
  { label: "50d/s", value: 50 },
  { label: "200d/s", value: 200 },
] as const;

const EDGE_PADDING_PX = 8;

function formatSimulationDate(daysSinceJ2000: number): string {
  return j2000DaysToDate(daysSinceJ2000).toISOString().slice(0, 10);
}

const subscribeRotation = (listener: () => void) =>
  rotationController.subscribe(listener);

interface SimulationControlsProps {
  showMoons: boolean;
  onToggleMoons: () => void;
  effectsEnabled: boolean;
  onToggleEffects: () => void;
  dashboardMode: DashboardMode;
  onChangeDashboardMode: (mode: DashboardMode) => void;
}

/**
 * Responsive, 2D-draggable simulation control panel supporting Expanded, Compact,
 * and Hidden modes across desktop, laptop, and mobile touch viewports while
 * keeping MusicControls mounted so audio playback is never interrupted.
 */
export function SimulationControls({
  showMoons,
  onToggleMoons,
  effectsEnabled,
  onToggleEffects,
  dashboardMode,
  onChangeDashboardMode,
}: SimulationControlsProps) {
  const panelRef = useRef<HTMLElement | null>(null);
  const [panelPosition, setPanelPosition] = useState<PanelPosition | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const dragSessionRef = useRef<{
    pointerId: number;
    startClientX: number;
    startClientY: number;
    originX: number;
    originY: number;
    viewportWidth: number;
    viewportHeight: number;
    panelWidth: number;
    panelHeight: number;
  } | null>(null);

  const [isPlaying, setIsPlaying] = useState(() => simulationClock.isPlaying());
  const [speed, setSpeed] = useState(() =>
    simulationClock.getSpeedDaysPerSecond()
  );
  const [displayDate, setDisplayDate] = useState(() =>
    formatSimulationDate(simulationClock.getSimulationDays())
  );
  const isRotating = useSyncExternalStore(
    subscribeRotation,
    () => rotationController.isPlaying(),
    () => rotationController.isPlaying()
  );

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setIsPlaying(simulationClock.isPlaying());
      setDisplayDate(formatSimulationDate(simulationClock.getSimulationDays()));
    }, 200);
    return () => window.clearInterval(intervalId);
  }, []);

  const reclampToViewport = useCallback(() => {
    const panelEl = panelRef.current;
    const containerEl = panelEl?.parentElement;
    if (!panelEl || !containerEl) {
      return;
    }
    setPanelPosition((prev) => {
      if (!prev) {
        return null;
      }
      return clampPanelPosition(
        prev,
        { width: panelEl.offsetWidth, height: panelEl.offsetHeight },
        { width: containerEl.clientWidth, height: containerEl.clientHeight },
        EDGE_PADDING_PX
      );
    });
  }, []);

  useEffect(() => {
    const handleResize = () => {
      reclampToViewport();
    };
    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleResize);
    };
  }, [reclampToViewport]);

  const handleModeSwitch = (nextMode: DashboardMode) => {
    onChangeDashboardMode(nextMode);
    if (nextMode !== "hidden") {
      requestAnimationFrame(() => {
        reclampToViewport();
      });
    }
  };

  const handleTogglePlay = () => {
    const next = !simulationClock.isPlaying();
    simulationClock.setPlaying(next);
    setIsPlaying(next);
  };

  const handleSpeedChange = (nextSpeed: number) => {
    simulationClock.setSpeed(nextSpeed);
    setSpeed(nextSpeed);
  };

  const handleReset = () => {
    simulationClock.reset(0);
    setDisplayDate(formatSimulationDate(0));
  };

  const handleDragPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("button")) {
      return;
    }
    const panelEl = panelRef.current;
    const containerEl = panelEl?.parentElement;
    if (!panelEl || !containerEl) {
      return;
    }

    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);

    const panelRect = panelEl.getBoundingClientRect();
    const containerRect = containerEl.getBoundingClientRect();
    const originX = panelPosition?.x ?? panelRect.left - containerRect.left;
    const originY = panelPosition?.y ?? panelRect.top - containerRect.top;

    dragSessionRef.current = {
      pointerId: event.pointerId,
      startClientX: event.clientX,
      startClientY: event.clientY,
      originX,
      originY,
      viewportWidth: containerEl.clientWidth,
      viewportHeight: containerEl.clientHeight,
      panelWidth: panelEl.offsetWidth,
      panelHeight: panelEl.offsetHeight,
    };
    setIsDragging(true);
  };

  const handleDragPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const session = dragSessionRef.current;
    if (!session || session.pointerId !== event.pointerId) {
      return;
    }
    event.stopPropagation();

    const nextPos = clampPanelPosition(
      {
        x: session.originX + (event.clientX - session.startClientX),
        y: session.originY + (event.clientY - session.startClientY),
      },
      { width: session.panelWidth, height: session.panelHeight },
      { width: session.viewportWidth, height: session.viewportHeight },
      EDGE_PADDING_PX
    );
    setPanelPosition(nextPos);
  };

  const finishDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const session = dragSessionRef.current;
    if (!session || session.pointerId !== event.pointerId) {
      return;
    }
    event.stopPropagation();
    dragSessionRef.current = null;
    setIsDragging(false);
  };

  const positionStyle =
    panelPosition !== null
      ? {
          left: `${panelPosition.x}px`,
          top: `${panelPosition.y}px`,
          right: "auto",
          bottom: "auto",
        }
      : undefined;

  return (
    <>
      <section
        ref={panelRef}
        className={`sim-controls sim-controls-mode-${dashboardMode}${panelPosition !== null ? " sim-controls-floating" : ""}${isDragging ? " sim-controls-dragging" : ""}${dashboardMode === "hidden" ? " sim-controls-dock-hidden" : ""}`}
        style={positionStyle}
        aria-label="Simulation time controls"
        aria-hidden={dashboardMode === "hidden"}
        title={SIMULATION_MODEL_NOTE}
      >
        {/* Dedicated Drag Handle Bar (Mouse + One-Finger Touch) */}
        <div
          className="sim-drag-handle"
          role="group"
          aria-label="Drag control panel handle"
          onPointerDown={handleDragPointerDown}
          onPointerMove={handleDragPointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          onDoubleClick={() => setPanelPosition(null)}
        >
          <div className="sim-drag-grip">
            <span className="sim-drag-pill" aria-hidden="true" />
            <span className="sim-drag-hint">Drag</span>
          </div>

          <div className="sim-drag-mode-actions">
            {panelPosition !== null && (
              <button
                type="button"
                className="sim-btn sim-handle-btn"
                aria-label="Reset control panel to default bottom position"
                onClick={() => setPanelPosition(null)}
              >
                Dock
              </button>
            )}
            {dashboardMode === "expanded" ? (
              <button
                type="button"
                className="sim-btn sim-handle-btn"
                aria-label="Collapse controls to compact toolbar"
                onClick={() => handleModeSwitch("compact")}
              >
                Compact
              </button>
            ) : (
              <button
                type="button"
                className="sim-btn sim-handle-btn sim-compact-expand"
                aria-label="Expand full control dashboard"
                onClick={() => handleModeSwitch("expanded")}
              >
                Expand
              </button>
            )}
            <button
              type="button"
              className="sim-btn sim-handle-btn"
              aria-label="Hide all controls for full-screen Solar System view"
              onClick={() => handleModeSwitch("hidden")}
            >
              Hide
            </button>
          </div>
        </div>

        {/* Compact Toolbar Row (Visible in Compact Mode) */}
        {dashboardMode === "compact" && (
          <div
            className="sim-compact-row"
            role="toolbar"
            aria-label="Compact simulation controls"
          >
            <button
              type="button"
              className="sim-btn sim-compact-btn"
              aria-pressed={isPlaying}
              aria-label={isPlaying ? "Pause simulation" : "Play simulation"}
              onClick={handleTogglePlay}
            >
              {isPlaying ? "Pause" : "Play"}
            </button>

            <button
              type="button"
              className="sim-btn sim-compact-btn"
              aria-pressed={isRotating}
              aria-label={
                isRotating ? "Pause axial rotation" : "Resume axial rotation"
              }
              onClick={() => rotationController.togglePlaying()}
            >
              {isRotating ? "Spin On" : "Spin Off"}
            </button>

            <button
              type="button"
              className="sim-btn sim-compact-btn"
              aria-label="Reset camera to Solar System overview"
              onClick={requestOverviewReset}
            >
              Overview
            </button>
          </div>
        )}

        {/* Full Controls Body (Kept mounted in Compact/Hidden so MusicControls audio persists) */}
        <div
          className={`sim-controls-body${dashboardMode !== "expanded" ? " sim-controls-body-hidden" : ""}`}
        >
          <div className="sim-controls-group">
            <button
              type="button"
              className="sim-btn"
              aria-pressed={isPlaying}
              aria-label={isPlaying ? "Pause simulation" : "Play simulation"}
              onClick={handleTogglePlay}
            >
              {isPlaying ? "Pause" : "Play"}
            </button>

            <button
              type="button"
              className="sim-btn"
              aria-label="Reset simulation to J2000 epoch"
              onClick={handleReset}
            >
              Reset
            </button>

            <button
              type="button"
              className="sim-btn"
              aria-pressed={showMoons}
              aria-label={showMoons ? "Hide moons" : "Show moons"}
              onClick={onToggleMoons}
            >
              Moons
            </button>

            <button
              type="button"
              className="sim-btn"
              aria-pressed={effectsEnabled}
              aria-label={
                effectsEnabled
                  ? "Disable visual effects"
                  : "Enable visual effects"
              }
              onClick={onToggleEffects}
            >
              Effects
            </button>

            <button
              type="button"
              className="sim-btn"
              aria-label="Reset camera to Solar System overview"
              onClick={requestOverviewReset}
            >
              Overview
            </button>
          </div>

          <div
            className="sim-controls-group"
            role="group"
            aria-label="Simulation speed"
          >
            <span className="sim-speed-label">Speed</span>
            {SPEED_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                className="sim-btn"
                aria-pressed={speed === option.value}
                aria-label={`Set simulation speed to ${option.value} days per second`}
                onClick={() => handleSpeedChange(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>

          <RotationControls />

          <MusicControls />

          <div className="sim-date">
            <span className="sim-date-caption">Simulated Date (UTC)</span>
            <time dateTime={displayDate}>{displayDate}</time>
          </div>
        </div>
      </section>

      {dashboardMode === "hidden" && (
        <button
          type="button"
          className="sim-floating-restore"
          aria-label="Show control dashboard"
          onClick={() => handleModeSwitch("expanded")}
        >
          <svg
            viewBox="0 0 16 16"
            width="14"
            height="14"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            <path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11" />
          </svg>
          <span>Controls</span>
        </button>
      )}
    </>
  );
}
