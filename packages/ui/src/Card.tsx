import type { HTMLAttributes } from 'react';
import { cx } from './cx';

export type CardProps = HTMLAttributes<HTMLDivElement>;

/** A square-cornered surface with a hard offset shadow. */
export function Card({ className, ...rest }: CardProps) {
  return <div className={cx('cd-card', className)} {...rest} />;
}