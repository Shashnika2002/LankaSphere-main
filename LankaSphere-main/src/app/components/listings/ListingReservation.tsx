'use client';

import { Range } from 'react-date-range';

import { formatPrice } from '@/lib/utils/currency';
import { useCurrency } from '@/app/hooks/useCurrency';
import CurrencyToggle from '../CurrencyToggle';
import Button from '../Button';
import Calendar from '../inputs/Calendar';

interface ListingReservationProps {
  priceLKR: number;
  priceUSD: number;
  dateRange: Range;
  totalPriceLKR: number;
  totalPriceUSD: number;
  onChangeDate: (value: Range) => void;
  onSubmit: () => void;
  disabled?: boolean;
  disabledDates: Date[];
  priceLabel?: string;
}

const ListingReservation: React.FC<ListingReservationProps> = ({
  priceLKR,
  priceUSD,
  dateRange,
  totalPriceLKR,
  totalPriceUSD,
  onChangeDate,
  onSubmit,
  disabled,
  disabledDates,
  priceLabel = 'day',
}) => {
  const { currency } = useCurrency();
  const displayPrice = currency === 'LKR' ? priceLKR : priceUSD;
  const displayTotal = currency === 'LKR' ? totalPriceLKR : totalPriceUSD;

  return (
    <div className="bg-white rounded-xl border-[1px] border-neutral-200 overflow-hidden">
      <div className="flex flex-row items-center justify-between p-4">
        <div className="flex items-center gap-1">
          <div className="text-2xl font-semibold">
            {formatPrice(displayPrice, currency)}
          </div>
          <div className="font-light text-neutral-600">/ {priceLabel}</div>
        </div>
        <CurrencyToggle />
      </div>
      <hr />
      <Calendar
        value={dateRange}
        disabledDates={disabledDates}
        onChange={(value) => onChangeDate(value.selection)}
      />
      <hr />
      <div className="p-4">
        <Button disabled={disabled} label="Book Now" onClick={onSubmit} />
      </div>
      <hr />
      <div className="p-4 flex flex-row items-center justify-between font-semibold text-lg">
        <div>Total</div>
        <div>{formatPrice(displayTotal, currency)}</div>
      </div>
    </div>
  );
};

export default ListingReservation;
