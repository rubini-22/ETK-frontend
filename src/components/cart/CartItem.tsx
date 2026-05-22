'use client';

import Image from 'next/image';
import { Trash2 } from 'lucide-react';
import type { CartItem as CartItemType } from '@/types/order';
import { Button } from '@/components/ui/Button';
import { useCartStore } from '@/store/cart-store';
import { formatPrice } from '@/lib/utils';

export function CartItem({ item }: { item: CartItemType }) {
  const updateQty = useCartStore((state) => state.updateQty);
  const removeItem = useCartStore((state) => state.removeItem);
  return (
    <div className="grid gap-4 rounded-lg border border-gold/30 bg-neutral-cream/78 p-4 shadow-[0_14px_34px_rgba(74,49,44,.08)] md:grid-cols-[120px_1fr_auto]">
      <Image src={item.product.images[0]} alt={item.product.name} width={160} height={120} className="rounded-md bg-[#f5dfc3] object-cover" />
      <div>
        <h3 className="font-bold text-primary">{item.product.name}</h3>
        <p className="text-sm text-neutral-brown">{item.product.weight} · {formatPrice(item.product.price)}</p>
        <div className="mt-3 flex items-center gap-2"><Button size="sm" variant="outline" onClick={() => updateQty(item.product.id, item.qty - 1)}>-</Button><span>{item.qty}</span><Button size="sm" variant="outline" onClick={() => updateQty(item.product.id, item.qty + 1)}>+</Button></div>
      </div>
      <div className="flex items-center gap-4"><strong className="text-gold">{formatPrice(item.product.price * item.qty)}</strong><Button variant="ghost" size="sm" onClick={() => removeItem(item.product.id)} aria-label="Remove item"><Trash2 className="h-4 w-4" /></Button></div>
    </div>
  );
}
