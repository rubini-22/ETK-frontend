'use client';

import { create } from 'zustand';

interface ThemeStore {
  mode: 'light' | 'dark';
  toggle: () => void;
}

export const useThemeStore = create<ThemeStore>((set) => ({
  mode: 'light',
  toggle: () => set((state) => ({ mode: state.mode === 'light' ? 'dark' : 'light' })),
}));
