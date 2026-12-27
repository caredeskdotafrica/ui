import type { Meta, StoryObj } from '@storybook/react-vite';
import { colors, fontSize, radius, shadow, space } from '@caredesk/tokens';
import { Mono, Page, Section } from './layout';

const meta = { title: 'Foundations/Elevation', parameters: { layout: 'fullscreen' } } satisfies Meta;
export default meta;

const LEVELS = [
  ['none', shadow.none, 'Flat: borders carry the structure.'],
  ['1', shadow[1], 'Cards and inputs.'],
  ['2', shadow[2], 'Menus and popovers.'],
  ['3', shadow[3], 'Dialogs.'],
] as const;

export const Scale: StoryObj = {
  render: () => (
    <Page title="Elevation" intro="Hard-offset shadows in Forest Green. They lift a surface without blur, so edges stay crisp.">
      <Section title="Shadow scale">
        <div style={{ display: 'flex', gap: space[8], flexWrap: 'wrap', padding: space[2] }}>
          {LEVELS.map(([name, value, use]) => (
            <div key={name} style={{ width: 200, background: colors.surface, border: `1px solid ${colors.line}`, borderRadius: radius.lg, boxShadow: value, padding: space[4] }}>
              <b>shadow[{name === 'none' ? "'none'" : name}]</b>
              <div style={{ color: colors.inkMuted, fontSize: fontSize.small, margin: `${space[1]}px 0` }}>{use}</div>
              <Mono style={{ color: colors.inkMuted }}>{value}</Mono>
            </div>
          ))}
        </div>
      </Section>
    </Page>
  ),
};