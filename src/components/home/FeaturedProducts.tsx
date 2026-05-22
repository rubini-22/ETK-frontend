import { products } from '@/data/products';
import { ProductCard } from '@/components/products/ProductCard';

export function FeaturedProducts() {
  const featured = products.filter((p) => p.isFeatured).slice(0, 6);

  return (
    <div className="home-carousel-shell">
      <div className="home-product-marquee">
        {[...featured, ...featured].map((product, index) => (
          <div className="home-product-slide snap-start" key={`${product.id}-${index}`}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}
