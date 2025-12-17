import { create } from 'zustand';
import { products } from '../data/products';
import { categories } from '../data/categories';

// Product store for managing product data and filtering
export const useProductStore = create((set, get) => ({
  // State
  products: products,
  categories: categories,
  filters: {
    category: null,
    priceRange: [0, Infinity],
    brand: null,
    inStock: true,
    search: '',
    rating: 0,
    discount: false
  },
  sortBy: 'featured',
  loading: false,
  error: null,

  // Actions
  setProducts: (products) => set({ products }),
  setCategories: (categories) => set({ categories }),
  
  updateFilters: (newFilters) => set((state) => ({
    filters: { ...state.filters, ...newFilters }
  })),
  
  resetFilters: () => set({ 
    filters: {
      category: null,
      priceRange: [0, Infinity],
      brand: null,
      inStock: true,
      search: '',
      rating: 0,
      discount: false
    }
  }),

  setSortBy: (sortBy) => set({ sortBy }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),

  // Computed getters
  getFilteredProducts: () => {
    const { products, filters, sortBy } = get();
    
    let filtered = [...products];

    // Apply filters
    if (filters.category) {
      filtered = filtered.filter(product => product.category === filters.category);
    }
    
    if (filters.brand) {
      filtered = filtered.filter(product => product.brand === filters.brand);
    }
    
    if (filters.inStock) {
      filtered = filtered.filter(product => product.stock > 0);
    }
    
    if (filters.rating > 0) {
      filtered = filtered.filter(product => product.rating >= filters.rating);
    }
    
    if (filters.discount) {
      filtered = filtered.filter(product => product.discount > 0);
    }
    
    // Price range filter
    filtered = filtered.filter(product => 
      product.price >= filters.priceRange[0] && 
      product.price <= filters.priceRange[1]
    );
    
    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchLower) ||
        product.nameEn.toLowerCase().includes(searchLower) ||
        product.brand.toLowerCase().includes(searchLower) ||
        product.description.toLowerCase().includes(searchLower)
      );
    }
    
    // Apply sorting
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      case 'featured':
      default:
        filtered.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
        break;
    }
    
    return filtered;
  },

  getProductById: (id) => {
    const { products } = get();
    return products.find((product) => product.id === id);
  },

  getProductsByCategory: (categorySlug) => {
    const { products } = get();
    return products.filter((product) => product.category === categorySlug);
  },

  getProductsByBrand: (brand) => {
    const { products } = get();
    return products.filter((product) => product.brand === brand);
  },

  searchProducts: (query) => {
    const { products } = get();
    const searchLower = query.toLowerCase();
    
    return products.filter((product) =>
      product.name.toLowerCase().includes(searchLower) ||
      product.nameEn.toLowerCase().includes(searchLower) ||
      product.brand.toLowerCase().includes(searchLower) ||
      product.description.toLowerCase().includes(searchLower)
    );
  },

  getFeaturedProducts: () => {
    const { products } = get();
    return products.filter(product => product.isFeatured);
  },

  getNewProducts: () => {
    const { products } = get();
    return products.filter(product => product.isNew);
  },

  getDiscountedProducts: () => {
    const { products } = get();
    return products.filter(product => product.discount > 0);
  },

  getRelatedProducts: (productId, limit = 4) => {
    const product = get().getProductById(productId);
    if (!product) return [];
    
    const related = get().getProductsByCategory(product.category)
      .filter(p => p.id !== productId)
      .slice(0, limit);
    
    return related;
  },

  getProductsByPriceRange: (minPrice, maxPrice) => {
    const { products } = get();
    return products.filter(product => 
      product.price >= minPrice && product.price <= maxPrice
    );
  },

  getCategoryBySlug: (slug) => {
    const { categories } = get();
    return categories.find(category => category.slug === slug);
  },

  // Filter helpers
  getAvailableBrands: () => {
    const { products } = get();
    const brands = [...new Set(products.map(product => product.brand))];
    return brands.sort();
  },

  getPriceRange: () => {
    const { products } = get();
    if (products.length === 0) return [0, 0];
    
    const prices = products.map(product => product.price);
    return [Math.min(...prices), Math.max(...prices)];
  },

  getFilterStats: () => {
    const { products } = get();
    const filtered = get().getFilteredProducts();
    
    return {
      total: products.length,
      filtered: filtered.length,
      availableBrands: get().getAvailableBrands(),
      priceRange: get().getPriceRange(),
      categories: get().categories
    };
  },

  // Utility functions
  formatPrice: (price) => {
    return new Intl.NumberFormat('fa-IR').format(price) + ' تومان';
  },

  calculateDiscountPercent: (originalPrice, currentPrice) => {
    if (!originalPrice || originalPrice <= currentPrice) return 0;
    return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
  },

  isProductAvailable: (product) => {
    return product && product.stock > 0;
  },

  // Data loading
  loadProducts: async () => {
    set({ loading: true, error: null });
    try {
      set({ 
        products: products,
        loading: false 
      });
    } catch (error) {
      set({ 
        error: error.message,
        loading: false 
      });
    }
  },

  loadCategories: async () => {
    set({ loading: true, error: null });
    try {
      set({ 
        categories: categories,
        loading: false 
      });
    } catch (error) {
      set({ 
        error: error.message,
        loading: false 
      });
    }
  },

  // Advanced filtering
  applyAdvancedFilters: (filterOptions) => {
    const { 
      category,
      brands,
      priceRange,
      inStock,
      rating,
      discount,
      colors,
      sizes,
      tags
    } = filterOptions;

    set((state) => {
      let filtered = [...state.products];

      if (category) {
        filtered = filtered.filter(p => p.category === category);
      }

      if (brands && brands.length > 0) {
        filtered = filtered.filter(p => brands.includes(p.brand));
      }

      if (priceRange) {
        filtered = filtered.filter(p => 
          p.price >= priceRange[0] && p.price <= priceRange[1]
        );
      }

      if (inStock) {
        filtered = filtered.filter(p => p.stock > 0);
      }

      if (rating > 0) {
        filtered = filtered.filter(p => p.rating >= rating);
      }

      if (discount) {
        filtered = filtered.filter(p => p.discount > 0);
      }

      if (colors && colors.length > 0) {
        filtered = filtered.filter(p => 
          p.colors && p.colors.some(c => colors.includes(c))
        );
      }

      if (sizes && sizes.length > 0) {
        filtered = filtered.filter(p => 
          p.sizes && p.sizes.some(s => sizes.includes(s))
        );
      }

      if (tags && tags.length > 0) {
        filtered = filtered.filter(p => 
          p.tags && p.tags.some(t => tags.includes(t))
        );
      }

      return { products: filtered };
    });
  }
}));

// Selectors for better performance
export const useProducts = () => useProductStore((state) => state.products);
export const useCategories = () => useProductStore((state) => state.categories);
export const useFilters = () => useProductStore((state) => state.filters);
export const useFilteredProducts = () => useProductStore((state) => state.getFilteredProducts());
export const useLoading = () => useProductStore((state) => state.loading);
export const useError = () => useProductStore((state) => state.error);

// Action hooks
export const useProductActions = () => {
  const store = useProductStore();
  return {
    setProducts: store.setProducts,
    setCategories: store.setCategories,
    updateFilters: store.updateFilters,
    resetFilters: store.resetFilters,
    setSortBy: store.setSortBy,
    loadProducts: store.loadProducts,
    loadCategories: store.loadCategories,
    applyAdvancedFilters: store.applyAdvancedFilters,
  };
};

export const useProductGetters = () => {
  const store = useProductStore();
  return {
    getProductById: store.getProductById,
    getProductsByCategory: store.getProductsByCategory,
    searchProducts: store.searchProducts,
    getFeaturedProducts: store.getFeaturedProducts,
    getRelatedProducts: store.getRelatedProducts,
    getCategoryBySlug: store.getCategoryBySlug,
    formatPrice: store.formatPrice,
    getFilterStats: store.getFilterStats,
  };
};

export default useProductStore;