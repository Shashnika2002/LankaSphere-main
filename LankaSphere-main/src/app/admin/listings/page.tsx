'use client';

import { useEffect, useState, useCallback } from 'react';
import { toast } from 'react-hot-toast';

import { Listing } from '@/app/types';
import { getPendingListings, reviewListing } from '@/lib/services/adminService';
import { formatPrice } from '@/lib/utils/currency';
import { formatLocation } from '@/data/sriLankaLocations';
import Button from '@/app/components/Button';
import Loader from '@/app/components/Loader';

const AdminListingsPage = () => {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState('');

  const fetchListings = useCallback(async () => {
    try {
      const result = await getPendingListings();
      setListings([...result.vehicles, ...result.experiences]);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchListings();
  }, [fetchListings]);

  const handleReview = useCallback(
    async (
      listingId: string,
      listingType: 'vehicle' | 'experience',
      action: 'approved' | 'rejected',
    ) => {
      setProcessingId(listingId);
      try {
        await reviewListing(listingId, listingType, action);
        toast.success(`Listing ${action}`);
        setListings((prev) => prev.filter((l) => l.id !== listingId));
      } catch (error: any) {
        toast.error(error.message || 'Failed');
      } finally {
        setProcessingId('');
      }
    },
    [],
  );

  if (loading) return <Loader />;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Pending Listings</h1>
      {listings.length === 0 ? (
        <p className="text-gray-500">No pending listings to review</p>
      ) : (
        <div className="space-y-4">
          {listings.map((listing) => {
            const type = 'seats' in listing ? 'vehicle' : 'experience';
            return (
              <div key={listing.id} className="border rounded-lg p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${type === 'vehicle' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'}`}
                    >
                      {type}
                    </span>
                    <h3 className="font-semibold text-lg mt-1">
                      {listing.title}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {formatLocation(
                        listing.location.province,
                        listing.location.district,
                        listing.location.subArea || '',
                      )}
                    </p>
                    <p className="text-sm mt-1">
                      {listing.description?.slice(0, 150)}...
                    </p>
                    <p className="text-sm font-medium mt-1">
                      {formatPrice(listing.pricePerDayLKR, 'LKR')} /{' '}
                      {formatPrice(listing.pricePerDayUSD, 'USD')}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      By: {listing.sellerName}
                    </p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <Button
                      small
                      label="Approve"
                      onClick={() => handleReview(listing.id, type, 'approved')}
                      disabled={processingId === listing.id}
                    />
                    <Button
                      small
                      outline
                      label="Reject"
                      onClick={() => handleReview(listing.id, type, 'rejected')}
                      disabled={processingId === listing.id}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default AdminListingsPage;
