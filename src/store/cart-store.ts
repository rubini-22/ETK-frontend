'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Coupon, CartItem } from '@/types/order';
import type { Product } from '@/types/product';

interface CartStore {
  items: CartItem[];
  total: number;
  itemCount: number;
  appliedCoupon: Coupon | null;
  addItem: (product: Product, qty: number) => void;
  removeItem: (productId: string) => void;
  updateQty: (productId: string, qty: number) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => void;
}

function normalizeQty(qty: number) {
  return Number.isFinite(qty) ? Math.max(1, Math.floor(qty)) : 1;
}

function derive(items: CartItem[]) {
  const total = items.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  const itemCount = items.reduce((sum, item) => sum + item.qty, 0);
  return { total, itemCount };
}

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      items: [],
      total: 0,
      itemCount: 0,
      appliedCoupon: null,
      addItem: (product, qty) => set((state) => {
        const nextQty = normalizeQty(qty);
        const existing = state.items.find((item) => item.product.id === product.id);
        const items = existing
          ? state.items.map((item) => (item.product.id === product.id ? { ...item, qty: item.qty + nextQty } : item))
          : [...state.items, { product, qty: nextQty }];
        return { items, ...derive(items) };
      }),
      removeItem: (productId) => set((state) => {
        const items = state.items.filter((item) => item.product.id !== productId);
        return { items, ...derive(items) };
      }),
      updateQty: (productId, qty) => set((state) => {
        const items = state.items.map((item) => (item.product.id === productId ? { ...item, qty: normalizeQty(qty) } : item));
        return { items, ...derive(items) };
      }),
      clearCart: () => set({ items: [], total: 0, itemCount: 0, appliedCoupon: null }),
      applyCoupon: (code) => set({ appliedCoupon: { code, discount: code.toUpperCase() === 'EZHIL10' ? 10 : 0 } }),
    }),
    {
      name: 'ezhil-cart',
      partialize: (state) => ({ items: state.items, appliedCoupon: state.appliedCoupon }),
      merge: (persisted, current) => {
        const persistedState = persisted as Partial<CartStore>;
        const items = persistedState.items ?? current.items;
        return { ...current, ...persistedState, items, ...derive(items) };
      },
    },
  ),
);
