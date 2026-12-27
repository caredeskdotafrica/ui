import { forwardRef, useId, type InputHTMLAttributes } from 'react';
import { cx } from './cx';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'aria-label'> {
  /** Visible label. Required: every field needs one. */
  label: string;
  /** Help text shown under the field. */
  hint?: string;
  /** Error text. Marks the field invalid and is announced with it. */
  error?: string;
}

/** A pill-shaped text field with a visible label, optional hint and error text. */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, hint, error, id, className, ...rest },
  ref,
) {
  const generated = useId();
  const fieldId = id ?? generated;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;
  return (
    <div className={cx('cd-input', className)}>
      <label className="cd-input__label" htmlFor={fieldId}>
        {label}
      </label>
      <input
        ref={ref}
        id={fieldId}
        className="cd-input__field"
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        {...rest}
      />
      {hint ? (
        <span id={hintId} className="cd-input__hint">
          {hint}
        </span>
      ) : null}
      {error ? (
        <span id={errorId} className="cd-input__error">
          {error}
        </span>
      ) : null}
    </div>
  );
});