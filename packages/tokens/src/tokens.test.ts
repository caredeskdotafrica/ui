import { describe, expect, it } from 'vitest';
import { brand, colors, controlHeight, cssRoot, cssVariables, duration, easing, fontSize, radius, reducedMotion, shadow, space } from './index';

function luminance(hex: string): number {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0]! + 0.7152 * c[1]! + 0.0722 * c[2]!;
}
const ratio = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi! + 0.05) / (lo! + 0.05);
};

describe('every text pair meets WCAG 2.2 AA (4.5:1)', () => {
  const grounds = [colors.page, colors.surface, colors.subtle] as const;
  const onGrounds = [colors.ink, colors.inkMuted, colors.primary, colors.link, colors.accent, colors.success, colors.warning, colors.danger, colors.info];
  const pairs: [string, string][] = [
    ...onGrounds.flatMap((fg) => grounds.map((bg): [string, string] => [fg, bg])),
    ...[colors.primarySoft, colors.accentSoft, colors.successSoft, colors.warningSoft, colors.dangerSoft, colors.infoSoft].flatMap((bg) =>
      [colors.ink, colors.inkMuted].map((fg): [string, string] => [fg, bg]),
    ),
    [colors.onPrimary, colors.primary],
    [colors.primary, colors.primarySoft],
    [colors.onAccent, colors.accent],
    [colors.accent, colors.accentSoft],
    [colors.success, colors.successSoft],
    [colors.warning, colors.warningSoft],
    [colors.danger, colors.dangerSoft],
    [colors.info, colors.infoSoft],
  ];
  it.each(pairs)('%s on %s', (fg, bg) => expect(ratio(fg, bg)).toBeGreaterThanOrEqual(4.5));
});

describe('control edges meet WCAG 2.2 AA (3:1)', () => {
  it.each([colors.page, colors.surface, colors.subtle])('edge on %s', (bg) => expect(ratio(colors.edge, bg)).toBeGreaterThanOrEqual(3));
});

describe('scales match the chosen token set', () => {
  it('brand', () => expect(brand).toEqual({ pomeloWhite: '#F9FFE3', forestGreen: '#014421' }));
  it('colour roles: white page, forest, pomelo, chestnut accent', () =>
    expect(colors).toEqual({
      page: '#FFFFFF', subtle: '#F9FFE3', surface: '#FFFFFF', line: '#E1E6D1', edge: '#4C765A',
      ink: '#014421', inkMuted: '#2D583F', primary: '#014421', onPrimary: '#F9FFE3', primarySoft: '#E7F3CD',
      accent: '#7A3E1F', onAccent: '#FFFFFF', accentSoft: '#F4E4DD', link: '#7A3E1F',
      success: '#1F7A4D', successSoft: '#E3F1E0', warning: '#8A5A00', warningSoft: '#FFF1CC',
      danger: '#B3261E', dangerSoft: '#FCE7E3', info: '#1A6593', infoSoft: '#DCEBF5',
    }));
  it('type: major third from 16px', () => expect(fontSize).toEqual({ small: 13, body: 16, h3: 20, h2: 25, h1: 31, display: 39 }));
  it('radius: pill controls, square cards', () => expect(radius).toEqual({ xs: 4, sm: 9999, md: 4, lg: 4, xl: 8 }));
  it('space: 4px base', () => expect(space).toEqual({ 0: 0, 1: 4, 2: 8, 3: 12, 4: 16, 6: 24, 8: 32, 10: 40, 12: 48, 16: 64 }));
  it('control height', () => expect(controlHeight).toBe(40));
  it('elevation: hard forest offsets', () =>
    expect(shadow).toEqual({ none: 'none', 1: '2px 2px 0 #014421', 2: '3px 3px 0 #014421', 3: '5px 5px 0 #014421' }));
  it('motion: springy', () => {
    expect(duration).toEqual({ fast: 140, base: 240, slow: 360 });
    expect(easing.spring).toBe('cubic-bezier(0.34, 1.56, 0.64, 1)');
    expect(reducedMotion).toEqual({ duration: 0, easing: 'linear' });
  });
});

describe('css variables', () => {
  it('prefixes every property with --cd-', () => expect(Object.keys(cssVariables()).every((k) => k.startsWith('--cd-'))).toBe(true));
  it('emits one variable per token', () => {
    const v = cssVariables();
    expect(v['--cd-color-ink-muted']).toBe(colors.inkMuted);
    expect(v['--cd-radius-sm']).toBe('9999px');
    expect(v['--cd-space-4']).toBe('16px');
    expect(v['--cd-shadow-2']).toBe(shadow[2]);
    expect(v['--cd-duration-base']).toBe('240ms');
  });
  it('renders a :root block', () => expect(cssRoot()).toMatch(/^:root \{\n {2}--cd-color-page: #FFFFFF;/));
});