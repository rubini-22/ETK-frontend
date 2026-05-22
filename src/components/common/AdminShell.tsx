import Link from 'next/link';
import type { ReactNode } from 'react';
import { PageHero } from '@/components/common/PageHero';
import { Section } from '@/components/common/Section';

const links = [['/admin', 'Dashboard'], ['/admin/orders', 'Orders'], ['/admin/products', 'Products'], ['/admin/inventory', 'Inventory'], ['/admin/customers', 'Customers'], ['/admin/analytics', 'Analytics'], ['/admin/notifications', 'Notifications']];

export function AdminShell({ title, children }: { title: string; children: ReactNode }) {
  return <><PageHero title={title} eyebrow="Admin workspace" /><Section><div className="grid gap-6 lg:grid-cols-[260px_1fr]"><aside className="grid content-start gap-2 rounded-lg bg-primary p-4">{links.map(([href, label]) => <Link key={href} href={href} className="rounded-md px-3 py-2 font-semibold text-neutral-beige hover:bg-neutral-beige/10">{label}</Link>)}</aside><div>{children}</div></div></Section></>;
}
