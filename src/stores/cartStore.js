import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Cart store using Zustand for state management
export const useCartStore = create(
  persist(
    (set, get) => ({
      // Initial state
      items: [],
      totalItems: 0,
      totalPrice: 0,
      subtotal: 0,
      tax: 0,
      taxRate: 0.09, // 9% VAT
      shippingCost: 0,
      finalTotal: 0,
      isOpen: false,
      freeShippingThreshold: 500000, // Free shipping over 500,000 Toman

      // Actions
      addItem: (product, options = {}) => {
        const { 
          quantity = 1, 
          selectedColor = product.colors?.[0] || '', 
          selectedSize = '' 
        } = options;
        
        // Validate product
        if (!product || !product.id) {
          console.error('Invalid product:', product);
          return;
        }

        set((state) => {
          // Find existing item with same product, color, and size
          const existingItemIndex = state.items.findIndex(
            (item) => 
              item.productId === product.id && 
              item.selectedColor === selectedColor &&
              item.selectedSize === selectedSize
          );

          let newItems;
          
          if (existingItemIndex >= 0) {
            // Update existing item quantity
            newItems = [...state.items];
            const existingItem = newItems[existingItemIndex];
            const newQuantity = existingItem.quantity + quantity;
            
            // Don't exceed stock
            if (newQuantity <= product.stock) {
              newItems[existingItemIndex] = {
                ...existingItem,
                quantity: newQuantity,
                price: product.price // Update price in case it changed
              };
            } else {
              // If exceeding stock, set to max available
              newItems[existingItemIndex] = {
                ...existingItem,
                quantity: product.stock,
                price: product.price
              };
            }
          } else {
            // Add new item
            const newItem = {
              productId: product.id,
              quantity: Math.min(quantity, product.stock),
              selectedColor,
              selectedSize,
              price: product.price,
              addedAt: new Date().toISOString(),
              product: {
                ...product,
                images: product.images || [product.image]
              }
            };
            newItems = [...state.items, newItem];
          }

          // Calculate totals
          const subtotal = newItems.reduce((sum, item) => sum + (item.quantity * item.price), 0);
          const tax = subtotal * get().taxRate;
          const shippingCost = subtotal >= get().freeShippingThreshold ? 0 : 50000;
          const finalTotal = subtotal + tax + shippingCost;
          const totalItems = newItems.reduce((sum, item) => sum + item.quantity, 0);

          return {
            items: newItems,
            subtotal,
            tax,
            shippingCost,
            finalTotal,
            totalItems,
            totalPrice: subtotal, // Keep totalPrice for backward compatibility
          };
        });
      },

      removeItem: (productId, selectedColor = '', selectedSize = '') => {
        set((state) => {
          const newItems = state.items.filter(
            (item) => 
              !(item.productId === productId && 
                item.selectedColor === selectedColor && 
                item.selectedSize === selectedSize)
          );
          
          // Recalculate totals
          const subtotal = newItems.reduce((sum, item) => sum + (item.quantity * item.price), 0);
          const tax = subtotal * get().taxRate;
          const shippingCost = subtotal >= get().freeShippingThreshold ? 0 : 50000;
          const finalTotal = subtotal + tax + shippingCost;
          const totalItems = newItems.reduce((sum, item) => sum + item.quantity, 0);

          return {
            items: newItems,
            subtotal,
            tax,
            shippingCost,
            finalTotal,
            totalItems,
            totalPrice: subtotal,
          };
        });
      },

      updateQuantity: (productId, quantity, selectedColor = '', selectedSize = '') => {
        if (quantity <= 0) {
          get().removeItem(productId, selectedColor, selectedSize);
          return;
        }

        set((state) => {
          const newItems = state.items.map((item) => {
            if (
              item.productId === productId && 
              item.selectedColor === selectedColor && 
              item.selectedSize === selectedSize
            ) {
              // Ensure quantity doesn't exceed stock
              const maxQuantity = item.product?.stock || quantity;
              return {
                ...item,
                quantity: Math.min(quantity, maxQuantity)
              };
            }
            return item;
          });
          
          // Recalculate totals
          const subtotal = newItems.reduce((sum, item) => sum + (item.quantity * item.price), 0);
          const tax = subtotal * get().taxRate;
          const shippingCost = subtotal >= get().freeShippingThreshold ? 0 : 50000;
          const finalTotal = subtotal + tax + shippingCost;
          const totalItems = newItems.reduce((sum, item) => sum + item.quantity, 0);

          return {
            items: newItems,
            subtotal,
            tax,
            shippingCost,
            finalTotal,
            totalItems,
            totalPrice: subtotal,
          };
        });
      },

      clearCart: () => {
        set({
          items: [],
          totalItems: 0,
          totalPrice: 0,
          subtotal: 0,
          tax: 0,
          shippingCost: 0,
          finalTotal: 0,
        });
      },

      toggleCart: () => {
        set((state) => ({
          isOpen: !state.isOpen
        }));
      },

      openCart: () => {
        set({ isOpen: true });
      },

      closeCart: () => {
        set({ isOpen: false });
      },

      // Computed getters
      getTotalPrice: () => {
        return get().subtotal;
      },

      getTotalItems: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      },

      getItemCount: (productId, selectedColor = '', selectedSize = '') => {
        const item = get().items.find(
          (item) => 
            item.productId === productId && 
            item.selectedColor === selectedColor && 
            item.selectedSize === selectedSize
        );
        return item ? item.quantity : 0;
      },

      isItemInCart: (productId, selectedColor = '', selectedSize = '') => {
        return get().items.some(
          (item) => 
            item.productId === productId && 
            item.selectedColor === selectedColor && 
            item.selectedSize === selectedSize
        );
      },

      // Enhanced utility functions
      getCartSummary: () => {
        const { items, totalItems, subtotal, tax, shippingCost, finalTotal } = get();
        return {
          items,
          totalItems,
          subtotal,
          tax,
          shippingCost,
          finalTotal,
          itemCount: items.length,
          taxRate: get().taxRate,
          freeShippingThreshold: get().freeShippingThreshold,
          isEligibleForFreeShipping: subtotal >= get().freeShippingThreshold
        };
      },

      validateCart: () => {
        const { items } = get();
        return items.every(item => 
          item.productId && 
          item.quantity > 0 && 
          item.price > 0 && 
          item.product &&
          item.quantity <= item.product.stock
        );
      },

      getCartValidation: () => {
        const { items } = get();
        const issues = [];
        
        items.forEach(item => {
          if (!item.productId) {
            issues.push('محصول نامعتبر');
          }
          if (item.quantity <= 0) {
            issues.push('تعداد نامعتبر');
          }
          if (item.price <= 0) {
            issues.push('قیمت نامعتبر');
          }
          if (!item.product) {
            issues.push('اطلاعات محصول ناقص');
          }
          if (item.quantity > item.product?.stock) {
            issues.push(`تعداد ${item.product.name} بیش از موجودی است`);
          }
        });

        return {
          isValid: issues.length === 0,
          issues
        };
      },

      // Cart persistence helpers
      saveCart: () => {
        const state = get();
        localStorage.setItem('navidstore-cart', JSON.stringify({
          items: state.items,
          totalItems: state.totalItems,
          totalPrice: state.totalPrice,
          subtotal: state.subtotal,
          tax: state.tax,
          shippingCost: state.shippingCost,
          finalTotal: state.finalTotal,
          savedAt: new Date().toISOString()
        }));
      },

      loadCart: () => {
        try {
          const savedCart = localStorage.getItem('navidstore-cart');
          if (savedCart) {
            const parsedCart = JSON.parse(savedCart);
            set({
              items: parsedCart.items || [],
              totalItems: parsedCart.totalItems || 0,
              totalPrice: parsedCart.totalPrice || 0,
              subtotal: parsedCart.subtotal || 0,
              tax: parsedCart.tax || 0,
              shippingCost: parsedCart.shippingCost || 0,
              finalTotal: parsedCart.finalTotal || 0,
            });
            return true;
          }
        } catch (error) {
          console.error('Error loading cart from localStorage:', error);
        }
        return false;
      },

      exportCart: () => {
        const { items, totalItems, subtotal, tax, shippingCost, finalTotal } = get();
        return {
          items,
          totalItems,
          subtotal,
          tax,
          shippingCost,
          finalTotal,
          exportedAt: new Date().toISOString(),
          version: '2.0'
        };
      },

      importCart: (cartData) => {
        try {
          if (cartData && Array.isArray(cartData.items)) {
            const subtotal = cartData.items.reduce((sum, item) => sum + (item.quantity * item.price), 0);
            const tax = subtotal * get().taxRate;
            const shippingCost = subtotal >= get().freeShippingThreshold ? 0 : 50000;
            const finalTotal = subtotal + tax + shippingCost;
            
            set({
              items: cartData.items,
              totalItems: cartData.totalItems || cartData.items.reduce((sum, item) => sum + item.quantity, 0),
              totalPrice: cartData.totalPrice || subtotal,
              subtotal: cartData.subtotal || subtotal,
              tax: cartData.tax || tax,
              shippingCost: cartData.shippingCost || shippingCost,
              finalTotal: cartData.finalTotal || finalTotal,
            });
            return true;
          }
        } catch (error) {
          console.error('Error importing cart:', error);
        }
        return false;
      },

      // Price formatting utility
      formatPrice: (price) => {
        return new Intl.NumberFormat('fa-IR').format(price) + ' تومان';
      },

      // Cart statistics
      getCartStats: () => {
        const { items } = get();
        const uniqueProducts = new Set(items.map(item => item.productId)).size;
        const averageItemPrice = items.length > 0 ? 
          items.reduce((sum, item) => sum + item.price, 0) / items.length : 0;
        
        return {
          totalItems: items.length,
          uniqueProducts,
          averageItemPrice,
          mostExpensiveItem: items.length > 0 ? Math.max(...items.map(item => item.price)) : 0,
          cheapestItem: items.length > 0 ? Math.min(...items.map(item => item.price)) : 0
        };
      }
    }),
    {
      name: 'navidstore-cart', // localStorage key
      partialize: (state) => ({ 
        items: state.items,
        totalItems: state.totalItems,
        totalPrice: state.totalPrice,
        subtotal: state.subtotal,
        tax: state.tax,
        shippingCost: state.shippingCost,
        finalTotal: state.finalTotal,
      }),
      // Custom serializer for better localStorage handling
      serialize: (state) => JSON.stringify(state, (key, value) => {
        // Don't persist functions
        if (typeof value === 'function') {
          return undefined;
        }
        return value;
      }),
      // Custom deserializer
      onRehydrateStorage: () => (state, error) => {
        if (error) {
          console.log('Error rehydrating cart:', error);
        } else {
          console.log('Cart rehydrated successfully');
          // Recalculate totals after rehydration
          if (state && state.items) {
            const subtotal = state.items.reduce((sum, item) => sum + (item.quantity * item.price), 0);
            const tax = subtotal * 0.09;
            const shippingCost = subtotal >= 500000 ? 0 : 50000;
            const finalTotal = subtotal + tax + shippingCost;
            
            // Update state with recalculated values
            useCartStore.setState({
              subtotal,
              tax,
              shippingCost,
              finalTotal,
              totalPrice: subtotal,
              totalItems: state.items.reduce((sum, item) => sum + item.quantity, 0)
            });
          }
        }
      },
    }
  )
);

// Selectors for better performance
export const useCartItems = () => useCartStore((state) => state.items);
export const useCartTotal = () => useCartStore((state) => state.totalPrice);
export const useCartSubtotal = () => useCartStore((state) => state.subtotal);
export const useCartTax = () => useCartStore((state) => state.tax);
export const useCartShipping = () => useCartStore((state) => state.shippingCost);
export const useCartFinalTotal = () => useCartStore((state) => state.finalTotal);
export const useCartItemCount = () => useCartStore((state) => state.totalItems);
export const useCartIsOpen = () => useCartStore((state) => state.isOpen);

// Action hooks
export const useCartActions = () => {
  const store = useCartStore();
  return {
    addItem: store.addItem,
    removeItem: store.removeItem,
    updateQuantity: store.updateQuantity,
    clearCart: store.clearCart,
    toggleCart: store.toggleCart,
    openCart: store.openCart,
    closeCart: store.closeCart,
    saveCart: store.saveCart,
    loadCart: store.loadCart,
    validateCart: store.validateCart,
    getCartValidation: store.getCartValidation,
  };
};

// Getter hooks
export const useCartGetters = () => {
  const store = useCartStore();
  return {
    getTotalPrice: store.getTotalPrice,
    getTotalItems: store.getTotalItems,
    getItemCount: store.getItemCount,
    isItemInCart: store.isItemInCart,
    getCartSummary: store.getCartSummary,
    getCartStats: store.getCartStats,
    formatPrice: store.formatPrice,
  };
};

export default useCartStore;