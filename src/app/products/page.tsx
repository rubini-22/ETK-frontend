'use client';

import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { products } from '@/data/products';
import { useDebounce } from '@/hooks/use-debounce';
import { ProductCard } from '@/components/products/ProductCard';
import { ProductFilters } from '@/components/products/ProductFilters';
import { ProductSort, type ProductSortValue } from '@/components/products/ProductSort';
import type { ProductCategory } from '@/types/product';

type ActiveCategory = ProductCategory | 'all';

export default function ProductsPage() {
  const railRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ActiveCategory>('all');
  const [sort, setSort] = useState<ProductSortValue>('featured');
  const debounced = useDebounce(query);

  const filtered = useMemo(() => {
    const normalized = debounced.trim().toLowerCase();
    const result = products.filter((product) => {
      const matchesCategory = category === 'all' || product.category === category;
      const matchesQuery = !normalized || `${product.name} ${product.nameEn} ${product.nameTamil}`.toLowerCase().includes(normalized);

      return matchesCategory && matchesQuery;
    });

    return [...result].sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price;
      if (sort === 'price-desc') return b.price - a.price;
      if (sort === 'rating') return b.rating - a.rating;
      if (sort === 'popular') return b.reviewCount - a.reviewCount;
      return Number(b.isFeatured) - Number(a.isFeatured) || Number(b.isBestSeller) - Number(a.isBestSeller);
    });
  }, [category, debounced, sort]);

  function resetRail() {
    railRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
  }

  function updateQuery(value: string) {
    setQuery(value);
    resetRail();
  }

  function updateCategory(value: string) {
    setCategory(value as ActiveCategory);
    resetRail();
  }

  function updateSort(value: ProductSortValue) {
    setSort(value);
    resetRail();
  }

  function scrollProducts(direction: 'previous' | 'next') {
    const rail = railRef.current;
    if (!rail) return;

    const cardWidth = rail.querySelector('article')?.getBoundingClientRect().width ?? 320;
    const gap = 28;
    rail.scrollBy({ left: direction === 'next' ? cardWidth + gap : -(cardWidth + gap), behavior: 'smooth' });
  }

  return (
    <main className="products-horizontal-page overflow-hidden px-4 pb-6 pt-12 sm:px-7 lg:px-9">
      <div className="mx-auto flex min-h-[calc(100svh-137px)] max-w-[1540px] flex-col">
        <h1 className="sr-only">Our Products</h1>

        <section className="grid w-full gap-4 sm:grid-cols-[minmax(0,1fr)_258px] sm:items-center">
          <label className="relative block">
            <Search className="absolute left-5 top-1/2 h-6 w-6 -translate-y-1/2 text-primary" />
            <input
              value={query}
              onChange={(event) => updateQuery(event.target.value)}
              className="h-[54px] w-full rounded-md border border-gold/20 bg-neutral-cream/72 pl-14 pr-5 text-sm text-primary shadow-[0_12px_32px_rgba(74,49,44,.04)] outline-none transition placeholder:text-neutral-brown/70 focus:border-spice-red/25 focus:bg-neutral-cream/88 focus:ring-2 focus:ring-spice-red/10"
              placeholder="Search Sambar Powder, Ragi Health Mix..."
            />
          </label>
          <div className="rounded-md bg-neutral-beige/58 p-2 shadow-[0_12px_30px_rgba(74,49,44,.04)]">
            <div className="flex items-center gap-3">
              <span className="whitespace-nowrap pl-2 text-sm text-primary">Sort by</span>
              <ProductSort value={sort} onChange={updateSort} />
            </div>
          </div>
        </section>

        <div className="mt-4">
          <ProductFilters active={category} onSelect={updateCategory} />
        </div>

        <div className="mt-12 flex items-center justify-between gap-4">
          <p className="text-sm font-semibold text-neutral-brown">{filtered.length} products</p>
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => scrollProducts('previous')} aria-label="Previous products" className="grid h-10 w-10 place-items-center rounded-full border border-spice-red/25 bg-neutral-cream/80 text-primary shadow-[0_10px_24px_rgba(74,49,44,.08)] transition hover:bg-spice-red hover:text-neutral-cream">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => scrollProducts('next')} aria-label="Next products" className="grid h-10 w-10 place-items-center rounded-full bg-spice-red text-neutral-cream shadow-[0_10px_24px_rgba(184,50,42,.22)] transition hover:bg-spice-red/90">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div ref={railRef} className="product-scrollbar mt-4 flex flex-1 snap-x snap-mandatory gap-6 overflow-x-auto overflow-y-hidden pb-5">
          {filtered.map((product) => <div key={product.id} className="snap-start"><ProductCard product={product} /></div>)}
        </div>
      </div>
    </main>
  );
}
