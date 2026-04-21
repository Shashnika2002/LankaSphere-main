'use client';

import qs from 'query-string';
import { useCallback, useMemo, useState } from 'react';
import { Range } from 'react-date-range';
import { formatISO } from 'date-fns';
import { useRouter, useSearchParams } from 'next/navigation';

import useSearchModal from '@/app/hooks/useSearchModal';

import Modal from './Modal';
import Calendar from '../inputs/Calendar';
import LocationFilter from '../inputs/LocationFilter';
import Heading from '../Heading';

enum STEPS {
  TYPE = 0,
  LOCATION = 1,
  DATE = 2,
}

const SearchModal = () => {
  const router = useRouter();
  const searchModal = useSearchModal();
  const params = useSearchParams();

  const [step, setStep] = useState(STEPS.TYPE);
  const [listingType, setListingType] = useState<string>('all');
  const [province, setProvince] = useState<string | undefined>();
  const [district, setDistrict] = useState<string | undefined>();
  const [subArea, setSubArea] = useState<string | undefined>();
  const [dateRange, setDateRange] = useState<Range>({
    startDate: new Date(),
    endDate: new Date(),
    key: 'selection',
  });

  const onBack = useCallback(() => {
    setStep((value) => value - 1);
  }, []);

  const onNext = useCallback(() => {
    setStep((value) => value + 1);
  }, []);

  const onSubmit = useCallback(async () => {
    if (step !== STEPS.DATE) {
      return onNext();
    }

    let currentQuery = {};
    if (params) {
      currentQuery = qs.parse(params.toString());
    }

    const updatedQuery: any = {
      ...currentQuery,
      listingType: listingType !== 'all' ? listingType : undefined,
      province,
      district,
      subArea,
    };

    if (dateRange.startDate) {
      updatedQuery.startDate = formatISO(dateRange.startDate);
    }

    if (dateRange.endDate) {
      updatedQuery.endDate = formatISO(dateRange.endDate);
    }

    const url = qs.stringifyUrl(
      {
        url: '/search',
        query: updatedQuery,
      },
      { skipNull: true },
    );

    setStep(STEPS.TYPE);
    searchModal.onClose();
    router.push(url);
  }, [
    step,
    searchModal,
    listingType,
    province,
    district,
    subArea,
    router,
    dateRange,
    onNext,
    params,
  ]);

  const actionLabel = useMemo(() => {
    if (step === STEPS.DATE) return 'Search';
    return 'Next';
  }, [step]);

  const secondaryActionLabel = useMemo(() => {
    if (step === STEPS.TYPE) return undefined;
    return 'Back';
  }, [step]);

  let bodyContent = (
    <div className="flex flex-col gap-8">
      <Heading
        title="What are you looking for?"
        subtitle="Choose a listing type"
      />
      <div className="grid grid-cols-3 gap-3">
        {[
          { value: 'all', label: 'All' },
          { value: 'vehicle', label: 'Vehicles' },
          { value: 'experience', label: 'Experiences' },
        ].map((item) => (
          <div
            key={item.value}
            onClick={() => setListingType(item.value)}
            className={`
                            rounded-xl border-2 p-4 flex flex-col items-center gap-2 cursor-pointer
                            transition hover:border-primary-500
                            ${listingType === item.value ? 'border-primary-500 bg-primary-50' : 'border-neutral-200'}
                        `}
          >
            <span className="font-semibold">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );

  if (step === STEPS.LOCATION) {
    bodyContent = (
      <div className="flex flex-col gap-8">
        <Heading title="Where in Sri Lanka?" subtitle="Filter by location" />
        <LocationFilter
          province={province}
          district={district}
          subArea={subArea}
          onProvinceChange={setProvince}
          onDistrictChange={setDistrict}
          onSubAreaChange={setSubArea}
        />
      </div>
    );
  }

  if (step === STEPS.DATE) {
    bodyContent = (
      <div className="flex flex-col gap-8">
        <Heading title="When do you plan to go?" subtitle="Select your dates" />
        <Calendar
          onChange={(value) => setDateRange(value.selection)}
          value={dateRange}
        />
      </div>
    );
  }

  return (
    <Modal
      isOpen={searchModal.isOpen}
      title="Search"
      actionLabel={actionLabel}
      onSubmit={onSubmit}
      secondaryActionLabel={secondaryActionLabel}
      secondaryAction={step === STEPS.TYPE ? undefined : onBack}
      onClose={searchModal.onClose}
      body={bodyContent}
    />
  );
};

export default SearchModal;
