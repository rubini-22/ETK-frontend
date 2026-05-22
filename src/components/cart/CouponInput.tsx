'use client';

import toast from 'react-hot-toast';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useCartStore } from '@/store/cart-store';

export function CouponInput() {
  const applyCoupon = useCartStore((state) => state.applyCoupon);
  return <div className="flex flex-col gap-2 sm:flex-row sm:items-end"><Input label="Coupon code" name="coupon" placeholder="EZHIL10" /><Button type="button" onClick={() => { applyCoupon('EZHIL10'); toast.success('Coupon checked'); }}>Apply</Button></div>;
}
