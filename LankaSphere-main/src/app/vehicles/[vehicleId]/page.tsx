'use client';

import { useEffect, useState, useCallback, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import { Range } from 'react-date-range';
import { differenceInDays } from 'date-fns';

import { Vehicle, ListingType } from '@/app/types';
import { getListingById, viewListing } from '@/lib/services/listingService';
import {
  createNewBooking,
  getBookedDates,
} from '@/lib/services/bookingService';
import { useAuth } from '@/app/providers/AuthProvider';
import useLoginModal from '@/app/hooks/useLoginModal';
import { VEHICLE_CATEGORIES } from '@/lib/constants';

import Container from '@/app/components/Container';
import ListingHead from '@/app/components/listings/ListingHead';
import ListingInfo from '@/app/components/listings/ListingInfo';
import ListingReservation from '@/app/components/listings/ListingReservation';
import Loader from '@/app/components/Loader';
import EmptyState from '@/app/components/EmptyState';

interface VehiclePageProps {
  params: { vehicleId: string };
}

const VehiclePage = ({ params }: VehiclePageProps) => {
  const router = useRouter();
  const { user } = useAuth();
  const loginModal = useLoginModal();

  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [loading, setLoading] = useState(true);
  const [isBooking, setIsBooking] = useState(false);
  const [bookedDates, setBookedDates] = useState<string[]>([]);
  const [dateRange, setDateRange] = useState<Range>({
    startDate: new Date(),
    endDate: new Date(),
    key: 'selection',
  });

  useEffect(() => {
    const fetchVehicle = async () => {
      try {
        const data = await getListingById(params.vehicleId, 'vehicle');
        setVehicle(data as Vehicle);
        viewListing(params.vehicleId, 'vehicle');
        const dates = await getBookedDates(params.vehicleId);
        setBookedDates(dates);
      } catch {
        setVehicle(null);
      } finally {
        setLoading(false);
      }
    };
    fetchVehicle();
  }, [params.vehicleId]);

  const totalDays = useMemo(() => {
    if (!dateRange.startDate || !dateRange.endDate) return 0;
    const days = differenceInDays(dateRange.endDate, dateRange.startDate);
    return days < 1 ? 1 : days;
  }, [dateRange]);

  const totalPriceLKR = useMemo(() => {
    return vehicle ? vehicle.pricePerDayLKR * totalDays : 0;
  }, [vehicle, totalDays]);

  const totalPriceUSD = useMemo(() => {
    return vehicle ? vehicle.pricePerDayUSD * totalDays : 0;
  }, [vehicle, totalDays]);

  const disabledDates = useMemo(() => {
    return bookedDates.map((d) => new Date(d));
  }, [bookedDates]);

  const onBooking = useCallback(async () => {
    if (!user) return loginModal.onOpen();
    if (!vehicle || !dateRange.startDate || !dateRange.endDate) return;

    setIsBooking(true);
    try {
      await createNewBooking({
        customerId: user.id,
        customerName: user.name,
        customerEmail: user.email,
        listing: vehicle,
        listingType: 'vehicle',
        startDate: dateRange.startDate.toISOString(),
        endDate: dateRange.endDate.toISOString(),
        currency: 'LKR',
      });
      toast.success('Booking created!');
      router.push('/my-bookings');
    } catch (error: any) {
      toast.error(error.message || 'Booking failed');
    } finally {
      setIsBooking(false);
    }
  }, [user, vehicle, dateRange, loginModal, router]);

  const category = useMemo(() => {
    if (!vehicle) return undefined;
    return VEHICLE_CATEGORIES.find((c) => c.label === vehicle.category);
  }, [vehicle]);

  if (loading) return <Loader />;
  if (!vehicle) return <EmptyState title="Vehicle not found" />;

  return (
    <Container>
      <div className="max-w-screen-lg mx-auto pt-24">
        <div className="flex flex-col gap-6">
          <ListingHead
            title={vehicle.title}
            images={vehicle.images}
            location={vehicle.location}
            id={vehicle.id}
            listingType="vehicle"
          />
          <div className="grid grid-cols-1 md:grid-cols-7 md:gap-10 mt-6">
            <ListingInfo
              listing={{ ...vehicle, listingType: 'vehicle' as ListingType }}
              listingType="vehicle"
              category={category}
            />
            <div className="order-first mb-10 md:order-last md:col-span-3">
              <ListingReservation
                priceLKR={vehicle.pricePerDayLKR}
                priceUSD={vehicle.pricePerDayUSD}
                totalPriceLKR={totalPriceLKR}
                totalPriceUSD={totalPriceUSD}
                dateRange={dateRange}
                onChangeDate={(value) => setDateRange(value)}
                onSubmit={onBooking}
                disabled={isBooking}
                disabledDates={disabledDates}
                priceLabel="day"
              />
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default VehiclePage;
