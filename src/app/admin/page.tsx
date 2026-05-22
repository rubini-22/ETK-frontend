import Link from 'next/link';
import { BarChart3, Boxes, Megaphone, Package, ShoppingBag, Users, BellRing } from 'lucide-react';
import { AdminShell } from '@/components/common/AdminShell';

const dashboardSections = [
  { title: 'Orders Overview', value: '248 orders', detail: 'Packed, shipped, delivered status at a glance.', href: '/admin/orders', Icon: ShoppingBag },
  { title: 'Product Management', value: '53 products', detail: 'Add, edit, price, stock, and category controls.', href: '/admin/products', Icon: Package },
  { title: 'Inventory Management', value: '12 low-stock', detail: 'Restock alerts and stock-level monitoring.', href: '/admin/inventory', Icon: Boxes },
  { title: 'Customer Management', value: '812 customers', detail: 'Customer profiles, order counts, and contact view.', href: '/admin/customers', Icon: Users },
  { title: 'Analytics Dashboard', value: 'Revenue +18%', detail: 'Sales trends, category performance, and top products.', href: '/admin/analytics', Icon: BarChart3 },
  { title: 'Offer Management', value: '3 active offers', detail: 'Festival offers, combo packs, coupon codes, and limited-time deals.', href: '/offers', Icon: Megaphone },
  { title: 'Notification Controls', value: '6 notifications', detail: 'Low stock, new orders, review alerts, and reminders.', href: '/admin/notifications', Icon: BellRing },
];

export default function AdminPage() {
  return (
    <AdminShell title="Dashboard Overview">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {dashboardSections.map(({ title, value, detail, href, Icon }) => (
          <Link key={title} href={href} className="group rounded-lg bg-neutral-beige p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-warm">
            <div className="flex items-center justify-between gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-gold/20 text-primary transition group-hover:bg-gold">
                <Icon className="h-5 w-5" />
              </span>
              <span className="text-sm font-bold text-gold">{value}</span>
            </div>
            <h2 className="mt-4 font-heading text-2xl font-semibold text-primary">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-neutral-brown">{detail}</p>
          </Link>
        ))}
      </div>
    </AdminShell>
  );
}
