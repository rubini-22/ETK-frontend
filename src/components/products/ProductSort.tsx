export type ProductSortValue = 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'popular';

export function ProductSort({ value, onChange }: { value: ProductSortValue; onChange: (value: ProductSortValue) => void }) {
  return (
    <label className="block">
      <span className="sr-only">Sort products</span>
      <select value={value} onChange={(event) => onChange(event.target.value as ProductSortValue)} className="min-h-[38px] w-full rounded-md border border-transparent bg-neutral-cream px-4 py-2 text-sm font-bold text-primary outline-none transition focus:border-spice-red/25 focus:ring-2 focus:ring-spice-red/10 sm:w-auto">
        <option value="featured">Featured First</option>
        <option value="price-asc">Price Low to High</option>
        <option value="price-desc">Price High to Low</option>
        <option value="rating">Best Rated</option>
        <option value="popular">Most Popular</option>
      </select>
    </label>
  );
}
