import { Payment, PaymentStatus, Currency } from '@/app/types';
import {
  doc,
  setDoc,
  getDocument,
  updateDoc,
  paymentsRef,
  query,
  where,
  getDocs,
  orderBy,
} from '@/lib/firebase/firestore';
import { db } from '@/lib/firebase/config';
import { now } from '@/lib/utils/dateUtils';

/**
 * Create a payment record
 */
export const createPayment = async (
  data: Omit<Payment, 'id' | 'createdAt'>,
): Promise<Payment> => {
  const docRef = doc(paymentsRef);
  const payment: Omit<Payment, 'id'> = {
    ...data,
    createdAt: now(),
  };

  await setDoc(docRef, payment);
  return { id: docRef.id, ...payment };
};

/**
 * Get a payment by ID
 */
export const getPaymentById = async (id: string): Promise<Payment | null> => {
  return getDocument<Payment>(doc(db, 'payments', id));
};

/**
 * Get payment by booking ID
 */
export const getPaymentByBooking = async (
  bookingId: string,
): Promise<Payment | null> => {
  const q = query(paymentsRef, where('bookingId', '==', bookingId));
  const snapshot = await getDocs(q);
  if (snapshot.empty) return null;
  return { id: snapshot.docs[0].id, ...snapshot.docs[0].data() } as Payment;
};

/**
 * Update payment status
 */
export const updatePaymentRecord = async (
  id: string,
  status: PaymentStatus,
  payherePaymentId?: string,
): Promise<void> => {
  const updates: any = { status };
  if (payherePaymentId) updates.payherePaymentId = payherePaymentId;
  await updateDoc(doc(db, 'payments', id), updates);
};

/**
 * Get payments by customer
 */
export const getPaymentsByCustomer = async (
  customerId: string,
): Promise<Payment[]> => {
  const q = query(
    paymentsRef,
    where('customerId', '==', customerId),
    orderBy('createdAt', 'desc'),
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as Payment);
};
