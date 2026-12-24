import { colors } from './colors';
import { duration, easing } from './motion';
import { radius } from './radius';
import { shadow } from './shadows';
import { space } from './spacing';
import { fontFamily, fontSize } from './typography';

const kebab = (s: string) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
const px = (n: number) => `${n}px`;

/** Every token as a CSS custom property, for example `--cd-color-ink` and `--cd-radius-sm`. */
export function cssVariables(): Record<string, string> {
  const vars: Record<string, string> = {};
  for (const [k, v] of Object.entries(colors)) vars[`--cd-color-${kebab(k)}`] = v;
  for (const [k, v] of Object.entries(fontFamily)) vars[`--cd-font-${k}`] = v;
  for (const [k, v] of Object.entries(fontSize)) vars[`--cd-text-${k}`] = px(v);
  for (const [k, v] of Object.entries(radius)) vars[`--cd-radius-${k}`] = px(v);
  for (const [k, v] of Object.entries(space)) vars[`--cd-space-${k}`] = px(v);
  for (const [k, v] of Object.entries(shadow)) vars[`--cd-shadow-${k}`] = v;
  for (const [k, v] of Object.entries(duration)) vars[`--cd-duration-${k}`] = `${v}ms`;
  vars['--cd-easing-spring'] = easing.spring;
  return vars;
}

/** A `:root { ... }` block with every token. */
export function cssRoot(): string {
  const body = Object.entries(cssVariables())
    .map(([k, v]) => `  ${k}: ${v};`)
    .join('\n');
  return `:root {\n${body}\n}\n`;
}