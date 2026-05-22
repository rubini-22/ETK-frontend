import { AdminShell } from '@/components/common/AdminShell';
import { AdminTable } from '@/components/common/AdminTable';

export default function AdminCustomersPage() {
  return <AdminShell title="Customer Management"><AdminTable title="Customers" rows={[['Meena R', 'meena@example.com', '+91 XXXXX 67890', '12 orders', '₹8,240'], ['Karthik S', 'karthik@example.com', '+91 XXXXX 23456', '6 orders', '₹4,120']]} /></AdminShell>;
}
