import type { ProductCategory } from '@/types/product';
import { categories } from '@/data/categories';
import { getProductsByCategory } from '@/data/products';
import { PageHero } from '@/components/common/PageHero';
import { Section } from '@/components/common/Section';
import { ProductGrid } from './ProductGrid';
import { ProductFilters } from './ProductFilters';

export function CategoryPage({ categorySlug }: { categorySlug: ProductCategory }) {
  const category = categories.find((item) => item.slug === categorySlug);
  const categoryProducts = getProductsByCategory(categorySlug);
  return (
    <div className="category-page-bg">
      <PageHero title={`${category?.name ?? 'Category'} / ${category?.nameTamil ?? ''}`} eyebrow="Category"><p>{category?.description}</p></PageHero>
      <Section>
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <ProductFilters active={categorySlug} />
          <p className="text-sm font-semibold text-neutral-brown">{categoryProducts.length} products in this category</p>
        </div>
        <ProductGrid products={categoryProducts} />
      </Section>
    </div>
  );
}
