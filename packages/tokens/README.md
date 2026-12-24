# @caredesk/tokens

Design tokens for Caredesk. One light theme.

```ts
import { colors, radius, space, shadow, cssRoot } from '@caredesk/tokens';

document.head.insertAdjacentHTML('beforeend', `<style>${cssRoot()}</style>`);
```

| Axis | Choice |
| --- | --- |
| Colour | White page, Forest Green `#014421`, Pomelo White `#F9FFE3`, Chestnut `#7A3E1F` accent |
| Type | Clash Display headings, Nunito body, major third on 16px |
| Radius | Pill controls, square cards |
| Space | 4px base |
| Elevation | Hard offset forest shadows |
| Motion | Springy |

Every text and control-edge pair is checked against WCAG 2.2 AA in the tests.

Fonts: see [FONTS.md](./FONTS.md). Clash Display is not bundled or licensed for users of this package.

Licence: MIT.