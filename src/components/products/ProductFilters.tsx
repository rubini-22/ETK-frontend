import { categories } from '@/data/categories';

export function ProductFilters({ active = 'all', onSelect }: { active?: string; onSelect?: (category: string) => void }) {
  const items = [{ slug: 'all', name: 'All Products' }, ...categories];

  return (
    <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0">
      {items.map((category) => {
        const selected = active === category.slug;
        const className = selected ? 'shrink-0 rounded-full bg-spice-red px-4 py-2 text-sm font-bold text-neutral-cream shadow-[0_10px_20px_rgba(184,50,42,.18)]' : 'shrink-0 rounded-full border border-gold/70 bg-neutral-beige/65 px-4 py-2 text-sm font-bold text-primary transition hover:border-spice-red/30 hover:bg-neutral-cream hover:text-spice-red';

        return onSelect ? (
          <button key={category.slug} type="button" onClick={() => onSelect(category.slug)} className={className}>
            {category.name}
          </button>
        ) : (
          <a key={category.slug} href={category.slug === 'all' ? '/products' : `/products/categories/${category.slug}`} className={className}>
            {category.name}
          </a>
        );
      })}
    </div>
  );
}
