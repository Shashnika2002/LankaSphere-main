'use client';

import Container from '@/app/components/Container';
import ClientOnly from '@/app/components/ClientOnly';

const TermsAndConditionsPage = () => {
  return (
    <ClientOnly>
      <Container>
        <div className="max-w-3xl mx-auto py-10">
          <h1 className="text-3xl font-bold mb-6">Terms and Conditions</h1>

          <p className="text-gray-600 mb-6">
            Welcome to LankaSphere. These Terms and Conditions govern your use
            of our website and the booking and rental of vehicles and tourism
            experiences from our platform. By accessing and using our website,
            you agree to comply with these terms. Please read them carefully
            before proceeding with any transactions.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">
            Use of the Website
          </h2>
          <ul className="list-[lower-alpha] list-inside text-gray-600 mb-4 space-y-2">
            <li>
              You must be at least 18 years old to use our website or make
              bookings.
            </li>
            <li>
              You are responsible for maintaining the confidentiality of your
              account information, including your username and password.
            </li>
            <li>
              You agree to provide accurate and current information during the
              registration and checkout process.
            </li>
            <li>
              You may not use our website for any unlawful or unauthorized
              purposes.
            </li>
          </ul>

          <h2 className="text-xl font-semibold mt-8 mb-3">
            Listing Information and Pricing
          </h2>
          <ul className="list-[lower-alpha] list-inside text-gray-600 mb-4 space-y-2">
            <li>
              We strive to provide accurate listing descriptions, images, and
              pricing information. However, we do not guarantee the accuracy or
              completeness of such information as listings are provided by
              third-party sellers.
            </li>
            <li>
              Prices are subject to change without notice. Any promotions or
              discounts are valid for a limited time and may be subject to
              additional terms and conditions.
            </li>
          </ul>

          <h2 className="text-xl font-semibold mt-8 mb-3">
            Bookings and Payments
          </h2>
          <ul className="list-[lower-alpha] list-inside text-gray-600 mb-4 space-y-2">
            <li>
              By placing a booking on our website, you are making an offer to
              reserve the selected vehicle or experience.
            </li>
            <li>
              We reserve the right to refuse or cancel any booking for any
              reason, including but not limited to availability, errors in
              pricing or listing information, or suspected fraudulent activity.
            </li>
            <li>
              You agree to provide valid and up-to-date payment information and
              authorize us to charge the total booking amount, including
              applicable taxes and service fees, to your chosen payment method.
            </li>
            <li>
              We use PayHere as our trusted third-party payment processor to
              handle your payment information securely. We do not store or have
              access to your full payment details.
            </li>
          </ul>

          <h2 className="text-xl font-semibold mt-8 mb-3">
            Vehicle Rentals &amp; Experience Bookings
          </h2>
          <ul className="list-[lower-alpha] list-inside text-gray-600 mb-4 space-y-2">
            <li>
              We will make reasonable efforts to ensure timely availability of
              vehicles and experiences as listed.
            </li>
            <li>
              Availability dates and times provided are estimates and may vary
              based on location, seller schedules, and other factors.
            </li>
            <li>
              You are responsible for returning rented vehicles in the same
              condition as received. Any damages will be the responsibility of
              the renter.
            </li>
          </ul>

          <h2 className="text-xl font-semibold mt-8 mb-3">
            Returns and Refunds
          </h2>
          <p className="text-gray-600 mb-4">
            Our{' '}
            <a href="/refund-policy" className="text-primary-500 underline">
              Refund Policy
            </a>{' '}
            governs the process and conditions for cancelling bookings and
            seeking refunds. Please refer to the policy for more information.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">
            Intellectual Property
          </h2>
          <ul className="list-[lower-alpha] list-inside text-gray-600 mb-4 space-y-2">
            <li>
              All content and materials on our website, including but not
              limited to text, images, logos, and graphics, are protected by
              intellectual property rights and are the property of LankaSphere
              or its licensors.
            </li>
            <li>
              You may not use, reproduce, distribute, or modify any content from
              our website without our prior written consent.
            </li>
          </ul>

          <h2 className="text-xl font-semibold mt-8 mb-3">
            Limitation of Liability
          </h2>
          <ul className="list-[lower-alpha] list-inside text-gray-600 mb-4 space-y-2">
            <li>
              In no event shall LankaSphere, its directors, employees, or
              affiliates be liable for any direct, indirect, incidental,
              special, or consequential damages arising out of or in connection
              with your use of our website or the booking and use of our
              services.
            </li>
            <li>
              We make no warranties or representations, express or implied,
              regarding the quality, accuracy, or suitability of the vehicles
              and experiences listed on our website.
            </li>
          </ul>

          <h2 className="text-xl font-semibold mt-8 mb-3">
            Amendments and Termination
          </h2>
          <p className="text-gray-600 mb-4">
            We reserve the right to modify, update, or terminate these Terms and
            Conditions at any time without prior notice. It is your
            responsibility to review these terms periodically for any changes.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">Contact Us</h2>
          <p className="text-gray-600 mb-4">
            If you have any questions about these Terms and Conditions, please
            contact us at{' '}
            <a
              href="mailto:support@lankasphere.com"
              className="text-primary-500 underline"
            >
              support@lankasphere.com
            </a>
            .
          </p>

          <p className="text-sm text-gray-400 mt-10 italic">
            Last updated: February 2026
          </p>
        </div>
      </Container>
    </ClientOnly>
  );
};

export default TermsAndConditionsPage;
