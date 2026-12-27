# Caredesk Storybook

Documents the design tokens. There are no component stories yet.

| Story | Shows |
| --- | --- |
| Foundations / Colour | Brand colours, every colour role, and a contrast table computed from the tokens |
| Foundations / Type | Font families, the type scale, weights, and a glyph check for African-language letters |
| Foundations / Space | The spacing scale and the control height |
| Foundations / Radius | The radius scale, with buttons, chips and cards using it |
| Foundations / Elevation | The hard-offset shadow levels |
| Foundations / Motion | The three durations and the spring easing, off under `prefers-reduced-motion` |

Every story reads straight from `@caredesk/tokens` (aliased to its source in `.storybook/main.ts`), so a token change shows up here without copying values.

## Run it

```sh
npm install
npm run dev --workspace @caredesk/storybook
```

## Fonts

Clash Display and Nunito are loaded from their hosts in `.storybook/preview-head.html`, unmodified. No font file is committed. Clash Display is licensed to Caredesk for its own use and may not be redistributed or modified (see `packages/tokens/FONTS.md`).

## Deploy

`.github/workflows/deploy-storybook.yml` builds the static site and deploys it to a staging Worker on a `workers.dev` host when `main` changes. It skips itself while the Cloudflare secrets are not set in the `staging` environment. `public/robots.txt` disallows crawling. A custom domain and anything production wait for Stanley's approval.
