'use client';

import { create } from 'zustand';
import { Currency } from '@/app/types';

interface CurrencyStore {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  toggle: () => void;
}

const useCurrency = create<CurrencyStore>((set) => ({
  currency:
    (typeof window !== 'undefined' &&
      (localStorage.getItem('currency') as Currency)) ||
    'LKR',
  setCurrency: (currency: Currency) => {
    if (typeof window !== 'undefined')
      localStorage.setItem('currency', currency);
    set({ currency });
  },
  toggle: () =>
    set((state) => {
      const next = state.currency === 'LKR' ? 'USD' : 'LKR';
      if (typeof window !== 'undefined') localStorage.setItem('currency', next);
      return { currency: next };
    }),
}));

export default useCurrency;
export { useCurrency };
