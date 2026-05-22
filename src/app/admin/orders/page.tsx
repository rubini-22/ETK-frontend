import { AdminShell } from '@/components/common/AdminShell';
import { AdminTable } from '@/components/common/AdminTable';

export default function AdminOrdersPage() {
  return <AdminShell title="Orders Management"><AdminTable title="Recent Orders" rows={[['ETK-001', 'Meena', '₹648', 'Packed', 'Update Status'], ['ETK-002', 'Karthik', '₹499', 'Shipped', 'View']]} /></AdminShell>;
}
