import type { HTMLAttributes } from 'react';
import { cx } from './cx';

export type ChipTone = 'neutral' | 'primary' | 'accent' | 'success' | 'warning' | 'danger' | 'info';

export interface ChipProps extends HTMLAttributes<HTMLSpanElement> {
  /** Defaults to `neutral`. Colour is never the only signal: always put text in the chip. */
  tone?: ChipTone;
}

/** A small status or tag label. */
export function Chip({ tone = 'neutral', className, ...rest }: ChipProps) {
  return <span className={cx('cd-chip', `cd-chip--${tone}`, className)} {...rest} />;
}