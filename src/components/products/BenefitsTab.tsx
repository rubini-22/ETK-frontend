import { Flame, Heart, Leaf, Shield, Sparkles, Wheat } from 'lucide-react';
import type { ProductBenefit } from '@/types/product';

const icons = { leaf: Leaf, heart: Heart, shield: Shield, sparkles: Sparkles, wheat: Wheat, flame: Flame };

export function BenefitsTab({ benefits }: { benefits: ProductBenefit[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2" aria-label="Product benefits">
      {benefits.map((benefit) => {
        const Icon = icons[benefit.icon as keyof typeof icons] ?? Leaf;
        return (
          <article key={benefit.title} className="rounded-lg border border-l-4 border-neutral-beige border-l-primary bg-neutral-cream p-5">
            <div className="flex gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary text-neutral-beige"><Icon className="h-5 w-5" /></span>
              <div>
                <h3 className="font-bold text-gold">{benefit.title}</h3>
                <p className="mt-1 text-sm leading-6 text-neutral-brown">{benefit.description}</p>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
