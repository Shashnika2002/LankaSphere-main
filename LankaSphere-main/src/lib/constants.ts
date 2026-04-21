import { IconType } from 'react-icons';
import {
  FaCar,
  FaVanShuttle,
  FaTruckMonster,
  FaMotorcycle,
  FaBus,
} from 'react-icons/fa6';
import { TbCarSuv } from 'react-icons/tb';
import {
  MdTour,
  MdVilla,
  MdHotel,
  MdSurfing,
  MdScubaDiving,
  MdLocalActivity,
  MdTempleHindu,
} from 'react-icons/md';
import { GiElephant } from 'react-icons/gi';

// ─── Vehicle Category Config ───────────────────────────────
export const VEHICLE_CATEGORIES: {
  value: string;
  label: string;
  icon: IconType;
  description: string;
}[] = [
  {
    value: 'car',
    label: 'Car',
    icon: FaCar,
    description: 'Sedan, hatchback, or compact car',
  },
  {
    value: 'van',
    label: 'Van',
    icon: FaVanShuttle,
    description: 'Passenger van or minivan',
  },
  {
    value: 'suv',
    label: 'SUV',
    icon: TbCarSuv,
    description: 'Sport utility vehicle',
  },
  {
    value: 'bike',
    label: 'Motorbike',
    icon: FaMotorcycle,
    description: 'Motorcycle or scooter',
  },
  {
    value: 'tuk-tuk',
    label: 'Tuk-Tuk',
    icon: FaTruckMonster,
    description: 'Three-wheeler auto',
  },
  { value: 'bus', label: 'Bus', icon: FaBus, description: 'Mini bus or coach' },
];

// ─── Experience Category Config ────────────────────────────
export const EXPERIENCE_CATEGORIES: {
  value: string;
  label: string;
  icon: IconType;
  description: string;
}[] = [
  {
    value: 'tour-package',
    label: 'Tour Package',
    icon: MdTour,
    description: 'Guided multi-day tour',
  },
  {
    value: 'villa',
    label: 'Villa',
    icon: MdVilla,
    description: 'Private villa or bungalow',
  },
  {
    value: 'hotel-room',
    label: 'Hotel Room',
    icon: MdHotel,
    description: 'Hotel or resort room',
  },
  {
    value: 'activity',
    label: 'Activity',
    icon: MdLocalActivity,
    description: 'Adventure or outdoor activity',
  },
  {
    value: 'safari',
    label: 'Safari',
    icon: GiElephant,
    description: 'Wildlife safari experience',
  },
  {
    value: 'diving',
    label: 'Diving',
    icon: MdScubaDiving,
    description: 'Scuba or snorkeling trips',
  },
  {
    value: 'surfing',
    label: 'Surfing',
    icon: MdSurfing,
    description: 'Surfing spots and lessons',
  },
  {
    value: 'cultural',
    label: 'Cultural',
    icon: MdTempleHindu,
    description: 'Temple, heritage, or cultural visit',
  },
];

// ─── All Categories Combined ───────────────────────────────
export const ALL_CATEGORIES = [...VEHICLE_CATEGORIES, ...EXPERIENCE_CATEGORIES];

// ─── Vehicle Features ──────────────────────────────────────
export const VEHICLE_FEATURES = [
  'Air Conditioning',
  'GPS Navigation',
  'Bluetooth',
  'Child Seat',
  'Roof Rack',
  'Dashcam',
  'USB Charging',
  'First Aid Kit',
  'Spare Tire',
  'Insurance Included',
  'Driver Available',
  'Unlimited Mileage',
];

// ─── Experience Amenities ──────────────────────────────────
export const EXPERIENCE_AMENITIES = [
  'WiFi',
  'Air Conditioning',
  'Swimming Pool',
  'Hot Water',
  'Kitchen',
  'Parking',
  'TV',
  'Washing Machine',
  'Balcony / Terrace',
  'Garden',
  'BBQ Area',
  'Security',
  'Generator Backup',
  'Room Service',
];

// ─── Experience Inclusions ─────────────────────────────────
export const EXPERIENCE_INCLUSIONS = [
  'Breakfast',
  'All Meals',
  'Airport Transfer',
  'Local Transport',
  'Tour Guide',
  'Entry Tickets',
  'Equipment Rental',
  'Travel Insurance',
  'Accommodation',
  'Snacks & Beverages',
];

// ─── Booking Status Labels ─────────────────────────────────
export const BOOKING_STATUS_LABELS: Record<string, string> = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  cancelled: 'Cancelled',
  completed: 'Completed',
};

// ─── Listing Status Labels ─────────────────────────────────
export const LISTING_STATUS_LABELS: Record<string, string> = {
  pending: 'Pending Approval',
  approved: 'Approved',
  rejected: 'Rejected',
  archived: 'Archived',
};

// Combined status labels (superset)
export const STATUS_LABELS: Record<string, string> = {
  ...BOOKING_STATUS_LABELS,
  ...LISTING_STATUS_LABELS,
  unpaid: 'Unpaid',
  paid: 'Paid',
  refunded: 'Refunded',
};

// ─── Status Colors ─────────────────────────────────────────
export const STATUS_COLORS: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-800',
  confirmed: 'bg-green-100 text-green-800',
  approved: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
  rejected: 'bg-red-100 text-red-800',
  completed: 'bg-blue-100 text-blue-800',
  archived: 'bg-gray-100 text-gray-800',
  unpaid: 'bg-orange-100 text-orange-800',
  paid: 'bg-green-100 text-green-800',
  refunded: 'bg-purple-100 text-purple-800',
};

// ─── Default Map Center (Sri Lanka) ────────────────────────
export const SRI_LANKA_CENTER = { lat: 7.8731, lng: 80.7718 };
export const SRI_LANKA_ZOOM = 8;

// ─── Pagination ────────────────────────────────────────────
export const LISTINGS_PER_PAGE = 12;
export const BOOKINGS_PER_PAGE = 10;
export const REVIEWS_PER_PAGE = 5;

// ─── Image Upload ──────────────────────────────────────────
export const MAX_IMAGES_PER_LISTING = 8;
export const MAX_IMAGE_SIZE_MB = 5;
export const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
