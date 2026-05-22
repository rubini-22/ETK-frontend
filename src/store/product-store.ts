'use client';

import { create } from 'zustand';

interface ProductStore {
  wishlist: string[];
  toggleWishlist: (id: string) => void;
  clearWishlist: () => void;
}

export const useProductStore = create<ProductStore>((set) => ({
  wishlist: [],
  toggleWishlist: (id) => set((state) => ({
    wishlist: state.wishlist.includes(id) ? state.wishlist.filter((item) => item !== id) : [...state.wishlist, id],
  })),
  clearWishlist: () => set({ wishlist: [] }),
}));
