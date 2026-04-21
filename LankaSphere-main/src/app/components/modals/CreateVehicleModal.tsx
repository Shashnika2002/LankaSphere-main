'use client';

import { toast } from 'react-hot-toast';
import { FieldValues, SubmitHandler, useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';

import useCreateVehicleModal from '@/app/hooks/useCreateVehicleModal';
import { useAuth } from '@/app/providers/AuthProvider';
import { createVehicleListing } from '@/lib/services/listingService';
import { VEHICLE_CATEGORIES } from '@/lib/constants';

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

const CreateVehicleModal = () => {
  const router = useRouter();
  const vehicleModal = useCreateVehicleModal();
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
      seats: 4,
      transmission: 'automatic',
      fuelType: 'petrol',
      make: '',
      model: '',
      year: new Date().getFullYear(),
      features: [],
      title: '',
      description: '',
      priceLKR: 0,
      priceUSD: 0,
    },
  });

  const category = watch('category');
  const province = watch('province');
  const district = watch('district');
  const seats = watch('seats');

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
      await createVehicleListing(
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
          seats: data.seats,
          transmission: data.transmission,
          fuelType: data.fuelType,
          brand: data.make,
          model: data.model,
          year: Number(data.year),
          features: data.features || [],
        },
        imageFiles,
      );

      toast.success('Vehicle listing created!');
      router.refresh();
      reset();
      setStep(STEPS.CATEGORY);
      setImageFiles([]);
      vehicleModal.onClose();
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
      <Heading title="What type of vehicle?" subtitle="Pick a category" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[50vh] overflow-y-auto">
        {VEHICLE_CATEGORIES.map((item) => (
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
          title="Where is the vehicle located?"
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
        <Heading title="Vehicle details" subtitle="Tell us about the vehicle" />
        <Input
          id="make"
          label="Make (e.g. Toyota)"
          disabled={isLoading}
          register={register}
          errors={errors}
          required
        />
        <Input
          id="model"
          label="Model (e.g. Prius)"
          disabled={isLoading}
          register={register}
          errors={errors}
          required
        />
        <Input
          id="year"
          label="Year"
          type="number"
          disabled={isLoading}
          register={register}
          errors={errors}
          required
        />
        <Counter
          onChange={(value) => setCustomValue('seats', value)}
          value={seats}
          title="Seats"
          subtitle="Number of seats"
        />
        <hr />
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium">Transmission</label>
          <select
            {...register('transmission')}
            className="w-full p-3 border-2 border-neutral-300 rounded-md focus:border-primary-500 outline-none"
          >
            <option value="automatic">Automatic</option>
            <option value="manual">Manual</option>
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium">Fuel Type</label>
          <select
            {...register('fuelType')}
            className="w-full p-3 border-2 border-neutral-300 rounded-md focus:border-primary-500 outline-none"
          >
            <option value="petrol">Petrol</option>
            <option value="diesel">Diesel</option>
            <option value="electric">Electric</option>
            <option value="hybrid">Hybrid</option>
          </select>
        </div>
      </div>
    );
  }

  if (step === STEPS.IMAGES) {
    bodyContent = (
      <div className="flex flex-col gap-8">
        <Heading
          title="Add photos of your vehicle"
          subtitle="Show customers what the vehicle looks like!"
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
          title="Describe your vehicle"
          subtitle="Short and sweet works best!"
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
        <Heading title="Set your price" subtitle="How much per day?" />
        <PriceInput
          id="priceLKR"
          label="Price per day"
          currency="LKR"
          disabled={isLoading}
          register={register}
          errors={errors}
          required
        />
        <PriceInput
          id="priceUSD"
          label="Price per day"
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
      isOpen={vehicleModal.isOpen}
      title="List Your Vehicle"
      actionLabel={actionLabel}
      onSubmit={handleSubmit(onSubmit)}
      secondaryActionLabel={secondaryActionLabel}
      secondaryAction={step === STEPS.CATEGORY ? undefined : onBack}
      onClose={vehicleModal.onClose}
      body={bodyContent}
    />
  );
};

export default CreateVehicleModal;
