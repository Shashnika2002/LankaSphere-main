'use client';

import { ListingType } from '@/app/types';
import { formatFullLocation } from '@/data/sriLankaLocations';

import Heading from '../Heading';
import HeartButton from '../HeartButton';
import ImageCarousel from '../ImageCarousel';

interface ListingHeadProps {
  title: string;
  location: {
    province: string;
    district: string;
    subArea?: string;
  };
  images: string[];
  id: string;
  listingType: ListingType;
}

const ListingHead: React.FC<ListingHeadProps> = ({
  title,
  location,
  images,
  id,
  listingType,
}) => {
  const locationLabel = formatFullLocation(
    location.province,
    location.district,
    location.subArea || '',
  );

  return (
    <>
      <Heading title={title} subtitle={locationLabel} />
      <div className="w-full h-[60vh] overflow-hidden rounded-xl relative">
        <ImageCarousel images={images} alt={title} height="h-full" />
        <div className="absolute top-5 right-5">
          <HeartButton listingId={id} listingType={listingType} />
        </div>
      </div>
    </>
  );
};

export default ListingHead;
