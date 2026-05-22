'use client';

import { useState } from 'react';
import { CalendarDays, Truck, Zap } from 'lucide-react';

export function DeliveryDetails() {
  const [selected, setSelected] = useState<'standard' | 'express'>('standard');

  return (
    <div className="checkout-delivery">
      <label className={selected === 'standard' ? 'is-selected' : ''}>
        <input
          type="radio"
          name="delivery"
          value="standard"
          checked={selected === 'standard'}
          onChange={() => setSelected('standard')}
        />
        <span><Truck className="h-8 w-8" /></span>
        <strong>Standard Delivery</strong>
        <small>3 - 5 days · Free</small>
        <em>On orders above ₹50</em>
      </label>
      <label className={selected === 'express' ? 'is-selected' : ''}>
        <input
          type="radio"
          name="delivery"
          value="express"
          checked={selected === 'express'}
          onChange={() => setSelected('express')}
        />
        <span><Zap className="h-8 w-8" /></span>
        <strong>Express Delivery</strong>
        <small>1 - 2 days · ₹100</small>
        <em>Faster delivery option</em>
      </label>
      <p><CalendarDays className="h-5 w-5" />Estimated delivery: 22 May 2026</p>
    </div>
  );
}
