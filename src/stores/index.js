// Central export point for all stores
import { 
  useCartStore, 
  useCartItems, 
  useCartTotal, 
  useCartItemCount, 
  useCartIsOpen, 
  useCartActions 
} from './cartStore';
import { 
  useProductStore, 
  useProducts, 
  useCategories, 
  useFilters, 
  useFilteredProducts, 
  useLoading, 
  useError, 
  useProductActions, 
  useProductGetters 
} from './productStore';
import {
  useThemeStore,
  useIsDark,
  useThemeActions
} from './themeStore';

// Store utilities
export const useStoreSelectors = () => {
  const cartTotal = useCartTotal();
  const cartItemCount = useCartItemCount();
  const products = useProducts();
  const categories = useCategories();
  const loading = useLoading();
  
  return {
    cartTotal,
    cartItemCount,
    products,
    categories,
    loading
  };
};

// Store initialization
export const initializeStores = () => {
  // Initialize cart store
  const { loadCart } = useCartStore.getState();
  loadCart();
  
  // Initialize theme store
  const { initTheme } = useThemeStore.getState();
  initTheme();
  
  console.log('Stores initialized successfully');
};

// Store reset for development/testing
export const resetAllStores = () => {
  useCartStore.getState().clearCart();
  useProductStore.getState().resetFilters();
  console.log('All stores reset');
};

// Store persistence helpers
export const persistAllStores = () => {
  // Force persistence of cart data
  const cartStore = useCartStore.getState();
  cartStore.saveCart();
  
  console.log('Stores persisted');
};

// Export all as default
export default {
  useCartStore,
  useProductStore,
  useThemeStore,
  useStoreSelectors,
  initializeStores,
  resetAllStores,
  persistAllStores
};