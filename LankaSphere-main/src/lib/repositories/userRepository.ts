import { AppUser, UserRole, ListingType } from '@/app/types';
import {
  doc,
  setDoc,
  getDocument,
  updateDoc,
  usersRef,
  query,
  where,
  getDocs,
  orderBy,
  limit,
  startAfter,
  Timestamp,
  QueryConstraint,
} from '@/lib/firebase/firestore';
import { db } from '@/lib/firebase/config';
import { now } from '@/lib/utils/dateUtils';

/**
 * Create a new user document (called during registration)
 */
export const createUser = async (
  uid: string,
  data: {
    name: string;
    email: string;
    phone?: string;
    role: UserRole;
    avatarUrl?: string;
  },
): Promise<AppUser> => {
  const user: Omit<AppUser, 'id'> = {
    name: data.name,
    email: data.email,
    phone: data.phone || '',
    avatarUrl: data.avatarUrl || '',
    role: data.role,
    favoriteListingIds: [],
    favoriteListingTypes: {},
    currencyPreference: 'LKR',
    isActive: true,
    createdAt: now(),
    updatedAt: now(),
  };

  await setDoc(doc(db, 'users', uid), user);
  return { id: uid, ...user };
};

/**
 * Get a user by their Firebase Auth UID
 */
export const getUserById = async (uid: string): Promise<AppUser | null> => {
  return getDocument<AppUser>(doc(db, 'users', uid));
};

/**
 * Update user profile
 */
export const updateUser = async (
  uid: string,
  data: Partial<
    Pick<AppUser, 'name' | 'phone' | 'avatarUrl' | 'currencyPreference'>
  >,
): Promise<void> => {
  await updateDoc(doc(db, 'users', uid), { ...data, updatedAt: now() });
};

/**
 * Update user role (admin only)
 */
export const updateUserRole = async (
  uid: string,
  role: UserRole,
): Promise<void> => {
  await updateDoc(doc(db, 'users', uid), { role, updatedAt: now() });
};

/**
 * Toggle active status (admin only)
 */
export const toggleUserActive = async (
  uid: string,
  isActive: boolean,
): Promise<void> => {
  await updateDoc(doc(db, 'users', uid), { isActive, updatedAt: now() });
};

/**
 * Toggle a listing in user's favorites
 */
export const toggleFavorite = async (
  uid: string,
  listingId: string,
  listingType: ListingType,
  currentFavorites: string[],
  currentTypes: Record<string, ListingType>,
): Promise<{
  favoriteListingIds: string[];
  favoriteListingTypes: Record<string, ListingType>;
}> => {
  const isFavorited = currentFavorites.includes(listingId);
  let newFavorites: string[];
  let newTypes: Record<string, ListingType>;

  if (isFavorited) {
    newFavorites = currentFavorites.filter((id) => id !== listingId);
    newTypes = { ...currentTypes };
    delete newTypes[listingId];
  } else {
    newFavorites = [...currentFavorites, listingId];
    newTypes = { ...currentTypes, [listingId]: listingType };
  }

  await updateDoc(doc(db, 'users', uid), {
    favoriteListingIds: newFavorites,
    favoriteListingTypes: newTypes,
    updatedAt: now(),
  });

  return { favoriteListingIds: newFavorites, favoriteListingTypes: newTypes };
};

/**
 * Get all users (admin only) with optional role filter
 */
export const getUsers = async (
  roleFilter?: UserRole,
  pageSize: number = 20,
  lastDocSnap?: any,
): Promise<{ users: AppUser[]; lastDoc: any; hasMore: boolean }> => {
  const constraints: QueryConstraint[] = [];

  if (roleFilter) {
    constraints.push(where('role', '==', roleFilter));
  }
  constraints.push(orderBy('createdAt', 'desc'));
  constraints.push(limit(pageSize + 1));

  if (lastDocSnap) {
    constraints.push(startAfter(lastDocSnap));
  }

  const q = query(usersRef, ...constraints);
  const snapshot = await getDocs(q);
  const users = snapshot.docs
    .slice(0, pageSize)
    .map((d) => ({ id: d.id, ...d.data() }) as AppUser);
  const hasMore = snapshot.docs.length > pageSize;
  const lastDoc =
    snapshot.docs.length > 0
      ? snapshot.docs[Math.min(snapshot.docs.length - 1, pageSize - 1)]
      : null;

  return { users, lastDoc, hasMore };
};
