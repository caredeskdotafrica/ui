import { cleanup, render, screen } from '@testing-library/react';
import { createRef } from 'react';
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
    render(<Input label="Email" type="email" placeholder="name@example" disabled />);
    const f = screen.getByLabelText('Email') as HTMLInputElement;
    expect(f.type).toBe('email');
    expect(f.placeholder).toBe('name@example');
    expect(f.disabled).toBe(true);
  });

  it('links only a hint when there is no error', () => {
    render(<Input label="Email" hint="We reply here" />);
    const f = screen.getByLabelText('Email');
    expect(f.getAttribute('aria-invalid')).toBeNull();
    expect(document.getElementById(f.getAttribute('aria-describedby') ?? '')?.textContent).toBe('We reply here');
  });

  it('links only an error when there is no hint', () => {
    render(<Input label="Email" error="Required" />);
    const f = screen.getByLabelText('Email');
    expect(f.getAttribute('aria-invalid')).toBe('true');
    expect(document.getElementById(f.getAttribute('aria-describedby') ?? '')?.textContent).toBe('Required');
  });

  it('keeps a caller aria-describedby after the generated ids', () => {
    render(
      <>
        <p id="policy">Replies come from the help desk</p>
        <Input label="Email" hint="We reply here" aria-describedby="policy" />
      </>,
    );
    const ids = (screen.getByLabelText('Email').getAttribute('aria-describedby') ?? '').split(' ');
    expect(ids).toHaveLength(2);
    expect(ids[1]).toBe('policy');
    expect(document.getElementById(ids[0] ?? '')?.textContent).toBe('We reply here');
  });

  it('forwards its ref to the input element', () => {
    const ref = createRef<HTMLInputElement>();
    render(<Input label="Email" ref={ref} />);
    expect(ref.current?.tagName).toBe('INPUT');
  });
});