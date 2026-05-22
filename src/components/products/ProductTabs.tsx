import type { Product } from '@/types/product';
import { Tabs } from '@/components/ui/Tabs';
import { ReviewCard } from '@/components/reviews/ReviewCard';
import { BenefitsTab } from './BenefitsTab';

export function ProductTabs({ product }: { product: Product }) {
  return (
    <Tabs
      tabs={[
        { id: 'description', label: 'Description', content: <div className="product-tab-story"><div><h3>Authentic Taste. Traditional Practice.</h3><p>{product.description}</p><p>It brings a warm Tamil kitchen aroma to your daily meals while keeping the ingredient list honest and familiar.</p></div><div className="product-tab-image" /></div> },
        { id: 'blogs', label: 'Blogs', content: <BenefitsTab benefits={product.benefits} /> },
        { id: 'ingredients', label: 'Ingredients', content: <div className="grid gap-3 md:grid-cols-3">{product.ingredients.map((item) => <div key={item.name} className="rounded-lg bg-neutral-cream p-4"><h3 className="font-bold text-primary">{item.name}</h3><p className="text-sm text-neutral-brown">{item.origin}</p><span className="mt-2 inline-block rounded-full bg-gold/20 px-3 py-1 text-xs text-primary">{item.benefit}</span></div>)}</div> },
        { id: 'how', label: 'How to Use', content: <ol className="grid gap-3">{product.howToUse.map((step, index) => <li key={step} className="flex gap-3 text-neutral-brown"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary text-sm font-bold text-neutral-beige">{index + 1}</span>{step}</li>)}</ol> },
        { id: 'reviews', label: 'Reviews', content: <div className="grid gap-4 md:grid-cols-[280px_1fr]"><div className="rounded-lg bg-primary p-5 text-neutral-beige"><p className="font-heading text-5xl text-gold">{product.rating}</p><p>{product.reviewCount} verified reviews</p>{[5, 4, 3, 2, 1].map((star) => <div key={star} className="mt-2 flex items-center gap-2 text-xs"><span>{star}★</span><span className="h-2 flex-1 rounded bg-neutral-beige/20"><span className="block h-2 rounded bg-gold" style={{ width: `${star * 18}%` }} /></span></div>)}</div><ReviewCard name="Meena R" product={product.nameEn} text="Fresh, aromatic and exactly like a homemade batch." rating={product.rating} /></div> },
      ]}
    />
  );
}
