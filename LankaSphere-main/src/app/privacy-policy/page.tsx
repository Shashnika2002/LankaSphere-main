'use client';

import Container from '@/app/components/Container';
import ClientOnly from '@/app/components/ClientOnly';

const PrivacyPolicyPage = () => {
  return (
    <ClientOnly>
      <Container>
        <div className="max-w-3xl mx-auto py-10">
          <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>

          <p className="text-gray-600 mb-6">
            At LankaSphere, we are committed to protecting the privacy and
            security of our customers&apos; personal information. This Privacy
            Policy outlines how we collect, use, and safeguard your information
            when you visit or make a booking on our website. By using our
            website, you consent to the practices described in this policy.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">
            Information We Collect
          </h2>
          <p className="text-gray-600 mb-2">
            When you visit our website, we may collect certain information about
            you, including:
          </p>
          <ul className="list-disc list-inside text-gray-600 mb-4 space-y-1">
            <li>
              Personal identification information (such as your name, email
              address, and phone number) provided voluntarily by you during the
              registration or checkout process.
            </li>
            <li>
              Payment and billing information necessary to process your
              bookings, including credit/debit card details, which are securely
              handled by our trusted third-party payment processor (PayHere).
            </li>
            <li>
              Browsing information, such as your IP address, browser type, and
              device information, collected automatically using cookies and
              similar technologies.
            </li>
          </ul>

          <h2 className="text-xl font-semibold mt-8 mb-3">
            Use of Information
          </h2>
          <p className="text-gray-600 mb-2">
            We may use the collected information for the following purposes:
          </p>
          <ul className="list-disc list-inside text-gray-600 mb-4 space-y-1">
            <li>
              To process and fulfill your bookings, including vehicle rentals
              and experience reservations.
            </li>
            <li>
              To communicate with you regarding your bookings, provide customer
              support, and respond to inquiries or requests.
            </li>
            <li>
              To personalize your browsing experience and present relevant
              listings and promotions.
            </li>
            <li>
              To improve our website, services, and offerings based on your
              feedback and browsing patterns.
            </li>
            <li>
              To detect and prevent fraud, unauthorized activities, and abuse of
              our website.
            </li>
          </ul>

          <h2 className="text-xl font-semibold mt-8 mb-3">
            Information Sharing
          </h2>
          <p className="text-gray-600 mb-2">
            We respect your privacy and do not sell, trade, or otherwise
            transfer your personal information to third parties without your
            consent, except in the following circumstances:
          </p>
          <ul className="list-disc list-inside text-gray-600 mb-4 space-y-1">
            <li>
              <strong>Trusted service providers:</strong> We may share your
              information with third-party service providers who assist us in
              operating our website, processing payments (PayHere), and
              delivering services. These providers are contractually obligated
              to handle your data securely and confidentially.
            </li>
            <li>
              <strong>Legal requirements:</strong> We may disclose your
              information if required to do so by law or in response to valid
              legal requests or orders.
            </li>
          </ul>

          <h2 className="text-xl font-semibold mt-8 mb-3">Data Security</h2>
          <p className="text-gray-600 mb-4">
            We implement industry-standard security measures to protect your
            personal information from unauthorized access, alteration,
            disclosure, or destruction. However, please be aware that no method
            of transmission over the internet or electronic storage is 100%
            secure, and we cannot guarantee absolute security.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">
            Cookies and Tracking Technologies
          </h2>
          <p className="text-gray-600 mb-4">
            We use cookies and similar technologies to enhance your browsing
            experience, analyze website traffic, and gather information about
            your preferences and interactions with our website. You have the
            option to disable cookies through your browser settings, but this
            may limit certain features and functionality of our website.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">
            Changes to the Privacy Policy
          </h2>
          <p className="text-gray-600 mb-4">
            We reserve the right to update or modify this Privacy Policy at any
            time. Any changes will be posted on this page with a revised
            &quot;last updated&quot; date. We encourage you to review this
            Privacy Policy periodically to stay informed about how we collect,
            use, and protect your information.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">Contact Us</h2>
          <p className="text-gray-600 mb-4">
            If you have any questions, concerns, or requests regarding our
            Privacy Policy or the handling of your personal information, please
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

export default PrivacyPolicyPage;
