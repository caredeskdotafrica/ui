import type { Preview } from '@storybook/react-vite';
import { colors, cssRoot, fontFamily } from '@caredesk/tokens';

// Every story gets the tokens as --cd-* CSS variables and the page colours and fonts.
const preview: Preview = {
  decorators: [
    (Story) => (
      <>
        <style>{cssRoot()}</style>
        <div style={{ background: colors.page, color: colors.ink, fontFamily: fontFamily.body, padding: 24 }}>
          <Story />
        </div>
      </>
    ),
  ],
  parameters: {
    layout: 'fullscreen',
    backgrounds: { disabled: true },
  },
};

export default preview;