"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useCopy } from "@/lib/i18n";

/** Server metadata is the Indonesian default; this syncs the tab title. */
export function DocumentTitle(): null {
  const COPY = useCopy();
  const pathname = usePathname();

  useEffect(() => {
    if (pathname.startsWith("/read/")) return;
    const page =
      pathname === "/settings"
        ? COPY.pengaturan.judul
        : pathname === "/collection"
          ? COPY.koleksi.judul
          : COPY.nav.jelajah;
    document.title = `${page} · ${COPY.wordmark}`;
  }, [COPY, pathname]);

  return null;
}
