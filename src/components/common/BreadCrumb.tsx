import Link from 'next/link';

export function BreadCrumb({ items }: { items: Array<{ href: string; label: string }> }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-neutral-brown">
      {items.map((item, index) => (
        <span key={item.href}>
          {index ? ' / ' : null}
          <Link href={item.href} className="hover:text-primary">{item.label}</Link>
        </span>
      ))}
    </nav>
  );
}
