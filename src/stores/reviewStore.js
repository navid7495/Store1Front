import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Review store for managing product reviews
export const useReviewStore = create(
  persist(
    (set, get) => ({
      // State
      reviews: [],
      loading: false,
      error: null,

      // Actions
      setLoading: (loading) => set({ loading }),
      setError: (error) => set({ error }),

      // Add a new review
      addReview: (reviewData) => {
        const { productId, userName, rating, comment, userId } = reviewData;
        
        // Validate input
        if (!productId || !userName || !rating || !comment) {
          set({ error: 'تمام فیلدها الزامی هستند' });
          return false;
        }

        if (rating < 1 || rating > 5) {
          set({ error: 'امتیاز باید بین ۱ تا ۵ باشد' });
          return false;
        }

        const newReview = {
          id: Date.now().toString(),
          productId,
          userName,
          userId: userId || 'anonymous',
          rating,
          comment,
          date: new Date().toISOString(),
          helpful: 0,
          verified: false, // Would be set based on purchase verification
          images: reviewData.images || []
        };

        set((state) => ({
          reviews: [...state.reviews, newReview],
          error: null
        }));

        return true;
      },

      // Get reviews for a specific product
      getProductReviews: (productId) => {
        const { reviews } = get();
        return reviews
          .filter(review => review.productId === productId)
          .sort((a, b) => new Date(b.date) - new Date(a.date));
      },

      // Get review statistics for a product
      getProductReviewStats: (productId) => {
        const productReviews = get().getProductReviews(productId);
        
        if (productReviews.length === 0) {
          return {
            totalReviews: 0,
            averageRating: 0,
            ratingDistribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
            verifiedReviews: 0
          };
        }

        const totalReviews = productReviews.length;
        const sumRatings = productReviews.reduce((sum, review) => sum + review.rating, 0);
        const averageRating = sumRatings / totalReviews;

        const ratingDistribution = productReviews.reduce((dist, review) => {
          dist[review.rating] = (dist[review.rating] || 0) + 1;
          return dist;
        }, { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 });

        const verifiedReviews = productReviews.filter(review => review.verified).length;

        return {
          totalReviews,
          averageRating: Math.round(averageRating * 10) / 10,
          ratingDistribution,
          verifiedReviews
        };
      },

      // Mark review as helpful
      markHelpful: (reviewId) => {
        set((state) => ({
          reviews: state.reviews.map(review =>
            review.id === reviewId
              ? { ...review, helpful: review.helpful + 1 }
              : review
          )
        }));
      },

      // Delete a review (for admin or user who created it)
      deleteReview: (reviewId, userId) => {
        set((state) => ({
          reviews: state.reviews.filter(review => 
            review.id !== reviewId && review.userId !== userId
          )
        }));
      },

      // Update a review
      updateReview: (reviewId, updates, userId) => {
        set((state) => ({
          reviews: state.reviews.map(review =>
            review.id === reviewId && review.userId === userId
              ? { ...review, ...updates, date: new Date().toISOString() }
              : review
          )
        }));
      },

      // Get all reviews (for admin)
      getAllReviews: () => {
        return get().reviews;
      },

      // Get recent reviews
      getRecentReviews: (limit = 10) => {
        const { reviews } = get();
        return reviews
          .sort((a, b) => new Date(b.date) - new Date(a.date))
          .slice(0, limit);
      },

      // Search reviews
      searchReviews: (query) => {
        const { reviews } = get();
        const searchLower = query.toLowerCase();
        
        return reviews.filter(review =>
          review.userName.toLowerCase().includes(searchLower) ||
          review.comment.toLowerCase().includes(searchLower)
        );
      },

      // Get reviews by rating
      getReviewsByRating: (productId, rating) => {
        const productReviews = get().getProductReviews(productId);
        return productReviews.filter(review => review.rating === rating);
      },

      // Check if user has already reviewed a product
      hasUserReviewed: (productId, userId) => {
        const { reviews } = get();
        return reviews.some(review => 
          review.productId === productId && review.userId === userId
        );
      },

      // Get user's reviews
      getUserReviews: (userId) => {
        const { reviews } = get();
        return reviews.filter(review => review.userId === userId);
      },

      // Import reviews from data (for demo)
      importReviews: (reviewsData) => {
        set({ reviews: reviewsData });
      },

      // Clear all reviews (for admin)
      clearAllReviews: () => {
        set({ reviews: [] });
      }
    }),
    {
      name: 'navidstore-reviews',
      partialize: (state) => ({
        reviews: state.reviews
      })
    }
  )
);

// Selectors for better performance
export const useProductReviews = (productId) => 
  useReviewStore((state) => state.getProductReviews(productId));

export const useProductReviewStats = (productId) => 
  useReviewStore((state) => state.getProductReviewStats(productId));

export const useAllReviews = () => useReviewStore((state) => state.reviews);
export const useRecentReviews = (limit) => 
  useReviewStore((state) => state.getRecentReviews(limit));

// Action hooks
export const useReviewActions = () => {
  const store = useReviewStore();
  return {
    addReview: store.addReview,
    markHelpful: store.markHelpful,
    deleteReview: store.deleteReview,
    updateReview: store.updateReview,
    hasUserReviewed: store.hasUserReviewed,
    getUserReviews: store.getUserReviews,
  };
};

export const useReviewGetters = () => {
  const store = useReviewStore();
  return {
    getProductReviews: store.getProductReviews,
    getProductReviewStats: store.getProductReviewStats,
    getAllReviews: store.getAllReviews,
    searchReviews: store.searchReviews,
    getReviewsByRating: store.getReviewsByRating,
  };
};

export default useReviewStore;