import {
  clearSelection,
  getSelectableBodyById,
  useSelectedBody,
} from "../../store/selectionStore";
import "./SelectionBadge.css";

/**
 * Displays the currently selected celestial body's name and a button to clear
 * the selection.
 */
export function SelectionBadge() {
  const selectedBody = useSelectedBody();
  if (!selectedBody) {
    return null;
  }

  const parentBody = selectedBody.parentId
    ? getSelectableBodyById(selectedBody.parentId)
    : null;

  return (
    <div
      className="selection-badge"
      role="status"
      aria-live="polite"
      aria-label={`Selected celestial body: ${selectedBody.name}`}
    >
      <span>{selectedBody.name}</span>
      {parentBody && (
        <span className="selection-badge-meta">Moon of {parentBody.name}</span>
      )}
      <button
        type="button"
        className="selection-clear-btn"
        aria-label="Clear selection"
        onClick={clearSelection}
      >
        Clear
      </button>
    </div>
  );
}
