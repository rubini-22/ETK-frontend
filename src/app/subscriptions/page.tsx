import { CalendarDays, CheckCircle2, Home, Leaf, PackageCheck, Sparkles, Star, Truck } from 'lucide-react';
import Link from 'next/link';

const plans = [
  { name: 'Basic', note: 'Essentials for a healthy start.', price: '₹599', Icon: Leaf },
  { name: 'Standard', note: 'Perfect balance of quality & value.', price: '₹899', Icon: PackageCheck },
  { name: 'Premium', note: 'The best of our pantry, every time.', price: '₹1,299', Icon: Star },
];

const benefits = [
  { title: 'Free Delivery', text: 'On all subscriptions', Icon: Truck },
  { title: 'Save More', text: 'More value every month', Icon: Sparkles },
  { title: 'Flexible Plans', text: 'Pause or cancel anytime', Icon: CalendarDays },
  { title: 'Natural & Safe', text: 'No chemicals, no additives', Icon: Leaf },
];

const steps = [
  { title: 'Choose a Plan', text: 'Select the plan that suits your needs.', Icon: CheckCircle2 },
  { title: 'Select Frequency', text: 'Pick your delivery frequency.', Icon: CalendarDays },
  { title: 'We Pack & Ship', text: 'We carefully pack and ship to your door.', Icon: PackageCheck },
  { title: 'Enjoy & Save', text: 'Enjoy fresh products and monthly savings.', Icon: Home },
];

export default function SubscriptionsPage() {
  return (
    <main className="sub-page">
      <section className="sub-hero">
        <div className="mx-auto max-w-[1540px] px-6 py-16 lg:px-11">
          <p>Healthy Routines</p>
          <h1>Monthly Subscriptions</h1>
          <span />
          <p className="sub-copy">Curated Tamil pantry essentials, delivered to your door. Choose a plan that fits your lifestyle and enjoy savings every month.</p>
        </div>
      </section>

      <section className="mx-auto max-w-[1420px] px-6 py-9 lg:px-10">
        <div className="story-section-heading text-center"><h2>Choose Your Plan</h2><span className="story-ornament" /></div>
        <div className="mt-8 grid gap-7 md:grid-cols-3">
          {plans.map(({ name, note, price, Icon }) => (
            <article key={name} className="sub-card">
              <span className="sub-icon"><Icon className="h-7 w-7" /></span>
              <h3>{name}</h3>
              <p>{note}</p>
              <ul>
                {['Curated pantry products', 'Delivery frequency selector', 'Savings preview'].map((item) => <li key={item}><CheckCircle2 className="h-4 w-4" />{item}</li>)}
              </ul>
              <select><option>Weekly</option><option>Fortnightly</option><option>Monthly</option></select>
              <strong>{price} <small>/ month</small></strong>
              <Link href="/products">Subscribe</Link>
            </article>
          ))}
        </div>

        <div className="sub-benefits mt-8">
          {benefits.map(({ title, text, Icon }) => <div key={title}><span><Icon className="h-6 w-6" /></span><strong>{title}</strong><small>{text}</small></div>)}
        </div>

        <div className="story-section-heading mt-12 text-center"><h2>How It Works</h2><span className="story-ornament" /></div>
        <div className="sub-steps">
          {steps.map(({ title, text, Icon }, index) => <article key={title}><b>{index + 1}</b><span><Icon className="h-7 w-7" /></span><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </section>
    </main>
  );
}
