'use client';

import { useCallback, useState } from 'react';
import { AiOutlineMenu } from 'react-icons/ai';
import { useRouter } from 'next/navigation';

import useLoginModal from '@/app/hooks/useLoginModal';
import useRegisterModal from '@/app/hooks/useRegisterModal';
import useCreateVehicleModal from '@/app/hooks/useCreateVehicleModal';
import useCreateExperienceModal from '@/app/hooks/useCreateExperienceModal';
import { useAuth } from '@/app/providers/AuthProvider';
import { logout } from '@/lib/services/authService';

import MenuItem from './MenuItem';
import Avatar from '../Avatar';

const UserMenu = () => {
  const router = useRouter();
  const { user } = useAuth();

  const loginModal = useLoginModal();
  const registerModal = useRegisterModal();
  const vehicleModal = useCreateVehicleModal();
  const experienceModal = useCreateExperienceModal();

  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = useCallback(() => {
    setIsOpen((value) => !value);
  }, []);

  const onCreateListing = useCallback(() => {
    if (!user) {
      return loginModal.onOpen();
    }
    // Open a selection - for simplicity, open vehicle modal
    vehicleModal.onOpen();
  }, [loginModal, vehicleModal, user]);

  const handleLogout = useCallback(async () => {
    await logout();
    setIsOpen(false);
    router.push('/');
    router.refresh();
  }, [router]);

  const isSeller = user?.role === 'seller' || user?.role === 'admin';

  return (
    <div className="relative">
      <div className="flex flex-row items-center gap-3">
        {isSeller && (
          <div
            onClick={onCreateListing}
            className="hidden md:block text-sm font-semibold py-3 px-4 rounded-full hover:bg-neutral-100 transition cursor-pointer"
          >
            List your service
          </div>
        )}
        <div
          onClick={toggleOpen}
          className="p-4 md:py-1 md:px-2 border-[1px] border-neutral-200 flex flex-row items-center gap-3 rounded-full cursor-pointer hover:shadow-md transition"
        >
          <AiOutlineMenu />
          <div className="hidden md:block">
            <Avatar src={user?.avatarUrl} />
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="absolute rounded-xl shadow-md w-[200px] md:w-[200px] bg-white overflow-hidden right-0 top-12 text-sm border border-neutral-100">
          <div className="flex flex-col cursor-pointer">
            {user ? (
              <>
                <MenuItem
                  label="My Bookings"
                  onClick={() => {
                    router.push('/my-bookings');
                    setIsOpen(false);
                  }}
                />
                <MenuItem
                  label="My Favorites"
                  onClick={() => {
                    router.push('/favorites');
                    setIsOpen(false);
                  }}
                />
                {isSeller && (
                  <>
                    <hr />
                    <MenuItem
                      label="My Listings"
                      onClick={() => {
                        router.push('/seller/listings');
                        setIsOpen(false);
                      }}
                    />
                    <MenuItem
                      label="Seller Bookings"
                      onClick={() => {
                        router.push('/seller/bookings');
                        setIsOpen(false);
                      }}
                    />
                    <MenuItem
                      label="List a Vehicle"
                      onClick={() => {
                        vehicleModal.onOpen();
                        setIsOpen(false);
                      }}
                    />
                    <MenuItem
                      label="List an Experience"
                      onClick={() => {
                        experienceModal.onOpen();
                        setIsOpen(false);
                      }}
                    />
                  </>
                )}
                {user.role === 'admin' && (
                  <>
                    <hr />
                    <MenuItem
                      label="Admin Panel"
                      onClick={() => {
                        router.push('/admin');
                        setIsOpen(false);
                      }}
                    />
                  </>
                )}
                <hr />
                <MenuItem label="Logout" onClick={handleLogout} />
              </>
            ) : (
              <>
                <MenuItem
                  label="Login"
                  onClick={() => {
                    loginModal.onOpen();
                    setIsOpen(false);
                  }}
                />
                <MenuItem
                  label="Sign up"
                  onClick={() => {
                    registerModal.onOpen();
                    setIsOpen(false);
                  }}
                />
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default UserMenu;
