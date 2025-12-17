import React from 'react';
import { Star, ThumbsUp, User } from 'lucide-react';

const ReviewItem = ({ review, onHelpful }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const persianMonths = [
      'فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور',
      'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'
    ];
    
    return `${date.getDate()} ${persianMonths[date.getMonth()]} ${date.getFullYear()}`;
  };

  return (
    <div className="border-b border-gray-200 pb-6 last:border-b-0">
      <div className="flex items-start space-x-4">
        {/* User Avatar */}
        <div className="flex-shrink-0">
          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-gray-500" />
          </div>
        </div>

        <div className="flex-1 min-w-0">
          {/* Review Header */}
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-3">
              <h4 className="font-medium text-gray-900">{review.userName}</h4>
              {review.verified && (
                <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium">
                  تأیید شده
                </span>
              )}
            </div>
            <span className="text-sm text-gray-500">{formatDate(review.date)}</span>
          </div>

          {/* Rating */}
          <div className="flex items-center mb-3">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  className={
                    i < review.rating
                      ? 'text-yellow-400 fill-current'
                      : 'text-gray-300'
                  }
                />
              ))}
            </div>
            <span className="mr-2 text-sm text-gray-600">
              {review.rating}/5
            </span>
          </div>

          {/* Review Comment */}
          <p className="text-gray-700 leading-relaxed mb-4">{review.comment}</p>

          {/* Review Images */}
          {review.images && review.images.length > 0 && (
            <div className="flex space-x-2 mb-4">
              {review.images.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`Review ${index + 1}`}
                  className="w-16 h-16 object-cover rounded-lg border border-gray-200"
                />
              ))}
            </div>
          )}

          {/* Review Actions */}
          <div className="flex items-center space-x-4">
            <button
              onClick={() => onHelpful(review.id)}
              className="flex items-center space-x-1 text-sm text-gray-500 hover:text-gray-700 transition-colors"
            >
              <ThumbsUp size={14} />
              <span>مفید ({review.helpful})</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewItem;