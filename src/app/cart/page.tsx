'use client';

import Link from 'next/link';
import type { CSSProperties } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Lock, PackageCheck, ShieldCheck, ShoppingCart, Sparkles, Truck } from 'lucide-react';
import { CartItem } from '@/components/cart/CartItem';
import { useCartStore } from '@/store/cart-store';
import { formatPrice } from '@/lib/utils';

const cartAssetVersion = '20260520-2';

const perks = [
  { title: 'Free Delivery', text: 'On orders above ₹500', Icon: Truck },
  { title: 'Authentic & Pure', text: 'Traditional recipes, no compromises', Icon: Sparkles },
  { title: 'Handcrafted with Care', text: 'Small batches, great taste', Icon: PackageCheck },
  { title: 'Secure Payment', text: '100% safe & trusted', Icon: ShieldCheck },
];

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const total = useCartStore((state) => state.total);
  const delivery = total === 0 || total > 500 ? 0 : 50;
  const gst = Math.round(total * 0.05);
  const payable = total + delivery + gst;

  return (
    <section
      className="cart-reference-page px-4 py-10 sm:px-6 lg:px-9"
      style={{ '--cart-main-bg': `url('/images/cart/cart-bg.png?v=${cartAssetVersion}')` } as CSSProperties}
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_440px]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="cart-art-panel min-h-[720px] rounded-2xl border border-gold/35 p-6 shadow-[0_24px_70px_rgba(74,49,44,.14)] sm:p-10"
            style={{ '--cart-left-bg': `url('/images/cart/cart-bg.png?v=${cartAssetVersion}')` } as CSSProperties}
          >
            {items.length === 0 ? (
              <div className="grid h-full place-items-center text-center">
                <div className="max-w-xl">
                  <div className="relative mx-auto grid h-56 w-56 place-items-center rounded-full bg-neutral-cream/78 text-spice-red shadow-[0_18px_52px_rgba(74,49,44,.08)]">
                    <ShoppingCart className="h-28 w-28" />
                  </div>
                  <h1 className="mt-9 font-heading text-4xl font-bold leading-tight text-primary sm:text-5xl">Your Cart is Empty</h1>
                  <div className="mx-auto mt-5 flex w-52 items-center justify-center gap-3 text-gold" aria-hidden="true">
                    <span className="h-px flex-1 bg-gold/55" />
                    <Sparkles className="h-5 w-5" />
                    <span className="h-px flex-1 bg-gold/55" />
                  </div>
                  <p className="mx-auto mt-5 max-w-md text-lg leading-8 text-neutral-brown">Fill it with handcrafted Ezhil masalas and pantry essentials.</p>
                  <Link href="/products" className="mt-9 inline-flex h-14 items-center gap-3 rounded-xl bg-spice-red px-9 text-base font-bold text-neutral-cream shadow-[0_18px_38px_rgba(184,50,42,.28)] transition hover:-translate-y-1 hover:bg-spice-red/90">
                    Explore Products
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </div>
              </div>
            ) : (
              <div className="grid gap-4">
                <h1 className="font-heading text-4xl font-bold text-primary">Your Cart</h1>
                {items.map((item) => <CartItem key={item.product.id} item={item} />)}
              </div>
            )}
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: 'easeOut' }}
            className="cart-summary-panel h-fit rounded-2xl border border-gold/35 p-7 shadow-[0_24px_70px_rgba(74,49,44,.14)] lg:sticky lg:top-28"
            style={{ '--cart-right-bg': `url('/images/cart/cart-bg.png?v=${cartAssetVersion}')` } as CSSProperties}
          >
            <h2 className="text-center font-heading text-4xl font-bold text-primary">Order Summary</h2>
            <div className="mx-auto mt-5 flex w-40 items-center justify-center gap-3 text-gold" aria-hidden="true">
              <span className="h-px flex-1 bg-gold/60" />
              <Sparkles className="h-4 w-4" />
              <span className="h-px flex-1 bg-gold/60" />
            </div>

            <div className="mt-7">
              <label htmlFor="coupon" className="text-sm font-bold text-primary">Coupon code</label>
              <div className="mt-3 grid grid-cols-[1fr_auto] gap-3">
                <input id="coupon" placeholder="Enter coupon code" className="h-14 min-w-0 rounded-lg border border-gold/40 bg-neutral-cream/80 px-4 text-sm outline-none focus:border-spice-red focus:ring-2 focus:ring-spice-red/15" />
                <button className="h-14 rounded-lg bg-spice-red px-7 font-bold text-neutral-cream shadow-[0_14px_30px_rgba(184,50,42,.22)] transition hover:-translate-y-0.5">Apply</button>
              </div>
            </div>

            <div className="mt-8 grid gap-5 border-y border-dashed border-gold/45 py-7 text-primary">
              <p className="flex justify-between"><span>Subtotal</span><strong>{formatPrice(total)}</strong></p>
              <p className="flex justify-between"><span>Coupon</span><strong className="text-spice-red">Apply code</strong></p>
              <p className="flex justify-between"><span>Delivery</span><strong className="text-green-700">{delivery ? formatPrice(delivery) : 'Free'}</strong></p>
              <p className="flex justify-between"><span>GST 5%</span><strong>{formatPrice(gst)}</strong></p>
            </div>

            <div className="mt-7 flex items-end justify-between">
              <span className="font-heading text-3xl font-bold text-primary">Total</span>
              <strong className="font-heading text-4xl text-spice-red">{formatPrice(payable)}</strong>
            </div>
            <Link href="/checkout" className="mt-7 flex h-14 items-center justify-center gap-3 rounded-xl bg-spice-red px-6 text-base font-bold text-neutral-cream shadow-[0_18px_38px_rgba(184,50,42,.28)] transition hover:-translate-y-1">
              <Lock className="h-5 w-5" />
              Proceed to Checkout
            </Link>
            <p className="mt-6 flex items-center justify-center gap-2 text-sm text-neutral-brown"><ShieldCheck className="h-5 w-5 text-primary" /> Secure Razorpay-ready payment</p>
          </motion.aside>
        </div>

        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.18 }} className="mt-9 grid gap-4 rounded-2xl border border-gold/30 bg-neutral-cream/72 p-5 shadow-[0_18px_48px_rgba(74,49,44,.1)] sm:grid-cols-2 lg:grid-cols-4">
          {perks.map(({ title, text, Icon }) => (
            <div key={title} className="flex items-center gap-4 lg:border-r lg:border-gold/30 lg:last:border-r-0">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-gold/55 bg-neutral-cream/70 text-primary"><Icon className="h-5 w-5" /></span>
              <span><strong className="block text-sm text-primary">{title}</strong><span className="text-xs text-neutral-brown">{text}</span></span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
