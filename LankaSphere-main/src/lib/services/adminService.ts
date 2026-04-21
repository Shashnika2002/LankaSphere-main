import { ListingType, ListingStatus } from '@/app/types';
import * as vehicleRepo from '@/lib/repositories/vehicleRepository';
import * as experienceRepo from '@/lib/repositories/experienceRepository';
import * as bookingRepo from '@/lib/repositories/bookingRepository';
import * as userRepo from '@/lib/repositories/userRepository';

/**
 * Get admin dashboard stats
 */
export const getAdminStats = async (): Promise<{
  totalUsers: number;
  totalVehicles: number;
  totalExperiences: number;
  pendingListings: number;
  totalBookings: number;
  totalRevenueLKR: number;
}> => {
  const [
    pendingVehicles,
    pendingExperiences,
    approvedVehicles,
    approvedExperiences,
    { bookings: allBookings },
  ] = await Promise.all([
    vehicleRepo.getVehiclesByStatus('pending'),
    experienceRepo.getExperiencesByStatus('pending'),
    vehicleRepo.getVehiclesByStatus('approved'),
    experienceRepo.getExperiencesByStatus('approved'),
    bookingRepo.getAllBookings(undefined, 1000),
  ]);

  const totalRevenueLKR = allBookings
    .filter((b) => b.paymentStatus === 'paid')
    .reduce((sum, b) => sum + b.totalPriceLKR, 0);

  return {
    totalUsers: 0, // Would need a count query
    totalVehicles: approvedVehicles.length,
    totalExperiences: approvedExperiences.length,
    pendingListings: pendingVehicles.length + pendingExperiences.length,
    totalBookings: allBookings.length,
    totalRevenueLKR,
  };
};

/**
 * Get all pending listings for admin review
 */
export const getPendingListings = async (): Promise<{
  vehicles: any[];
  experiences: any[];
}> => {
  const [vehicles, experiences] = await Promise.all([
    vehicleRepo.getVehiclesByStatus('pending'),
    experienceRepo.getExperiencesByStatus('pending'),
  ]);

  return {
    vehicles: vehicles.map((v) => ({
      ...v,
      listingType: 'vehicle' as ListingType,
    })),
    experiences: experiences.map((e) => ({
      ...e,
      listingType: 'experience' as ListingType,
    })),
  };
};

/**
 * Approve or reject a listing
 */
export const reviewListing = async (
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
