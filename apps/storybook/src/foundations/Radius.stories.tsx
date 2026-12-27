import type { Meta, StoryObj } from '@storybook/react-vite';
import { colors, fontSize, radius, shadow, space } from '@caredesk/tokens';
import { Mono, Page, Section } from './layout';

const meta = { title: 'Foundations/Radius', parameters: { layout: 'fullscreen' } } satisfies Meta;
export default meta;

const USE: Record<keyof typeof radius, string> = {
  xs: 'Tags, checkboxes',
  sm: 'Buttons, inputs, chips (pills)',
  md: 'Menus',
  lg: 'Cards',
  xl: 'Dialogs',
};

export const Scale: StoryObj = {
  render: () => (
    <Page title="Radius" intro="Controls are pills and cards stay square-cornered. A value of 9999 means fully round.">
      <Section title="Radius scale">
        <div style={{ display: 'flex', gap: space[6], flexWrap: 'wrap' }}>
          {(Object.keys(radius) as (keyof typeof radius)[]).map((name) => (
            <div key={name} style={{ width: 140 }}>
              <div style={{ height: 72, background: colors.primarySoft, border: `1.5px solid ${colors.primary}`, borderRadius: radius[name] }} />
              <div style={{ marginTop: space[2], fontWeight: 700 }}>{name}</div>
              <Mono>{radius[name] === 9999 ? 'full (9999px)' : `${radius[name]}px`}</Mono>
              <div style={{ color: colors.inkMuted, fontSize: fontSize.small }}>{USE[name]}</div>
            </div>
          ))}
        </div>
      </Section>
      <Section title="In use">
        <div style={{ display: 'flex', gap: space[4], flexWrap: 'wrap', alignItems: 'center' }}>
          <span style={{ background: colors.primary, color: colors.onPrimary, borderRadius: radius.sm, padding: `0 ${space[6]}px`, height: 40, display: 'inline-flex', alignItems: 'center', fontWeight: 700 }}>Send reply</span>
          <span style={{ background: colors.successSoft, color: colors.success, borderRadius: radius.sm, padding: `${space[1] / 2}px ${space[3]}px`, fontWeight: 700, fontSize: fontSize.small }}>Solved</span>
          <div style={{ background: colors.surface, border: `1px solid ${colors.line}`, borderRadius: radius.lg, boxShadow: shadow[1], padding: space[4], width: 220 }}>
            <b>Refund request</b>
            <div style={{ color: colors.inkMuted, fontSize: fontSize.small }}>2h left</div>
          </div>
        </div>
      </Section>
    </Page>
  ),
};