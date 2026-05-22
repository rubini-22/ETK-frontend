import Link from 'next/link';
import { Gift, Percent, Truck } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function OffersBanner() {
  const perks = [
    { Icon: Percent, title: '10% OFF', text: 'On Combo Packs' },
    { Icon: Gift, title: 'Free Gift', text: 'On orders above ₹999' },
    { Icon: Truck, title: 'Free Shipping', text: 'On orders above ₹499' },
  ];

  return (
    <section className="home-offer-banner rounded-lg border border-gold/70 bg-neutral-beige/45 p-6 text-primary shadow-warm md:p-8">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:items-center">
        <div>
          <p className="text-sm font-extrabold uppercase tracking-[.14em] text-spice-red">Festival Offer</p>
          <h2 className="mt-3 font-heading text-2xl font-bold leading-tight sm:text-4xl">Festival warmth in every kitchen</h2>
          <p className="mt-3 max-w-2xl font-semibold leading-7 text-neutral-brown">Use <span className="text-spice-red">EZHIL10</span> for <span className="text-spice-red">10% off</span> on masala and health mix combo packs.</p>
          <Link href="/offers" className="mt-6 inline-block">
            <Button className="home-shine-button">View Offers</Button>
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {perks.map(({ Icon, title, text }) => (
            <article key={title} className="home-offer-perk text-center">
              <span><Icon className="h-7 w-7" /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
