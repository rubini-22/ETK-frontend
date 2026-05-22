import { ProfileShell } from '@/components/profile/ProfileShell';
import { OrderHistory } from '@/components/profile/OrderHistory';

export default function OrdersPage() {
  return <ProfileShell title="Order History"><OrderHistory /></ProfileShell>;
}
