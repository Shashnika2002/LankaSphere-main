'use client';

import { toast } from 'react-hot-toast';
import { FieldValues, SubmitHandler, useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';

import useCreateExperienceModal from '@/app/hooks/useCreateExperienceModal';
import { useAuth } from '@/app/providers/AuthProvider';
import { createExperienceListing } from '@/lib/services/listingService';
import { EXPERIENCE_CATEGORIES } from '@/lib/constants';

import Modal from './Modal';
import Counter from '../inputs/Counter';
import CategoryInput from '../inputs/CategoryInput';
import LocationPicker from '../inputs/LocationPicker';
import ImageUpload from '../inputs/ImageUpload';
import Input from '../inputs/Input';
import PriceInput from '../inputs/PriceInput';
import Heading from '../Heading';

enum STEPS {
  CATEGORY = 0,
  LOCATION = 1,
  DETAILS = 2,
  IMAGES = 3,
  DESCRIPTION = 4,
  PRICE = 5,
}

const CreateExperienceModal = () => {
  const router = useRouter();
  const experienceModal = useCreateExperienceModal();
  const { user } = useAuth();

  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState(STEPS.CATEGORY);
  const [imageFiles, setImageFiles] = useState<File[]>([]);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    reset,
  } = useForm<FieldValues>({
    defaultValues: {
      category: '',
      province: '',
      district: '',
      subArea: '',
      latitude: 7.8731,
      longitude: 80.7718,
      duration: '1 day',
      groupSize: 10,
      difficulty: 'easy',
      languages: ['English', 'Sinhala'],
      title: '',
      description: '',
      priceLKR: 0,
      priceUSD: 0,
      inclusions: [],
      amenities: [],
    },
  });

  const category = watch('category');
  const province = watch('province');
  const district = watch('district');
  const groupSize = watch('groupSize');

  const setCustomValue = (id: string, value: any) => {
    setValue(id, value, {
      shouldDirty: true,
      shouldTouch: true,
      shouldValidate: true,
    });
  };

  const onBack = () => {
    setStep((value) => value - 1);
  };

  const onNext = () => {
    setStep((value) => value + 1);
  };

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    if (step !== STEPS.PRICE) {
      return onNext();
    }

    if (!user) {
      toast.error('Please log in first');
      return;
    }

    if (imageFiles.length === 0) {
      toast.error('Please add at least one image');
      setStep(STEPS.IMAGES);
      return;
    }

    setIsLoading(true);
    try {
      await createExperienceListing(
        {
          sellerId: user.id,
          sellerName: user.name,
          title: data.title,
          description: data.description,
          category: data.category,
          location: {
            province: data.province,
            district: data.district,
            subArea: data.subArea,
            lat: data.latitude,
            lng: data.longitude,
          },
          pricePerDayLKR: Number(data.priceLKR),
          pricePerDayUSD: Number(data.priceUSD),
          maxGuests: data.groupSize,
          duration: data.duration,
          groupSize: data.groupSize,
          difficulty: data.difficulty,
          languages: data.languages,
          includes: data.inclusions || [],
          amenities: data.amenities || [],
        },
        imageFiles,
      );

      toast.success('Experience listing created!');
      router.refresh();
      reset();
      setStep(STEPS.CATEGORY);
      setImageFiles([]);
      experienceModal.onClose();
    } catch (error: any) {
      toast.error(error.message || 'Something went wrong.');
    } finally {
      setIsLoading(false);
    }
  };

  const actionLabel = useMemo(() => {
    if (step === STEPS.PRICE) return 'Create';
    return 'Next';
  }, [step]);

  const secondaryActionLabel = useMemo(() => {
    if (step === STEPS.CATEGORY) return undefined;
    return 'Back';
  }, [step]);

  let bodyContent = (
    <div className="flex flex-col gap-8">
      <Heading title="What type of experience?" subtitle="Pick a category" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[50vh] overflow-y-auto">
        {EXPERIENCE_CATEGORIES.map((item) => (
          <div key={item.label} className="col-span-1">
            <CategoryInput
              onClick={(cat) => setCustomValue('category', cat)}
              selected={category === item.label}
              label={item.label}
              icon={item.icon}
            />
          </div>
        ))}
      </div>
    </div>
  );

  if (step === STEPS.LOCATION) {
    bodyContent = (
      <div className="flex flex-col gap-8">
        <Heading
          title="Where is this experience?"
          subtitle="Help customers find you!"
        />
        <LocationPicker
          province={province}
          district={district}
          subArea={watch('subArea')}
          lat={watch('latitude')}
          lng={watch('longitude')}
          onChange={(data) => {
            setCustomValue('province', data.province);
            setCustomValue('district', data.district);
            setCustomValue('subArea', data.subArea);
            setCustomValue('latitude', data.lat);
            setCustomValue('longitude', data.lng);
          }}
        />
      </div>
    );
  }

  if (step === STEPS.DETAILS) {
    bodyContent = (
      <div className="flex flex-col gap-8">
        <Heading
          title="Experience details"
          subtitle="Tell us about the experience"
        />
        <Counter
          onChange={(value) => setCustomValue('groupSize', value)}
          value={groupSize}
          title="Group Size"
          subtitle="Maximum number of participants"
        />
        <hr />
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium">Duration</label>
          <select
            {...register('duration')}
            className="w-full p-3 border-2 border-neutral-300 rounded-md focus:border-primary-500 outline-none"
          >
            <option value="2 hours">2 hours</option>
            <option value="Half day">Half day</option>
            <option value="1 day">1 day</option>
            <option value="2 days">2 days</option>
            <option value="3 days">3 days</option>
            <option value="1 week">1 week</option>
            <option value="Custom">Custom</option>
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium">Difficulty</label>
          <select
            {...register('difficulty')}
            className="w-full p-3 border-2 border-neutral-300 rounded-md focus:border-primary-500 outline-none"
          >
            <option value="easy">Easy</option>
            <option value="moderate">Moderate</option>
            <option value="challenging">Challenging</option>
          </select>
        </div>
      </div>
    );
  }

  if (step === STEPS.IMAGES) {
    bodyContent = (
      <div className="flex flex-col gap-8">
        <Heading
          title="Add photos of your experience"
          subtitle="Show customers what to expect!"
        />
        <ImageUpload
          images={[]}
          imageFiles={imageFiles}
          onChange={(_urls, files) => setImageFiles(files)}
          maxImages={10}
        />
      </div>
    );
  }

  if (step === STEPS.DESCRIPTION) {
    bodyContent = (
      <div className="flex flex-col gap-8">
        <Heading
          title="Describe your experience"
          subtitle="Make it compelling!"
        />
        <Input
          id="title"
          label="Title"
          disabled={isLoading}
          register={register}
          errors={errors}
          required
        />
        <hr />
        <Input
          id="description"
          label="Description"
          disabled={isLoading}
          register={register}
          errors={errors}
          required
        />
      </div>
    );
  }

  if (step === STEPS.PRICE) {
    bodyContent = (
      <div className="flex flex-col gap-8">
        <Heading title="Set your price" subtitle="How much per person?" />
        <PriceInput
          id="priceLKR"
          label="Price per person"
          currency="LKR"
          disabled={isLoading}
          register={register}
          errors={errors}
          required
        />
        <PriceInput
          id="priceUSD"
          label="Price per person"
          currency="USD"
          disabled={isLoading}
          register={register}
          errors={errors}
          required
        />
      </div>
    );
  }

  return (
    <Modal
      disabled={isLoading}
      isOpen={experienceModal.isOpen}
      title="List Your Experience"
      actionLabel={actionLabel}
      onSubmit={handleSubmit(onSubmit)}
      secondaryActionLabel={secondaryActionLabel}
      secondaryAction={step === STEPS.CATEGORY ? undefined : onBack}
      onClose={experienceModal.onClose}
      body={bodyContent}
    />
  );
};

export default CreateExperienceModal;
