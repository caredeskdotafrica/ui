import { brand } from './colors';

/** Hard-offset forest shadows. Levels: 1 cards and inputs, 2 menus, 3 dialogs. */
export const shadow = {
  none: 'none',
  1: `2px 2px 0 ${brand.forestGreen}`,
  2: `3px 3px 0 ${brand.forestGreen}`,
  3: `5px 5px 0 ${brand.forestGreen}`,
} as const;