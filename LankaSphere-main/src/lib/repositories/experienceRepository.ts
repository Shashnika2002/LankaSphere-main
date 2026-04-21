import {
  Experience,
  ListingStatus,
  PaginatedResult,
  SearchFilters,
} from '@/app/types';
import {
  doc,
  setDoc,
  getDocument,
  updateDoc,
  deleteDoc,
  experiencesRef,
  query,
  where,
  getDocs,
  orderBy,
  limit,
  startAfter,
  QueryConstraint,
} from '@/lib/firebase/firestore';
import { db } from '@/lib/firebase/config';
import { now } from '@/lib/utils/dateUtils';
import { LISTINGS_PER_PAGE } from '@/lib/constants';

/**
 * Create a new experience listing
 */
export const createExperience = async (
  data: Omit<
    Experience,
    | 'id'
    | 'status'
    | 'avgRating'
    | 'reviewCount'
    | 'viewCount'
    | 'createdAt'
    | 'updatedAt'
  >,
): Promise<Experience> => {
  const docRef = doc(experiencesRef);
  const experience: Omit<Experience, 'id'> = {
    ...data,
    status: 'pending',
    avgRating: 0,
    reviewCount: 0,
    viewCount: 0,
    createdAt: now(),
    updatedAt: now(),
  };

  await setDoc(docRef, experience);
  return { id: docRef.id, ...experience };
};

/**
 * Get an experience by ID
 */
export const getExperienceById = async (
  id: string,
): Promise<Experience | null> => {
  return getDocument<Experience>(doc(db, 'experiences', id));
};

/**
 * Update an experience listing
 */
export const updateExperience = async (
  id: string,
  data: Partial<Experience>,
): Promise<void> => {
  await updateDoc(doc(db, 'experiences', id), { ...data, updatedAt: now() });
};

/**
 * Delete an experience listing
 */
export const deleteExperience = async (id: string): Promise<void> => {
  await deleteDoc(doc(db, 'experiences', id));
};

/**
 * Update experience status (admin approval)
 */
export const updateExperienceStatus = async (
  id: string,
  status: ListingStatus,
): Promise<void> => {
  await updateDoc(doc(db, 'experiences', id), { status, updatedAt: now() });
};

/**
 * Increment view count
 */
export const incrementExperienceViews = async (id: string): Promise<void> => {
  const exp = await getExperienceById(id);
  if (exp) {
    await updateDoc(doc(db, 'experiences', id), {
      viewCount: exp.viewCount + 1,
    });
  }
};

/**
 * Update rating after a new review
 */
export const updateExperienceRating = async (
  id: string,
  newRating: number,
  newReviewCount: number,
): Promise<void> => {
  await updateDoc(doc(db, 'experiences', id), {
    avgRating: newRating,
    reviewCount: newReviewCount,
    updatedAt: now(),
  });
};

/**
 * Query experiences with filters
 */
export const queryExperiences = async (
  filters: SearchFilters,
  pageSize: number = LISTINGS_PER_PAGE,
  lastDocSnap?: any,
): Promise<PaginatedResult<Experience>> => {
  const constraints: QueryConstraint[] = [where('status', '==', 'approved')];

  if (filters.category)
    constraints.push(where('category', '==', filters.category));
  if (filters.province)
    constraints.push(where('location.province', '==', filters.province));
  if (filters.district)
    constraints.push(where('location.district', '==', filters.district));
  if (filters.subArea)
    constraints.push(where('location.subArea', '==', filters.subArea));
  if (filters.guests)
    constraints.push(where('maxGuests', '>=', filters.guests));

  // Sort
  if (filters.sortBy === 'price-asc') {
    constraints.push(
      orderBy(
        filters.currency === 'USD' ? 'pricePerDayUSD' : 'pricePerDayLKR',
        'asc',
      ),
    );
  } else if (filters.sortBy === 'price-desc') {
    constraints.push(
      orderBy(
        filters.currency === 'USD' ? 'pricePerDayUSD' : 'pricePerDayLKR',
        'desc',
      ),
    );
  } else if (filters.sortBy === 'rating') {
    constraints.push(orderBy('avgRating', 'desc'));
  } else {
    constraints.push(orderBy('createdAt', 'desc'));
  }

  constraints.push(limit(pageSize + 1));
  if (lastDocSnap) constraints.push(startAfter(lastDocSnap));

  const q = query(experiencesRef, ...constraints);
  const snapshot = await getDocs(q);
  const items = snapshot.docs.slice(0, pageSize).map(
    (d) =>
      ({
        id: d.id,
        ...d.data(),
      }) as Experience,
  );

  const filtered = items.filter((e) => {
    const price =
      filters.currency === 'USD' ? e.pricePerDayUSD : e.pricePerDayLKR;
    if (filters.minPrice && price < filters.minPrice) return false;
    if (filters.maxPrice && price > filters.maxPrice) return false;
    return true;
  });

  return {
    items: filtered,
    lastDoc:
      snapshot.docs.length > 0
        ? snapshot.docs[Math.min(snapshot.docs.length - 1, pageSize - 1)]
        : undefined,
    hasMore: snapshot.docs.length > pageSize,
  };
};

/**
 * Get experiences by seller ID
 */
export const getExperiencesBySeller = async (
  sellerId: string,
  statusFilter?: ListingStatus,
): Promise<Experience[]> => {
  const constraints: QueryConstraint[] = [where('sellerId', '==', sellerId)];
  if (statusFilter) constraints.push(where('status', '==', statusFilter));
  constraints.push(orderBy('createdAt', 'desc'));

  const q = query(experiencesRef, ...constraints);
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as Experience);
};

/**
 * Get experiences by IDs (for favorites)
 */
export const getExperiencesByIds = async (
  ids: string[],
): Promise<Experience[]> => {
  if (ids.length === 0) return [];
  const chunks: string[][] = [];
  for (let i = 0; i < ids.length; i += 30) {
    chunks.push(ids.slice(i, i + 30));
  }

  const results: Experience[] = [];
  for (const chunk of chunks) {
    const q = query(experiencesRef, where('__name__', 'in', chunk));
    const snapshot = await getDocs(q);
    results.push(
      ...snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as Experience),
    );
  }
  return results;
};

/**
 * Get all experiences by status (admin)
 */
export const getExperiencesByStatus = async (
  status: ListingStatus,
): Promise<Experience[]> => {
  const q = query(
    experiencesRef,
    where('status', '==', status),
    orderBy('createdAt', 'desc'),
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as Experience);
};
