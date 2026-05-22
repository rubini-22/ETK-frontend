import type { ReactNode } from 'react';

export function ParallaxSection({ children }: { children: ReactNode }) {
  return <section className="bg-fixed">{children}</section>;
}
