interface LoadingOverlayProps {
  label?: string;
}

/**
 * Accessible loading indicator shown while the 3D scene or assets initialize.
 */
export function LoadingOverlay({
  label = "Initializing 3D viewport...",
}: LoadingOverlayProps) {
  return (
    <div
      className="solaris-status-card"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="solaris-spinner" aria-hidden="true" />
      <p className="solaris-status-message">{label}</p>
    </div>
  );
}
