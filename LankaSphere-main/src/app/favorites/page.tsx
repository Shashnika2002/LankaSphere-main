'use client';

import { useEffect, useState } from 'react';

import { Listing } from '@/app/types';
import { useAuth } from '@/app/providers/AuthProvider';
import { getFavoriteListings } from '@/lib/services/searchService';

import Container from '@/app/components/Container';
import Heading from '@/app/components/Heading';
import EmptyState from '@/app/components/EmptyState';
import Loader from '@/app/components/Loader';
import ListingCard from '@/app/components/listings/ListingCard';

const FavoritesPage = () => {
  const { user, loading: authLoading } = useAuth();
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      setLoading(false);
      return;
    }

    const fetchFavorites = async () => {
      try {
        const result = await getFavoriteListings(
          user.favoriteListingIds || [],
          user.favoriteListingTypes || {},
        );
        setListings(result);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchFavorites();
  }, [user, authLoading]);

  if (loading || authLoading) return <Loader />;

  if (!user) {
    return (
      <EmptyState
        title="Unauthorized"
        subtitle="Please login to view favorites"
      />
    );
  }

  if (listings.length === 0) {
    return (
      <EmptyState
        title="No favorites yet"
        subtitle="Start adding listings to your favorites!"
      />
    );
  }

  return (
    <Container>
      <div className="pt-24">
        <Heading title="Favorites" subtitle="Listings you've saved" />
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
          {listings.map((listing) => (
            <ListingCard key={listing.id} data={listing} />
          ))}
        </div>
      </div>
    </Container>
  );
};

export default FavoritesPage;
