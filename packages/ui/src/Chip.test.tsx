import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { Chip } from './Chip';

afterEach(cleanup);

describe('Chip', () => {
  it('is neutral by default and shows its text', () => {
    render(<Chip>Open</Chip>);
    const c = screen.getByText('Open');
    expect(c.className).toBe('cd-chip cd-chip--neutral');
  });

  it.each(['primary', 'accent', 'success', 'warning', 'danger', 'info'] as const)('applies the %s tone', (tone) => {
    render(<Chip tone={tone}>Label</Chip>);
    expect(screen.getByText('Label').classList.contains(`cd-chip--${tone}`)).toBe(true);
  });
});