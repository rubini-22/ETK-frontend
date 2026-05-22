import { ProfileShell } from '@/components/profile/ProfileShell';
import { SavedAddresses } from '@/components/profile/SavedAddresses';

export default function AddressesPage() {
  return <ProfileShell title="Saved Addresses"><SavedAddresses /></ProfileShell>;
}
