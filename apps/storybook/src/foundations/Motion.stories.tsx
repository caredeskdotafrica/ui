import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { colors, duration, easing, fontSize, radius, reducedMotion, space } from '@caredesk/tokens';
import { Mono, Page, Section } from './layout';

const meta = { title: 'Foundations/Motion', parameters: { layout: 'fullscreen' } } satisfies Meta;
export default meta;

const USE: Record<keyof typeof duration, string> = {
  fast: 'Hover and press',
  base: 'Menus and toasts',
  slow: 'Dialogs and panels',
};

// The dot travels back and forth, resting at each end, so the curve is easy to see.
// Under prefers-reduced-motion it stays put, as the components do.
const CSS = `
@keyframes cd-demo { 0%, 25% { transform: translateX(0); } 75%, 100% { transform: translateX(var(--cd-demo-distance)); } }
.cd-demo-dot { animation: cd-demo var(--cd-demo-cycle) var(--cd-demo-easing) infinite alternate; }
@media (prefers-reduced-motion: reduce) { .cd-demo-dot { animation: none; } }
`;

export const Durations: StoryObj = {
  render: () => (
    <Page title="Motion" intro="Springy: a slight overshoot that settles. Three durations cover every interaction. Under prefers-reduced-motion all motion is off.">
      <style>{CSS}</style>
      <Section title="Durations" note="Each dot repeats its move with a rest at each end. The real duration is shown; the loop is longer so you can follow it.">
        {(Object.keys(duration) as (keyof typeof duration)[]).map((name) => (
          <div key={name} style={{ margin: `${space[3]}px 0` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', maxWidth: 560 }}>
              <span>
                <b>{name}</b> <span style={{ color: colors.inkMuted, fontSize: fontSize.small }}>{USE[name]}</span>
              </span>
              <Mono>{duration[name]}ms</Mono>
            </div>
            <div style={{ maxWidth: 560, height: 32, background: colors.subtle, borderRadius: radius.sm, position: 'relative', marginTop: space[1], border: `1px solid ${colors.line}` }}>
              <span
                className="cd-demo-dot"
                style={
                  {
                    position: 'absolute',
                    top: 5,
                    left: 5,
                    width: 20,
                    height: 20,
                    borderRadius: '50%',
                    background: colors.primary,
                    '--cd-demo-distance': '500px',
                    '--cd-demo-cycle': `${duration[name] * 6 + 600}ms`,
                    '--cd-demo-easing': easing.spring,
                  } as CSSProperties
                }
              />
            </div>
          </div>
        ))}
      </Section>
      <Section title="Easing">
        <Mono>spring: {easing.spring}</Mono>
      </Section>
      <Section title="Reduced motion" note="What components use when the user asks for less motion.">
        <Mono>
          duration {reducedMotion.duration}ms · easing {reducedMotion.easing}
        </Mono>
      </Section>
    </Page>
  ),
};