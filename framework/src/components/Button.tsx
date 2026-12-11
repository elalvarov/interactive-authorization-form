import type { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'social-vk' | 'social-google' | 'social-github';
  isLoading?: boolean;
}

export const Button = ({
  children,
  variant = 'primary',
  isLoading,
  className = '',
  ...props
}: ButtonProps) => {
  // Базовые классы и классы для вариантов
  const baseClass = 'auth-btn';
  const variantClass = `auth-btn--${variant}`;
  const loadingClass = isLoading ? 'is-loading' : '';
  
  return (
    <button
      className={`${baseClass} ${variantClass} ${loadingClass} ${className}`.trim()}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? 'Вход...' : children}
    </button>
  );
};