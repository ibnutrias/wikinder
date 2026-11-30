"use client";

import { useCopy } from "@/lib/i18n";

export function SkipLink(): React.ReactElement {
  const COPY = useCopy();

  return (
    <a
      href="#konten"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[var(--radius-selector)] focus:bg-primary focus:px-4 focus:py-3 focus:t-14 focus:font-semibold focus:text-primary-content"
    >
      {COPY.skipToContent}
    </a>
  );
}
