import { describe, expect, it } from 'vitest';
import { colors, cssRoot, cssVariables, fontSize, space } from './index';

function luminance(hex: string): number {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0]! + 0.7152 * c[1]! + 0.0722 * c[2]!;
}
const ratio = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi! + 0.05) / (lo! + 0.05);
};

describe('colour pairs meet WCAG 2.2 AA', () => {
  const text: [string, string][] = [
    [colors.ink, colors.page], [colors.ink, colors.subtle], [colors.inkMuted, colors.page], [colors.inkMuted, colors.subtle],
    [colors.onPrimary, colors.primary], [colors.primary, colors.primarySoft], [colors.link, colors.page], [colors.link, colors.subtle],
    [colors.onAccent, colors.accent], [colors.accent, colors.accentSoft], [colors.success, colors.successSoft],
    [colors.warning, colors.warningSoft], [colors.danger, colors.dangerSoft], [colors.danger, colors.page], [colors.info, colors.infoSoft],
  ];
  it.each(text)('%s on %s is at least 4.5:1', (fg, bg) => expect(ratio(fg, bg)).toBeGreaterThanOrEqual(4.5));
  it.each([colors.page, colors.surface, colors.subtle])('control edge on %s is at least 3:1', (bg) => expect(ratio(colors.edge, bg)).toBeGreaterThanOrEqual(3));
});

describe('scales', () => {
  it('follows a major third from 16px', () => expect(fontSize).toEqual({ small: 13, body: 16, h3: 20, h2: 25, h1: 31, display: 39 }));
  it('is on a 4px base', () => expect(space[4]).toBe(16));
});

describe('css variables', () => {
  it('prefixes every property with --cd-', () => expect(Object.keys(cssVariables()).every((k) => k.startsWith('--cd-'))).toBe(true));
  it('renders a :root block', () => expect(cssRoot()).toMatch(/^:root \{\n {2}--cd-color-page: #FFFFFF;/));
});