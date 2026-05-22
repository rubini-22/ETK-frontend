import Link from 'next/link';
import type { ReactNode } from 'react';
import { Heart, HelpCircle, LogOut, MapPin, ShoppingBag, User, WalletCards } from 'lucide-react';
import { whatsappNumber } from '@/lib/constants';

const links = [
  ['/profile', 'Personal Information', User],
  ['/profile/orders', 'Order History', ShoppingBag],
  ['/profile/addresses', 'Saved Addresses', MapPin],
  ['/profile/wishlist', 'Favorite Pantry', Heart],
  ['/profile/rewards', 'Rewards & Points', WalletCards],
  ['/auth/login', 'Logout', LogOut],
] as const;

export function ProfileShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="profile-page px-4 py-10 lg:px-9">
      <section className="profile-hero">
        <p className="profile-heart"><Heart className="h-6 w-6 fill-spice-red" /></p>
        <h1>{title === 'Wishlist' ? 'Favorite Pantry' : title}</h1>
        <span className="story-ornament mx-auto" />
        <p>Products you loved, orders you placed, and profile details in one calm pantry space.</p>
      </section>
      <section className="mx-auto mt-10 grid max-w-[1500px] gap-6 lg:grid-cols-[300px_1fr]">
        <aside className="profile-sidebar">
          {links.map(([href, label, Icon]) => <Link key={href} href={href} className={title === label || (title === 'Wishlist' && label === 'Favorite Pantry') ? 'active' : ''}><Icon className="h-5 w-5" />{label}</Link>)}
          <div className="profile-help"><HelpCircle className="h-7 w-7" /><strong>Need Help?</strong><p>We are here to assist you.</p><a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer">Contact Support</a></div>
        </aside>
        <div className="profile-content">{children}</div>
      </section>
    </main>
  );
}
