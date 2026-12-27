/** Colour tokens. One light theme for now. A dark theme is deferred, and would add a second set of values for these same roles. */

/** The two brand colours. */
export const brand = {
  pomeloWhite: '#F9FFE3',
  forestGreen: '#014421',
} as const;

/** Chestnut, the accent brown. */
export const chestnut = {
  fill: '#7A3E1F',
  onFill: '#FFFFFF',
  text: '#7A3E1F',
  soft: '#F4E4DD',
} as const;

export const colors = {
  page: '#FFFFFF',
  /** Second tone: bands, wells and chips. */
  subtle: brand.pomeloWhite,
  surface: '#FFFFFF',
  line: '#E1E6D1',
  /** Control edges. 3:1 or better on page, surface and subtle. */
  edge: '#4C765A',
  ink: brand.forestGreen,
  inkMuted: '#2D583F',
  primary: brand.forestGreen,
  onPrimary: brand.pomeloWhite,
  primarySoft: '#E7F3CD',
  accent: chestnut.fill,
  onAccent: chestnut.onFill,
  accentSoft: chestnut.soft,
  link: chestnut.text,
  success: '#1F7A4D',
  successSoft: '#E3F1E0',
  warning: '#8A5A00',
  warningSoft: '#FFF1CC',
  danger: '#B3261E',
  dangerSoft: '#FCE7E3',
  info: '#1A6593',
  infoSoft: '#DCEBF5',
} as const;

export type ColorToken = keyof typeof colors;