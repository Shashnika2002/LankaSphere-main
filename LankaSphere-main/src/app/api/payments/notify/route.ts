import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { handlePaymentNotify } from '@/lib/services/paymentService';

/**
 * PayHere server notification endpoint.
 * PayHere sends a POST request here after payment completion.
 * We verify the signature and update booking/payment status.
 */
export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    const merchant_id = formData.get('merchant_id') as string;
    const order_id = formData.get('order_id') as string;
    const payhere_amount = formData.get('payhere_amount') as string;
    const payhere_currency = formData.get('payhere_currency') as string;
    const status_code = formData.get('status_code') as string;
    const md5sig = formData.get('md5sig') as string;
    const payment_id = formData.get('payment_id') as string;

    // Verify the signature
    const merchantSecret = process.env.PAYHERE_MERCHANT_SECRET;
    if (!merchantSecret) {
      console.error('Missing PAYHERE_MERCHANT_SECRET');
      return NextResponse.json({ error: 'Config error' }, { status: 500 });
    }

    const secretHash = crypto
      .createHash('md5')
      .update(merchantSecret)
      .digest('hex')
      .toUpperCase();

    const localSig = crypto
      .createHash('md5')
      .update(
        merchant_id +
          order_id +
          payhere_amount +
          payhere_currency +
          status_code +
          secretHash,
      )
      .digest('hex')
      .toUpperCase();

    if (localSig !== md5sig) {
      console.error('PayHere signature mismatch');
      return NextResponse.json({ error: 'Invalid signature' }, { status: 403 });
    }

    // Process the notification
    await handlePaymentNotify({
      merchant_id,
      order_id,
      payhere_amount,
      payhere_currency,
      status_code,
      md5sig,
      payment_id,
    });

    return NextResponse.json({ status: 'ok' });
  } catch (error) {
    console.error('Payment notification error:', error);
    return NextResponse.json(
      { error: 'Failed to process notification' },
      { status: 500 },
    );
  }
}
