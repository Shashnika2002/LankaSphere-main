import { Booking, BookingStatus, PaymentStatus } from '@/app/types';
import {
  doc,
  setDoc,
  getDocument,
  updateDoc,
  bookingsRef,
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
import { BOOKINGS_PER_PAGE } from '@/lib/constants';

/**
 * Create a new booking
 */
export const createBooking = async (
  data: Omit<
    Booking,
    'id' | 'status' | 'paymentStatus' | 'createdAt' | 'updatedAt'
  >,
): Promise<Booking> => {
  const docRef = doc(bookingsRef);
  const booking: Omit<Booking, 'id'> = {
    ...data,
    status: 'pending',
    paymentStatus: 'unpaid',
    createdAt: now(),
    updatedAt: now(),
  };

  await setDoc(docRef, booking);
  return { id: docRef.id, ...booking };
};

/**
 * Get a booking by ID
 */
export const getBookingById = async (id: string): Promise<Booking | null> => {
  return getDocument<Booking>(doc(db, 'bookings', id));
};

/**
 * Update booking status
 */
export const updateBookingStatus = async (
  id: string,
  status: BookingStatus,
): Promise<void> => {
  await updateDoc(doc(db, 'bookings', id), { status, updatedAt: now() });
};

/**
 * Update payment status
 */
export const updatePaymentStatus = async (
  id: string,
  paymentStatus: PaymentStatus,
  paymentRef?: string,
  paymentMethod?: string,
): Promise<void> => {
  const updates: any = { paymentStatus, updatedAt: now() };
  if (paymentRef) updates.paymentRef = paymentRef;
  if (paymentMethod) updates.paymentMethod = paymentMethod;
  await updateDoc(doc(db, 'bookings', id), updates);
};

/**
 * Get bookings by customer ID
 */
export const getBookingsByCustomer = async (
  customerId: string,
  statusFilter?: BookingStatus,
  pageSize: number = BOOKINGS_PER_PAGE,
  lastDocSnap?: any,
): Promise<{ bookings: Booking[]; lastDoc: any; hasMore: boolean }> => {
  const constraints: QueryConstraint[] = [
    where('customerId', '==', customerId),
  ];
  if (statusFilter) constraints.push(where('status', '==', statusFilter));
  constraints.push(orderBy('createdAt', 'desc'));
  constraints.push(limit(pageSize + 1));
  if (lastDocSnap) constraints.push(startAfter(lastDocSnap));

  const q = query(bookingsRef, ...constraints);
  const snapshot = await getDocs(q);
  const bookings = snapshot.docs
    .slice(0, pageSize)
    .map((d) => ({ id: d.id, ...d.data() }) as Booking);
  const hasMore = snapshot.docs.length > pageSize;
  const lastDoc =
    snapshot.docs.length > 0
      ? snapshot.docs[Math.min(snapshot.docs.length - 1, pageSize - 1)]
      : null;

  return { bookings, lastDoc, hasMore };
};

/**
 * Get bookings by seller ID (received bookings)
 */
export const getBookingsBySeller = async (
  sellerId: string,
  statusFilter?: BookingStatus,
  pageSize: number = BOOKINGS_PER_PAGE,
  lastDocSnap?: any,
): Promise<{ bookings: Booking[]; lastDoc: any; hasMore: boolean }> => {
  const constraints: QueryConstraint[] = [where('sellerId', '==', sellerId)];
  if (statusFilter) constraints.push(where('status', '==', statusFilter));
  constraints.push(orderBy('createdAt', 'desc'));
  constraints.push(limit(pageSize + 1));
  if (lastDocSnap) constraints.push(startAfter(lastDocSnap));

  const q = query(bookingsRef, ...constraints);
  const snapshot = await getDocs(q);
  const bookings = snapshot.docs
    .slice(0, pageSize)
    .map((d) => ({ id: d.id, ...d.data() }) as Booking);
  const hasMore = snapshot.docs.length > pageSize;
  const lastDoc =
    snapshot.docs.length > 0
      ? snapshot.docs[Math.min(snapshot.docs.length - 1, pageSize - 1)]
      : null;

  return { bookings, lastDoc, hasMore };
};

/**
 * Get bookings by listing ID (to check availability)
 */
export const getBookingsByListing = async (
  listingId: string,
  activeOnly: boolean = true,
): Promise<Booking[]> => {
  const constraints: QueryConstraint[] = [where('listingId', '==', listingId)];
  if (activeOnly) {
    constraints.push(where('status', 'in', ['pending', 'confirmed']));
  }
  constraints.push(orderBy('startDate', 'asc'));

  const q = query(bookingsRef, ...constraints);
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as Booking);
};

/**
 * Get all bookings (admin)
 */
export const getAllBookings = async (
  statusFilter?: BookingStatus,
  pageSize: number = BOOKINGS_PER_PAGE,
  lastDocSnap?: any,
): Promise<{ bookings: Booking[]; lastDoc: any; hasMore: boolean }> => {
  const constraints: QueryConstraint[] = [];
  if (statusFilter) constraints.push(where('status', '==', statusFilter));
  constraints.push(orderBy('createdAt', 'desc'));
  constraints.push(limit(pageSize + 1));
  if (lastDocSnap) constraints.push(startAfter(lastDocSnap));

  const q = query(bookingsRef, ...constraints);
  const snapshot = await getDocs(q);
  const bookings = snapshot.docs
    .slice(0, pageSize)
    .map((d) => ({ id: d.id, ...d.data() }) as Booking);
  const hasMore = snapshot.docs.length > pageSize;
  const lastDoc =
    snapshot.docs.length > 0
      ? snapshot.docs[Math.min(snapshot.docs.length - 1, pageSize - 1)]
      : null;

  return { bookings, lastDoc, hasMore };
};

/**
 * Check if a listing has conflicting bookings for given dates
 */
export const hasBookingConflict = async (
  listingId: string,
  startDate: string,
  endDate: string,
  excludeBookingId?: string,
): Promise<boolean> => {
  const bookings = await getBookingsByListing(listingId, true);
  return bookings.some((b) => {
    if (excludeBookingId && b.id === excludeBookingId) return false;
    // Check overlap: start1 < end2 && start2 < end1
    return b.startDate < endDate && startDate < b.endDate;
  });
};
