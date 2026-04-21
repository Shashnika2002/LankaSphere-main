import { Review } from '@/app/types';
import {
  doc,
  setDoc,
  getDocument,
  updateDoc,
  reviewsRef,
  query,
  where,
  getDocs,
  orderBy,
  limit,
  startAfter,
  QueryConstraint,
} from '@/lib/firebase/firestore';
import { db } from '@/lib/firebase/config';
import { now } from '@/lib/utils/dateUtils';
import { REVIEWS_PER_PAGE } from '@/lib/constants';

/**
 * Create a new review
 */
export const createReview = async (
  data: Omit<Review, 'id' | 'createdAt'>,
): Promise<Review> => {
  const docRef = doc(reviewsRef);
  const review: Omit<Review, 'id'> = {
    ...data,
    createdAt: now(),
  };

  await setDoc(docRef, review);
  return { id: docRef.id, ...review };
};

/**
 * Get reviews by listing ID
 */
export const getReviewsByListing = async (
  listingId: string,
  pageSize: number = REVIEWS_PER_PAGE,
  lastDocSnap?: any,
): Promise<{ reviews: Review[]; lastDoc: any; hasMore: boolean }> => {
  const constraints: QueryConstraint[] = [
    where('listingId', '==', listingId),
    orderBy('createdAt', 'desc'),
    limit(pageSize + 1),
  ];
  if (lastDocSnap) constraints.push(startAfter(lastDocSnap));

  const q = query(reviewsRef, ...constraints);
  const snapshot = await getDocs(q);
  const reviews = snapshot.docs
    .slice(0, pageSize)
    .map((d) => ({ id: d.id, ...d.data() }) as Review);
  const hasMore = snapshot.docs.length > pageSize;
  const lastDoc =
    snapshot.docs.length > 0
      ? snapshot.docs[Math.min(snapshot.docs.length - 1, pageSize - 1)]
      : null;

  return { reviews, lastDoc, hasMore };
};

/**
 * Check if a customer already reviewed a booking
 */
export const getReviewByBooking = async (
  bookingId: string,
): Promise<Review | null> => {
  const q = query(reviewsRef, where('bookingId', '==', bookingId), limit(1));
  const snapshot = await getDocs(q);
  if (snapshot.empty) return null;
  return { id: snapshot.docs[0].id, ...snapshot.docs[0].data() } as Review;
};

/**
 * Add seller reply to a review
 */
export const addSellerReply = async (
  reviewId: string,
  reply: string,
): Promise<void> => {
  await updateDoc(doc(db, 'reviews', reviewId), {
    sellerReply: reply,
    sellerReplyAt: now(),
  });
};

/**
 * Calculate average rating for a listing
 */
export const calculateAvgRating = async (
  listingId: string,
): Promise<{ avgRating: number; reviewCount: number }> => {
  const q = query(reviewsRef, where('listingId', '==', listingId));
  const snapshot = await getDocs(q);
  if (snapshot.empty) return { avgRating: 0, reviewCount: 0 };

  const total = snapshot.docs.reduce(
    (sum, d) => sum + (d.data().rating || 0),
    0,
  );
  return {
    avgRating: Math.round((total / snapshot.docs.length) * 10) / 10,
    reviewCount: snapshot.docs.length,
  };
};
