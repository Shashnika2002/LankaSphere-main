import { AppUser, UserRole } from '@/app/types';
import {
  signUpWithEmail,
  signInWithEmail,
  signInWithGoogle,
  signOut,
  resetPassword as firebaseResetPassword,
} from '@/lib/firebase/auth';
import {
  createUser,
  getUserById,
  updateUser,
} from '@/lib/repositories/userRepository';

/**
 * Register a new user with email and password
 */
export const registerWithEmail = async (
  name: string,
  email: string,
  password: string,
  role: UserRole,
  phone?: string,
): Promise<AppUser> => {
  const firebaseUser = await signUpWithEmail(email, password, name);
  const appUser = await createUser(firebaseUser.uid, {
    name,
    email,
    phone,
    role,
    avatarUrl: firebaseUser.photoURL || '',
  });
  return appUser;
};

/**
 * Sign in with email and password
 */
export const loginWithEmail = async (
  email: string,
  password: string,
): Promise<AppUser | null> => {
  const firebaseUser = await signInWithEmail(email, password);
  return getUserById(firebaseUser.uid);
};

/**
 * Sign in with Google - creates user doc if first time
 */
export const loginWithGoogle = async (
  defaultRole: UserRole = 'customer',
): Promise<AppUser | null> => {
  const firebaseUser = await signInWithGoogle();
  let appUser = await getUserById(firebaseUser.uid);

  // First-time Google sign-in: create user document
  if (!appUser) {
    appUser = await createUser(firebaseUser.uid, {
      name: firebaseUser.displayName || 'User',
      email: firebaseUser.email || '',
      role: defaultRole,
      avatarUrl: firebaseUser.photoURL || '',
    });
  }

  return appUser;
};

/**
 * Sign out
 */
export const logout = async (): Promise<void> => {
  await signOut();
};

/**
 * Send password reset email
 */
export const resetPasswordEmail = async (email: string): Promise<void> => {
  await firebaseResetPassword(email);
};

/**
 * Get current user profile from Firestore
 */
export const getCurrentUserProfile = async (
  uid: string,
): Promise<AppUser | null> => {
  return getUserById(uid);
};

/**
 * Update user profile
 */
export const updateUserProfile = async (
  uid: string,
  data: Partial<
    Pick<AppUser, 'name' | 'phone' | 'avatarUrl' | 'currencyPreference'>
  >,
): Promise<void> => {
  await updateUser(uid, data);
};
