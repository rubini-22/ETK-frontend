import { AdminProductManager } from '@/components/common/AdminProductManager';
import { AdminShell } from '@/components/common/AdminShell';

export default function AdminProductsPage() {
  return <AdminShell title="Product Management"><AdminProductManager /></AdminShell>;
}
