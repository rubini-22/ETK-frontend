import { products } from '@/data/products';
import { ProductCard } from '@/components/products/ProductCard';

export function BestSellers() {
  return (
    <div className="home-snap-rail product-scrollbar">
      {products.filter((product) => product.isBestSeller).slice(0, 8).map((product) => (
        <div key={product.id} className="home-product-slide snap-start">
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
}
