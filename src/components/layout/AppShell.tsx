import type { ReactNode } from "react";
import "./AppShell.css";

interface AppShellProps {
  children: ReactNode;
  headerRight?: ReactNode;
  controls?: ReactNode;
}

/**
 * Responsive application shell providing the SOLARIS header, search slot,
 * full-bleed 3D viewport container, simulation controls slot, and footer.
 */
export function AppShell({ children, headerRight, controls }: AppShellProps) {
  return (
    <div className="solaris-shell">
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
      </main>

      {controls}

      <footer className="solaris-footer">
        <span>Drag to orbit &middot; Scroll or pinch to zoom</span>
        <span>Educational Keplerian approximation &middot; Compressed scale</span>
      </footer>
    </div>
  );
}
