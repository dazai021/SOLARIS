import type { ReactNode } from "react";
import "./AppShell.css";

export type DashboardMode = "expanded" | "compact" | "hidden";

interface AppShellProps {
  children: ReactNode;
  headerRight?: ReactNode;
  controls?: ReactNode;
  viewportOverlay?: ReactNode;
  dashboardMode?: DashboardMode;
}

/**
 * Responsive application shell providing the SOLARIS header, search slot,
 * full-bleed 3D viewport container, collapsible simulation controls slot, and footer.
 */
export function AppShell({
  children,
  headerRight,
  controls,
  viewportOverlay,
  dashboardMode = "expanded",
}: AppShellProps) {
  return (
    <div className={`solaris-shell solaris-dashboard-${dashboardMode}`}>
      <header className="solaris-header">
        <div className="solaris-brand">
          <h1 className="solaris-title">SOLARIS</h1>
          <p className="solaris-subtitle">3D Solar System Explorer</p>
        </div>
        <div className="solaris-header-meta">
          {headerRight}
          <span className="solaris-badge" aria-label="Application version 0.6">
            v0.6 Explorer
          </span>
        </div>
      </header>

      <main className="solaris-viewport" aria-label="3D Solar System Viewport">
        {children}
        {viewportOverlay}
      </main>

      {controls}

      {dashboardMode === "expanded" && (
        <footer className="solaris-footer">
          <span>Drag to orbit &middot; Scroll or pinch to zoom</span>
          <span>Educational Keplerian approximation &middot; Compressed scale</span>
        </footer>
      )}
    </div>
  );
}
