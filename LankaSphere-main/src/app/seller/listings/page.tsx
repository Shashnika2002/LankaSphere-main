'use client';

import { useEffect, useState, useCallback } from 'react';
import { toast } from 'react-hot-toast';

import { Listing } from '@/app/types';
import { useAuth } from '@/app/providers/AuthProvider';
import { getSellerListings } from '@/lib/services/searchService';
import { deleteListing } from '@/lib/services/listingService';

import Container from '@/app/components/Container';
import Heading from '@/app/components/Heading';
import EmptyState from '@/app/components/EmptyState';
import Loader from '@/app/components/Loader';
import ListingCard from '@/app/components/listings/ListingCard';

const SellerListingsPage = () => {
  const { user, loading: authLoading } = useAuth();
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState('');

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      setLoading(false);
      return;
    }

    const fetchListings = async () => {
      try {
        const result = await getSellerListings(user.id);
        setListings(result);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchListings();
  }, [user, authLoading]);

  const onDelete = useCallback(
    async (id: string) => {
      setDeletingId(id);
      try {
        const listing = listings.find((l) => l.id === id);
        if (!listing) return;
        const type = 'seats' in listing ? 'vehicle' : 'experience';
        await deleteListing(id, type, listing.images || []);
        toast.success('Listing deleted');
        setListings((prev) => prev.filter((l) => l.id !== id));
      } catch (error: any) {
        toast.error(error.message || 'Failed to delete');
      } finally {
        setDeletingId('');
      }
    },
    [listings],
  );

  if (loading || authLoading) return <Loader />;

  if (!user || (user.role !== 'seller' && user.role !== 'admin')) {
    return (
      <EmptyState
        title="Unauthorized"
        subtitle="Only sellers can view this page"
      />
    );
  }

  if (listings.length === 0) {
    return (
      <EmptyState
        title="No listings yet"
        subtitle="Create your first listing!"
      />
    );
  }

  return (
    <Container>
      <div className="pt-24">
        <Heading
          title="My Listings"
          subtitle="Manage your vehicles and experiences"
        />
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
          {listings.map((listing) => (
            <ListingCard
              key={listing.id}
              data={listing}
              actionId={listing.id}
              onAction={onDelete}
              disabled={deletingId === listing.id}
              actionLabel="Delete listing"
            />
          ))}
        </div>
      </div>
    </Container>
  );
};

export default SellerListingsPage;
