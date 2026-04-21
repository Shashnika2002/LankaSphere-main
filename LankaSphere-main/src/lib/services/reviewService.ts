import { Review, ListingType } from '@/app/types';
import * as reviewRepo from '@/lib/repositories/reviewRepository';
import * as vehicleRepo from '@/lib/repositories/vehicleRepository';
import * as experienceRepo from '@/lib/repositories/experienceRepository';
import * as bookingRepo from '@/lib/repositories/bookingRepository';

/**
 * Submit a review for a completed booking
 */
export const submitReview = async (params: {
  bookingId: string;
  listingId: string;
  listingType: ListingType;
  customerId: string;
  customerName: string;
  customerAvatar?: string;
  sellerId: string;
  rating: number;
  comment: string;
}): Promise<Review> => {
  // Verify booking exists and is completed
  const booking = await bookingRepo.getBookingById(params.bookingId);
  if (!booking) throw new Error('Booking not found');
  if (booking.status !== 'completed')
    throw new Error('Can only review completed bookings');
  if (booking.customerId !== params.customerId)
    throw new Error('Not authorized');

  // Check if already reviewed
  const existingReview = await reviewRepo.getReviewByBooking(params.bookingId);
  if (existingReview) throw new Error('Already reviewed this booking');

  // Create review
  const review = await reviewRepo.createReview(params);

  // Update listing rating
  const { avgRating, reviewCount } = await reviewRepo.calculateAvgRating(
    params.listingId,
  );
  if (params.listingType === 'vehicle') {
    await vehicleRepo.updateVehicleRating(
      params.listingId,
      avgRating,
      reviewCount,
    );
  } else {
    await experienceRepo.updateExperienceRating(
      params.listingId,
      avgRating,
      reviewCount,
    );
  }

  return review;
};

/**
 * Add seller reply to a review
 */
export const replyToReview = async (
  reviewId: string,
  sellerId: string,
  reply: string,
): Promise<void> => {
  await reviewRepo.addSellerReply(reviewId, reply);
};
