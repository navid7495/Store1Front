import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Wishlist store for managing user wishlist
export const useWishlistStore = create(
  persist(
    (set, get) => ({
      // State
      items: [],
      loading: false,
      error: null,

      // Actions
      setLoading: (loading) => set({ loading }),
      setError: (error) => set({ error }),

      // Add item to wishlist
      addItem: (product) => {
        const { items } = get();
        
        // Check if item already exists
        const existingItem = items.find(item => item.id === product.id);
        
        if (existingItem) {
          set({ error: 'این محصول قبلاً به علاقه‌مندی‌ها اضافه شده است' });
          return false;
        }

        const wishlistItem = {
          id: product.id,
          name: product.name,
          price: product.price,
          originalPrice: product.originalPrice,
          discount: product.discount,
          image: product.image,
          brand: product.brand,
          category: product.category,
          rating: product.rating,
          reviewsCount: product.reviewsCount,
          addedAt: new Date().toISOString()
        };

        set({
          items: [...items, wishlistItem],
          error: null
        });

        return true;
      },

      // Remove item from wishlist
      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter(item => item.id !== productId),
          error: null
        }));
      },

      // Clear all wishlist
      clearWishlist: () => {
        set({ items: [], error: null });
      },

      // Check if item is in wishlist
      isInWishlist: (productId) => {
        const { items } = get();
        return items.some(item => item.id === productId);
      },

      // Get wishlist items
      getWishlistItems: () => {
        return get().items;
      },

      // Get wishlist count
      getWishlistCount: () => {
        return get().items.length;
      },

      // Toggle item in wishlist
      toggleItem: (product) => {
        const { isInWishlist, addItem, removeItem } = get();
        
        if (isInWishlist(product.id)) {
          removeItem(product.id action);
          return {: 'removed', success: true };
        } else {
          const success = addItem(product);
          return { action: success ? 'added' : 'error', success };
        }
      },

      // Move item to cart
      moveToCart: (productId, addToCartFunction) => {
        const { items, removeItem } = get();
        const item = items.find(item => item.id === productId);
        
        if (item && addToCartFunction) {
          addToCartFunction(item);
          removeItem(productId);
          return true;
        }
        
        return false;
      },

      // Get wishlist statistics
      getWishlistStats: () => {
        const { items } = get();
        const totalValue = items.reduce((sum, item) => sum + item.price, 0);
        const averagePrice = items.length > 0 ? totalValue / items.length : 0;
        const discountedItems = items.filter(item => item.discount > 0).length;
        
        return {
          totalItems: items.length,
          totalValue,
          averagePrice,
          discountedItems,
          categories: [...new Set(items.map(item => item.category))],
          brands: [...new Set(items.map(item => item.brand))]
        };
      },

      // Export wishlist
      exportWishlist: () => {
        const { items } = get();
        return {
          items,
          exportedAt: new Date().toISOString(),
          version: '1.0'
        };
      },

      // Import wishlist
      importWishlist: (wishlistData) => {
        try {
          if (wishlistData && Array.isArray(wishlistData.items)) {
            set({
              items: wishlistData.items,
              error: null
            });
            return true;
          }
        } catch (error) {
          set({ error: 'خطا در وارد کردن علاقه‌مندی‌ها' });
        }
        return false;
      },

      // Clear error
      clearError: () => set({ error: null })
    }),
    {
      name: 'navidstore-wishlist',
      partialize: (state) => ({
        items: state.items
      })
    }
  )
);

// Selectors for better performance
export const useWishlistItems = () => useWishlistStore((state) => state.items);
export const useWishlistCount = () => useWishlistStore((state) => state.items.length);
export const useWishlistLoading = () => useWishlistStore((state) => state.loading);
export const useWishlistError = () => useWishlistStore((state) => state.error);

// Action hooks
export const useWishlistActions = () => {
  const store = useWishlistStore();
  return {
    addItem: store.addItem,
    removeItem: store.removeItem,
    clearWishlist: store.clearWishlist,
    toggleItem: store.toggleItem,
    moveToCart: store.moveToCart,
    isInWishlist: store.isInWishlist,
    getWishlistStats: store.getWishlistStats,
    exportWishlist: store.exportWishlist,
    importWishlist: store.importWishlist,
    clearError: store.clearError,
  };
};

export const useWishlistGetters = () => {
  const store = useWishlistStore();
  return {
    getWishlistItems: store.getWishlistItems,
    getWishlistCount: store.getWishlistCount,
    isInWishlist: store.isInWishlist,
    getWishlistStats: store.getWishlistStats,
  };
};

export default useWishlistStore;