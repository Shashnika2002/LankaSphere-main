import { useRouter } from 'next/navigation';
import { useCallback, useMemo } from 'react';
import { toast } from 'react-hot-toast';

import { AppUser, ListingType } from '@/app/types';
import { toggleFavorite as toggleFavoriteRepo } from '@/lib/repositories/userRepository';
import { useAuth } from '@/app/providers/AuthProvider';
import useLoginModal from './useLoginModal';

interface IUseFavorite {
  listingId: string;
  listingType: ListingType;
}

const useFavorite = ({ listingId, listingType }: IUseFavorite) => {
  const router = useRouter();
  const { user, refreshUser } = useAuth();
  const loginModal = useLoginModal();

  const hasFavorited = useMemo(() => {
    return user?.favoriteListingIds?.includes(listingId) || false;
  }, [user, listingId]);

  const toggleFavorite = useCallback(
    async (e: React.MouseEvent<HTMLDivElement>) => {
      e.stopPropagation();

      if (!user) {
        return loginModal.onOpen();
      }

      try {
        await toggleFavoriteRepo(
          user.id,
          listingId,
          listingType,
          user.favoriteListingIds || [],
          user.favoriteListingTypes || {},
        );
        await refreshUser();
        toast.success(
          hasFavorited ? 'Removed from favorites' : 'Added to favorites',
        );
      } catch (error) {
        toast.error('Something went wrong.');
      }
    },
    [user, hasFavorited, listingId, listingType, loginModal, refreshUser],
  );

  return {
    hasFavorited,
    toggleFavorite,
  };
};

export default useFavorite;
