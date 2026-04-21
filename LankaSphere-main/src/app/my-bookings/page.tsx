'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';

import { Booking, Listing } from '@/app/types';
import { useAuth } from '@/app/providers/AuthProvider';
import { getBookingsByCustomer } from '@/lib/repositories/bookingRepository';
import { getListingById } from '@/lib/services/listingService';
import { cancelBooking } from '@/lib/services/bookingService';

import Container from '@/app/components/Container';
import Heading from '@/app/components/Heading';
import EmptyState from '@/app/components/EmptyState';
import Loader from '@/app/components/Loader';
import ListingCard from '@/app/components/listings/ListingCard';

const MyBookingsPage = () => {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [listings, setListings] = useState<Map<string, Listing>>(new Map());
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState('');

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      setLoading(false);
      return;
    }

    const fetchBookings = async () => {
      try {
        const result = await getBookingsByCustomer(user.id);
        setBookings(result.bookings);

        // Fetch listing data for each booking
        const listingMap = new Map<string, Listing>();
        for (const b of result.bookings) {
          if (!listingMap.has(b.listingId)) {
            try {
              const listing = await getListingById(b.listingId, b.listingType);
              if (listing)
                listingMap.set(b.listingId, {
                  ...listing,
                  listingType: b.listingType,
                } as Listing);
            } catch {}
          }
        }
        setListings(listingMap);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, [user, authLoading]);

  const onCancel = useCallback(async (bookingId: string) => {
    setDeletingId(bookingId);
    try {
      await cancelBooking(bookingId);
      toast.success('Booking cancelled');
      setBookings((prev) => prev.filter((b) => b.id !== bookingId));
    } catch (error: any) {
      toast.error(error.message || 'Failed to cancel');
    } finally {
      setDeletingId('');
    }
  }, []);

  if (loading || authLoading) return <Loader />;

  if (!user) {
    return (
      <EmptyState
        title="Unauthorized"
        subtitle="Please login to view your bookings"
      />
    );
  }

  if (bookings.length === 0) {
    return (
      <EmptyState
        title="No bookings yet"
        subtitle="Start exploring vehicles and experiences!"
      />
    );
  }

  return (
    <Container>
      <div className="pt-24">
        <Heading
          title="My Bookings"
          subtitle="Your upcoming and past bookings"
        />
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
          {bookings.map((booking) => {
            const listing = listings.get(booking.listingId);
            if (!listing) return null;
            return (
              <ListingCard
                key={booking.id}
                data={listing}
                booking={booking}
                actionId={booking.id}
                onAction={
                  booking.status === 'pending' || booking.status === 'confirmed'
                    ? onCancel
                    : undefined
                }
                disabled={deletingId === booking.id}
                actionLabel={
                  booking.status === 'pending' || booking.status === 'confirmed'
                    ? 'Cancel booking'
                    : undefined
                }
              />
            );
          })}
        </div>
      </div>
    </Container>
  );
};

export default MyBookingsPage;
