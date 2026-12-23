/**
 * Centralized motion tokens for both Design 01 and Design 02.
 */
export const MOTION_DURATIONS = {
  instant: 0.12,
  fast: 0.18,
  header: 0.22,
  pageEntrance: 0.25,
  standard: 0.28,
  drawer: 0.32,
  editorial: 0.45,
  slowReveal: 0.65,
  heroImage: 0.7,
} as const;

export const MOTION_EASE = {
  standard: [0.22, 1, 0.36, 1] as const,
  exit: [0.4, 0, 1, 1] as const,
} as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.16,
} as const;
