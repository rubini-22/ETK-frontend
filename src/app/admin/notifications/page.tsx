import { AdminShell } from '@/components/common/AdminShell';

export default function AdminNotificationsPage() {
  return <AdminShell title="Notifications"><div className="grid gap-3">{['Low stock: Idli Podi', 'New order ETK-2026-003', 'Customer review pending approval'].map((item) => <div key={item} className="rounded-lg bg-neutral-beige p-4"><strong className="text-primary">{item}</strong><p className="text-sm">Unread · 17 May 2026 · System</p></div>)}</div></AdminShell>;
}
