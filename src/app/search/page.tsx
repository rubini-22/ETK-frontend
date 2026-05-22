'use client';

import { useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import { products } from '@/data/products';
import { useDebounce } from '@/hooks/use-debounce';
import { PageHero } from '@/components/common/PageHero';
import { Section } from '@/components/common/Section';
import { ProductGrid } from '@/components/products/ProductGrid';
import { EmptyState } from '@/components/common/EmptyState';

export default function SearchPage() {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [filter, setFilter] = useState('All');
  const debounced = useDebounce(query);
  const results = useMemo(() => products.filter((product) => {
    const matchesQuery = product.name.toLowerCase().includes(debounced.toLowerCase());
    const matchesFilter = filter === 'All' || product.category === filter.toLowerCase().replaceAll(' ', '-');
    return matchesQuery && matchesFilter;
  }), [debounced, filter]);
  return (
    <>
      <PageHero title="Search" eyebrow="Find your product" />
      <Section>
        <input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} className="h-12 w-full rounded-md border border-spice-bronze/40 px-4" placeholder="Search masala, health mix, sambar powder..." />
        <div className="my-5 flex flex-wrap gap-2">{['Masala', 'Health Mix', 'Sambar Powder'].map((chip) => <button key={chip} type="button" onClick={() => setQuery(chip)} className="rounded-full bg-neutral-beige px-4 py-2 text-sm font-bold text-primary">{chip}</button>)}</div>
        <div className="mb-6 rounded-lg bg-neutral-beige p-4"><h2 className="mb-3 font-heading text-xl font-bold text-primary">Filter Options</h2><div className="flex flex-wrap gap-2">{['All', 'Masala', 'Health Mix', 'Flour', 'Soup Mix', 'Natural Products'].map((item) => <button key={item} type="button" onClick={() => setFilter(item)} className={filter === item ? 'rounded-full bg-gold px-4 py-2 text-sm font-bold text-primary' : 'rounded-full bg-neutral-cream px-4 py-2 text-sm font-bold text-primary'}>{item}</button>)}</div></div>
        {results.length ? <ProductGrid products={results} /> : <EmptyState title="No results" text="Try Masala, Health Mix, or Sambar Powder." />}
      </Section>
    </>
  );
}
