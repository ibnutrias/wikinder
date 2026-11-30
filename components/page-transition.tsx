"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * A route-level entrance. Re-keying on the pathname remounts the wrapper, so
 * the CSS animation restarts on every navigation. The duration is driven by
 * `data-motion`, so the in-app motion setting can switch it off wholesale.
 */
export function PageTransition({ children }: { children: ReactNode }): React.ReactElement {
  const pathname = usePathname();
  return (
    <div key={pathname} className="page-enter">
      {children}
    </div>
  );
}
