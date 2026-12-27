import type { Meta, StoryObj } from '@storybook/react-vite';
import { colors, controlHeight, fontSize, radius, space, spaceUnit } from '@caredesk/tokens';
import { Mono, Page, Section } from './layout';

const meta = { title: 'Foundations/Space', parameters: { layout: 'fullscreen' } } satisfies Meta;
export default meta;

export const Scale: StoryObj = {
  render: () => (
    <Page title="Space" intro={`A ${spaceUnit}px base. \`space[n]\` is n steps, so space[4] is ${space[4]}px. Use the steps for padding, gaps and margins.`}>
      <Section title="Spacing scale">
        {Object.entries(space).map(([step, px]) => (
          <div key={step} style={{ display: 'flex', alignItems: 'center', gap: space[4], margin: `${space[1]}px 0` }}>
            <div style={{ width: 120, flex: 'none' }}>
              <Mono>
                space[{step}] {px}px
              </Mono>
            </div>
            <div style={{ width: px, height: space[4], background: colors.primary, borderRadius: radius.xs }} />
          </div>
        ))}
      </Section>
      <Section title="Control height" note={`${controlHeight}px. Buttons and inputs share it, so they line up in a row.`}>
        <div style={{ display: 'flex', gap: space[3], alignItems: 'center' }}>
          <div style={{ height: controlHeight, width: 160, background: colors.primary, color: colors.onPrimary, borderRadius: radius.sm, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: fontSize.body }}>Send reply</div>
          <div style={{ height: controlHeight, width: 240, border: `1.5px solid ${colors.edge}`, borderRadius: radius.sm, display: 'flex', alignItems: 'center', padding: `0 ${space[4]}px`, color: colors.inkMuted, fontSize: fontSize.body }}>Search tickets</div>
        </div>
      </Section>
    </Page>
  ),
};