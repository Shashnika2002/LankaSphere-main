'use client';

import { useRouter } from 'next/navigation';
import { useCallback, useMemo } from 'react';
import { format } from 'date-fns';

import { Listing, Booking, ListingType } from '@/app/types';
import { formatPrice } from '@/lib/utils/currency';
import { useCurrency } from '@/app/hooks/useCurrency';
import { formatLocation } from '@/data/sriLankaLocations';

import HeartButton from '../HeartButton';
import Button from '../Button';
import ImageCarousel from '../ImageCarousel';
import StarRating from '../reviews/StarRating';

interface ListingCardProps {
  data: Listing;
  booking?: Booking;
  onAction?: (id: string) => void;
  disabled?: boolean;
  actionLabel?: string;
  actionId?: string;
}

const ListingCard: React.FC<ListingCardProps> = ({
  data,
  booking,
  onAction,
  disabled,
  actionLabel,
  actionId = '',
}) => {
  const router = useRouter();
  const { currency } = useCurrency();

  const listingType: ListingType = 'seats' in data ? 'vehicle' : 'experience';
  const basePath = listingType === 'vehicle' ? '/vehicles' : '/experiences';

  const handleCancel = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      if (disabled) return;
      onAction?.(actionId);
    },
    [disabled, onAction, actionId],
  );

  const price = useMemo(() => {
    if (booking) {
      return formatPrice(
        currency === 'LKR' ? booking.totalPriceLKR : booking.totalPriceUSD,
        currency,
      );
    }
    return formatPrice(
      currency === 'LKR' ? data.pricePerDayLKR : data.pricePerDayUSD,
      currency,
    );
  }, [booking, data, currency]);

  const bookingDate = useMemo(() => {
    if (!booking) return null;
    const start = new Date(booking.startDate);
    const end = new Date(booking.endDate);
    return `${format(start, 'PP')} - ${format(end, 'PP')}`;
  }, [booking]);

  const locationLabel = formatLocation(
    data.location.province,
    data.location.district,
    data.location.subArea || '',
  );

  return (
    <div
      onClick={() => router.push(`${basePath}/${data.id}`)}
      className="col-span-1 cursor-pointer group"
    >
      <div className="flex flex-col gap-2 w-full">
        <div className="aspect-square w-full relative overflow-hidden rounded-xl">
          <ImageCarousel
            images={data.images}
            alt={data.title}
            height="h-full"
          />
          <div className="absolute top-3 right-3">
            <HeartButton listingId={data.id} listingType={listingType} />
          </div>
          {/* Type badge */}
          <div className="absolute top-3 left-3">
            <span
              className={`
                            text-xs font-semibold px-2 py-1 rounded-full
                            ${
                              listingType === 'vehicle'
                                ? 'bg-blue-500 text-white'
                                : 'bg-amber-500 text-white'
                            }
                        `}
            >
              {listingType === 'vehicle' ? 'Vehicle' : 'Experience'}
            </span>
          </div>
        </div>
        <div className="font-semibold text-lg truncate">{data.title}</div>
        <div className="font-light text-neutral-500 text-sm">
          {locationLabel}
        </div>
        <div className="font-light text-neutral-500 text-sm">
          {bookingDate || data.category}
        </div>
        <div className="flex flex-row items-center justify-between">
          <div className="flex items-center gap-1">
            <span className="font-semibold">{price}</span>
            {!booking && (
              <span className="font-light text-sm">
                / {listingType === 'vehicle' ? 'day' : 'person'}
              </span>
            )}
          </div>
          {data.avgRating > 0 && (
            <div className="flex items-center gap-1">
              <StarRating rating={data.avgRating} size={14} />
              <span className="text-xs text-gray-500">
                ({data.reviewCount})
              </span>
            </div>
          )}
        </div>
        {onAction && actionLabel && (
          <Button
            disabled={disabled}
            small
            label={actionLabel}
            onClick={handleCancel}
          />
        )}
      </div>
    </div>
  );
};

export default ListingCard;
