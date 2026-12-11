import type { InputHTMLAttributes } from 'react';

interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const Checkbox = ({ label, id, ...props }: CheckboxProps) => {
  return (
    <div className="auth-form__group auth-form__group--checkbox">
      <input
        type="checkbox"
        id={id}
        className="auth-form__checkbox"
        {...props}
      />
      <label htmlFor={id} className="auth-form__checkbox-label">
        {label}
      </label>
    </div>
  );
};