import type { InputHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export function Input({ label, id, error, className, ...props }: InputProps) {
  const inputId = id ?? props.name;
  return (
    <div className="space-y-1">
      <label htmlFor={inputId} className="text-sm font-semibold text-primary">{label}</label>
      <input id={inputId} className={cn('h-11 w-full rounded-md border border-spice-bronze/40 bg-neutral-cream px-3 text-sm text-primary outline-none transition placeholder:text-spice-bronze/70 focus:border-gold focus:ring-2 focus:ring-gold/25', className)} {...props} />
      {error ? <p className="text-sm text-spice-red">{error}</p> : null}
    </div>
  );
}
