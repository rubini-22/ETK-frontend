'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Lock, ShieldCheck, Tag } from 'lucide-react';
import { useEffect, useState, type MouseEvent } from 'react';
import toast from 'react-hot-toast';
import { formatPrice } from '@/lib/utils';
import { useCartStore } from '@/store/cart-store';

export function OrderSummary() {
  const items = useCartStore((state) => state.items);
  const total = useCartStore((state) => state.total);
  const itemCount = useCartStore((state) => state.itemCount);
  const delivery = total === 0 || total > 500 ? 0 : 50;
  const gst = Math.round(total * 0.05);
  const payable = total + delivery + gst;
  const [addressValid, setAddressValid] = useState(false);
  const hasItems = items.length > 0;

  useEffect(() => {
    setAddressValid(Boolean(window.localStorage.getItem('etk-checkout-address')));
    function handleAddress(event: Event) {
      setAddressValid(Boolean((event as CustomEvent<boolean>).detail));
    }
    window.addEventListener('checkout-address-valid', handleAddress);
    return () => window.removeEventListener('checkout-address-valid', handleAddress);
  }, []);

  function guardCheckout(event: MouseEvent<HTMLAnchorElement>) {
    if (!hasItems) {
      event.preventDefault();
      toast.error('Your cart is empty');
      return;
    }
    if (!addressValid) {
      event.preventDefault();
      toast.error('Save a valid delivery address first');
    }
  }

  return (
    <aside className="checkout-summary-card">
      <h2 className="text-center font-heading text-4xl font-bold text-primary">Order Summary</h2>
      {hasItems ? (
        <>
          <div className="checkout-summary-items">
            {items.map(({ product, qty }) => (
              <div key={product.id} className="checkout-summary-item">
                <Image src={product.images[0]} alt={product.nameEn} width={76} height={76} />
                <div>
                  <strong>{product.nameEn}</strong>
                  <small>{product.weight}</small>
                </div>
                <span>{formatPrice(product.price * qty)}<small>Qty: {qty}</small></span>
              </div>
            ))}
          </div>
          <div className="checkout-summary-totals">
            <p><span>Subtotal ({itemCount} items)</span><strong>{formatPrice(total)}</strong></p>
            <p><span>Delivery Charge</span><strong>{delivery ? formatPrice(delivery) : 'Free'}</strong></p>
            <p><span>GST 5%</span><strong>{formatPrice(gst)}</strong></p>
          </div>
          <div className="checkout-summary-total">
            <span>Total Amount</span>
            <strong>{formatPrice(payable)}</strong>
            <small><Tag className="h-4 w-4" />You saved ₹0 on this order</small>
          </div>
        </>
      ) : (
        <div className="checkout-empty-summary">
          <p>Your cart is empty.</p>
          <Link href="/products">Browse products</Link>
        </div>
      )}
      <Link href="/payment/success" onClick={guardCheckout} className={hasItems && addressValid ? 'checkout-place-order' : 'checkout-place-order is-disabled'}><Lock className="h-5 w-5" />Place Order</Link>
      <p className="checkout-secure"><ShieldCheck className="h-5 w-5" />Secure Checkout</p>
    </aside>
  );
}
