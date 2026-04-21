import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

/**
 * PayHere requires a server-side MD5 hash for payment verification.
 * Hash = md5(merchant_id + order_id + amount_formatted + currency + md5(merchant_secret))
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { merchantId, orderId, amount, currency } = body;

    if (!merchantId || !orderId || amount === undefined || !currency) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 },
      );
    }

    const merchantSecret = process.env.PAYHERE_MERCHANT_SECRET;
    if (!merchantSecret) {
      return NextResponse.json(
        { error: 'Payment configuration error' },
        { status: 500 },
      );
    }

    // Format amount to 2 decimal places
    const amountFormatted = parseFloat(amount).toFixed(2);

    // Generate hash: md5(merchant_id + order_id + amount + currency + md5(merchant_secret))
    const secretHash = crypto
      .createHash('md5')
      .update(merchantSecret)
      .digest('hex')
      .toUpperCase();

    const hashString =
      merchantId + orderId + amountFormatted + currency + secretHash;
    const hash = crypto
      .createHash('md5')
      .update(hashString)
      .digest('hex')
      .toUpperCase();

    return NextResponse.json({ hash });
  } catch (error) {
    console.error('Payment hash error:', error);
    return NextResponse.json(
      { error: 'Failed to generate payment hash' },
      { status: 500 },
    );
  }
}
