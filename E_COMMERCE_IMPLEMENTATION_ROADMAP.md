# NavidStore E-commerce Implementation Roadmap

## Phase 1: Foundation Setup (Days 1-2)

### 1.1 Install Required Dependencies
```bash
cd navidstore-landing
npm install zustand react-router-dom @types/react-router-dom
npm install -D @types/react @types/react-dom
```

### 1.2 Setup Project Structure
```bash
# Create new directories
mkdir -p src/stores
mkdir -p src/pages
mkdir -p src/components/Cart
mkdir -p src/components/Product
mkdir -p src/components/Checkout
mkdir -p src/components/Search
mkdir -p src/components/Common
mkdir -p src/hooks
mkdir -p src/utils
mkdir -p src/types
```

### 1.3 Update package.json Scripts
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "lint": "eslint .",
    "type-check": "tsc --noEmit",
    "test": "vitest",
    "test:ui": "vitest --ui"
  }
}
```

### 1.4 Create Type Definitions
```typescript
// src/types/index.ts
export interface Product {
  id: number;
  name: string;
  nameEn: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  category: string;
  categoryId: number;
  image: string;
  images?: string[];
  rating: number;
  reviewsCount: number;
  isNew: boolean;
  isFeatured: boolean;
  brand: string;
  colors: string[];
  sizes?: string[];
  stock: number;
  sku: string;
  description: string;
  specifications?: Record<string, string>;
  tags?: string[];
  seo?: {
    title: string;
    description: string;
  };
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  icon: string;
  productCount: number;
  description: string;
  image: string;
}

export interface CartItem {
  productId: number;
  quantity: number;
  selectedColor: string;
  selectedSize?: string;
  price: number; // Price at time of adding
  addedAt: string;
  product: Product;
}

export interface CartStore {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  addItem: (product: Product, options?: AddToCartOptions) => void;
  removeItem: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
}

export interface AddToCartOptions {
  quantity?: number;
  selectedColor?: string;
  selectedSize?: string;
}

export interface OrderData {
  items: CartItem[];
  shippingInfo: ShippingInfo;
  paymentInfo: PaymentInfo;
  total: number;
  subtotal: number;
  shipping: number;
  tax: number;
}

export interface ShippingInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface PaymentInfo {
  method: 'credit_card' | 'debit_card' | 'paypal' | 'cash_on_delivery';
  cardNumber?: string;
  expiryDate?: string;
  cvv?: string;
  cardholderName?: string;
}
```

## Phase 2: State Management Implementation (Days 2-3)

### 2.1 Create Cart Store
```typescript
// src/stores/cartStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartStore, CartItem, Product, AddToCartOptions } from '../types';

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      totalItems: 0,
      totalPrice: 0,

      addItem: (product: Product, options: AddToCartOptions = {}) => {
        const { quantity = 1, selectedColor = product.colors[0], selectedSize } = options;
        
        set((state) => {
          const existingItemIndex = state.items.findIndex(
            (item) => 
              item.productId === product.id && 
              item.selectedColor === selectedColor &&
              item.selectedSize === selectedSize
          );

          let newItems: CartItem[];
          
          if (existingItemIndex >= 0) {
            // Update existing item quantity
            newItems = [...state.items];
            newItems[existingItemIndex].quantity += quantity;
          } else {
            // Add new item
            const newItem: CartItem = {
              productId: product.id,
              quantity,
              selectedColor,
              selectedSize,
              price: product.price,
              addedAt: new Date().toISOString(),
              product,
            };
            newItems = [...state.items, newItem];
          }

          return {
            items: newItems,
            totalItems: newItems.reduce((sum, item) => sum + item.quantity, 0),
            totalPrice: newItems.reduce((sum, item) => sum + (item.quantity * item.price), 0),
          };
        });
      },

      removeItem: (productId: number) => {
        set((state) => {
          const newItems = state.items.filter((item) => item.productId !== productId);
          return {
            items: newItems,
            totalItems: newItems.reduce((sum, item) => sum + item.quantity, 0),
            totalPrice: newItems.reduce((sum, item) => sum + (item.quantity * item.price), 0),
          };
        });
      },

      updateQuantity: (productId: number, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }

        set((state) => {
          const newItems = state.items.map((item) =>
            item.productId === productId ? { ...item, quantity } : item
          );
          
          return {
            items: newItems,
            totalItems: newItems.reduce((sum, item) => sum + item.quantity, 0),
            totalPrice: newItems.reduce((sum, item) => sum + (item.quantity * item.price), 0),
          };
        });
      },

      clearCart: () => {
        set({
          items: [],
          totalItems: 0,
          totalPrice: 0,
        });
      },

      getTotalPrice: () => {
        return get().items.reduce((sum, item) => sum + (item.quantity * item.price), 0);
      },

      getTotalItems: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      },
    }),
    {
      name: 'navidstore-cart',
      partialize: (state) => ({ 
        items: state.items,
        totalItems: state.totalItems,
        totalPrice: state.totalPrice,
      }),
    }
  )
);
```

### 2.2 Create Product Store
```typescript
// src/stores/productStore.ts
import { create } from 'zustand';
import { Product, Category } from '../types';
import { products, categories } from '../data/products';

interface ProductFilters {
  category: string | null;
  priceRange: [number, number];
  brand: string | null;
  inStock: boolean;
  search: string;
}

interface ProductStore {
  products: Product[];
  categories: Category[];
  filters: ProductFilters;
  loading: boolean;
  error: string | null;
  
  // Actions
  setProducts: (products: Product[]) => void;
  setCategories: (categories: Category[]) => void;
  updateFilters: (filters: Partial<ProductFilters>) => void;
  resetFilters: () => void;
  
  // Computed
  getFilteredProducts: () => Product[];
  getProductById: (id: number) => Product | undefined;
  getProductsByCategory: (categorySlug: string) => Product[];
  searchProducts: (query: string) => Product[];
}

const initialFilters: ProductFilters = {
  category: null,
  priceRange: [0, Infinity],
  brand: null,
  inStock: true,
  search: '',
};

export const useProductStore = create<ProductStore>((set, get) => ({
  products,
  categories,
  filters: initialFilters,
  loading: false,
  error: null,

  setProducts: (products) => set({ products }),
  setCategories: (categories) => set({ categories }),
  
  updateFilters: (newFilters) => set((state) => ({
    filters: { ...state.filters, ...newFilters }
  })),
  
  resetFilters: () => set({ filters: initialFilters }),

  getFilteredProducts: () => {
    const { products, filters } = get();
    
    return products.filter((product) => {
      // Category filter
      if (filters.category && product.category !== filters.category) {
        return false;
      }
      
      // Price range filter
      if (product.price < filters.priceRange[0] || product.price > filters.priceRange[1]) {
        return false;
      }
      
      // Brand filter
      if (filters.brand && product.brand !== filters.brand) {
        return false;
      }
      
      // Stock filter
      if (filters.inStock && product.stock <= 0) {
        return false;
      }
      
      // Search filter
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        return (
          product.name.toLowerCase().includes(searchLower) ||
          product.nameEn.toLowerCase().includes(searchLower) ||
          product.brand.toLowerCase().includes(searchLower) ||
          product.tags?.some(tag => tag.toLowerCase().includes(searchLower))
        );
      }
      
      return true;
    });
  },

  getProductById: (id) => {
    const { products } = get();
    return products.find((product) => product.id === id);
  },

  getProductsByCategory: (categorySlug) => {
    const { products } = get();
    return products.filter((product) => product.category === categorySlug);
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
}));
```

### 2.3 Create Custom Hooks
```typescript
// src/hooks/useCart.ts
import { useCartStore } from '../stores/cartStore';
import { useCallback } from 'react';

export const useCart = () => {
  const store = useCartStore();
  
  const addToCart = useCallback(
    (product: any, options: any = {}) => {
      store.addItem(product, options);
    },
    [store]
  );
  
  const removeFromCart = useCallback(
    (productId: number) => {
      store.removeItem(productId);
    },
    [store]
  );
  
  const updateQuantity = useCallback(
    (productId: number, quantity: number) => {
      store.updateQuantity(productId, quantity);
    },
    [store]
  );
  
  const clearCart = useCallback(() => {
    store.clearCart();
  }, [store]);
  
  return {
    ...store,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
  };
};
```

## Phase 3: Router Setup (Day 3)

### 3.1 Create Router Configuration
```typescript
// src/router/index.tsx
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import MainLayout from '../components/Layout/MainLayout';
import HomePage from '../pages/HomePage';
import CategoryPage from '../pages/CategoryPage';
import ProductDetailPage from '../pages/ProductDetailPage';
import CartPage from '../pages/CartPage';
import CheckoutPage from '../pages/CheckoutPage';
import OrderConfirmationPage from '../pages/OrderConfirmationPage';
import SearchPage from '../pages/SearchPage';
import NotFoundPage from '../pages/NotFoundPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'category/:categorySlug',
        element: <CategoryPage />,
      },
      {
        path: 'product/:productId',
        element: <ProductDetailPage />,
      },
      {
        path: 'cart',
        element: <CartPage />,
      },
      {
        path: 'checkout',
        element: <CheckoutPage />,
      },
      {
        path: 'order-confirmation/:orderId',
        element: <OrderConfirmationPage />,
      },
      {
        path: 'search',
        element: <SearchPage />,
      },
    ],
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
]);

export const AppRouter = () => <RouterProvider router={router} />;
```

### 3.2 Update App.jsx
```jsx
// src/App.jsx
import { AppRouter } from './router';
import './index.css';

function App() {
  return <AppRouter />;
}

export default App;
```

## Phase 4: Core Components Implementation (Days 4-6)

### 4.1 Enhanced ProductCard Component
```jsx
// src/components/Product/ProductCard.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Heart, ShoppingCart } from 'lucide-react';
import { useCart } from '../../hooks/useCart';

const ProductCard = ({ product, showAddToCart = true }) => {
  const { addToCart, items } = useCart();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  
  const cartItem = items.find(item => item.productId === product.id);
  const isInCart = !!cartItem;

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fa-IR').format(price) + ' تومان';
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    addToCart(product, {
      quantity: 1,
      selectedColor: product.colors?.[0],
    });
  };

  const toggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  return (
    <Link to={`/product/${product.id}`} className="group block">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300 group-hover:-translate-y-1">
        <div className="relative">
          {/* Discount Badge */}
          {product.discount && (
            <div className="absolute top-3 right-3 bg-secondary-red text-white px-2 py-1 rounded-md text-sm font-medium z-10">
              %{product.discount}
            </div>
          )}

          {/* Wishlist Button */}
          <button
            onClick={toggleWishlist}
            className="absolute top-3 left-3 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow z-10"
            aria-label="افزودن به علاقه‌مندی‌ها"
          >
            <Heart
              size={16}
              className={
                isWishlisted
                  ? 'fill-secondary-red text-secondary-red'
                  : 'text-gray-400'
              }
            />
          </button>

          {/* Product Image */}
          <div className="aspect-square overflow-hidden rounded-t-lg bg-gray-100">
            <img
              src={product.image}
              alt={product.name}
              className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              onLoad={() => setImageLoaded(true)}
            />
            
            {!imageLoaded && (
              <div className="w-full h-full bg-gray-200 animate-pulse flex items-center justify-center">
                <div className="text-gray-400">Loading...</div>
              </div>
            )}
          </div>
        </div>

        <div className="p-4">
          {/* Product Title */}
          <h3 className="font-medium text-gray-900 mb-2 line-clamp-2 min-h-[3rem]">
            {product.name}
          </h3>

          {/* Brand */}
          <p className="text-sm text-gray-500 mb-2">{product.brand}</p>

          {/* Rating */}
          <div className="flex items-center mb-3">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  className={
                    i < Math.floor(product.rating || 0)
                      ? 'text-yellow-400 fill-current'
                      : 'text-gray-300'
                  }
                />
              ))}
            </div>
            <span className="text-sm text-gray-500 mr-2">
              ({product.reviewsCount || 0})
            </span>
          </div>

          {/* Price */}
          <div className="mb-4">
            {product.originalPrice && product.originalPrice > product.price ? (
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <span className="text-lg font-bold text-primary-600">
                  {formatPrice(product.price)}
                </span>
                <span className="text-sm text-gray-500 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              </div>
            ) : (
              <span className="text-lg font-bold text-primary-600">
                {formatPrice(product.price)}
              </span>
            )}
          </div>

          {/* Add to Cart Button */}
          {showAddToCart && (
            <button
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
              className={`w-full py-2 px-4 rounded-md transition-colors duration-200 flex items-center justify-center space-x-2 rtl:space-x-reverse ${
                product.stock <= 0
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : isInCart
                  ? 'bg-green-600 hover:bg-green-700 text-white'
                  : 'bg-primary-600 hover:bg-primary-700 text-white'
              }`}
            >
              <ShoppingCart size={16} />
              <span>
                {product.stock <= 0
                  ? 'ناموجود'
                  : isInCart
                  ? 'در سبد موجود است'
                  : 'افزودن به سبد'
                }
              </span>
            </button>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
```

### 4.2 Cart Icon Component
```jsx
// src/components/Cart/CartIcon.jsx
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../../hooks/useCart';

const CartIcon = () => {
  const { totalItems } = useCart();

  return (
    <Link 
      to="/cart" 
      className="relative p-2 hover:bg-gray-100 rounded-full transition-colors"
      aria-label={`سبد خرید - ${totalItems} آیتم`}
    >
      <ShoppingCart size={24} className="text-gray-700" />
      
      {totalItems > 0 && (
        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium animate-pulse">
          {totalItems > 99 ? '99+' : totalItems}
        </span>
      )}
    </Link>
  );
};

export default CartIcon;
```

### 4.3 Quantity Selector Component
```jsx
// src/components/Product/QuantitySelector.jsx
import { Minus, Plus } from 'lucide-react';

const QuantitySelector = ({ 
  quantity, 
  onChange, 
  min = 1, 
  max = 99, 
  disabled = false 
}) => {
  const handleDecrease = () => {
    if (quantity > min && !disabled) {
      onChange(quantity - 1);
    }
  };

  const handleIncrease = () => {
    if (quantity < max && !disabled) {
      onChange(quantity + 1);
    }
  };

  const handleInputChange = (e) => {
    const value = parseInt(e.target.value);
    if (!isNaN(value) && value >= min && value <= max && !disabled) {
      onChange(value);
    }
  };

  return (
    <div className="flex items-center border border-gray-300 rounded-md">
      <button
        type="button"
        onClick={handleDecrease}
        disabled={quantity <= min || disabled}
        className="p-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
        aria-label="کاهش تعداد"
      >
        <Minus size={16} />
      </button>
      
      <input
        type="number"
        value={quantity}
        onChange={handleInputChange}
        min={min}
        max={max}
        disabled={disabled}
        className="w-16 text-center border-none focus:outline-none focus:ring-0 py-2"
        aria-label="تعداد"
      />
      
      <button
        type="button"
        onClick={handleIncrease}
        disabled={quantity >= max || disabled}
        className="p-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
        aria-label="افزایش تعداد"
      >
        <Plus size={16} />
      </button>
    </div>
  );
};

export default QuantitySelector;
```

### 4.4 Enhanced Header Integration
```jsx
// src/components/Header/Header.jsx - Updated
import { CartIcon } from '../Cart';

const Header = () => {
  return (
    <header className="bg-white shadow-sm">
      <TopBar />
      <MainHeader />
      <Navigation />
      
      {/* Cart Icon in Header */}
      <div className="absolute top-4 left-4">
        <CartIcon />
      </div>
    </header>
  );
};

export default Header;
```

## Phase 5: Page Components (Days 7-9)

### 5.1 Product Detail Page
```jsx
// src/pages/ProductDetailPage.jsx
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Heart, ShoppingCart, ChevronLeft } from 'lucide-react';
import { useProductStore } from '../stores/productStore';
import { useCart } from '../hooks/useCart';
import QuantitySelector from '../components/Product/QuantitySelector';
import Breadcrumbs from '../components/Common/Breadcrumbs';
import LoadingSpinner from '../components/UI/LoadingSpinner';

const ProductDetailPage = () => {
  const { productId } = useParams();
  const { getProductById } = useProductStore();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const foundProduct = getProductById(parseInt(productId));
    if (foundProduct) {
      setProduct(foundProduct);
      setSelectedColor(foundProduct.colors?.[0] || '');
      setSelectedSize(foundProduct.sizes?.[0] || '');
    }
    setLoading(false);
  }, [productId, getProductById]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fa-IR').format(price) + ' تومان';
  };

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, {
        quantity,
        selectedColor,
        selectedSize,
      });
    }
  };

  const breadcrumbItems = [
    { label: 'خانه', href: '/' },
    { label: product?.category || 'محصول', href: `/category/${product?.category}` },
    { label: product?.name || 'جزئیات محصول', href: `/product/${productId}` },
  ];

  if (loading) {
    return <LoadingSpinner size="lg" text="در حال بارگذاری محصول..." />;
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">محصول یافت نشد</h1>
        <Link to="/" className="text-primary-600 hover:underline">
          بازگشت به صفحه اصلی
        </Link>
      </div>
    );
  }

  const images = product.images || [product.image];

  return (
    <div className="container mx-auto px-4 py-8">
      <Breadcrumbs items={breadcrumbItems} />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="aspect-square overflow-hidden rounded-lg bg-gray-100">
            <img
              src={images[activeImageIndex]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Thumbnail Images */}
          {images.length > 1 && (
            <div className="flex space-x-2 overflow-x-auto">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImageIndex(index)}
                  className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 ${
                    activeImageIndex === index ? 'border-primary-600' : 'border-gray-200'
                  }`}
                >
                  <img src={image} alt={`${product.name} ${index + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
            <p className="text-lg text-gray-600">{product.brand}</p>
          </div>

          {/* Rating */}
          <div className="flex items-center space-x-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={20}
                  className={
                    i < Math.floor(product.rating || 0)
                      ? 'text-yellow-400 fill-current'
                      : 'text-gray-300'
                  }
                />
              ))}
            </div>
            <span className="text-gray-600">
              {product.rating} ({product.reviewsCount} نظر)
            </span>
          </div>

          {/* Price */}
          <div className="space-y-2">
            {product.originalPrice && product.originalPrice > product.price ? (
              <div className="flex items-center space-x-3">
                <span className="text-3xl font-bold text-primary-600">
                  {formatPrice(product.price)}
                </span>
                <span className="text-xl text-gray-500 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
                <span className="bg-red-100 text-red-800 px-2 py-1 rounded-md text-sm font-medium">
                  %{product.discount} تخفیف
                </span>
              </div>
            ) : (
              <span className="text-3xl font-bold text-primary-600">
                {formatPrice(product.price)}
              </span>
            )}
          </div>

          {/* Color Selection */}
          {product.colors && product.colors.length > 0 && (
            <div>
              <h3 className="font-medium text-gray-900 mb-3">رنگ: {selectedColor}</h3>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 border rounded-md ${
                      selectedColor === color
                        ? 'border-primary-600 bg-primary-50 text-primary-600'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Size Selection */}
          {product.sizes && product.sizes.length > 0 && (
            <div>
              <h3 className="font-medium text-gray-900 mb-3">حجم: {selectedSize}</h3>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 border rounded-md ${
                      selectedSize === size
                        ? 'border-primary-600 bg-primary-50 text-primary-600'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity Selector */}
          <div>
            <h3 className="font-medium text-gray-900 mb-3">تعداد</h3>
            <QuantitySelector
              quantity={quantity}
              onChange={setQuantity}
              max={product.stock}
            />
            <p className="text-sm text-gray-600 mt-2">
              {product.stock} عدد در انبار موجود است
            </p>
          </div>

          {/* Action Buttons */}
          <div className="space-y-4">
            <button
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
              className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${
                product.stock <= 0
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-primary-600 hover:bg-primary-700 text-white'
              }`}
            >
              <ShoppingCart className="inline-block ml-2" size={20} />
              {product.stock <= 0 ? 'ناموجود' : 'افزودن به سبد خرید'}
            </button>
            
            <button
              onClick={() => setIsWishlisted(!isWishlisted)}
              className="w-full py-3 px-6 border border-gray-300 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
            >
              <Heart 
                className={`inline-block ml-2 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} 
                size={20} 
              />
              {isWishlisted ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
            </button>
          </div>

          {/* Product Description */}
          <div>
            <h3 className="font-medium text-gray-900 mb-3">توضیحات</h3>
            <p className="text-gray-600 leading-relaxed">{product.description}</p>
          </div>

          {/* Specifications */}
          {product.specifications && (
            <div>
              <h3 className="font-medium text-gray-900 mb-3">مشخصات فنی</h3>
              <div className="space-y-2">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between">
                    <span className="text-gray-600">{key}:</span>
                    <span className="font-medium">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
```

### 5.2 Cart Page
```jsx
// src/pages/CartPage.jsx
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import QuantitySelector from '../components/Product/QuantitySelector';
import Breadcrumbs from '../components/Common/Breadcrumbs';

const CartPage = () => {
  const { items, totalItems, totalPrice, updateQuantity, removeItem, clearCart } = useCart();

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fa-IR').format(price) + ' تومان';
  };

  const breadcrumbItems = [
    { label: 'خانه', href: '/' },
    { label: 'سبد خرید', href: '/cart' },
  ];

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />
        
        <div className="text-center py-16">
          <ShoppingBag size={64} className="mx-auto text-gray-300 mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">سبد خرید شما خالی است</h2>
          <p className="text-gray-600 mb-8">هنوز محصولی به سبد خرید اضافه نکرده‌اید</p>
          <Link
            to="/"
            className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            ادامه خرید
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Breadcrumbs items={breadcrumbItems} />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">
                  سبد خرید ({totalItems} آیتم)
                </h2>
                <button
                  onClick={clearCart}
                  className="text-red-600 hover:text-red-700 text-sm font-medium"
                >
                  پاک کردن سبد
                </button>
              </div>
            </div>
            
            <div className="divide-y divide-gray-200">
              {items.map((item) => (
                <div key={`${item.productId}-${item.selectedColor}-${item.selectedSize}`} className="p-6">
                  <div className="flex items-center space-x-4">
                    {/* Product Image */}
                    <Link to={`/product/${item.productId}`} className="flex-shrink-0">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                    </Link>
                    
                    {/* Product Info */}
                    <div className="flex-1 min-w-0">
                      <Link 
                        to={`/product/${item.productId}`}
                        className="text-lg font-medium text-gray-900 hover:text-primary-600 line-clamp-2"
                      >
                        {item.product.name}
                      </Link>
                      <p className="text-sm text-gray-500 mt-1">{item.product.brand}</p>
                      
                      {/* Selected Options */}
                      <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                        {item.selectedColor && (
                          <span>رنگ: {item.selectedColor}</span>
                        )}
                        {item.selectedSize && (
                          <span>حجم: {item.selectedSize}</span>
                        )}
                      </div>
                      
                      {/* Price */}
                      <p className="text-lg font-semibold text-primary-600 mt-2">
                        {formatPrice(item.price)}
                      </p>
                    </div>
                    
                    {/* Quantity Controls */}
                    <div className="flex items-center space-x-3">
                      <QuantitySelector
                        quantity={item.quantity}
                        onChange={(qty) => updateQuantity(item.productId, qty)}
                        max={item.product.stock}
                      />
                      
                      {/* Remove Button */}
                      <button
                        onClick={() => removeItem(item.productId)}
                        className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-full transition-colors"
                        aria-label="حذف از سبد"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sticky top-8">
            <h3 className="text-lg font-bold text-gray-900 mb-4">خلاصه سفارش</h3>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">مجموع آیتم‌ها:</span>
                <span className="font-medium">{totalItems} عدد</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">جمع کل:</span>
                <span className="font-bold text-lg text-primary-600">
                  {formatPrice(totalPrice)}
                </span>
              </div>
            </div>
            
            <div className="mt-6 pt-6 border-t border-gray-200">
              <Link
                to="/checkout"
                className="w-full bg-primary-600 hover:bg-primary-700 text-white py-3 px-6 rounded-lg font-semibold text-center block transition-colors"
              >
                ادامه فرآیند خرید
              </Link>
              
              <Link
                to="/"
                className="w-full mt-3 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 px-6 rounded-lg font-semibold text-center block transition-colors"
              >
                ادامه خرید
              </Link>
            </div>
            
            {/* Security Notice */}
            <div className="mt-6 p-4 bg-green-50 rounded-lg">
              <p className="text-sm text-green-800">
                🔒 خرید امن با ضمانت بازگشت وجه
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
```

## Phase 6: Testing Implementation (Days 10-11)

### 6.1 Install Testing Dependencies
```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom
```

### 6.2 Create Test Setup
```javascript
// vitest.config.js
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.js'],
  },
});
```

### 6.3 Component Tests
```javascript
// src/components/Product/__tests__/ProductCard.test.jsx
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import ProductCard from '../ProductCard';

// Mock the cart store
jest.mock('../../../stores/cartStore', () => ({
  useCartStore: () => ({
    addItem: jest.fn(),
    items: [],
    totalItems: 0,
    totalPrice: 0,
  }),
}));

const mockProduct = {
  id: 1,
  name: 'Test Product',
  nameEn: 'Test Product EN',
  price: 100000,
  category: 'electronics',
  image: 'test.jpg',
  rating: 4.5,
  reviewsCount: 100,
  brand: 'Test Brand',
  colors: ['Red', 'Blue'],
  stock: 10,
};

const renderWithRouter = (component) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

test('renders product card correctly', () => {
  renderWithRouter(<ProductCard product={mockProduct} />);
  
  expect(screen.getByText('Test Product')).toBeInTheDocument();
  expect(screen.getByText('Test Brand')).toBeInTheDocument();
  expect(screen.getByText('Add to Cart')).toBeInTheDocument();
});

test('adds product to cart when button is clicked', () => {
  renderWithRouter(<ProductCard product={mockProduct} />);
  
  const addButton = screen.getByText('Add to Cart');
  fireEvent.click(addButton);
  
  // Verify cart store method was called
  expect(mockCartStore.addItem).toHaveBeenCalledWith(mockProduct, {
    quantity: 1,
    selectedColor: 'Red',
  });
});
```

## Phase 7: Performance Optimization (Day 12)

### 7.1 Implement Lazy Loading
```jsx
// src/components/Product/ProductGallery.jsx - Lazy loaded component
import { lazy, Suspense } from 'react';
import LoadingSpinner from '../UI/LoadingSpinner';

const ProductGallery = lazy(() => import('./ProductGallery'));

const ProductDetailPage = () => {
  return (
    <div>
      <Suspense fallback={<LoadingSpinner />}>
        <ProductGallery images={product.images} />
      </Suspense>
    </div>
  );
};
```

### 7.2 Add Service Worker for Caching
```javascript
// public/sw.js
const CACHE_NAME = 'navidstore-v1';
const urlsToCache = [
  '/',
  '/static/js/bundle.js',
  '/static/css/main.css',
  '/api/products',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Return cached version or fetch from network
        return response || fetch(event.request);
      }
    )
  );
});
```

## Implementation Timeline Summary

| Phase | Duration | Key Deliverables |
|-------|----------|------------------|
| Phase 1 | Days 1-2 | Project setup, dependencies, structure |
| Phase 2 | Days 2-3 | State management with Zustand |
| Phase 3 | Day 3 | React Router implementation |
| Phase 4 | Days 4-6 | Core components (ProductCard, CartIcon, etc.) |
| Phase 5 | Days 7-9 | Page components (ProductDetail, Cart) |
| Phase 6 | Days 10-11 | Testing implementation |
| Phase 7 | Day 12 | Performance optimization |

## Success Metrics

1. **Functionality**: All core e-commerce features working
2. **Performance**: Page load times under 3 seconds
3. **User Experience**: Smooth navigation and interactions
4. **Code Quality**: Test coverage above 80%
5. **Accessibility**: WCAG 2.1 AA compliance
6. **Mobile Responsiveness**: Perfect mobile experience

This roadmap provides a practical, step-by-step guide for transforming the navidstore-landing project into a complete e-commerce application while building upon the excellent existing foundation.