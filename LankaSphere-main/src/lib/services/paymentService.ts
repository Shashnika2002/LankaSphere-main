import { Payment, Booking, Currency } from '@/app/types';
import * as paymentRepo from '@/lib/repositories/paymentRepository';
import * as bookingRepo from '@/lib/repositories/bookingRepository';

const PAYHERE_SANDBOX_URL = 'https://sandbox.payhere.lk/pay/checkout';
const PAYHERE_LIVE_URL = 'https://www.payhere.lk/pay/checkout';

interface PayHereConfig {
  merchantId: string;
  orderId: string;
  amount: number;
  currency: string;
  hash: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  items: string;
  returnUrl: string;
  cancelUrl: string;
  notifyUrl: string;
}

/**
 * Initiate a PayHere payment
 */
export const initiatePayment = async (params: {
  booking: Booking;
  customerPhone: string;
}): Promise<{ paymentId: string; config: PayHereConfig }> => {
  const { booking, customerPhone } = params;

  // Create payment record
  const amount =
    booking.currency === 'LKR' ? booking.totalPriceLKR : booking.totalPriceUSD;
  const payment = await paymentRepo.createPayment({
    bookingId: booking.id,
    customerId: booking.customerId,
    amount,
    currency: booking.currency,
    payhereOrderId: `LS-${booking.id}-${Date.now()}`,
    status: 'unpaid',
  });

  // Build PayHere config (hash must be generated server-side via API route)
  const config: PayHereConfig = {
    merchantId: process.env.NEXT_PUBLIC_PAYHERE_MERCHANT_ID || '',
    orderId: payment.payhereOrderId || payment.id,
    amount,
    currency: booking.currency,
    hash: '', // Will be filled by server-side API
    firstName: booking.customerName.split(' ')[0] || '',
    lastName: booking.customerName.split(' ').slice(1).join(' ') || '',
    email: booking.customerEmail,
    phone: customerPhone,
    address: 'Sri Lanka',
    city: 'Colombo',
    country: 'Sri Lanka',
    items: booking.listingTitle,
    returnUrl: `${typeof window !== 'undefined' ? window.location.origin : ''}/bookings/${booking.id}?payment=success`,
    cancelUrl: `${typeof window !== 'undefined' ? window.location.origin : ''}/bookings/${booking.id}?payment=cancelled`,
    notifyUrl: `${typeof window !== 'undefined' ? window.location.origin : ''}/api/payments/notify`,
  };

  return { paymentId: payment.id, config };
};

/**
 * Handle PayHere notify callback (server-side)
 */
export const handlePaymentNotify = async (params: {
  merchant_id: string;
  order_id: string;
  payhere_amount: string;
  payhere_currency: string;
  status_code: string;
  md5sig: string;
  payment_id: string;
}): Promise<void> => {
  const { order_id, status_code, payment_id: payherePaymentId } = params;

  // Status code 2 = success
  if (status_code === '2') {
    // Find payment by order ID
    // The order_id format is "LS-{bookingId}-{timestamp}"
    const bookingId = order_id.split('-').slice(1, -1).join('-');

    // Update payment status
    const payment = await paymentRepo.getPaymentByBooking(bookingId);
    if (payment) {
      await paymentRepo.updatePaymentRecord(
        payment.id,
        'paid',
        payherePaymentId,
      );
    }

    // Update booking payment status
    await bookingRepo.updatePaymentStatus(
      bookingId,
      'paid',
      payherePaymentId,
      'payhere',
    );
    await bookingRepo.updateBookingStatus(bookingId, 'confirmed');
  }
};

/**
 * Get PayHere checkout URL
 */
export const getPayHereUrl = (): string => {
  const isSandbox = process.env.NEXT_PUBLIC_PAYHERE_SANDBOX === 'true';
  return isSandbox ? PAYHERE_SANDBOX_URL : PAYHERE_LIVE_URL;
};
