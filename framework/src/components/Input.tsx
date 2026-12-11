import type { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input = ({ label, error, id, className = '', ...props }: InputProps) => {
  return (
    <div className="auth-form__group">
      <label htmlFor={id} className="auth-form__label">
        {label}
      </label>
      <input
        id={id}
        className={`auth-form__input ${className}`.trim()}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
      <span id={`${id}-error`} className="auth-form__error" role="alert" aria-live="polite">
        {error}
      </span>
    </div>
  );
};