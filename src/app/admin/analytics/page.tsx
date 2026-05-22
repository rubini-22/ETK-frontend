import { AdminShell } from '@/components/common/AdminShell';

export default function AdminAnalyticsPage() {
  return <AdminShell title="Analytics"><div className="grid gap-5 md:grid-cols-2"><div className="rounded-lg bg-neutral-beige p-6">Revenue trend by month</div><div className="rounded-lg bg-neutral-beige p-6">Category sales breakdown</div><div className="rounded-lg bg-neutral-beige p-6 md:col-span-2">Top products and order trends.</div></div></AdminShell>;
}
