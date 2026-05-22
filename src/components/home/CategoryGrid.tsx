import Link from 'next/link';
import type { CSSProperties } from 'react';
import { categories } from '@/data/categories';
import { ArrowRight, Flame, Leaf, Soup, Sprout, Wheat } from 'lucide-react';

const icons = {
  masala: Flame,
  'health-mix': Sprout,
  flour: Wheat,
  'soup-mix': Soup,
  'natural-products': Leaf,
};

const categoryImages = {
  masala: '/images/banners/masala-hero-bg.png',
  'health-mix': '/images/banners/home-bg-1.png',
  flour: '/images/banners/products-spice-bg.png',
  'soup-mix': '/images/banners/blogs-bg.png',
  'natural-products': '/images/banners/our-story-bg-1.png',
};

export function CategoryGrid() {
  return (
    <section className="home-category-showcase">
      <span className="home-category-spice home-category-spice-left" aria-hidden="true" />
      <span className="home-category-spice home-category-spice-right" aria-hidden="true" />

      <div className="home-category-title">
        <p><Leaf className="h-5 w-5" />Explore Our Range<Leaf className="h-5 w-5" /></p>
        <h2>Product Categories</h2>
        <span>Wholesome ingredients for a healthier, happier you.</span>
        <i aria-hidden="true" />
      </div>

      <div className="home-category-reference-grid">
        {categories.map((category, index) => {
          const Icon = icons[category.slug];
          const image = categoryImages[category.slug];

          return (
            <Link key={category.slug} href={`/products/categories/${category.slug}`} className="home-category-card group" style={{ '--home-card-index': index } as CSSProperties}>
              <div className="home-category-image-wrap">
                <div className="home-category-image" style={{ backgroundImage: `url('${image}')` }} aria-label={`${category.name} category`} />
                <span className="home-category-overlay" aria-hidden="true" />
              </div>
              <div className="home-category-copy">
                <span className="home-category-icon"><Icon className="h-9 w-9" /></span>
                <h3>{category.name}</h3>
                <p>{category.productCount} products</p>
                <i aria-hidden="true" />
                <strong>Explore Category <ArrowRight className="h-5 w-5" /></strong>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
