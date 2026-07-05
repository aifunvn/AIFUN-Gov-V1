import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  fullWidth?: boolean;
}

const variantClass: Record<string, string> = {
  primary: 'bg-green-600 text-white active:bg-green-700',
  secondary: 'bg-gray-100 text-gray-800 active:bg-gray-200',
  danger: 'bg-red-600 text-white active:bg-red-700',
  ghost: 'bg-transparent text-green-700 border border-green-600',
};

export default function Button({
  children,
  variant = 'primary',
  fullWidth,
  className = '',
  ...rest
}: ButtonProps) {
  return (
    <button
      className={`${fullWidth ? 'w-full' : ''} ${variantClass[variant]} text-base font-semibold rounded-xl px-5 py-3 disabled:opacity-50 disabled:cursor-not-allowed transition mb-3 ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
