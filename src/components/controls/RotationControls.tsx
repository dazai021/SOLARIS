import { useSyncExternalStore } from "react";
import {
  ROTATION_SPEED_OPTIONS,
  rotationController,
} from "../../simulation/rotation/rotationState";
import { useSelectedBody } from "../../store/selectionStore";

const subscribeRotation = (listener: () => void) =>
  rotationController.subscribe(listener);

/**
 * Accessible global and per-body 360-degree axial rotation controls
 * synchronized with the centralized RotationController.
 */
export function RotationControls() {
  const isRotating = useSyncExternalStore(
    subscribeRotation,
    () => rotationController.isPlaying(),
    () => rotationController.isPlaying()
  );
  const rotationSpeed = useSyncExternalStore(
    subscribeRotation,
    () => rotationController.getSpeedMultiplier(),
    () => rotationController.getSpeedMultiplier()
  );
  const selectedBody = useSelectedBody();
  const isSelectedBodyPaused = useSyncExternalStore(
    subscribeRotation,
    () => (selectedBody ? rotationController.isBodyPaused(selectedBody.id) : false),
    () => false
  );

  return (
    <div
      className="sim-controls-group"
      role="group"
      aria-label="Axial rotation controls"
    >
      <button
        type="button"
        className="sim-btn"
        aria-pressed={isRotating}
        aria-label={isRotating ? "Pause axial rotation" : "Resume axial rotation"}
        onClick={() => rotationController.togglePlaying()}
      >
        {isRotating ? "Spin On" : "Spin Off"}
      </button>

      <span className="sim-speed-label">Spin</span>
      {ROTATION_SPEED_OPTIONS.map((option) => (
        <button
          key={option}
          type="button"
          className="sim-btn"
          aria-pressed={rotationSpeed === option}
          aria-label={`Set axial rotation speed to ${option}x`}
          onClick={() => rotationController.setSpeedMultiplier(option)}
        >
          {option}x
        </button>
      ))}

      <button
        type="button"
        className="sim-btn"
        aria-label="Reset all axial rotation angles"
        onClick={() => rotationController.reset()}
      >
        Reset Spin
      </button>

      {selectedBody && (
        <button
          type="button"
          className="sim-btn"
          aria-pressed={!isSelectedBodyPaused}
          aria-label={
            isSelectedBodyPaused
              ? `Resume ${selectedBody.name} axial rotation`
              : `Pause ${selectedBody.name} axial rotation`
          }
          onClick={() => rotationController.toggleBodyPaused(selectedBody.id)}
        >
          {isSelectedBodyPaused
            ? `Resume ${selectedBody.name}`
            : `Pause ${selectedBody.name}`}
        </button>
      )}
    </div>
  );
}
