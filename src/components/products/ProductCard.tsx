'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import toast from 'react-hot-toast';
import { memo } from 'react';
import type { Product } from '@/types/product';
import { useCartStore } from '@/store/cart-store';
import { useProductStore } from '@/store/product-store';
import { formatPrice } from '@/lib/utils';
import { buildLoginRedirect, hasClientSession } from '@/lib/auth-client';

function ProductCardBase({ product, showWishlist = true }: { product: Product; showWishlist?: boolean; showQuickView?: boolean }) {
  const router = useRouter();
  const addItem = useCartStore((state) => state.addItem);
  const wishlist = useProductStore((state) => state.wishlist);
  const toggleWishlist = useProductStore((state) => state.toggleWishlist);
  const wished = wishlist.includes(product.id);

  function addToCart() {
    if (!hasClientSession()) {
      toast.error('Login to add products to your cart');
      router.push(buildLoginRedirect(`/products/${product.slug}`));
      return;
    }

    addItem(product, 1);
    toast.success(`${product.nameEn} added to cart`);
    router.push('/cart');
  }

  function handleWishlist() {
    toggleWishlist(product.id);
    toast.success(wished ? 'Removed from wishlist' : 'Added to wishlist');
  }

  return (
    <article className="home-product-card group w-[252px] shrink-0 overflow-hidden rounded-md bg-neutral-cream shadow-[0_14px_30px_rgba(74,49,44,.1)] ring-1 ring-gold/25 transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_54px_rgba(74,49,44,.16)] sm:w-[276px] lg:w-[308px]">
      <Link href={`/products/${product.slug}`} className="relative block overflow-hidden bg-[#f5dfc3]">
        <div className="relative aspect-[4/4.38] w-full">
          <Image src={product.images[0]} alt={product.nameEn} fill sizes="(min-width: 1024px) 308px, (min-width: 640px) 276px, 252px" className="object-cover transition duration-700 group-hover:scale-[1.03]" />
        </div>
      </Link>

      <div className="relative min-h-[168px] p-4">
        <div className="flex items-start justify-between gap-4">
          {product.isBestSeller ? (
            <span className="home-product-badge inline-flex items-center gap-1 rounded-full bg-spice-red px-3 py-1 text-[11px] font-bold uppercase text-neutral-cream">
              <Star className="h-3 w-3 fill-neutral-cream" />
              Best Seller
            </span>
          ) : <span />}

          {showWishlist ? (
            <button type="button" aria-label="Toggle wishlist" onClick={handleWishlist} className="home-wishlist-button rounded-full p-1.5 text-primary transition hover:bg-neutral-beige">
              <Heart className={wished ? 'h-5 w-5 fill-spice-red text-spice-red' : 'h-5 w-5'} />
            </button>
          ) : null}
        </div>

        <Link href={`/products/${product.slug}`} className="mt-4 block pr-14">
          <h3 className="text-lg font-black leading-tight text-primary">{product.nameEn}</h3>
          <p className="mt-1 text-base leading-tight text-primary">{product.nameTamil}</p>
        </Link>

        <div className="home-rating-row mt-3 flex items-center gap-0.5 text-[#f2a000]" aria-label={`${product.rating} rating`}>
          {Array.from({ length: 5 }, (_, index) => <Star key={index} className={index < Math.round(product.rating) ? 'h-3.5 w-3.5 fill-current' : 'h-3.5 w-3.5 fill-current opacity-40'} />)}
          <span className="ml-1 text-sm text-neutral-brown">({product.reviewCount})</span>
        </div>

        <div className="mt-3 flex items-end justify-between gap-4">
          <p className="text-2xl font-black text-spice-red">{formatPrice(product.price)}</p>
          <button type="button" onClick={addToCart} aria-label={`Add ${product.nameEn} to cart`} className="home-cart-button absolute bottom-4 right-4 grid h-12 w-12 place-items-center rounded-full bg-spice-red text-neutral-cream shadow-[0_14px_28px_rgba(184,50,42,.25)] transition hover:-translate-y-1 hover:bg-spice-red/90">
            <ShoppingCart className="h-5 w-5" />
          </button>
        </div>
      </div>
    </article>
  );
}

export const ProductCard = memo(ProductCardBase);
