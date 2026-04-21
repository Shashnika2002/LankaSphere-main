'use client';

import { useEffect, useState, useCallback } from 'react';
import { toast } from 'react-hot-toast';
import { format } from 'date-fns';

import { Booking } from '@/app/types';
import {
  getAllBookings,
  updateBookingStatus,
} from '@/lib/repositories/bookingRepository';
import { formatPrice } from '@/lib/utils/currency';
import { STATUS_LABELS, STATUS_COLORS } from '@/lib/constants';
import Loader from '@/app/components/Loader';

const AdminBookingsPage = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const result = await getAllBookings(undefined, 100);
        setBookings(result.bookings);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  const handleStatusChange = useCallback(
    async (bookingId: string, newStatus: string) => {
      try {
        await updateBookingStatus(bookingId, newStatus as any);
        toast.success('Status updated');
        setBookings((prev) =>
          prev.map((b) =>
            b.id === bookingId ? { ...b, status: newStatus as any } : b,
          ),
        );
      } catch (error: any) {
        toast.error(error.message || 'Failed');
      }
    },
    [],
  );

  if (loading) return <Loader />;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">All Bookings</h1>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="text-left p-3">Listing</th>
              <th className="text-left p-3">Customer</th>
              <th className="text-left p-3">Dates</th>
              <th className="text-left p-3">Total (LKR)</th>
              <th className="text-left p-3">Status</th>
              <th className="text-left p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b.id} className="border-b hover:bg-gray-50">
                <td className="p-3">
                  <div className="font-medium">{b.listingTitle}</div>
                  <div className="text-xs text-gray-400">{b.listingType}</div>
                </td>
                <td className="p-3">{b.customerName}</td>
                <td className="p-3 text-xs">
                  {format(new Date(b.startDate), 'PP')} -{' '}
                  {format(new Date(b.endDate), 'PP')}
                </td>
                <td className="p-3">{formatPrice(b.totalPriceLKR, 'LKR')}</td>
                <td className="p-3">
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${STATUS_COLORS[b.status] || 'bg-gray-100'}`}
                  >
                    {STATUS_LABELS[b.status] || b.status}
                  </span>
                </td>
                <td className="p-3">
                  <select
                    value={b.status}
                    onChange={(e) => handleStatusChange(b.id, e.target.value)}
                    className="border rounded px-2 py-1 text-xs"
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminBookingsPage;
