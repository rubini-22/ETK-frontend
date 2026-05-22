import Link from 'next/link';
import { AlarmClock, Copy, Gift, Headphones, Leaf, ShieldCheck, ShoppingBag, Truck } from 'lucide-react';

const festivalOffers = [
  ['10% OFF', 'Pongal Pantry Box', 'Perfect essentials for a flavorful Pongal.', Gift],
  ['15% OFF', 'Diwali Special Combo', 'Celebrate with aroma and taste.', ShoppingBag],
  ['20% OFF', 'New Year Health Gift', 'Start fresh with healthy eating.', Gift],
];

const combos = [
  ['Masala Starter Combo', 'Essential masalas to start your kitchen.', ShoppingBag],
  ['Kitchen Essentials', 'Everyday must-haves for every home.', Gift],
  ['Family & Festive Combo', 'Perfect for families and festive occasions.', Gift],
];

const coupons = ['EZHIL10', 'MASALA15', 'FAMILY20'];

export default function OffersPage() {
  return (
    <main className="offers-page">
      <section className="offers-hero"><div><p>Offers & Combos</p><h1>Great Taste, Greater Savings</h1><span /><p className="offers-copy">Discover exciting offers, combo packs, and exclusive deals crafted just for you.</p></div></section>
      <section className="mx-auto max-w-[1440px] px-6 py-9 lg:px-10">
        <OfferHeading title="Festival Offers" />
        <div className="grid gap-6 md:grid-cols-3">
          {festivalOffers.map(([off, title, text, Icon]) => <article className="offer-card" key={title as string}><b>{off as string}</b><span><Icon className="h-7 w-7" /></span><h3>{title as string}</h3><p>{text as string}</p><Link href="/products">Shop Now</Link></article>)}
        </div>
        <OfferHeading title="Combo Packs" />
        <div className="grid gap-6 md:grid-cols-3">
          {combos.map(([title, text, Icon]) => <article className="combo-card" key={title as string}><span><Icon className="h-7 w-7" /></span><div><h3>{title as string}</h3><p>{text as string}</p><Link href="/products">Explore Combo</Link></div></article>)}
        </div>
        <OfferHeading title="Coupons" />
        <div className="grid gap-6 md:grid-cols-3">
          {coupons.map((code) => <article className="coupon-card" key={code}><small>CODE</small><strong>{code}</strong><p>Get savings on selected orders.</p><button>Copy Code <Copy className="h-4 w-4" /></button></article>)}
        </div>
        <OfferHeading title="Limited-Time Deals" />
        <article className="limited-card"><AlarmClock className="h-12 w-12" /><div><h3>Today only: 10% off on all health mixes!</h3><p>Offer ends soon. Grab your pantry favorites today.</p></div><Link href="/products">Shop Now</Link></article>
        <div className="sub-benefits mt-9">{[[Truck,'Free Delivery','On all orders above ₹499'],[ShieldCheck,'100% Safe','Secure payments'],[Leaf,'Natural & Pure','No chemicals, no additives'],[Headphones,'Customer Support','We are here to help']].map(([Icon,title,text]) => <div key={title as string}><span><Icon className="h-6 w-6" /></span><strong>{title as string}</strong><small>{text as string}</small></div>)}</div>
      </section>
    </main>
  );
}

function OfferHeading({ title }: { title: string }) {
  return <div className="offer-heading"><h2>{title}</h2><span /></div>;
}
