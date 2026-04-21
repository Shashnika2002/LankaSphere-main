'use client';

import { IconType } from 'react-icons';
import {
  FaCar,
  FaGasPump,
  FaCog,
  FaUsers,
  FaClock,
  FaHiking,
  FaGlobe,
} from 'react-icons/fa';

import { Listing, Vehicle, Experience, ListingType } from '@/app/types';

import Avatar from '../Avatar';
import ListingCategory from './ListingCategory';
import GoogleMap from '../GoogleMap';

interface ListingInfoProps {
  listing: Listing;
  listingType: ListingType;
  category?: {
    icon: IconType;
    label: string;
    description: string;
  };
}

const ListingInfo: React.FC<ListingInfoProps> = ({
  listing,
  listingType,
  category,
}) => {
  const coordinates =
    listing.location.lat && listing.location.lng
      ? { lat: listing.location.lat, lng: listing.location.lng }
      : undefined;

  return (
    <div className="col-span-4 flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <div className="text-xl font-semibold flex flex-row items-center gap-2">
          <div>Listed by {listing.sellerName}</div>
          <Avatar src={null} />
        </div>

        {/* Vehicle-specific details */}
        {listingType === 'vehicle' && (
          <div className="flex flex-row items-center gap-4 font-light text-neutral-500">
            <div className="flex items-center gap-1">
              <FaUsers size={14} />
              {(listing as Vehicle).seats} seats
            </div>
            <div className="flex items-center gap-1">
              <FaCog size={14} />
              {(listing as Vehicle).transmission}
            </div>
            <div className="flex items-center gap-1">
              <FaGasPump size={14} />
              {(listing as Vehicle).fuelType}
            </div>
          </div>
        )}

        {/* Experience-specific details */}
        {listingType === 'experience' && (
          <div className="flex flex-row items-center gap-4 font-light text-neutral-500">
            <div className="flex items-center gap-1">
              <FaClock size={14} />
              {(listing as Experience).duration}
            </div>
            <div className="flex items-center gap-1">
              <FaUsers size={14} />
              Up to {(listing as Experience).groupSize} people
            </div>
            <div className="flex items-center gap-1">
              <FaHiking size={14} />
              {(listing as Experience).difficulty}
            </div>
            {(listing as Experience).languages && (
              <div className="flex items-center gap-1">
                <FaGlobe size={14} />
                {(listing as Experience).languages?.join(', ')}
              </div>
            )}
          </div>
        )}
      </div>
      <hr />

      {category && (
        <>
          <ListingCategory
            icon={category.icon}
            label={category.label}
            description={category.description}
          />
          <hr />
        </>
      )}

      <div className="text-lg font-light text-neutral-500">
        {listing.description}
      </div>

      {/* Features/Amenities */}
      {listingType === 'vehicle' &&
        (listing as Vehicle).features?.length > 0 && (
          <>
            <hr />
            <div>
              <h3 className="font-semibold text-lg mb-3">Features</h3>
              <div className="flex flex-wrap gap-2">
                {(listing as Vehicle).features.map((feature) => (
                  <span
                    key={feature}
                    className="bg-gray-100 px-3 py-1 rounded-full text-sm"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          </>
        )}

      {listingType === 'experience' &&
        (listing as Experience).includes?.length > 0 && (
          <>
            <hr />
            <div>
              <h3 className="font-semibold text-lg mb-3">
                What&apos;s Included
              </h3>
              <div className="flex flex-wrap gap-2">
                {(listing as Experience).includes.map((item) => (
                  <span
                    key={item}
                    className="bg-primary-50 text-primary-700 px-3 py-1 rounded-full text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </>
        )}

      <hr />
      {coordinates && (
        <GoogleMap
          center={coordinates}
          markers={[coordinates]}
          height="h-[400px]"
        />
      )}
    </div>
  );
};

export default ListingInfo;
