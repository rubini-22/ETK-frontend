'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';

const animatedHeroPaths = new Set([
  '/auth/signup',
  '/contact',
  '/faq',
  '/offers',
  '/subscriptions',
  '/terms-and-conditions',
]);

export function PageHero({ title, eyebrow, children }: { title: string; eyebrow?: string; children?: ReactNode }) {
  const pathname = usePathname();

  if (!animatedHeroPaths.has(pathname)) {
    return null;
  }

  return (
    <section className="page-hero-banner relative isolate overflow-hidden px-6 py-14 sm:px-8 md:py-16 lg:px-10">
      <div className="page-hero-glow page-hero-glow-left" aria-hidden="true" />
      <div className="page-hero-glow page-hero-glow-right" aria-hidden="true" />
      <div className="page-hero-dust" aria-hidden="true">
        {Array.from({ length: 14 }, (_, index) => <span key={index} className={`page-hero-dust-dot page-hero-dust-dot-${index + 1}`} />)}
      </div>
      <div className="relative z-10 max-w-4xl">
        {eyebrow ? <p className="page-hero-eyebrow text-sm font-bold uppercase tracking-[.14em] text-[#E7D5C5]">{eyebrow}</p> : null}
        <h1 className="page-hero-title mt-4 font-heading text-4xl font-bold leading-tight text-neutral-cream sm:text-5xl">{title}</h1>
        {children ? <div className="page-hero-subtitle mt-5 max-w-2xl text-base leading-8 text-neutral-beige sm:text-lg">{children}</div> : null}
      </div>
    </section>
  );
}
