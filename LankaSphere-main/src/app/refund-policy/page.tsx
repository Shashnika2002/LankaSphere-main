'use client';

import Container from '@/app/components/Container';
import ClientOnly from '@/app/components/ClientOnly';

const RefundPolicyPage = () => {
  return (
    <ClientOnly>
      <Container>
        <div className="max-w-3xl mx-auto py-10">
          <h1 className="text-3xl font-bold mb-6">Refund Policy</h1>

          <p className="text-gray-600 mb-6">
            Thank you for using LankaSphere. We value your satisfaction and
            strive to provide you with the best online booking experience
            possible. If, for any reason, you are not completely satisfied with
            your booking, we are here to help.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">
            Cancellations &amp; Returns
          </h2>
          <p className="text-gray-600 mb-4">
            We accept cancellation requests within 48 hours from the date of
            booking, provided the booking start date is at least 7 days away. To
            be eligible for a cancellation, the vehicle or experience must not
            have been used or availed.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">Refunds</h2>
          <p className="text-gray-600 mb-4">
            Once we receive your cancellation request and verify the details, we
            will notify you of the status of your refund. If your cancellation
            is approved, we will initiate a refund to your original method of
            payment. Please note that the refund amount will exclude any service
            or processing charges incurred during the initial booking.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">
            Exchanges &amp; Rebookings
          </h2>
          <p className="text-gray-600 mb-4">
            If you would like to reschedule your booking for a different date or
            switch to a different vehicle/experience, please contact our
            customer support team within 48 hours of placing your booking. We
            will provide you with further instructions on how to proceed with
            the change.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">
            Non-Refundable Bookings
          </h2>
          <p className="text-gray-600 mb-4">
            Certain bookings are non-refundable. These include:
          </p>
          <ul className="list-disc list-inside text-gray-600 mb-4 space-y-1">
            <li>Bookings that have already commenced or been completed</li>
            <li>Last-minute bookings (within 24 hours of the start date)</li>
            <li>Promotional or discounted bookings marked as non-refundable</li>
            <li>Custom or personalized tour packages</li>
          </ul>

          <h2 className="text-xl font-semibold mt-8 mb-3">
            Damaged or Defective Service
          </h2>
          <p className="text-gray-600 mb-4">
            In the unfortunate event that the vehicle or experience does not
            match the listing description or is defective, please contact us
            immediately. We will arrange for an alternative or issue a refund,
            depending on your preference and availability.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">Processing Time</h2>
          <p className="text-gray-600 mb-4">
            Refunds will be processed within 7–14 business days after we verify
            your cancellation request. Please note that it may take additional
            time for the refund to appear in your account, depending on your
            payment provider.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">Contact Us</h2>
          <p className="text-gray-600 mb-4">
            If you have any questions or concerns regarding our refund policy,
            please contact our customer support team at{' '}
            <a
              href="mailto:support@lankasphere.com"
              className="text-primary-500 underline"
            >
              support@lankasphere.com
            </a>
            . We are here to assist you and ensure your experience with us is
            enjoyable and hassle-free.
          </p>

          <p className="text-sm text-gray-400 mt-10 italic">
            Last updated: February 2026
          </p>
        </div>
      </Container>
    </ClientOnly>
  );
};

export default RefundPolicyPage;
