import type { ReactNode } from 'react';

export function Section({ title, children }: { title?: string; children: ReactNode }) {
  return <section className="w-full px-6 py-9 sm:py-10 lg:px-10">{title ? <h2 className="mb-5 font-heading text-2xl font-bold leading-tight text-primary sm:text-3xl">{title}</h2> : null}{children}</section>;
}
