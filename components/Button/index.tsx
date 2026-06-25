'use client';

import type { ButtonHTMLAttributes, ReactNode } from 'react';
import * as styles from './Button.css';

type ButtonProps = {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  onClick?: () => void;
  type?: ButtonHTMLAttributes<HTMLButtonElement>['type'];
  'data-testid'?: string;
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  onClick,
  type = 'button',
  'data-testid': testId,
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${styles.base} ${styles.variant[variant]} ${styles.size[size]}`}
      disabled={disabled}
      onClick={onClick}
      data-testid={testId}
    >
      {children}
    </button>
  );
}

export default Button;
