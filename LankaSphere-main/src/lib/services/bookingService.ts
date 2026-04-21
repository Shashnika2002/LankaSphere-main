import {
  Booking,
  BookingStatus,
  ListingType,
  Currency,
  Vehicle,
  Experience,
} from '@/app/types';
import * as bookingRepo from '@/lib/repositories/bookingRepository';
import * as vehicleRepo from '@/lib/repositories/vehicleRepository';
import { calculateDays, getDateRange } from '@/lib/utils/dateUtils';

/**
 * Create a booking with validation
 */
export const createNewBooking = async (params: {
  customerId: string;
  customerName: string;
  customerEmail: string;
  listing: Vehicle | Experience;
  listingType: ListingType;
  startDate: string;
  endDate: string;
  currency: Currency;
  guestCount?: number;
  specialRequests?: string;
}): Promise<Booking> => {
  const {
    customerId,
    customerName,
    customerEmail,
    listing,
    listingType,
    startDate,
    endDate,
    currency,
    guestCount,
    specialRequests,
  } = params;

  // Check for date conflicts
  const hasConflict = await bookingRepo.hasBookingConflict(
    listing.id,
    startDate,
    endDate,
  );
  if (hasConflict) {
    throw new Error(
      'Selected dates are not available. Please choose different dates.',
    );
  }

  // Check blocked dates for vehicles
  if (listingType === 'vehicle') {
    const vehicle = listing as Vehicle;
    const requestedDates = getDateRange(startDate, endDate);
    const blocked = requestedDates.some((d) =>
      vehicle.blockedDates.includes(d),
    );
    if (blocked) {
      throw new Error('Some selected dates are blocked by the seller.');
    }
  }

  // Calculate pricing
  const totalDays = calculateDays(startDate, endDate);
  const totalPriceLKR = listing.pricePerDayLKR * totalDays;
  const totalPriceUSD = listing.pricePerDayUSD * totalDays;

  const booking = await bookingRepo.createBooking({
    customerId,
    customerName,
    customerEmail,
    sellerId: listing.sellerId,
    sellerName: listing.sellerName,
    listingId: listing.id,
    listingType,
    listingTitle: listing.title,
    listingImage: listing.images[0] || '',
    startDate,
    endDate,
    totalDays,
    totalPriceLKR,
    totalPriceUSD,
    currency,
    guestCount,
    specialRequests,
  });

  // Block dates on the vehicle
  if (listingType === 'vehicle') {
    const bookedDates = getDateRange(startDate, endDate);
    await vehicleRepo.addBlockedDates(listing.id, bookedDates);
  }

  return booking;
};

/**
 * Confirm a booking (seller action)
 */
export const confirmBooking = async (bookingId: string): Promise<void> => {
  await bookingRepo.updateBookingStatus(bookingId, 'confirmed');
};

/**
 * Cancel a booking
 */
export const cancelBooking = async (bookingId: string): Promise<void> => {
  const booking = await bookingRepo.getBookingById(bookingId);
  if (!booking) throw new Error('Booking not found');

  await bookingRepo.updateBookingStatus(bookingId, 'cancelled');

  // Unblock dates for vehicles
  if (booking.listingType === 'vehicle') {
    const bookedDates = getDateRange(booking.startDate, booking.endDate);
    await vehicleRepo.removeBlockedDates(booking.listingId, bookedDates);
  }
};

/**
 * Complete a booking
 */
export const completeBooking = async (bookingId: string): Promise<void> => {
  await bookingRepo.updateBookingStatus(bookingId, 'completed');
};

/**
 * Get booked date ranges for a listing (to disable in calendar)
 */
export const getBookedDates = async (listingId: string): Promise<string[]> => {
  const bookings = await bookingRepo.getBookingsByListing(listingId, true);
  const allDates: string[] = [];
  bookings.forEach((b) => {
    const dates = getDateRange(b.startDate, b.endDate);
    allDates.push(...dates);
  });
  return Array.from(new Set(allDates));
};
