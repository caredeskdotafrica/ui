import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { Card } from './Card';

afterEach(cleanup);

describe('Card', () => {
  it('renders its children in a card element', () => {
    render(<Card data-testid="c">Refund request</Card>);
    const c = screen.getByTestId('c');
    expect(c.className).toBe('cd-card');
    expect(c.textContent).toBe('Refund request');
  });

  it('keeps a caller class name', () => {
    render(<Card data-testid="c" className="wide" />);
    expect(screen.getByTestId('c').className).toBe('cd-card wide');
  });
});