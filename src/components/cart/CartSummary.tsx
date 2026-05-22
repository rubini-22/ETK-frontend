'use client';

import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useCartStore } from '@/store/cart-store';
import { formatPrice } from '@/lib/utils';
import { CouponInput } from './CouponInput';

export function CartSummary() {
  const total = useCartStore((state) => state.total);
  const appliedCoupon = useCartStore((state) => state.appliedCoupon);
  const delivery = total === 0 || total > 500 ? 0 : 50;
  const discount = appliedCoupon ? Math.round(total * (appliedCoupon.discount / 100)) : 0;
  const gst = Math.round(total * 0.05);
  const payable = Math.max(0, total - discount + delivery + gst);
  return (
    <aside className="sticky top-24 rounded-lg bg-neutral-beige p-5 shadow-sm">
      <h2 className="mb-4 font-heading text-2xl font-semibold text-primary">Order Total</h2>
      <CouponInput />
      <div className="mt-5 grid gap-2 text-sm">
        <p className="flex justify-between"><span>Subtotal</span><strong>{formatPrice(total)}</strong></p>
        <p className="flex justify-between"><span>Coupon</span><strong>{discount ? `-${formatPrice(discount)}` : 'Apply EZHIL10'}</strong></p>
        <p className="flex justify-between"><span>Delivery</span><strong>{delivery ? formatPrice(delivery) : 'Free'}</strong></p>
        <p className="flex justify-between"><span>GST 5%</span><strong>{formatPrice(gst)}</strong></p>
        <p className="flex justify-between border-t border-neutral-beige pt-3 text-lg text-primary"><span>Total</span><strong>{formatPrice(payable)}</strong></p>
      </div>
      <Link href="/checkout" className="mt-5 block"><Button fullWidth>Proceed to Checkout</Button></Link>
      <p className="mt-4 flex items-center gap-2 text-xs text-neutral-brown"><ShieldCheck className="h-4 w-4 text-primary" /> Secure Razorpay-ready payment</p>
    </aside>
  );
}
