import { Nunito } from 'next/font/google';

import NavBar from '@/app/components/navbar/NavBar';
import LoginModal from '@/app/components/modals/LoginModal';
import RegisterModal from '@/app/components/modals/RegisterModal';
import ForgotPasswordModal from '@/app/components/modals/ForgotPasswordModal';
import SearchModal from '@/app/components/modals/SearchModal';
import CreateVehicleModal from '@/app/components/modals/CreateVehicleModal';
import CreateExperienceModal from '@/app/components/modals/CreateExperienceModal';

import ToasterProvider from '@/app/providers/ToasterProvider';
import { AuthProvider } from '@/app/providers/AuthProvider';

import './globals.css';
import ClientOnly from './components/ClientOnly';

export const metadata = {
  title: 'LankaSphere',
  description: 'Discover Sri Lanka — Vehicle Rentals & Tourism Experiences',
};

const font = Nunito({
  subsets: ['latin'],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={font.className}>
        <AuthProvider>
          <ClientOnly>
            <ToasterProvider />
            <LoginModal />
            <RegisterModal />
            <ForgotPasswordModal />
            <SearchModal />
            <CreateVehicleModal />
            <CreateExperienceModal />
            <NavBar />
          </ClientOnly>
          <div className="pb-20 pt-28">{children}</div>
          <ClientOnly>
            <footer className="footer footer-center py-4 px-6 bg-gray-50 border-t border-gray-200 text-base-content w-full z-10 bottom-0">
              <div className="flex flex-col sm:flex-row items-center justify-between w-full max-w-7xl mx-auto gap-2">
                <div className="flex items-center gap-2">
                  <img
                    src="/images/logo-updated.png"
                    alt="LankaSphere"
                    className="h-8 object-contain"
                  />
                  <p className="text-sm text-gray-600">
                    © {new Date().getFullYear()} — Explore Sri Lanka
                  </p>
                </div>
                <div className="flex gap-4 text-sm">
                  <a
                    href="/refund-policy"
                    className="text-gray-500 hover:text-primary-500 transition"
                  >
                    Refund Policy
                  </a>
                  <a
                    href="/privacy-policy"
                    className="text-gray-500 hover:text-primary-500 transition"
                  >
                    Privacy Policy
                  </a>
                  <a
                    href="/terms-and-conditions"
                    className="text-gray-500 hover:text-primary-500 transition"
                  >
                    Terms &amp; Conditions
                  </a>
                </div>
              </div>
            </footer>
          </ClientOnly>
        </AuthProvider>
      </body>
    </html>
  );
}
