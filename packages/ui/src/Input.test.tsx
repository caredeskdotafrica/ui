import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { Input } from './Input';

afterEach(cleanup);

describe('Input', () => {
  it('associates the label with the field', () => {
    render(<Input label="Email" />);
    expect(screen.getByLabelText('Email').tagName).toBe('INPUT');
  });

  it('uses a given id for the label link', () => {
    render(<Input label="Email" id="email" />);
    expect(screen.getByLabelText('Email').id).toBe('email');
  });

  it('is not invalid and has no description by default', () => {
    render(<Input label="Email" />);
    const f = screen.getByLabelText('Email');
    expect(f.getAttribute('aria-invalid')).toBeNull();
    expect(f.getAttribute('aria-describedby')).toBeNull();
  });

  it('links the hint and the error to the field and marks it invalid', () => {
    render(<Input label="Email" hint="We reply here" error="Enter a valid address" />);
    const f = screen.getByLabelText('Email');
    expect(f.getAttribute('aria-invalid')).toBe('true');
    const ids = (f.getAttribute('aria-describedby') ?? '').split(' ');
    expect(ids).toHaveLength(2);
    expect(ids.map((id) => document.getElementById(id)?.textContent)).toEqual(['We reply here', 'Enter a valid address']);
  });

  it('passes native attributes through', () => {
    render(<Input label="Email" type="email" placeholder="you@example.org" disabled />);
    const f = screen.getByLabelText('Email') as HTMLInputElement;
    expect(f.type).toBe('email');
    expect(f.placeholder).toBe('you@example.org');
    expect(f.disabled).toBe(true);
  });
});