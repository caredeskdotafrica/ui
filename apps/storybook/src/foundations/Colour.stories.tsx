import type { Meta, StoryObj } from '@storybook/react-vite';
import { brand, colors, fontFamily, fontSize, radius, space, type ColorToken } from '@caredesk/tokens';
import { contrast, level } from './contrast';
import { Mono, Page, Section } from './layout';

const meta = { title: 'Foundations/Colour', parameters: { layout: 'fullscreen' } } satisfies Meta;
export default meta;

const kebab = (s: string) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
const cssVar = (token: ColorToken) => `--cd-color-${kebab(token)}`;
/** Black or white, whichever reads better on the colour. */
const onColour = (hex: string) => (contrast('#FFFFFF', hex) >= contrast('#000000', hex) ? '#FFFFFF' : '#000000');

function Swatch({ token, big = false }: { token: ColorToken; big?: boolean }) {
  const hex = colors[token];
  return (
    <div style={{ width: big ? 200 : 144 }}>
      <div
        style={{
          height: big ? 96 : 56,
          background: hex,
          color: onColour(hex),
          border: `1px solid ${colors.line}`,
          borderRadius: radius.md,
          padding: space[2],
          display: 'flex',
          alignItems: 'flex-end',
          fontWeight: 700,
          fontSize: fontSize.small,
        }}
      >
        {token}
      </div>
      <div style={{ marginTop: space[1] }}>
        <Mono>{hex}</Mono>
      </div>
      <div>
        <Mono style={{ color: colors.inkMuted }}>{cssVar(token)}</Mono>
      </div>
    </div>
  );
}

const GROUPS: { title: string; note: string; tokens: ColorToken[] }[] = [
  { title: 'Surfaces and lines', note: 'The white page, the Pomelo second tone, and the borders that separate them. `edge` is for control borders and meets 3:1.', tokens: ['page', 'subtle', 'surface', 'line', 'edge'] },
  { title: 'Ink and links', note: 'Text. `ink` is Forest Green. Links use the accent.', tokens: ['ink', 'inkMuted', 'link'] },
  { title: 'Primary', note: 'The Forest Green fill, its text colour and its soft tint.', tokens: ['primary', 'onPrimary', 'primarySoft'] },
  { title: 'Accent', note: 'Chestnut, the accent brown. A tenant brand colour replaces the primary and accent roles.', tokens: ['accent', 'onAccent', 'accentSoft'] },
  { title: 'Status', note: 'Each status has a text colour and a soft background. Always add text or an icon: colour is never the only signal.', tokens: ['success', 'successSoft', 'warning', 'warningSoft', 'danger', 'dangerSoft', 'info', 'infoSoft'] },
];

const PAIRS: [label: string, fg: ColorToken, bg: ColorToken][] = [
  ['Text on page', 'ink', 'page'],
  ['Text on the Pomelo tone', 'ink', 'subtle'],
  ['Muted text on page', 'inkMuted', 'page'],
  ['Text on the primary fill', 'onPrimary', 'primary'],
  ['Primary text on its tint', 'primary', 'primarySoft'],
  ['Link on page', 'link', 'page'],
  ['Text on the accent fill', 'onAccent', 'accent'],
  ['Accent text on its tint', 'accent', 'accentSoft'],
  ['Success on its tint', 'success', 'successSoft'],
  ['Warning on its tint', 'warning', 'warningSoft'],
  ['Danger on its tint', 'danger', 'dangerSoft'],
  ['Info on its tint', 'info', 'infoSoft'],
  ['Control edge on page', 'edge', 'page'],
];

export const Palette: StoryObj = {
  render: () => (
    <Page title="Colour" intro="Two brand colours on a white page, with Chestnut as the accent. One light theme for now. Components use these roles, never raw colour values, so a dark theme can later be added to the tokens package alone.">
      <Section title="Brand">
        <div style={{ display: 'flex', gap: space[4], flexWrap: 'wrap' }}>
          <div style={{ width: 200 }}>
            <div style={{ height: 96, background: brand.pomeloWhite, border: `1px solid ${colors.line}`, borderRadius: radius.md, padding: space[2], display: 'flex', alignItems: 'flex-end', fontWeight: 700, fontSize: fontSize.small }}>Pomelo White</div>
            <Mono>{brand.pomeloWhite}</Mono>
          </div>
          <div style={{ width: 200 }}>
            <div style={{ height: 96, background: brand.forestGreen, color: brand.pomeloWhite, borderRadius: radius.md, padding: space[2], display: 'flex', alignItems: 'flex-end', fontWeight: 700, fontSize: fontSize.small }}>Forest Green</div>
            <Mono>{brand.forestGreen}</Mono>
          </div>
          <Swatch token="accent" big />
        </div>
      </Section>
      {GROUPS.map((g) => (
        <Section key={g.title} title={g.title} note={g.note}>
          <div style={{ display: 'flex', gap: space[4], flexWrap: 'wrap' }}>
            {g.tokens.map((t) => (
              <Swatch key={t} token={t} />
            ))}
          </div>
        </Section>
      ))}
    </Page>
  ),
};

export const Contrast: StoryObj = {
  render: () => (
    <Page title="Colour contrast" intro="Every text pair is at least 4.5:1 (WCAG 2.2 AA) and the control edge is at least 3:1. The package tests enforce these pairs, and this table is computed from the same values.">
      <table style={{ borderCollapse: 'collapse', width: '100%', fontSize: fontSize.small }}>
        <thead>
          <tr style={{ textAlign: 'left', borderBottom: `2px solid ${colors.ink}` }}>
            <th style={{ padding: space[2] }}>Pair</th>
            <th style={{ padding: space[2] }}>Sample</th>
            <th style={{ padding: space[2] }}>Ratio</th>
            <th style={{ padding: space[2] }}>Level</th>
          </tr>
        </thead>
        <tbody>
          {PAIRS.map(([label, fg, bg]) => {
            const ratio = contrast(colors[fg], colors[bg]);
            return (
              <tr key={label} style={{ borderBottom: `1px solid ${colors.line}` }}>
                <td style={{ padding: space[2] }}>
                  {label}
                  <div>
                    <Mono style={{ color: colors.inkMuted }}>
                      {fg} on {bg}
                    </Mono>
                  </div>
                </td>
                <td style={{ padding: space[2] }}>
                  <span style={{ background: colors[bg], color: colors[fg], border: `1px solid ${colors.line}`, padding: `${space[1]}px ${space[3]}px`, fontFamily: fontFamily.body, fontWeight: 700 }}>Aa Support</span>
                </td>
                <td style={{ padding: space[2] }}>{ratio.toFixed(2)}:1</td>
                <td style={{ padding: space[2] }}>{level(ratio)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </Page>
  ),
};