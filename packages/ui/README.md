# @caredesk/ui

React components for Caredesk, built on [`@caredesk/tokens`](../tokens). One light theme.

```tsx
import { Button, Card, Chip, Input } from '@caredesk/ui';
import '@caredesk/ui/styles.css';

export function Example() {
  return (
    <Card>
      <Input label="Email" hint="We reply here" />
      <Chip tone="success">Solved</Chip>
      <Button>Send reply</Button>
    </Card>
  );
}
```

`styles.css` holds every token as a `--cd-*` CSS variable followed by the component styles. Import it once.

| Component | Notes |
| --- | --- |
| `Button` | `primary`, `secondary`, `accent`, `danger`. Pill shape, 40px tall, `type="button"` by default. |
| `Input` | Visible label, optional hint and error, linked with `aria-describedby` and `aria-invalid`. |
| `Chip` | `neutral`, `primary`, `accent`, `success`, `warning`, `danger`, `info`. Always put text in it. |
| `Card` | Square corners with a hard offset shadow. |

Components use role tokens only, never raw colour values. That keeps a later dark theme an addition to the tokens package.

Fonts: Clash Display is not bundled or licensed for users of this package. See the tokens package `FONTS.md`.

Licence: MIT.