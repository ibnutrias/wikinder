"use client";

import { useReducedMotion } from "framer-motion";
import { useSettings } from "./store";

/** One rhythm for every surface: enters decelerate, nothing overshoots. */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const DURATION = {
  fast: 0.14,
  base: 0.24,
  slow: 0.34,
} as const;

export const SPRING = {
  type: "spring",
  stiffness: 420,
  damping: 36,
  mass: 0.9,
} as const;

export const SPRING_SOFT = {
  type: "spring",
  stiffness: 280,
  damping: 32,
  mass: 0.9,
} as const;

/**
 * Whether animated movement should run. The in-app preference wins, then the
 * OS. CSS transitions/animations are handled separately by the `data-motion`
 * attribute that StoreBridge mirrors onto <html>.
 */
export function useMotionEnabled(): boolean {
  const prefersReduced = useReducedMotion();
  const { motion } = useSettings();

  if (motion === "reduce") return false;
  if (motion === "full") return true;
  return !prefersReduced;
}
