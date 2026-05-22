import type { ReactNode } from 'react';

export function Sidebar({ children }: { children: ReactNode }) {
  return <aside className="rounded-lg border border-neutral-beige bg-neutral-beige p-4">{children}</aside>;
}
