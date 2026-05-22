'use client';

import type { ReactNode } from 'react';
import { X } from 'lucide-react';
import { Button } from './Button';

export function Modal({ open, title, children, onClose }: { open: boolean; title: string; children: ReactNode; onClose: () => void }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-primary/70 p-4">
      <div role="dialog" aria-modal="true" aria-labelledby="modal-title" className="w-full max-w-lg rounded-lg border border-gold/30 bg-neutral-beige p-6 shadow-warm">
        <div className="mb-4 flex items-center justify-between">
          <h2 id="modal-title" className="font-heading text-2xl text-primary">{title}</h2>
          <Button variant="ghost" size="sm" onClick={onClose} aria-label="Close modal"><X className="h-4 w-4" /></Button>
        </div>
        {children}
      </div>
    </div>
  );
}
