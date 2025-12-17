# navidStore Component Architecture

## Component Hierarchy Diagram

```
App
├── MainLayout
│   ├── Header
│   │   ├── Logo
│   │   ├── SearchBar
│   │   ├── UserActions
│   │   │   ├── UserIcon
│   │   │   ├── CartIcon
│   │   │   └── WishlistIcon
│   │   └── Navigation
│   │       ├── CategoryDropdown
│   │       └── MobileMenu
│   ├── HeroSection
│   │   ├── HeroBanner
│   │   ├── HeroCarousel
│   │   └── HeroControls
│   ├── CategorySection
│   │   ├── CategoryGrid
│   │   ├── CategoryCard
│   │   └── CategorySlider
│   ├── FeaturedProducts
│   │   ├── ProductSectionHeader
│   │   ├── ProductGrid
│   │   ├── ProductCarousel
│   │   └── ProductCard
│   │       ├── ProductImage
│   │       ├── ProductInfo
│   │       ├── ProductPrice
│   │       ├── ProductRating
│   │       └── ProductActions
│   ├── OffersSection
│   │   ├── SpecialOffer
│   │   ├── CountdownTimer
│   │   ├── DiscountBanner
│   │   └── OfferCard
│   ├── BrandsSection
│   │   ├── BrandGrid
│   │   └── BrandCard
│   ├── NewsletterSection
│   │   ├── NewsletterForm
│   │   └── NewsletterBenefits
│   └── Footer
│       ├── FooterTop
│       │   ├── CompanyInfo
│       │   ├── CustomerService
│       │   ├── QuickLinks
│       │   └── SocialMedia
│       └── FooterBottom
│           ├── Copyright
│           ├── LegalLinks
│           └── PaymentMethods
└── UI Components
    ├── Button
    ├── Input
    ├── Modal
    ├── LoadingSpinner
    ├── ResponsiveImage
    ├── Badge
    ├── Rating
    ├── Icon
    └── Toast
```

## Component Specifications

### 1. Layout Components

#### MainLayout.jsx
```jsx
import { Outlet } from 'react-router-dom';
import Header from './Header/Header';
import Footer from './Footer/Footer';

const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
```

#### Header.jsx
```jsx
import { useState } from 'react';
import Logo from './Logo';
import SearchBar from './SearchBar';
import UserActions from './UserActions';
import Navigation from './Navigation';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  return (
    <header className={`sticky top-0 z-50 bg-white shadow-sm transition-shadow ${
      isScrolled ? 'shadow-md' : 'shadow-none'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Logo />
          <SearchBar />
          <UserActions />
        </div>
        <Navigation />
      </div>
    </header>
  );
};

export default Header;
```

### 2. Header Sub-components

#### Logo.jsx
```jsx
import { Link } from 'react-router-dom';

const Logo = ({ size = 'medium' }) => {
  const sizeClasses = {
    small: 'h-8',
    medium: 'h-12',
    large: 'h-16'
  };

  return (
    <Link to="/" className="flex items-center space-x-2 rtl:space-x-reverse">
      <div className="w-10 h-10 bg-primary-blue rounded-lg flex items-center justify-center">
        <span className="text-white font-bold text-lg">N</span>
      </div>
      <span className="font-bold text-xl text-gray-900">navidStore</span>
    </Link>
  );
};

export default Logo;
```

#### SearchBar.jsx
```jsx
import { useState, useRef } from 'react';
import { Search, Mic } from 'lucide-react';

const SearchBar = () => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const searchRef = useRef(null);

  const handleSearch = (e) => {
    e.preventDefault();
    // Implement search logic
  };

  return (
    <div className="flex-1 max-w-2xl mx-8 relative" ref={searchRef}>
      <form onSubmit={handleSearch} className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="جستجو در محصولات..."
          className="w-full pl-4 pr-12 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent"
          dir="rtl"
        />
        <button
          type="button"
          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
        >
          <Mic size={20} />
        </button>
        <button
          type="submit"
          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-primary-blue hover:text-primary-dark"
        >
          <Search size={20} />
        </button>
      </form>
      
      {/* Search Suggestions Dropdown */}
      {suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-lg shadow-lg mt-1 z-50">
          {suggestions.map((suggestion, index) => (
            <div
              key={index}
              className="px-4 py-2 hover:bg-gray-50 cursor-pointer"
              onClick={() => setQuery(suggestion)}
            >
              {suggestion}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
```

#### UserActions.jsx
```jsx
import { User, ShoppingCart, Heart, Bell } from 'lucide-react';

const UserActions = () => {
  const cartItemsCount = 0; // This would come from cart context
  const wishlistCount = 0; // This would come from wishlist context

  return (
    <div className="flex items-center space-x-4 rtl:space-x-reverse">
      <button className="p-2 hover:bg-gray-100 rounded-full relative">
        <User size={24} />
      </button>
      
      <button className="p-2 hover:bg-gray-100 rounded-full relative">
        <Heart size={24} />
        {wishlistCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
            {wishlistCount}
          </span>
        )}
      </button>
      
      <button className="p-2 hover:bg-gray-100 rounded-full relative">
        <ShoppingCart size={24} />
        {cartItemsCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-primary-blue text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
            {cartItemsCount}
          </span>
        )}
      </button>
    </div>
  );
};

export default UserActions;
```

### 3. Product Components

#### ProductCard.jsx
```jsx
import { Star, Heart, ShoppingCart } from 'lucide-react';
import { useState } from 'react';

const ProductCard = ({ product }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fa-IR').format(price) + ' تومان';
  };

  const calculateDiscount = () => {
    if (product.originalPrice && product.originalPrice > product.price) {
      return Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    }
    return null;
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-lg transition-shadow duration-300 group">
      <div className="relative">
        {/* Discount Badge */}
        {calculateDiscount() && (
          <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-md text-sm font-medium z-10">
            %{calculateDiscount()}
          </div>
        )}
        
        {/* Wishlist Button */}
        <button
          onClick={() => setIsWishlisted(!isWishlisted)}
          className="absolute top-2 left-2 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow z-10"
        >
          <Heart
            size={16}
            className={isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-400'}
          />
        </button>

        {/* Product Image */}
        <div className="aspect-square overflow-hidden rounded-t-lg">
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

        {/* Rating */}
        <div className="flex items-center mb-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={14}
                className={`${
                  i < Math.floor(product.rating || 0)
                    ? 'text-yellow-400 fill-current'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-500 mr-2">({product.reviewsCount || 0})</span>
        </div>

        {/* Price */}
        <div className="mb-4">
          {product.originalPrice && product.originalPrice > product.price ? (
            <div className="flex items-center space-x-2 rtl:space-x-reverse">
              <span className="text-lg font-bold text-primary-blue">
                {formatPrice(product.price)}
              </span>
              <span className="text-sm text-gray-500 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            </div>
          ) : (
            <span className="text-lg font-bold text-primary-blue">
              {formatPrice(product.price)}
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <button className="w-full bg-primary-blue hover:bg-primary-dark text-white py-2 px-4 rounded-md transition-colors duration-200 flex items-center justify-center space-x-2 rtl:space-x-reverse">
          <ShoppingCart size={16} />
          <span>افزودن به سبد</span>
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
```

#### ProductGrid.jsx
```jsx
import { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import LoadingSpinner from '../UI/LoadingSpinner';

const ProductGrid = ({ products = [], loading = false, columns = 4 }) => {
  const [visibleProducts, setVisibleProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 12;

  useEffect(() => {
    setVisibleProducts(products.slice(0, productsPerPage * currentPage));
  }, [products, currentPage]);

  const loadMore = () => {
    setCurrentPage(prev => prev + 1);
  };

  const gridClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
    5: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5'
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className={`grid gap-6 ${gridClasses[columns]}`}>
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {visibleProducts.length < products.length && (
        <div className="text-center">
          <button
            onClick={loadMore}
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 px-8 rounded-lg transition-colors duration-200"
          >
            نمایش بیشتر
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductGrid;
```

### 4. Category Components

#### CategoryCard.jsx
```jsx
import { Link } from 'react-router-dom';

const CategoryCard = ({ category }) => {
  return (
    <Link
      to={`/category/${category.slug}`}
      className="group bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300 overflow-hidden"
    >
      <div className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-6">
        <div className="text-6xl">{category.icon}</div>
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-primary-blue transition-colors">
          {category.name}
        </h3>
        <p className="text-sm text-gray-500">
          {category.productCount} محصول
        </p>
      </div>
    </Link>
  );
};

export default CategoryCard;
```

### 5. Offer Components

#### CountdownTimer.jsx
```jsx
import { useState, useEffect } from 'react';

const CountdownTimer = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  function calculateTimeLeft() {
    const difference = +new Date(targetDate) - +new Date();
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60)
      };
    }

    return timeLeft;
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearTimeout(timer);
  });

  const timerComponents = [];

  Object.keys(timeLeft).forEach((interval) => {
    if (!timeLeft[interval]) {
      return;
    }

    timerComponents.push(
      <div key={interval} className="flex flex-col items-center">
        <div className="bg-white rounded-lg p-3 shadow-md min-w-[60px]">
          <span className="text-2xl font-bold text-primary-blue">
            {String(timeLeft[interval]).padStart(2, '0')}
          </span>
        </div>
        <span className="text-xs text-gray-500 mt-1">
          {interval === 'days' ? 'روز' : 
           interval === 'hours' ? 'ساعت' : 
           interval === 'minutes' ? 'دقیقه' : 'ثانیه'}
        </span>
      </div>
    );
  });

  return (
    <div className="flex items-center justify-center space-x-4 rtl:space-x-reverse">
      {timerComponents.length ? timerComponents : <span>زمان تمام شده است!</span>}
    </div>
  );
};

export default CountdownTimer;
```

### 6. UI Components

#### Button.jsx
```jsx
import { forwardRef } from 'react';

const Button = forwardRef(
  (
    {
      children,
      variant = 'primary',
      size = 'medium',
      loading = false,
      disabled = false,
      className = '',
      ...props
    },
    ref
  ) => {
    const baseClasses = 'inline-flex items-center justify-center font-medium rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2';
    
    const variantClasses = {
      primary: 'bg-primary-blue hover:bg-primary-dark text-white focus:ring-primary-blue',
      secondary: 'bg-gray-100 hover:bg-gray-200 text-gray-700 focus:ring-gray-500',
      outline: 'border border-gray-300 hover:bg-gray-50 text-gray-700 focus:ring-gray-500',
      danger: 'bg-red-500 hover:bg-red-600 text-white focus:ring-red-500',
      success: 'bg-green-500 hover:bg-green-600 text-white focus:ring-green-500'
    };

    const sizeClasses = {
      small: 'px-3 py-1.5 text-sm',
      medium: 'px-4 py-2 text-base',
      large: 'px-6 py-3 text-lg'
    };

    const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

    return (
      <button
        ref={ref}
        className={classes}
        disabled={disabled || loading}
        {...props}
      >
        {loading && (
          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
```

## State Management

### Store Structure (Zustand)
```javascript
// store/useStore.js
import { create } from 'zustand';

export const useStore = create((set, get) => ({
  // Cart state
  cart: [],
  addToCart: (product) => set((state) => ({
    cart: [...state.cart, { ...product, id: Date.now() }]
  })),
  removeFromCart: (productId) => set((state) => ({
    cart: state.cart.filter(item => item.id !== productId)
  })),
  
  // Wishlist state
  wishlist: [],
  addToWishlist: (product) => set((state) => ({
    wishlist: [...state.wishlist, product]
  })),
  removeFromWishlist: (productId) => set((state) => ({
    wishlist: state.wishlist.filter(item => item.id !== productId)
  })),
  
  // User state
  user: null,
  setUser: (user) => set({ user }),
  
  // Search state
  searchQuery: '',
  setSearchQuery: (query) => set({ searchQuery: query }),
  
  // UI state
  isLoading: false,
  setIsLoading: (loading) => set({ isLoading: loading }),
  
  // Categories
  categories: [],
  setCategories: (categories) => set({ categories }),
  
  // Products
  products: [],
  featuredProducts: [],
  setProducts: (products) => set({ products }),
  setFeaturedProducts: (products) => set({ featuredProducts: products })
}));
```

## Styling Guidelines

### Tailwind Configuration
```javascript
// tailwind.config.js
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a'
        }
      },
      fontFamily: {
        persian: ['Vazirmatn', 'IRANSans', 'Tahoma', 'Arial', 'sans-serif']
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem'
      }
    }
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/aspect-ratio')
  ]
};
```

### Global Styles
```css
/* src/styles/globals.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Persian font imports */
@import url('https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;700&display=swap');

@layer base {
  html {
    font-family: 'Vazirmatn', 'IRANSans', 'Tahoma', 'Arial', sans-serif;
  }
  
  body {
    @apply text-gray-900 bg-gray-50;
  }
  
  /* RTL Support */
  [dir="rtl"] {
    text-align: right;
  }
  
  [dir="rtl"] .rtl-reverse {
    transform: scaleX(-1);
  }
}

@layer components {
  .btn-primary {
    @apply bg-primary-600 hover:bg-primary-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200;
  }
  
  .card {
    @apply bg-white rounded-lg shadow-sm border border-gray-200;
  }
  
  .input-field {
    @apply w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent;
  }
}

@layer utilities {
  .line-clamp-2 {
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
  }
  
  .aspect-square {
    aspect-ratio: 1 / 1;
  }
}
```

## Performance Optimization

### Image Optimization Component
```jsx
// components/UI/ResponsiveImage.jsx
import { useState } from 'react';

const ResponsiveImage = ({ 
  src, 
  alt, 
  className = '', 
  fallbackSrc = '/placeholder.jpg',
  ...props 
}) => {
  const [imageSrc, setImageSrc] = useState(src);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleLoad = () => {
    setImageLoaded(true);
  };

  const handleError = () => {
    setImageError(true);
    setImageSrc(fallbackSrc);
  };

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img
        src={imageSrc}
        alt={alt}
        onLoad={handleLoad}
        onError={handleError}
        className={`w-full h-full object-cover transition-opacity duration-300 ${
          imageLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        loading="lazy"
        {...props}
      />
      {!imageLoaded && !imageError && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse" />
      )}
    </div>
  );
};

export default ResponsiveImage;
```

### Virtual Scrolling for Large Lists
```jsx
// components/UI/VirtualList.jsx
import { FixedSizeList as List } from 'react-window';

const VirtualList = ({ items, itemHeight, renderItem }) => {
  const Row = ({ index, style }) => (
    <div style={style}>
      {renderItem(items[index], index)}
    </div>
  );

  return (
    <List
      height={600}
      itemCount={items.length}
      itemSize={itemHeight}
      className="scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100"
    >
      {Row}
    </List>
  );
};

export default VirtualList;
```

This component architecture provides a solid foundation for building the navidStore e-commerce platform with proper separation of concerns, reusability, and performance optimization.