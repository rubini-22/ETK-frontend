import Link from 'next/link';
import type { CSSProperties } from 'react';
import { Flame, HeartPulse, Leaf, Wheat } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const benefits = [
  {
    icon: Wheat,
    title: 'Ragi Health Mix',
    text: 'Ragi adds natural calcium and fibre, making breakfast more filling for everyday family routines.',
  },
  {
    icon: Flame,
    title: 'Pepper Rasam Soup',
    text: 'Pepper and cumin bring warming comfort and support easy digestion after heavy meals.',
  },
  {
    icon: Leaf,
    title: 'Turmeric Powder',
    text: 'Turmeric is a traditional pantry staple valued for its natural antioxidants and bright earthy flavour.',
  },
];

export function HealthBenefitsPreview() {
  return (
    <section className="home-health-panel relative overflow-hidden rounded-lg border border-gold/60 bg-neutral-cream p-6 text-primary shadow-warm md:p-8">
      <div className="absolute inset-x-0 top-0 h-1 bg-spice-red/85" />
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-spice-red">
            <HeartPulse className="h-4 w-4" />
            Everyday Wellness
          </p>
          <h3 className="mt-2 font-heading text-3xl font-bold">Health benefits from familiar ingredients</h3>
        </div>
        <Link href="/health-benefits">
          <Button variant="outline" className="border-spice-red text-spice-red hover:bg-spice-red hover:text-neutral-cream">
            View Benefits
          </Button>
        </Link>
      </div>

      <div className="mt-7 grid gap-4 md:grid-cols-3">
        {benefits.map(({ icon: Icon, title, text }, index) => (
          <article key={title} className="home-health-card group rounded-lg border border-gold/70 bg-neutral-beige/40 p-5 text-primary transition duration-500 hover:-translate-y-1.5 hover:border-spice-red/30 hover:bg-neutral-cream hover:shadow-[0_22px_48px_rgba(74,49,44,.13)]" style={{ '--home-card-index': index } as CSSProperties}>
            <div className="home-health-icon grid h-11 w-11 place-items-center rounded-full bg-gold text-primary transition duration-300">
              <Icon className="h-5 w-5" />
            </div>
            <h4 className="mt-4 font-heading text-xl font-bold">{title}</h4>
            <p className="mt-2 text-sm leading-6 text-neutral-brown">{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

