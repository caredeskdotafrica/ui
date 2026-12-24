/** Space tokens on a 4px base. `space[n]` is n steps; values are px. */
export const spaceUnit = 4;

const steps = [0, 1, 2, 3, 4, 6, 8, 10, 12, 16] as const;

export const space = Object.fromEntries(steps.map((s) => [s, s * spaceUnit])) as {
  readonly [K in (typeof steps)[number]]: number;
};

/** Default control height in px. */
export const controlHeight = 40;