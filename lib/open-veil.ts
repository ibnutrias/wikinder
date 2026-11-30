/**
 * The card → article hand-over.
 *
 * A plain paper surface grows out of the card's rectangle until it covers the
 * viewport. As it settles, a skeleton of the article (the same shape as the
 * route's `loading.tsx`) fades in on top, so the wait never looks like a blank
 * page; once the reader has painted, both layers fade out together and the
 * article crossfades in. Only `transform` and `opacity` animate, so the move
 * stays on the compositor and never re-lays out or repaints the card's text
 * and images — that is what makes it smooth even while the next route is
 * still compiling.
 */

const VEIL_ID = "wk-open-veil";
const SKELETON_ID = "wk-open-skeleton";
const CLOSE_ID = "wk-close-veil";
const GROW_MS = 300;
const FADE_MS = 220;
const SHRINK_MS = 340;
const SKELETON_DELAY_MS = 140;
const FAILSAFE_MS = 10000;
const CLOSE_FAILSAFE_MS = 1400;
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

let startedAt = 0;
let failsafe: number | null = null;
let pendingEnd: number | null = null;
let closeEnded = false;

/** Respects both the in-app switch and the OS preference. */
function motionAllowed(): boolean {
  const preference = document.documentElement.getAttribute("data-motion");
  if (preference === "reduce") return false;
  if (preference === "full") return true;
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function clearTimers(): void {
  if (failsafe !== null) {
    window.clearTimeout(failsafe);
    failsafe = null;
  }
  if (pendingEnd !== null) {
    window.clearTimeout(pendingEnd);
    pendingEnd = null;
  }
}

function skeletonLine(width: string, height: string, top: string): string {
  return `<div style="width:${width};height:${height};margin-top:${top};border-radius:var(--radius-selector);background:var(--color-base-300)"></div>`;
}

/**
 * The article's silhouette: header strip, headline, byline and paragraph
 * lines. Fixed to the viewport (never scaled, so nothing stretches) and
 * hidden from assistive tech — the route announces its own busy state.
 */
function buildSkeleton(): HTMLElement {
  const wrap = document.createElement("div");
  wrap.id = SKELETON_ID;
  wrap.setAttribute("aria-hidden", "true");
  wrap.style.cssText = [
    "position:fixed",
    "inset:0",
    "pointer-events:none",
    "z-index:56",
    "background:var(--color-base-100)",
    "opacity:0",
    "will-change:opacity",
  ].join(";");

  const lines = Array.from({ length: 7 }, (_, index) =>
    skeletonLine(
      index === 6 ? "58%" : index === 0 ? "92%" : "100%",
      "1rem",
      index === 0 ? "2rem" : "0.75rem",
    ),
  ).join("");

  wrap.innerHTML = `<div class="animate-pulse">
    <div style="height:calc(3.5rem + env(safe-area-inset-top));border-bottom:1px solid var(--color-hairline)"></div>
    <div style="max-width:72ch;margin:0 auto;padding:40px 16px 0">
      ${skeletonLine("72%", "2.25rem", "0")}
      ${skeletonLine("10rem", "0.875rem", "0.75rem")}
      ${lines}
    </div>
  </div>`;

  return wrap;
}

function removeVeil(): void {
  document.getElementById(VEIL_ID)?.remove();
  document.getElementById(SKELETON_ID)?.remove();
}

function fadeOut(node: HTMLElement | null): void {
  if (!node) return;
  const animation = node.animate([{ opacity: 1 }, { opacity: 0 }], {
    duration: FADE_MS,
    easing: EASE,
    fill: "forwards",
  });
  animation.onfinish = () => node.remove();
}

/** Reveals whatever is underneath: paper and skeleton leave together. */
function fadeVeil(): void {
  fadeOut(document.getElementById(SKELETON_ID));
  fadeOut(document.getElementById(VEIL_ID));
}

/**
 * The reverse: the reader's page collapses back into the card. A full-screen
 * sheet is laid over the article, then shrinks onto the deck's card once the
 * deck is on screen again.
 */
export function beginCloseTransition(animated = true): void {
  if (typeof document === "undefined") return;
  clearTimers();
  removeVeil();
  document.getElementById(CLOSE_ID)?.remove();
  closeEnded = false;
  if (!animated || !motionAllowed()) return;

  const veil = document.createElement("div");
  veil.id = CLOSE_ID;
  veil.setAttribute("aria-hidden", "true");
  veil.style.cssText = [
    "position:fixed",
    "inset:0",
    "pointer-events:none",
    "z-index:55",
    "background:var(--color-base-100)",
    "opacity:0",
    "will-change:transform,opacity",
    "transform-origin:0 0",
    "backface-visibility:hidden",
  ].join(";");
  document.body.appendChild(veil);

  // Held back for a moment: a fast return is already on the deck again before
  // this ever becomes visible, so the user never stares at an empty sheet.
  veil.animate([{ opacity: 0 }, { opacity: 1 }], {
    duration: 140,
    delay: 200,
    easing: EASE,
    fill: "both",
  });

  // Nothing on screen may stay covered for long: if the deck never arrives
  // (going back to another route, a slow navigation), quietly fade instead.
  failsafe = window.setTimeout(() => {
    const sheet = document.getElementById(CLOSE_ID);
    if (!sheet) return;
    sheet.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: FADE_MS,
      easing: EASE,
      fill: "forwards",
    }).onfinish = () => sheet.remove();
  }, CLOSE_FAILSAFE_MS);
}

/**
 * Lands the closing sheet on the card.
 *
 * Returns `true` when it actually flew the sheet onto the card. Returns
 * `false` when there was nothing visible to land (no sheet, or the sheet had
 * not appeared yet because the deck arrived first) — the caller then plays
 * its own card-landing animation instead of showing a covered screen.
 */
export function endCloseTransition(): boolean {
  if (typeof document === "undefined") return false;
  const veil = document.getElementById(CLOSE_ID);
  if (!veil || closeEnded) return false;
  closeEnded = true;
  if (failsafe !== null) {
    window.clearTimeout(failsafe);
    failsafe = null;
  }

  // A fast navigation can land here while the sheet is still fading in, or
  // even before it starts. Start from whatever opacity it currently has, and
  // when it is still all but invisible, drop it rather than flash.
  const startOpacity = Number(window.getComputedStyle(veil).opacity) || 0;
  if (startOpacity < 0.35) {
    veil.remove();
    return false;
  }

  const target = document.querySelector("[data-open-source]");
  const rect = target?.getBoundingClientRect();

  if (!rect || rect.width < 1 || rect.height < 1) {
    fadeOut(veil);
    return false;
  }

  const landed = `translate3d(${rect.left}px, ${rect.top}px, 0) scale(${
    rect.width / window.innerWidth
  }, ${rect.height / window.innerHeight})`;

  veil.animate(
    [
      { transform: "none", opacity: startOpacity },
      { transform: landed, opacity: 1, offset: 0.72 },
      { transform: landed, opacity: 0 },
    ],
    {
      duration: SHRINK_MS,
      easing: EASE,
      fill: "forwards",
    },
  ).onfinish = () => veil.remove();

  return true;
}

/**
 * Starts the transition from `source` (the card surface) and shows the
 * article skeleton while the next route loads. Silently does nothing when
 * motion is off or the source has no measurable box.
 */
export function beginOpenTransition(source: Element | null, animated = true): void {
  if (typeof document === "undefined") return;
  clearTimers();
  removeVeil();
  if (!animated || !motionAllowed() || !source) return;

  const rect = source.getBoundingClientRect();
  if (rect.width < 1 || rect.height < 1) return;

  const veil = document.createElement("div");
  veil.id = VEIL_ID;
  veil.setAttribute("aria-hidden", "true");
  veil.style.cssText = [
    "position:fixed",
    "left:0",
    "top:0",
    "pointer-events:none",
    "z-index:55",
    `width:${Math.round(rect.width)}px`,
    `height:${Math.round(rect.height)}px`,
    "background:var(--color-base-100)",
    "will-change:transform,opacity",
    "backface-visibility:hidden",
  ].join(";");
  document.body.appendChild(veil);

  const skeleton = buildSkeleton();
  document.body.appendChild(skeleton);

  const scale = Math.max(window.innerWidth / rect.width, window.innerHeight / rect.height);
  const dx = window.innerWidth / 2 - (rect.left + rect.width / 2);
  const dy = window.innerHeight / 2 - (rect.top + rect.height / 2);

  veil.animate(
    [
      { opacity: 0, transform: "none" },
      { opacity: 0.94, offset: 0.3 },
      { opacity: 1, transform: `translate3d(${dx}px, ${dy}px, 0) scale(${scale})` },
    ],
    {
      duration: GROW_MS,
      easing: EASE,
      fill: "forwards",
    },
  );

  // The silhouette arrives as the paper finishes growing, so the wait reads as
  // "the article is being set", never as an empty page.
  skeleton.animate([{ opacity: 0 }, { opacity: 1 }], {
    duration: FADE_MS,
    delay: SKELETON_DELAY_MS,
    easing: EASE,
    fill: "both",
  });

  startedAt = performance.now();
  // A route that never arrives must not leave the screen covered.
  failsafe = window.setTimeout(fadeVeil, FAILSAFE_MS);
}

/**
 * Reveals whatever is underneath. Safe to call at any time; if the growth has
 * not finished yet, the fade waits for it so the two never overlap.
 */
export function endOpenTransition(): void {
  if (typeof document === "undefined") return;
  if (pendingEnd !== null) {
    window.clearTimeout(pendingEnd);
    pendingEnd = null;
  }
  if (failsafe !== null) {
    window.clearTimeout(failsafe);
    failsafe = null;
  }

  const remaining = GROW_MS - (performance.now() - startedAt);
  if (remaining > 0) {
    pendingEnd = window.setTimeout(fadeVeil, remaining);
    return;
  }
  fadeVeil();
}
