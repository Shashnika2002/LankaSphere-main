'use client';

import React from 'react';
import { Review } from '@/app/types';
import StarRating from './StarRating';
import Avatar from '@/app/components/Avatar';
import { formatDate } from '@/lib/utils/dateUtils';

interface ReviewListProps {
  reviews: Review[];
  onLoadMore?: () => void;
  hasMore?: boolean;
}

const ReviewList: React.FC<ReviewListProps> = ({
  reviews,
  onLoadMore,
  hasMore,
}) => {
  if (reviews.length === 0) {
    return (
      <p className="text-gray-500 text-sm italic">
        No reviews yet. Be the first to review!
      </p>
    );
  }

  return (
    <div className="space-y-6">
      {reviews.map((review) => (
        <div key={review.id} className="border-b border-gray-100 pb-5">
          <div className="flex items-start gap-3">
            <Avatar src={review.customerAvatar} />
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-sm">
                  {review.customerName}
                </span>
                <span className="text-xs text-gray-400">
                  {formatDate(review.createdAt)}
                </span>
              </div>
              <StarRating rating={review.rating} size={14} />
              <p className="mt-2 text-gray-700 text-sm">{review.comment}</p>

              {review.sellerReply && (
                <div className="mt-3 ml-4 pl-3 border-l-2 border-primary-200 bg-primary-50/50 p-3 rounded-r">
                  <p className="text-xs font-semibold text-primary-700 mb-1">
                    Seller Reply
                  </p>
                  <p className="text-sm text-gray-600">{review.sellerReply}</p>
                  {review.sellerReplyAt && (
                    <p className="text-xs text-gray-400 mt-1">
                      {formatDate(review.sellerReplyAt)}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      ))}

      {hasMore && onLoadMore && (
        <button
          onClick={onLoadMore}
          className="text-sm text-primary-600 hover:underline"
        >
          Show more reviews
        </button>
      )}
    </div>
  );
};

export default ReviewList;
