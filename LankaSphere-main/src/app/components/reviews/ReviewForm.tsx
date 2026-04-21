'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';

import StarRating from './StarRating';
import Button from '@/app/components/Button';
import { submitReview } from '@/lib/services/reviewService';
import { ListingType } from '@/app/types';
import { useAuth } from '@/app/providers/AuthProvider';

interface ReviewFormProps {
  bookingId: string;
  listingId: string;
  listingType: ListingType;
  sellerId: string;
  onSuccess?: () => void;
}

const ReviewForm: React.FC<ReviewFormProps> = ({
  bookingId,
  listingId,
  listingType,
  sellerId,
  onSuccess,
}) => {
  const { user } = useAuth();
  const [rating, setRating] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<{ comment: string }>();

  const onSubmit = async (data: { comment: string }) => {
    if (!user) return;
    if (rating === 0) {
      toast.error('Please select a rating');
      return;
    }

    setIsLoading(true);
    try {
      await submitReview({
        bookingId,
        listingId,
        listingType,
        customerId: user.id,
        customerName: user.name,
        customerAvatar: user.avatarUrl,
        sellerId,
        rating,
        comment: data.comment,
      });
      toast.success('Review submitted!');
      reset();
      setRating(0);
      onSuccess?.();
    } catch (error: any) {
      toast.error(error.message || 'Failed to submit review');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="border rounded-lg p-4 bg-gray-50">
      <h4 className="font-semibold mb-3">Write a Review</h4>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <div>
          <label className="text-sm text-gray-600 block mb-1">Rating</label>
          <StarRating
            rating={rating}
            interactive
            onChange={setRating}
            size={24}
          />
        </div>
        <div>
          <textarea
            {...register('comment', {
              required: 'Please write a comment',
              minLength: { value: 5, message: 'At least 5 characters' },
            })}
            placeholder="Share your experience..."
            rows={3}
            className="w-full border rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          />
          {errors.comment && (
            <p className="text-red-500 text-xs mt-1">
              {errors.comment.message}
            </p>
          )}
        </div>
        <Button label="Submit Review" disabled={isLoading} small />
      </form>
    </div>
  );
};

export default ReviewForm;
