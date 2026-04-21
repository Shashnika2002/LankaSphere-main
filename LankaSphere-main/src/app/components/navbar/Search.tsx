'use client';

import { useSearchParams } from 'next/navigation';
import { useMemo } from 'react';
import { BiSearch } from 'react-icons/bi';
import { differenceInDays } from 'date-fns';

import useSearchModal from '@/app/hooks/useSearchModal';

const Search = () => {
  const searchModal = useSearchModal();
  const params = useSearchParams();

  const province = params?.get('province');
  const startDate = params?.get('startDate');
  const endDate = params?.get('endDate');
  const listingType = params?.get('listingType');

  const locationLabel = useMemo(() => {
    if (province) {
      return province.charAt(0).toUpperCase() + province.slice(1);
    }
    return 'Anywhere in Sri Lanka';
  }, [province]);

  const durationLabel = useMemo(() => {
    if (startDate && endDate) {
      const start = new Date(startDate as string);
      const end = new Date(endDate as string);
      let diff = differenceInDays(end, start);
      if (diff === 0) diff = 1;
      return `${diff} Days`;
    }
    return 'Any Date';
  }, [startDate, endDate]);

  const typeLabel = useMemo(() => {
    if (listingType === 'vehicle') return 'Vehicles';
    if (listingType === 'experience') return 'Experiences';
    return 'All Types';
  }, [listingType]);

  return (
    <div
      onClick={searchModal.onOpen}
      className="border-[1px] w-full md:w-auto py-2 rounded-full shadow-sm hover:shadow-md transition cursor-pointer"
    >
      <div className="flex flex-row items-center justify-between">
        <div className="text-sm font-semibold px-6">{locationLabel}</div>
        <div className="hidden sm:block text-sm font-semibold px-6 border-x-[1px] flex-1 text-center">
          {durationLabel}
        </div>
        <div className="text-sm pl-6 pr-2 text-gray-600 flex flex-row items-center gap-3">
          <div className="hidden sm:block">{typeLabel}</div>
          <div className="p-2 bg-primary-500 rounded-full text-white">
            <BiSearch size={18} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Search;
