import type { Metadata } from "next";
import { COPY } from "@/lib/copy";

export const metadata: Metadata = {
  title: `${COPY.nav.jelajah} · ${COPY.wordmark}`,
};

/**
 * The deck itself is mounted by `ExploreShell` in the root layout, which keeps
 * it alive across navigation. This route is the address that reveals it.
 */
export default function HomePage() {
  return null;
}
