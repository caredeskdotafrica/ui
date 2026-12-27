import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Button } from './Button';

afterEach(cleanup);

describe('Button', () => {
  it('is a primary, non-submitting button by default', () => {
    render(<Button>Send reply</Button>);
    const b = screen.getByRole('button', { name: 'Send reply' });
    expect(b.getAttribute('type')).toBe('button');
    expect(b.className).toBe('cd-button cd-button--primary');
  });

  it.each(['secondary', 'accent', 'danger'] as const)('applies the %s variant', (variant) => {
    render(<Button variant={variant}>Go</Button>);
    expect(screen.getByRole('button').classList.contains(`cd-button--${variant}`)).toBe(true);
  });

  it('keeps a caller class name and allows type="submit"', () => {
    render(<Button type="submit" className="extra">Save</Button>);
    const b = screen.getByRole('button');
    expect(b.getAttribute('type')).toBe('submit');
    expect(b.classList.contains('extra')).toBe(true);
  });

  it('does not fire clicks while disabled', () => {
    const onClick = vi.fn();
    render(<Button disabled onClick={onClick}>Go</Button>);
    fireEvent.click(screen.getByRole('button'));
    expect(onClick).not.toHaveBeenCalled();
  });

  it('forwards its ref to the button element', () => {
    const ref = createRef<HTMLButtonElement>();
    render(<Button ref={ref}>Go</Button>);
    expect(ref.current?.tagName).toBe('BUTTON');
  });
});