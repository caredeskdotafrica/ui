import { fileURLToPath } from 'node:url';
import type { StorybookConfig } from '@storybook/react-vite';
import { mergeConfig } from 'vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.tsx'],
  framework: '@storybook/react-vite',
  staticDirs: ['../public'],
  // Read the tokens from their source, so Storybook never depends on a built package.
  viteFinal: (viteConfig) =>
    mergeConfig(viteConfig, {
      resolve: {
        alias: {
          '@caredesk/tokens': fileURLToPath(new URL('../../../packages/tokens/src/index.ts', import.meta.url)),
        },
      },
    }),
};

export default config;