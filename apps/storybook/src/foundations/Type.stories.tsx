import type { Meta, StoryObj } from '@storybook/react-vite';
import { baseFontSize, colors, fontFamily, fontSize, fontWeight, lineHeight, scaleRatio, space, wordSpacing } from '@caredesk/tokens';
import { Mono, Page, Section } from './layout';

const meta = { title: 'Foundations/Type', parameters: { layout: 'fullscreen' } } satisfies Meta;
export default meta;

const SCALE = [
  ['display', fontSize.display, 'heading'],
  ['h1', fontSize.h1, 'heading'],
  ['h2', fontSize.h2, 'heading'],
  ['h3', fontSize.h3, 'heading'],
  ['body', fontSize.body, 'body'],
  ['small', fontSize.small, 'body'],
] as const;

const FAMILIES = [
  ['heading', 'Clash Display', 'Headings. Licensed to Caredesk for its own use, loaded unmodified, never redistributed. Outside Caredesk the stack falls back to Nunito.'],
  ['body', 'Nunito', 'Body text and controls. SIL Open Font License.'],
  ['mono', 'System monospace', 'Token names and code.'],
] as const;

export const Scale: StoryObj = {
  render: () => (
    <Page title="Type" intro={`Clash Display headings and Nunito body text on a ${baseFontSize}px base, with a major third (×${scaleRatio}) scale. Headings use a little extra word spacing (${wordSpacing.heading}) and no negative letter spacing.`}>
      <Section title="Families">
        {FAMILIES.map(([role, name, note]) => (
          <div key={role} style={{ display: 'flex', gap: space[4], alignItems: 'baseline', padding: `${space[3]}px 0`, borderBottom: `1px solid ${colors.line}` }}>
            <div style={{ width: 120, flex: 'none' }}>
              <Mono>{role}</Mono>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: fontFamily[role], fontSize: fontSize.h2, wordSpacing: role === 'heading' ? wordSpacing.heading : undefined }}>{name}</div>
              <div style={{ color: colors.inkMuted, fontSize: fontSize.small, marginTop: space[1] }}>{note}</div>
              <Mono style={{ color: colors.inkMuted }}>{fontFamily[role]}</Mono>
            </div>
          </div>
        ))}
      </Section>
      <Section title="Scale" note="Sizes in px, rounded from the base and the ratio.">
        {SCALE.map(([name, px, role]) => (
          <div key={name} style={{ display: 'flex', gap: space[4], alignItems: 'baseline', padding: `${space[2]}px 0`, borderBottom: `1px solid ${colors.line}` }}>
            <div style={{ width: 120, flex: 'none' }}>
              <Mono>
                {name} {px}px
              </Mono>
            </div>
            <div
              style={{
                fontFamily: fontFamily[role],
                fontSize: px,
                fontWeight: role === 'heading' ? fontWeight.semibold : fontWeight.regular,
                lineHeight: role === 'heading' ? lineHeight.heading : lineHeight.body,
                wordSpacing: role === 'heading' ? wordSpacing.heading : undefined,
              }}
            >
              Support that answers
            </div>
          </div>
        ))}
      </Section>
      <Section title="Weights">
        <div style={{ display: 'flex', gap: space[6], flexWrap: 'wrap', fontSize: fontSize.h3 }}>
          {Object.entries(fontWeight).map(([name, weight]) => (
            <div key={name} style={{ fontWeight: weight }}>
              {name} <Mono>{weight}</Mono>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Line height">
        <Mono>
          heading {lineHeight.heading} · body {lineHeight.body}
        </Mono>
      </Section>
      <Section title="Glyph check" note="Letters used in Hausa, Yoruba, Igbo, Akan and other African languages, in both faces. Check they render in the intended font, not a fallback.">
        <div style={{ fontFamily: fontFamily.heading, fontSize: fontSize.h1, fontWeight: fontWeight.medium, wordSpacing: wordSpacing.heading }}>Ɓɓ Ɗɗ Ƙƙ Ƴƴ Ŋŋ Ɛɛ Ɔɔ Ẹẹ Ọọ Ṣṣ</div>
        <div style={{ fontFamily: fontFamily.body, fontSize: fontSize.h2, marginTop: space[2] }}>Ɓɓ Ɗɗ Ƙƙ Ƴƴ Ŋŋ Ɛɛ Ɔɔ Ẹẹ Ọọ Ṣṣ</div>
        <div style={{ fontFamily: fontFamily.body, fontSize: fontSize.body, marginTop: space[2], color: colors.inkMuted }}>Ngiyabonga · Akwaaba · Ekaabo · Karibu</div>
      </Section>
    </Page>
  ),
};