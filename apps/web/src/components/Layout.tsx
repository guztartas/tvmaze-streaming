import { memo } from "react";
import { Link } from "react-router-dom";
import type { ReactNode } from "react";

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="app-shell">
      <header className="app-header">
        <Link to="/" className="brand">
          <span className="brand-mark">SE</span>
          <div>
            <p className="brand-title">Series Explorer</p>
            <p className="brand-subtitle">Find, track, and discuss episodes</p>
          </div>
        </Link>
        <div className="header-cta">
          <span className="status-pill">TV Maze API</span>
        </div>
      </header>
      <main className="app-main">{children}</main>
    </div>
  );
};

const MemoizedLayout = memo(Layout);
MemoizedLayout.displayName = "Layout";

export default MemoizedLayout;
