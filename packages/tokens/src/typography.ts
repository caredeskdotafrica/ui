/** Type tokens: Clash Display headings, Nunito body, major third (1.25) on a 16px base. */

export const fontFamily = {
  heading: "'Clash Display', 'Nunito', system-ui, -apple-system, 'Segoe UI', sans-serif",
  body: "'Nunito', system-ui, -apple-system, 'Segoe UI', sans-serif",
  mono: "ui-monospace, 'SFMono-Regular', Consolas, monospace",
} as const;

export const fontWeight = { regular: 400, medium: 500, semibold: 600, bold: 700 } as const;

export const baseFontSize = 16;
export const scaleRatio = 1.25;

const step = (n: number) => Math.round(baseFontSize * scaleRatio ** n);

/** Sizes in px. Headings use `fontFamily.heading`, body and small use `fontFamily.body`. */
export const fontSize = {
  small: step(-1),
  body: step(0),
  h3: step(1),
  h2: step(2),
  h1: step(3),
  display: step(4),
} as const;

export const lineHeight = { heading: 1.15, body: 1.5 } as const;

/** Clash Display needs a little extra word spacing and no negative tracking. */
export const wordSpacing = { heading: '0.08em' } as const;