import React, { useState, useMemo } from 'react';
import { useProductReviews, useReviewActions } from '../../stores/reviewStore';
import ReviewItem from './ReviewItem';

const ReviewList = ({ productId }) => {
  const reviews = useProductReviews(productId);
  const { markHelpful } = useReviewActions();
  const [sortBy, setSortBy] = useState('newest');
  const [filterRating, setFilterRating] = useState(0);

  // Sort reviews
  const sortedReviews = useMemo(() => {
    let filtered = [...reviews];
    
    // Filter by rating
    if (filterRating > 0) {
      filtered = filtered.filter(review => review.rating === filterRating);
    }
    
    // Sort reviews
    switch (sortBy) {
      case 'oldest':
        return filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
      case 'highest':
        return filtered.sort((a, b) => b.rating - a.rating);
      case 'lowest':
        return filtered.sort((a, b) => a.rating - b.rating);
      case 'helpful':
        return filtered.sort((a, b) => b.helpful - a.helpful);
      case 'newest':
      default:
        return filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
    }
  }, [reviews, sortBy, filterRating]);

  const handleHelpful = (reviewId) => {
    markHelpful(reviewId);
  };

  if (reviews.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 mb-4">
          <svg className="mx-auto h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-3.582 8-8 8a8.955 8.955 0 01-4.126-.98L3 20l1.98-5.874A8.955 8.955 0 013 12c0-4.418 3.582-8 8-8s8 3.582 8 8z" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">هنوز نظری ثبت نشده</h3>
        <p className="text-gray-600">اولین نفری باشید که نظر خود را درباره این محصول می‌نویسد.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Reviews Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <h3 className="text-lg font-semibold text-gray-900">
          نظرات کاربران ({reviews.length})
        </h3>
        
        {/* Filter and Sort Controls */}
        <div className="flex items-center space-x-4">
          {/* Rating Filter */}
          <div className="flex items-center space-x-2">
            <label className="text-sm text-gray-600">امتیاز:</label>
            <select
              value={filterRating}
              onChange={(e) => setFilterRating(Number(e.target.value))}
              className="text-sm border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value={0}>همه</option>
              <option value={5}>۵ ستاره</option>
              <option value={4}>۴ ستاره</option>
              <option value={3}>۳ ستاره</option>
              <option value={2}>۲ ستاره</option>
              <option value={1}>۱ ستاره</option>
            </select>
          </div>
          
          {/* Sort */}
          <div className="flex items-center space-x-2">
            <label className="text-sm text-gray-600">مرتب‌سازی:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-sm border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="newest">جدیدترین</option>
              <option value="oldest">قدیمی‌ترین</option>
              <option value="highest">بیشترین امتیاز</option>
              <option value="lowest">کمترین امتیاز</option>
              <option value="helpful">مفیدترین</option>
            </select>
          </div>
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-6">
        {sortedReviews.map((review) => (
          <ReviewItem
            key={review.id}
            review={review}
            onHelpful={handleHelpful}
          />
        ))}
      </div>

      {/* Load More Button (for future pagination) */}
      {sortedReviews.length < reviews.length && (
        <div className="text-center pt-6">
          <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-2 rounded-md font-semibold transition-colors">
            بارگذاری نظرات بیشتر
          </button>
        </div>
      )}
    </div>
  );
};

export default ReviewList;