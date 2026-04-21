'use client';

import React from 'react';
import useCurrency from '@/app/hooks/useCurrency';

const CurrencyToggle: React.FC = () => {
  const { currency, toggle } = useCurrency();

  return (
    <button
      onClick={toggle}
      className="flex items-center gap-1 px-3 py-1.5 rounded-full border border-gray-300 
        hover:shadow-md transition text-sm font-semibold"
      title="Toggle currency"
    >
      <span
        className={currency === 'LKR' ? 'text-primary-600' : 'text-gray-400'}
      >
        LKR
      </span>
      <span className="text-gray-300">/</span>
      <span
        className={currency === 'USD' ? 'text-primary-600' : 'text-gray-400'}
      >
        USD
      </span>
    </button>
  );
};

export default CurrencyToggle;
