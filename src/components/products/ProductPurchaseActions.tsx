'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Heart, Share2, ShoppingCart } from 'lucide-react';
import toast from 'react-hot-toast';
import type { Product } from '@/types/product';
import { Button } from '@/components/ui/Button';
import { useCartStore } from '@/store/cart-store';
import { useProductStore } from '@/store/product-store';
import { formatPrice } from '@/lib/utils';
import { buildLoginRedirect, hasClientSession } from '@/lib/auth-client';

export function ProductPurchaseActions({ product }: { product: Product }) {
  const [qty, setQty] = useState(1);
  const router = useRouter();
  const addItem = useCartStore((state) => state.addItem);
  const items = useCartStore((state) => state.items);
  const itemCount = useCartStore((state) => state.itemCount);
  const total = useCartStore((state) => state.total);
  const toggleWishlist = useProductStore((state) => state.toggleWishlist);
  const cartLine = items.find((item) => item.product.id === product.id);

  function addToCart() {
    if (!hasClientSession()) {
      toast.error('Login to add products to your cart');
      router.push(buildLoginRedirect(`/products/${product.slug}`));
      return;
    }
    addItem(product, qty);
    toast.success(`${qty} ${product.nameEn} added to cart`);
  }

  function buyNow() {
    if (!hasClientSession()) {
      toast.error('Login to add products to your cart');
      router.push(buildLoginRedirect(`/products/${product.slug}`));
      return;
    }
    addItem(product, qty);
    toast.success(`${qty} ${product.nameEn} added to cart`);
    router.push('/cart');
  }

  function shareProduct() {
    if (typeof navigator !== 'undefined' && navigator.share) {
      navigator.share({ title: product.nameEn, text: product.description, url: window.location.href }).catch(() => undefined);
      return;
    }
    navigator.clipboard?.writeText(window.location.href);
    toast.success('Product link copied');
  }

  return (
    <>
      <div className="mt-6">
        <p className="mb-2 text-sm font-bold text-primary">Quantity</p>
        <div className="flex items-center gap-3">
        <Button variant="outline" onClick={() => setQty((current) => Math.max(1, current - 1))}>-</Button>
        <span className="min-w-8 text-center font-bold">{qty}</span>
        <Button variant="outline" onClick={() => setQty((current) => current + 1)}>+</Button>
        </div>
      </div>
      <div className="mt-5 grid gap-3">
        <Button fullWidth onClick={buyNow}>Buy Now</Button>
        <div className="grid grid-cols-[1fr_auto_auto] gap-3">
          <Button fullWidth variant="outline" onClick={addToCart} leftIcon={<ShoppingCart className="h-4 w-4" />}>Add to Cart</Button>
          <Button variant="outline" onClick={() => { toggleWishlist(product.id); toast.success('Wishlist updated'); }} aria-label="Add to wishlist"><Heart className="h-4 w-4" /></Button>
          <Button variant="ghost" onClick={shareProduct} aria-label="Share product"><Share2 className="h-4 w-4" /></Button>
        </div>
      </div>
    </>
  );
}
