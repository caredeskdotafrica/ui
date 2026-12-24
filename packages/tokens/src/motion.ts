/** Springy motion. Durations in ms. Under prefers-reduced-motion use `reducedMotion`. */
export const duration = { fast: 140, base: 240, slow: 360 } as const;

export const easing = {
  /** A slight overshoot. */
  spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
} as const;

export const reducedMotion = { duration: 0, easing: 'linear' } as const;