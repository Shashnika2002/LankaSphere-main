import { Currency } from '@/app/types';

/**
 * Format a price value with currency symbol
 */
export const formatPrice = (amount: number, currency: Currency): string => {
  if (currency === 'LKR') {
    return `Rs. ${amount.toLocaleString('en-LK')}`;
  }
  return `$${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

/**
 * Get the price field name based on currency
 */
export const getPriceField = (
  currency: Currency,
): 'pricePerDayLKR' | 'pricePerDayUSD' => {
  return currency === 'LKR' ? 'pricePerDayLKR' : 'pricePerDayUSD';
};

/**
 * Get the total price field name based on currency
 */
export const getTotalPriceField = (
  currency: Currency,
): 'totalPriceLKR' | 'totalPriceUSD' => {
  return currency === 'LKR' ? 'totalPriceLKR' : 'totalPriceUSD';
};
