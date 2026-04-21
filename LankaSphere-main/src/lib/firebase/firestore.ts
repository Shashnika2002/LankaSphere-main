import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  DocumentData,
  QueryConstraint,
  Timestamp,
  writeBatch,
  serverTimestamp,
  increment,
  DocumentReference,
  CollectionReference,
} from 'firebase/firestore';
import { db } from './config';

// Collection references
export const usersRef = collection(db, 'users');
export const vehiclesRef = collection(db, 'vehicles');
export const experiencesRef = collection(db, 'experiences');
export const bookingsRef = collection(db, 'bookings');
export const reviewsRef = collection(db, 'reviews');
export const categoriesRef = collection(db, 'categories');
export const paymentsRef = collection(db, 'payments');

// Helper to get a typed document
export const getDocument = async <T>(
  ref: DocumentReference,
): Promise<T | null> => {
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() } as T;
};

// Helper to query a collection with constraints
export const queryCollection = async <T>(
  collectionRef: CollectionReference,
  constraints: QueryConstraint[],
): Promise<T[]> => {
  const q = query(collectionRef, ...constraints);
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as T);
};

export {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  Timestamp,
  writeBatch,
  serverTimestamp,
  increment,
};
export type { DocumentData, QueryConstraint };
