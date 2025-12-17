import React from 'react';
import { Star } from 'lucide-react';
import { useProductReviewStats } from '../../stores/reviewStore';

const ReviewSummary = ({ productId, onWriteReview }) => {
  const stats = useProductReviewStats(productId);

  const formatPercentage = (count, total) => {
    if (total === 0) return 0;
    return Math.round((count / total) * 100);
  };

  const getBarWidth = (count, total) => {
    if (total === 0) return 0;
    return (count / total) * 100;
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Overall Rating */}
        <div className="text-center">
          <div className="text-4xl font-bold text-gray-900 mb-2">
            {stats.averageRating}
          </div>
          <div className="flex items-center justify-center mb-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={20}
                className={
                  i < Math.floor(stats.averageRating)
                    ? 'text-yellow-400 fill-current'
                    : 'text-gray-300'
                }
              />
            ))}
          </div>
          <p className="text-gray-600 text-sm">
            بر اساس {stats.totalReviews} نظر
          </p>
          {stats.verifiedReviews > 0 && (
            <p className="text-green-600 text-xs mt-1">
              {stats.verifiedReviews} نظر تأیید شده
            </p>
          )}
        </div>

        {/* Rating Distribution */}
        <div className="space-y-2">
          {[5, 4, 3, 2, 1].map((rating) => (
            <div key={rating} className="flex items-center space-x-3">
              <div className="flex items-center space-x-1 w-12">
                <span className="text-sm text-gray-600">{rating}</span>
                <Star size={14} className="text-yellow-400 fill-current" />
              </div>
              <div className="flex-1 bg-gray-200 rounded-full h-2">
                <div
                  className="bg-yellow-400 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${getBarWidth(stats.ratingDistribution[rating], stats.totalReviews)}%` }}
                />
              </div>
              <span className="text-sm text-gray-600 w-8">
                {stats.ratingDistribution[rating]}
              </span>
              <span className="text-sm text-gray-500 w-12">
                ({formatPercentage(stats.ratingDistribution[rating], stats.totalReviews)}%)
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
          <button
            onClick={onWriteReview}
            className="flex-1 bg-primary-600 hover:bg-primary-700 text-white py-3 px-6 rounded-lg font-semibold transition-colors"
          >
            نوشتن نظر
          </button>
          <button className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 px-6 rounded-lg font-semibold transition-colors">
            مشاهده همه نظرات
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReviewSummary;