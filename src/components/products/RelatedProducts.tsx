import { products } from '@/data/products';
import type { ProductCategory } from '@/types/product';
import { ProductCard } from './ProductCard';

export function RelatedProducts({ category }: { category: ProductCategory }) {
  return <div className="flex gap-4 overflow-x-auto pb-3">{products.filter((p) => p.category === category).slice(0, 6).map((product) => <div key={product.id} className="min-w-72"><ProductCard product={product} /></div>)}</div>;
}
