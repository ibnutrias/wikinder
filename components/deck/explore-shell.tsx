"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { ExploreView } from "@/components/deck/explore-view";
import { SessionProvider } from "@/components/deck/session-provider";
import { endCloseTransition, endOpenTransition } from "@/lib/open-veil";

/**
 * Next unmounts a page when you navigate away. The deck must not be rebuilt,
 * so its tree is mounted once from the root layout, then hidden with the
 * `hidden` attribute when another route is active. Everything lives on: the
 * current card, swipe history, undo stack, prefetched batches, filters and
 * window scroll. It only mounts on the first visit to `/`, so opening a deep
 * link never triggers a card request.
 */
let mountedEver = false;
const mountListeners = new Set<() => void>();

function markMounted(): void {
  if (mountedEver) return;
  mountedEver = true;
  for (const listener of mountListeners) listener();
}

function subscribeMounted(listener: () => void): () => void {
  mountListeners.add(listener);
  return () => mountListeners.delete(listener);
}

function getMounted(): boolean {
  return mountedEver;
}

function getMountedOnServer(): boolean {
  return false;
}

export function ExploreShell(): React.ReactElement | null {
  const pathname = usePathname();
  const active = pathname === "/";
  const mounted = useSyncExternalStore(subscribeMounted, getMounted, getMountedOnServer);
  const scrollY = useRef(0);
  const shellRef = useRef<HTMLDivElement>(null);
  const cameFromReader = useRef(false);

  useEffect(() => {
    if (pathname.startsWith("/read/")) cameFromReader.current = true;
  }, [pathname]);

  useEffect(() => {
    if (!active) return;
    markMounted();
    // Coming back to the deck must never leave the opening veil behind, and a
    // closing sheet lands on the card that is now on screen.
    endOpenTransition();
    const landedOnCard = endCloseTransition();

    // A quick return arrives before the closing sheet is even visible; then
    // the deck itself settles in instead of showing a blank sheet.
    if (cameFromReader.current) {
      cameFromReader.current = false;
      const node = shellRef.current;
      if (!landedOnCard && node) {
        node.classList.remove("deck-land");
        void node.offsetWidth;
        node.classList.add("deck-land");
        window.setTimeout(() => node.classList.remove("deck-land"), 420);
      }
    }
  }, [active]);

  useEffect(() => {
    if (!active) return;

    const restore = scrollY.current;
    let frame = 0;
    if (restore > 0) {
      // `html` scrolls smoothly; a restore should land instantly instead.
      const html = document.documentElement;
      const previousBehavior = html.style.scrollBehavior;
      html.style.scrollBehavior = "auto";
      frame = requestAnimationFrame(() => {
        window.scrollTo(0, restore);
        html.style.scrollBehavior = previousBehavior;
      });
    }

    const onScroll = (): void => {
      scrollY.current = window.scrollY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [active]);

  if (!mounted && !active) return null;

  return (
    <div ref={shellRef} hidden={!active}>
      <SessionProvider>
        <ExploreView active={active} />
      </SessionProvider>
    </div>
  );
}
