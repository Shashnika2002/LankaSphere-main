import { z } from 'zod';

// ─── Auth Schemas ──────────────────────────────────────────
export const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  phone: z.string().optional(),
  role: z.enum(['customer', 'seller']),
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

// ─── Location Schema ───────────────────────────────────────
export const locationSchema = z.object({
  province: z.string().min(1, 'Province is required'),
  district: z.string().min(1, 'District is required'),
  subArea: z.string().min(1, 'Sub-area is required'),
  address: z.string().optional(),
  lat: z.number(),
  lng: z.number(),
});

// ─── Vehicle Schema ────────────────────────────────────────
export const vehicleSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters'),
  description: z.string().min(20, 'Description must be at least 20 characters'),
  category: z.enum(['car', 'van', 'suv', 'bike', 'tuk-tuk', 'bus']),
  brand: z.string().min(1, 'Brand is required'),
  model: z.string().min(1, 'Model is required'),
  year: z
    .number()
    .min(1990)
    .max(new Date().getFullYear() + 1),
  transmission: z.enum(['automatic', 'manual']),
  fuelType: z.enum(['petrol', 'diesel', 'electric', 'hybrid']),
  seats: z.number().min(1).max(60),
  pricePerDayLKR: z.number().min(100, 'Price must be at least Rs. 100'),
  pricePerDayUSD: z.number().min(1, 'Price must be at least $1'),
  location: locationSchema,
  features: z.array(z.string()),
  images: z.array(z.string()).min(1, 'At least one image is required').max(8),
});

// ─── Experience Schema ─────────────────────────────────────
export const experienceSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters'),
  description: z.string().min(20, 'Description must be at least 20 characters'),
  category: z.enum([
    'tour-package',
    'villa',
    'hotel-room',
    'activity',
    'safari',
    'diving',
    'surfing',
    'cultural',
  ]),
  pricePerDayLKR: z.number().min(100, 'Price must be at least Rs. 100'),
  pricePerDayUSD: z.number().min(1, 'Price must be at least $1'),
  location: locationSchema,
  maxGuests: z.number().min(1, 'Must allow at least 1 guest'),
  rooms: z.number().min(0).optional(),
  bathrooms: z.number().min(0).optional(),
  amenities: z.array(z.string()),
  includes: z.array(z.string()),
  duration: z.number().min(1).optional(),
  images: z.array(z.string()).min(1, 'At least one image is required').max(8),
});

// ─── Booking Schema ────────────────────────────────────────
export const bookingSchema = z.object({
  listingId: z.string().min(1),
  listingType: z.enum(['vehicle', 'experience']),
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().min(1, 'End date is required'),
  guestCount: z.number().min(1).optional(),
  specialRequests: z.string().optional(),
  currency: z.enum(['LKR', 'USD']),
});

// ─── Review Schema ─────────────────────────────────────────
export const reviewSchema = z.object({
  bookingId: z.string().min(1),
  listingId: z.string().min(1),
  listingType: z.enum(['vehicle', 'experience']),
  rating: z.number().min(1).max(5),
  comment: z.string().min(5, 'Review must be at least 5 characters'),
});

// ─── Category Schema (Admin) ───────────────────────────────
export const categorySchema = z.object({
  name: z.string().min(2),
  type: z.enum(['vehicle', 'experience']),
  icon: z.string().min(1),
  description: z.string().min(5),
  isActive: z.boolean(),
  order: z.number().min(0),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type VehicleInput = z.infer<typeof vehicleSchema>;
export type ExperienceInput = z.infer<typeof experienceSchema>;
export type BookingInput = z.infer<typeof bookingSchema>;
export type ReviewInput = z.infer<typeof reviewSchema>;
export type CategoryInput = z.infer<typeof categorySchema>;
