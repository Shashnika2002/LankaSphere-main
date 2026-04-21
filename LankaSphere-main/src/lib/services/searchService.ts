import {
  Vehicle,
  Experience,
  SearchFilters,
  PaginatedResult,
  Listing,
  ListingType,
} from '@/app/types';
import * as vehicleRepo from '@/lib/repositories/vehicleRepository';
import * as experienceRepo from '@/lib/repositories/experienceRepository';
import { LISTINGS_PER_PAGE } from '@/lib/constants';

/**
 * Search across both vehicles and experiences
 */
export const searchListings = async (
  filters: SearchFilters,
  pageSize: number = LISTINGS_PER_PAGE,
  lastDocSnap?: any,
): Promise<PaginatedResult<Listing>> => {
  // If specific listing type, search that collection
  if (filters.listingType === 'vehicle') {
    const result = await vehicleRepo.queryVehicles(
      filters,
      pageSize,
      lastDocSnap,
    );
    return {
      items: result.items.map((v) => ({
        ...v,
        listingType: 'vehicle' as ListingType,
      })),
      lastDoc: result.lastDoc,
      hasMore: result.hasMore,
    };
  }

  if (filters.listingType === 'experience') {
    const result = await experienceRepo.queryExperiences(
      filters,
      pageSize,
      lastDocSnap,
    );
    return {
      items: result.items.map((e) => ({
        ...e,
        listingType: 'experience' as ListingType,
      })),
      lastDoc: result.lastDoc,
      hasMore: result.hasMore,
    };
  }

  // Search both types and merge
  const halfPage = Math.ceil(pageSize / 2);
  const [vehicleResult, experienceResult] = await Promise.all([
    vehicleRepo.queryVehicles(filters, halfPage),
    experienceRepo.queryExperiences(filters, halfPage),
  ]);

  const vehicles: Listing[] = vehicleResult.items.map((v) => ({
    ...v,
    listingType: 'vehicle' as ListingType,
  }));
  const experiences: Listing[] = experienceResult.items.map((e) => ({
    ...e,
    listingType: 'experience' as ListingType,
  }));

  const merged = [...vehicles, ...experiences];

  // Sort merged results
  if (filters.sortBy === 'newest') {
    merged.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  } else if (filters.sortBy === 'rating') {
    merged.sort((a, b) => b.avgRating - a.avgRating);
  }

  return {
    items: merged.slice(0, pageSize),
    hasMore: vehicleResult.hasMore || experienceResult.hasMore,
  };
};

/**
 * Get featured/recent listings for homepage
 */
export const getHomepageListings = async (
  category?: string,
  pageSize: number = LISTINGS_PER_PAGE,
): Promise<Listing[]> => {
  const filters: SearchFilters = { sortBy: 'newest' };
  if (category) filters.category = category;

  const result = await searchListings(filters, pageSize);
  return result.items;
};

/**
 * Get listings by seller
 */
export const getSellerListings = async (
  sellerId: string,
): Promise<Listing[]> => {
  const [vehicles, experiences] = await Promise.all([
    vehicleRepo.getVehiclesBySeller(sellerId),
    experienceRepo.getExperiencesBySeller(sellerId),
  ]);

  return [
    ...vehicles.map((v) => ({ ...v, listingType: 'vehicle' as ListingType })),
    ...experiences.map((e) => ({
      ...e,
      listingType: 'experience' as ListingType,
    })),
  ];
};

/**
 * Get favorite listings for a user
 */
export const getFavoriteListings = async (
  favoriteIds: string[],
  favoriteTypes: Record<string, string>,
): Promise<Listing[]> => {
  const vehicleIds = favoriteIds.filter(
    (id) => favoriteTypes[id] === 'vehicle',
  );
  const experienceIds = favoriteIds.filter(
    (id) => favoriteTypes[id] === 'experience',
  );

  const [vehicles, experiences] = await Promise.all([
    vehicleRepo.getVehiclesByIds(vehicleIds),
    experienceRepo.getExperiencesByIds(experienceIds),
  ]);

  return [
    ...vehicles.map((v) => ({ ...v, listingType: 'vehicle' as ListingType })),
    ...experiences.map((e) => ({
      ...e,
      listingType: 'experience' as ListingType,
    })),
  ];
};
