'use client';

import { ChevronRight, CreditCard, Lock, WalletCards } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';

export function PaymentOptions() {
  const [method, setMethod] = useState<'online' | 'cod'>('online');
  return (
    <div className="checkout-payment">
      <button type="button" onClick={() => { setMethod('online'); toast.success('Online payment selected'); }} className={method === 'online' ? 'is-selected' : undefined}><CreditCard className="h-5 w-5" />Pay with Card / UPI / NetBanking<ChevronRight className="h-5 w-5" /></button>
      <button type="button" onClick={() => { setMethod('cod'); toast.success('Cash on delivery selected'); }} className={method === 'cod' ? 'is-selected' : undefined}><WalletCards className="h-5 w-5" />Cash on Delivery</button>
      <p><Lock className="h-4 w-4" />Your payment details are safe and secure.</p>
    </div>
  );
}
