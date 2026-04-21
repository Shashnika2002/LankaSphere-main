import {
  Vehicle,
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
  vehiclesRef,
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
 * Create a new vehicle listing
 */
export const createVehicle = async (
  data: Omit<
    Vehicle,
    | 'id'
    | 'status'
    | 'avgRating'
    | 'reviewCount'
    | 'viewCount'
    | 'createdAt'
    | 'updatedAt'
    | 'blockedDates'
  >,
): Promise<Vehicle> => {
  const docRef = doc(vehiclesRef);
  const vehicle: Omit<Vehicle, 'id'> = {
    ...data,
    blockedDates: [],
    status: 'pending',
    avgRating: 0,
    reviewCount: 0,
    viewCount: 0,
    createdAt: now(),
    updatedAt: now(),
  };

  await setDoc(docRef, vehicle);
  return { id: docRef.id, ...vehicle };
};

/**
 * Get a vehicle by ID
 */
export const getVehicleById = async (id: string): Promise<Vehicle | null> => {
  return getDocument<Vehicle>(doc(db, 'vehicles', id));
};

/**
 * Update a vehicle listing
 */
export const updateVehicle = async (
  id: string,
  data: Partial<Vehicle>,
): Promise<void> => {
  await updateDoc(doc(db, 'vehicles', id), { ...data, updatedAt: now() });
};

/**
 * Delete a vehicle listing
 */
export const deleteVehicle = async (id: string): Promise<void> => {
  await deleteDoc(doc(db, 'vehicles', id));
};

/**
 * Update vehicle status (admin approval)
 */
export const updateVehicleStatus = async (
  id: string,
  status: ListingStatus,
): Promise<void> => {
  await updateDoc(doc(db, 'vehicles', id), { status, updatedAt: now() });
};

/**
 * Increment view count
 */
export const incrementVehicleViews = async (id: string): Promise<void> => {
  const vehicle = await getVehicleById(id);
  if (vehicle) {
    await updateDoc(doc(db, 'vehicles', id), {
      viewCount: vehicle.viewCount + 1,
    });
  }
};

/**
 * Update rating after a new review
 */
export const updateVehicleRating = async (
  id: string,
  newRating: number,
  newReviewCount: number,
): Promise<void> => {
  await updateDoc(doc(db, 'vehicles', id), {
    avgRating: newRating,
    reviewCount: newReviewCount,
    updatedAt: now(),
  });
};

/**
 * Add blocked dates to a vehicle
 */
export const addBlockedDates = async (
  id: string,
  dates: string[],
): Promise<void> => {
  const vehicle = await getVehicleById(id);
  if (vehicle) {
    const merged = Array.from(new Set([...vehicle.blockedDates, ...dates]));
    await updateDoc(doc(db, 'vehicles', id), { blockedDates: merged });
  }
};

/**
 * Remove blocked dates from a vehicle
 */
export const removeBlockedDates = async (
  id: string,
  dates: string[],
): Promise<void> => {
  const vehicle = await getVehicleById(id);
  if (vehicle) {
    const filtered = vehicle.blockedDates.filter((d) => !dates.includes(d));
    await updateDoc(doc(db, 'vehicles', id), { blockedDates: filtered });
  }
};

/**
 * Query vehicles with filters
 */
export const queryVehicles = async (
  filters: SearchFilters,
  pageSize: number = LISTINGS_PER_PAGE,
  lastDocSnap?: any,
): Promise<PaginatedResult<Vehicle>> => {
  const constraints: QueryConstraint[] = [where('status', '==', 'approved')];

  if (filters.category)
    constraints.push(where('category', '==', filters.category));
  if (filters.province)
    constraints.push(where('location.province', '==', filters.province));
  if (filters.district)
    constraints.push(where('location.district', '==', filters.district));
  if (filters.subArea)
    constraints.push(where('location.subArea', '==', filters.subArea));
  if (filters.seats) constraints.push(where('seats', '>=', filters.seats));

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

  const q = query(vehiclesRef, ...constraints);
  const snapshot = await getDocs(q);
  const items = snapshot.docs.slice(0, pageSize).map(
    (d) =>
      ({
        id: d.id,
        ...d.data(),
      }) as Vehicle,
  );

  // Client-side price filter (Firestore limitation: can't combine range on two fields)
  const filtered = items.filter((v) => {
    const price =
      filters.currency === 'USD' ? v.pricePerDayUSD : v.pricePerDayLKR;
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
 * Get vehicles by seller ID
 */
export const getVehiclesBySeller = async (
  sellerId: string,
  statusFilter?: ListingStatus,
): Promise<Vehicle[]> => {
  const constraints: QueryConstraint[] = [where('sellerId', '==', sellerId)];
  if (statusFilter) constraints.push(where('status', '==', statusFilter));
  constraints.push(orderBy('createdAt', 'desc'));

  const q = query(vehiclesRef, ...constraints);
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as Vehicle);
};

/**
 * Get vehicles by IDs (for favorites)
 */
export const getVehiclesByIds = async (ids: string[]): Promise<Vehicle[]> => {
  if (ids.length === 0) return [];
  // Firestore 'in' query supports max 30 values
  const chunks: string[][] = [];
  for (let i = 0; i < ids.length; i += 30) {
    chunks.push(ids.slice(i, i + 30));
  }

  const results: Vehicle[] = [];
  for (const chunk of chunks) {
    const q = query(vehiclesRef, where('__name__', 'in', chunk));
    const snapshot = await getDocs(q);
    results.push(
      ...snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as Vehicle),
    );
  }
  return results;
};

/**
 * Get all vehicles by status (admin)
 */
export const getVehiclesByStatus = async (
  status: ListingStatus,
): Promise<Vehicle[]> => {
  const q = query(
    vehiclesRef,
    where('status', '==', status),
    orderBy('createdAt', 'desc'),
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as Vehicle);
};
