import { Category, ListingType } from '@/app/types';
import {
  doc,
  setDoc,
  getDocument,
  updateDoc,
  deleteDoc,
  categoriesRef,
  query,
  where,
  getDocs,
  orderBy,
  QueryConstraint,
} from '@/lib/firebase/firestore';
import { db } from '@/lib/firebase/config';

/**
 * Create a new category
 */
export const createCategory = async (
  data: Omit<Category, 'id'>,
): Promise<Category> => {
  const docRef = doc(categoriesRef);
  await setDoc(docRef, data);
  return { id: docRef.id, ...data };
};

/**
 * Get a category by ID
 */
export const getCategoryById = async (id: string): Promise<Category | null> => {
  return getDocument<Category>(doc(db, 'categories', id));
};

/**
 * Update a category
 */
export const updateCategory = async (
  id: string,
  data: Partial<Category>,
): Promise<void> => {
  await updateDoc(doc(db, 'categories', id), data);
};

/**
 * Delete a category
 */
export const deleteCategory = async (id: string): Promise<void> => {
  await deleteDoc(doc(db, 'categories', id));
};

/**
 * Get categories by type
 */
export const getCategoriesByType = async (
  type: ListingType,
): Promise<Category[]> => {
  const q = query(
    categoriesRef,
    where('type', '==', type),
    where('isActive', '==', true),
    orderBy('order', 'asc'),
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as Category);
};

/**
 * Get all categories
 */
export const getAllCategories = async (): Promise<Category[]> => {
  const q = query(
    categoriesRef,
    orderBy('type', 'asc'),
    orderBy('order', 'asc'),
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as Category);
};
