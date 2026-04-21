// ─── User Roles ────────────────────────────────────────────
export type UserRole = 'customer' | 'seller' | 'admin';

// ─── Listing Types ─────────────────────────────────────────
export type ListingType = 'vehicle' | 'experience';

// ─── Vehicle Categories ────────────────────────────────────
export type VehicleCategory =
  | 'car'
  | 'van'
  | 'suv'
  | 'bike'
  | 'tuk-tuk'
  | 'bus';

// ─── Experience Categories ─────────────────────────────────
export type ExperienceCategory =
  | 'tour-package'
  | 'villa'
  | 'hotel-room'
  | 'activity'
  | 'safari'
  | 'diving'
  | 'surfing'
  | 'cultural';

// ─── Transmission Types ────────────────────────────────────
export type TransmissionType = 'automatic' | 'manual';

// ─── Fuel Types ────────────────────────────────────────────
export type FuelType = 'petrol' | 'diesel' | 'electric' | 'hybrid';

// ─── Listing Status ────────────────────────────────────────
export type ListingStatus = 'pending' | 'approved' | 'rejected' | 'archived';

// ─── Booking Status ────────────────────────────────────────
export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';

// ─── Payment Status ────────────────────────────────────────
export type PaymentStatus = 'unpaid' | 'paid' | 'refunded';

// ─── Currency ──────────────────────────────────────────────
export type Currency = 'LKR' | 'USD';

// ─── Location ──────────────────────────────────────────────
export interface LocationData {
  province: string;
  district: string;
  subArea: string;
  address?: string;
  lat: number;
  lng: number;
}

// ─── User Entity ───────────────────────────────────────────
export interface AppUser {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatarUrl?: string;
  role: UserRole;
  favoriteListingIds: string[];
  favoriteListingTypes: Record<string, ListingType>;
  currencyPreference: Currency;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// ─── Vehicle Listing ───────────────────────────────────────
export interface Vehicle {
  id: string;
  sellerId: string;
  sellerName: string;
  title: string;
  description: string;
  category: VehicleCategory;
  brand: string;
  model: string;
  year: number;
  transmission: TransmissionType;
  fuelType: FuelType;
  seats: number;
  pricePerDayLKR: number;
  pricePerDayUSD: number;
  images: string[];
  location: LocationData;
  features: string[];
  availableFrom?: string;
  availableTo?: string;
  blockedDates: string[];
  status: ListingStatus;
  avgRating: number;
  reviewCount: number;
  viewCount: number;
  createdAt: string;
  updatedAt: string;
}

// ─── Experience Listing ────────────────────────────────────
export interface Experience {
  id: string;
  sellerId: string;
  sellerName: string;
  title: string;
  description: string;
  category: ExperienceCategory;
  pricePerDayLKR: number;
  pricePerDayUSD: number;
  images: string[];
  location: LocationData;
  maxGuests: number;
  groupSize?: number;
  rooms?: number;
  bathrooms?: number;
  amenities: string[];
  includes: string[];
  duration?: number | string;
  difficulty?: string;
  languages?: string[];
  status: ListingStatus;
  avgRating: number;
  reviewCount: number;
  viewCount: number;
  createdAt: string;
  updatedAt: string;
}

// ─── Generic Listing (union for cards) ─────────────────────
export type Listing = (Vehicle | Experience) & { listingType: ListingType };

// ─── Booking Entity ────────────────────────────────────────
export interface Booking {
  id: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  sellerId: string;
  sellerName: string;
  listingId: string;
  listingType: ListingType;
  listingTitle: string;
  listingImage: string;
  startDate: string;
  endDate: string;
  totalDays: number;
  totalPriceLKR: number;
  totalPriceUSD: number;
  currency: Currency;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  paymentMethod?: string;
  paymentRef?: string;
  guestCount?: number;
  specialRequests?: string;
  createdAt: string;
  updatedAt: string;
}

// ─── Review Entity ─────────────────────────────────────────
export interface Review {
  id: string;
  bookingId: string;
  listingId: string;
  listingType: ListingType;
  customerId: string;
  customerName: string;
  customerAvatar?: string;
  sellerId: string;
  rating: number;
  comment: string;
  sellerReply?: string;
  sellerReplyAt?: string;
  createdAt: string;
}

// ─── Category Entity (admin-managed) ───────────────────────
export interface Category {
  id: string;
  name: string;
  type: ListingType;
  icon: string;
  description: string;
  isActive: boolean;
  order: number;
}

// ─── Payment Entity ────────────────────────────────────────
export interface Payment {
  id: string;
  bookingId: string;
  customerId: string;
  amount: number;
  currency: Currency;
  payhereOrderId?: string;
  payherePaymentId?: string;
  status: PaymentStatus;
  createdAt: string;
}

// ─── Search / Filter Params ────────────────────────────────
export interface SearchFilters {
  listingType?: ListingType;
  category?: string;
  province?: string;
  district?: string;
  subArea?: string;
  startDate?: string;
  endDate?: string;
  minPrice?: number;
  maxPrice?: number;
  currency?: Currency;
  seats?: number;
  guests?: number;
  sortBy?: 'price-asc' | 'price-desc' | 'rating' | 'newest';
}

// ─── Pagination ────────────────────────────────────────────
export interface PaginatedResult<T> {
  items: T[];
  lastDoc?: any;
  hasMore: boolean;
}
