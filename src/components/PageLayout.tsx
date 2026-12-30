import type { ReactNode } from "react";

import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export function PageLayout({ children }: { children: ReactNode }) {
  return (
    <div className="larry-site" id="top">
      <div className="site-topline">
        <div className="site-wrap site-topline-inner">
          <span className="topline-label">
            <span className="topline-dot" aria-hidden="true" />
            Biomedical Engineering Services
          </span>
          <span className="site-topline-note">Installation · Maintenance · Repair · Calibration</span>
        </div>
      </div>
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}
