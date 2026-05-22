'use client';

import { create } from 'zustand';

interface OrderStore {
  lastOrderId: string | null;
  setLastOrderId: (id: string) => void;
}

export const useOrderStore = create<OrderStore>((set) => ({
  lastOrderId: null,
  setLastOrderId: (id) => set({ lastOrderId: id }),
}));
