import { Vehicle, Experience, ListingType, ListingStatus } from '@/app/types';
import * as vehicleRepo from '@/lib/repositories/vehicleRepository';
import * as experienceRepo from '@/lib/repositories/experienceRepository';
import {
  uploadMultipleFiles,
  deleteMultipleFiles,
} from '@/lib/firebase/storage';

/**
 * Create a vehicle listing with image upload
 */
export const createVehicleListing = async (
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
    | 'images'
  >,
  imageFiles: File[],
): Promise<Vehicle> => {
  // Upload images first
  const imageUrls = await uploadMultipleFiles(
    imageFiles,
    `vehicles/${Date.now()}`,
  );

  return vehicleRepo.createVehicle({
    ...data,
    images: imageUrls,
  });
};

/**
 * Create an experience listing with image upload
 */
export const createExperienceListing = async (
  data: Omit<
    Experience,
    | 'id'
    | 'status'
    | 'avgRating'
    | 'reviewCount'
    | 'viewCount'
    | 'createdAt'
    | 'updatedAt'
    | 'images'
  >,
  imageFiles: File[],
): Promise<Experience> => {
  const imageUrls = await uploadMultipleFiles(
    imageFiles,
    `experiences/${Date.now()}`,
  );

  return experienceRepo.createExperience({
    ...data,
    images: imageUrls,
  });
};

/**
 * Update a vehicle listing
 */
export const updateVehicleListing = async (
  id: string,
  data: Partial<Vehicle>,
  newImageFiles?: File[],
  removedImageUrls?: string[],
): Promise<void> => {
  // Delete removed images from storage
  if (removedImageUrls?.length) {
    await deleteMultipleFiles(removedImageUrls);
  }

  // Upload new images
  let newImageUrls: string[] = [];
  if (newImageFiles?.length) {
    newImageUrls = await uploadMultipleFiles(newImageFiles, `vehicles/${id}`);
  }

  // Merge images
  if (data.images || newImageUrls.length) {
    const existingImages = data.images || [];
    const filteredExisting = removedImageUrls
      ? existingImages.filter((url) => !removedImageUrls.includes(url))
      : existingImages;
    data.images = [...filteredExisting, ...newImageUrls];
  }

  await vehicleRepo.updateVehicle(id, data);
};

/**
 * Update an experience listing
 */
export const updateExperienceListing = async (
  id: string,
  data: Partial<Experience>,
  newImageFiles?: File[],
  removedImageUrls?: string[],
): Promise<void> => {
  if (removedImageUrls?.length) {
    await deleteMultipleFiles(removedImageUrls);
  }

  let newImageUrls: string[] = [];
  if (newImageFiles?.length) {
    newImageUrls = await uploadMultipleFiles(
      newImageFiles,
      `experiences/${id}`,
    );
  }

  if (data.images || newImageUrls.length) {
    const existingImages = data.images || [];
    const filteredExisting = removedImageUrls
      ? existingImages.filter((url) => !removedImageUrls.includes(url))
      : existingImages;
    data.images = [...filteredExisting, ...newImageUrls];
  }

  await experienceRepo.updateExperience(id, data);
};

/**
 * Delete a listing (vehicle or experience)
 */
export const deleteListing = async (
  id: string,
  type: ListingType,
  imageUrls: string[],
): Promise<void> => {
  // Delete images from storage
  if (imageUrls.length) {
    await deleteMultipleFiles(imageUrls);
  }

  if (type === 'vehicle') {
    await vehicleRepo.deleteVehicle(id);
  } else {
    await experienceRepo.deleteExperience(id);
  }
};

/**
 * Admin: approve or reject a listing
 */
export const updateListingStatus = async (
  id: string,
  type: ListingType,
  status: ListingStatus,
): Promise<void> => {
  if (type === 'vehicle') {
    await vehicleRepo.updateVehicleStatus(id, status);
  } else {
    await experienceRepo.updateExperienceStatus(id, status);
  }
};

/**
 * Get listing by ID (either type)
 */
export const getListingById = async (
  id: string,
  type: ListingType,
): Promise<Vehicle | Experience | null> => {
  if (type === 'vehicle') {
    return vehicleRepo.getVehicleById(id);
  } else {
    return experienceRepo.getExperienceById(id);
  }
};

/**
 * Increment view count for a listing
 */
export const viewListing = async (
  id: string,
  type: ListingType,
): Promise<void> => {
  if (type === 'vehicle') {
    await vehicleRepo.incrementVehicleViews(id);
  } else {
    await experienceRepo.incrementExperienceViews(id);
  }
};
