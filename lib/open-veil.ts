/**
 * The card → article hand-over.
 *
 * A plain paper surface grows out of the card's rectangle until it covers the
 * viewport, then fades once the reader has painted. Only `transform` and
 * `opacity` animate, so the move stays on the compositor and never re-lays out
 * or repaints the card's text and images — that is what makes it smooth even
 * while the next route is still compiling.
 */

const VEIL_ID = "wk-open-veil";
const CLOSE_ID = "wk-close-veil";
const GROW_MS = 300;
const FADE_MS = 220;
const SHRINK_MS = 340;
const FAILSAFE_MS = 10000;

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

function removeVeil(): void {
  document.getElementById(VEIL_ID)?.remove();
}

function fadeVeil(): void {
  const veil = document.getElementById(VEIL_ID);
  if (!veil) return;

  const animation = veil.animate([{ opacity: 1 }, { opacity: 0 }], {
    duration: FADE_MS,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
    fill: "forwards",
  });
  animation.onfinish = () => veil.remove();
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
    "will-change:transform,opacity",
    "transform-origin:0 0",
    "backface-visibility:hidden",
  ].join(";");
  document.body.appendChild(veil);

  veil.animate([{ opacity: 0 }, { opacity: 1 }], {
    duration: 140,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
    fill: "forwards",
  });

  // If the deck never reappears, drop the sheet rather than block the page.
  failsafe = window.setTimeout(() => {
    document.getElementById(CLOSE_ID)?.remove();
  }, 4000);
}

/** Lands the closing sheet on the card (or simply fades if there is none). */
export function endCloseTransition(): void {
  if (typeof document === "undefined") return;
  const veil = document.getElementById(CLOSE_ID);
  if (!veil || closeEnded) return;
  closeEnded = true;
  if (failsafe !== null) {
    window.clearTimeout(failsafe);
    failsafe = null;
  }

  const target = document.querySelector("[data-open-source]");
  const rect = target?.getBoundingClientRect();

  if (!rect || rect.width < 1 || rect.height < 1) {
    const out = veil.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: FADE_MS,
      fill: "forwards",
    });
    out.onfinish = () => veil.remove();
    return;
  }

  const landed = `translate3d(${rect.left}px, ${rect.top}px, 0) scale(${
    rect.width / window.innerWidth
  }, ${rect.height / window.innerHeight})`;

  const shrink = veil.animate(
    [
      { transform: "none", opacity: 1 },
      { transform: landed, opacity: 1, offset: 0.72 },
      { transform: landed, opacity: 0 },
    ],
    {
      duration: SHRINK_MS,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      fill: "forwards",
    },
  );
  shrink.onfinish = () => veil.remove();
}

/**
 * Starts the transition from `source` (the card surface). Silently does
 * nothing when motion is off or the source has no measurable box.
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
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      fill: "forwards",
    },
  );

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
