'use client';

import { useEffect, useState, useCallback } from 'react';
import { toast } from 'react-hot-toast';
import { format } from 'date-fns';

import { Booking } from '@/app/types';
import { useAuth } from '@/app/providers/AuthProvider';
import { getBookingsBySeller } from '@/lib/repositories/bookingRepository';
import {
  confirmBooking,
  cancelBooking,
  completeBooking,
} from '@/lib/services/bookingService';
import { formatPrice } from '@/lib/utils/currency';
import { useCurrency } from '@/app/hooks/useCurrency';
import { STATUS_LABELS, STATUS_COLORS } from '@/lib/constants';

import Container from '@/app/components/Container';
import Heading from '@/app/components/Heading';
import EmptyState from '@/app/components/EmptyState';
import Loader from '@/app/components/Loader';
import Button from '@/app/components/Button';

const SellerBookingsPage = () => {
  const { user, loading: authLoading } = useAuth();
  const { currency } = useCurrency();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState('');

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      setLoading(false);
      return;
    }

    const fetchBookings = async () => {
      try {
        const result = await getBookingsBySeller(user.id);
        setBookings(result.bookings);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, [user, authLoading]);

  const handleAction = useCallback(
    async (bookingId: string, action: 'confirm' | 'cancel' | 'complete') => {
      setProcessingId(bookingId);
      try {
        if (action === 'confirm') await confirmBooking(bookingId);
        else if (action === 'cancel') await cancelBooking(bookingId);
        else if (action === 'complete') await completeBooking(bookingId);
        toast.success(`Booking ${action}ed`);

        // Refresh
        const result = await getBookingsBySeller(user!.id);
        setBookings(result.bookings);
      } catch (error: any) {
        toast.error(error.message || 'Action failed');
      } finally {
        setProcessingId('');
      }
    },
    [user],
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

  if (bookings.length === 0) {
    return (
      <EmptyState
        title="No bookings yet"
        subtitle="Bookings for your listings will appear here"
      />
    );
  }

  return (
    <Container>
      <div className="pt-24">
        <Heading
          title="Seller Bookings"
          subtitle="Manage bookings for your listings"
        />
        <div className="mt-10 space-y-4">
          {bookings.map((booking) => (
            <div
              key={booking.id}
              className="border rounded-lg p-4 flex flex-col md:flex-row justify-between gap-4"
            >
              <div className="flex-1">
                <h3 className="font-semibold text-lg">
                  {booking.listingTitle}
                </h3>
                <p className="text-sm text-gray-500">
                  {format(new Date(booking.startDate), 'PP')} -{' '}
                  {format(new Date(booking.endDate), 'PP')}
                </p>
                <p className="text-sm">Customer: {booking.customerName}</p>
                <p className="text-sm font-medium">
                  {formatPrice(
                    currency === 'LKR'
                      ? booking.totalPriceLKR
                      : booking.totalPriceUSD,
                    currency,
                  )}
                </p>
                <span
                  className={`text-xs px-2 py-1 rounded-full ${STATUS_COLORS[booking.status] || 'bg-gray-100 text-gray-600'}`}
                >
                  {STATUS_LABELS[booking.status] || booking.status}
                </span>
              </div>
              <div className="flex gap-2 items-start">
                {booking.status === 'pending' && (
                  <>
                    <Button
                      small
                      label="Confirm"
                      onClick={() => handleAction(booking.id, 'confirm')}
                      disabled={processingId === booking.id}
                    />
                    <Button
                      small
                      outline
                      label="Decline"
                      onClick={() => handleAction(booking.id, 'cancel')}
                      disabled={processingId === booking.id}
                    />
                  </>
                )}
                {booking.status === 'confirmed' && (
                  <Button
                    small
                    label="Mark Complete"
                    onClick={() => handleAction(booking.id, 'complete')}
                    disabled={processingId === booking.id}
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
};

export default SellerBookingsPage;
