'use client';

import { useEffect, useState, useCallback, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import { Range } from 'react-date-range';
import { differenceInDays } from 'date-fns';

import { Experience, ListingType } from '@/app/types';
import { getListingById, viewListing } from '@/lib/services/listingService';
import {
  createNewBooking,
  getBookedDates,
} from '@/lib/services/bookingService';
import { useAuth } from '@/app/providers/AuthProvider';
import useLoginModal from '@/app/hooks/useLoginModal';
import { EXPERIENCE_CATEGORIES } from '@/lib/constants';

import Container from '@/app/components/Container';
import ListingHead from '@/app/components/listings/ListingHead';
import ListingInfo from '@/app/components/listings/ListingInfo';
import ListingReservation from '@/app/components/listings/ListingReservation';
import Loader from '@/app/components/Loader';
import EmptyState from '@/app/components/EmptyState';

interface ExperiencePageProps {
  params: { experienceId: string };
}

const ExperiencePage = ({ params }: ExperiencePageProps) => {
  const router = useRouter();
  const { user } = useAuth();
  const loginModal = useLoginModal();

  const [experience, setExperience] = useState<Experience | null>(null);
  const [loading, setLoading] = useState(true);
  const [isBooking, setIsBooking] = useState(false);
  const [bookedDates, setBookedDates] = useState<string[]>([]);
  const [dateRange, setDateRange] = useState<Range>({
    startDate: new Date(),
    endDate: new Date(),
    key: 'selection',
  });

  useEffect(() => {
    const fetchExperience = async () => {
      try {
        const data = await getListingById(params.experienceId, 'experience');
        setExperience(data as Experience);
        viewListing(params.experienceId, 'experience');
        const dates = await getBookedDates(params.experienceId);
        setBookedDates(dates);
      } catch {
        setExperience(null);
      } finally {
        setLoading(false);
      }
    };
    fetchExperience();
  }, [params.experienceId]);

  const totalDays = useMemo(() => {
    if (!dateRange.startDate || !dateRange.endDate) return 0;
    const days = differenceInDays(dateRange.endDate, dateRange.startDate);
    return days < 1 ? 1 : days;
  }, [dateRange]);

  const totalPriceLKR = useMemo(() => {
    return experience ? experience.pricePerDayLKR * totalDays : 0;
  }, [experience, totalDays]);

  const totalPriceUSD = useMemo(() => {
    return experience ? experience.pricePerDayUSD * totalDays : 0;
  }, [experience, totalDays]);

  const disabledDates = useMemo(() => {
    return bookedDates.map((d) => new Date(d));
  }, [bookedDates]);

  const onBooking = useCallback(async () => {
    if (!user) return loginModal.onOpen();
    if (!experience || !dateRange.startDate || !dateRange.endDate) return;

    setIsBooking(true);
    try {
      await createNewBooking({
        customerId: user.id,
        customerName: user.name,
        customerEmail: user.email,
        listing: experience,
        listingType: 'experience',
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
  }, [user, experience, dateRange, loginModal, router]);

  const category = useMemo(() => {
    if (!experience) return undefined;
    return EXPERIENCE_CATEGORIES.find((c) => c.label === experience.category);
  }, [experience]);

  if (loading) return <Loader />;
  if (!experience) return <EmptyState title="Experience not found" />;

  return (
    <Container>
      <div className="max-w-screen-lg mx-auto pt-24">
        <div className="flex flex-col gap-6">
          <ListingHead
            title={experience.title}
            images={experience.images}
            location={experience.location}
            id={experience.id}
            listingType="experience"
          />
          <div className="grid grid-cols-1 md:grid-cols-7 md:gap-10 mt-6">
            <ListingInfo
              listing={{
                ...experience,
                listingType: 'experience' as ListingType,
              }}
              listingType="experience"
              category={category}
            />
            <div className="order-first mb-10 md:order-last md:col-span-3">
              <ListingReservation
                priceLKR={experience.pricePerDayLKR}
                priceUSD={experience.pricePerDayUSD}
                totalPriceLKR={totalPriceLKR}
                totalPriceUSD={totalPriceUSD}
                dateRange={dateRange}
                onChangeDate={(value) => setDateRange(value)}
                onSubmit={onBooking}
                disabled={isBooking}
                disabledDates={disabledDates}
                priceLabel="person"
              />
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default ExperiencePage;
