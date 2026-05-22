'use client';

import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

const variants = {
  primary: 'bg-spice-red text-neutral-beige shadow-[0_10px_24px_rgba(184,50,42,.22)] hover:bg-spice-red/90',
  secondary: 'bg-neutral-brown text-neutral-beige hover:bg-primary',
  outline: 'border border-spice-red/45 text-primary hover:bg-spice-red hover:text-neutral-cream',
  ghost: 'text-primary hover:bg-neutral-beige',
  danger: 'bg-spice-red text-neutral-beige hover:bg-spice-red/90',
};

const sizes = {
  sm: 'h-9 px-3 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-7 text-base',
};

export function Button({ className, variant = 'primary', size = 'md', loading, fullWidth, leftIcon, rightIcon, disabled, children, ...props }: ButtonProps) {
  return (
    <button
      className={cn('premium-button inline-flex items-center justify-center gap-2 rounded-md font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spice-red focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60', variants[variant], sizes[size], fullWidth && 'w-full', className)}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : leftIcon}
      {children}
      {rightIcon}
    </button>
  );
}

