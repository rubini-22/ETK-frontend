'use client';

import Link from 'next/link';
import toast from 'react-hot-toast';
import { products } from '@/data/products';
import { ProductGrid } from '@/components/products/ProductGrid';
import { useProductStore } from '@/store/product-store';

export function WishlistGrid() {
  const wishlist = useProductStore((state) => state.wishlist);
  const clearWishlist = useProductStore((state) => state.clearWishlist);
  const wishedProducts = products.filter((product) => wishlist.includes(product.id));
  const visibleProducts = wishedProducts.length ? wishedProducts : products.slice(0, 4);

  function handleClear() {
    clearWishlist();
    toast.success('Wishlist cleared');
  }

  return (
    <div>
      <div className="profile-toolbar">
        <strong>{wishedProducts.length ? `${wishedProducts.length} item${wishedProducts.length === 1 ? '' : 's'} in your Favorite Pantry` : 'No saved products yet'}</strong>
        {wishedProducts.length ? <button type="button" onClick={handleClear}>Clear Wishlist</button> : <Link href="/products">Browse Products</Link>}
      </div>
      <ProductGrid products={visibleProducts} />
      <div className="profile-perks">{['Saved for Later', 'Easy to Add', 'Best Offers', '100% Safe'].map((item) => <span key={item}>{item}</span>)}</div>
    </div>
  );
}
