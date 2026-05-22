import { AdminShell } from '@/components/common/AdminShell';
import { AdminTable } from '@/components/common/AdminTable';

export default function AdminInventoryPage() {
  return <AdminShell title="Inventory"><AdminTable title="Stock Levels" rows={[['Idli Podi', 'Low stock', '8 units', 'Restock'], ['Turmeric Powder', 'Healthy', '64 units', 'Review']]} /></AdminShell>;
}
