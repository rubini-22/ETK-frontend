import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn('inline-flex rounded-full bg-spice-red px-3 py-1 text-xs font-bold uppercase tracking-wide text-neutral-cream shadow-[0_8px_18px_rgba(184,50,42,.18)]', className)}>{children}</span>;
}
