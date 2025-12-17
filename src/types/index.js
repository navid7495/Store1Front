// Type definitions for the e-commerce application

export const Product = {
  id: null, // number
  name: '', // string - Persian name
  nameEn: '', // string - English name
  price: null, // number - Current price in Toman
  originalPrice: null, // number - Original price before discount
  discount: null, // number - Discount percentage
  category: '', // string - Category slug
  categoryId: null, // number - Category ID
  image: '', // string - Primary image URL
  images: [], // Array<string> - Multiple image URLs
  rating: null, // number - Product rating (0-5)
  reviewsCount: null, // number - Number of reviews
  isNew: false, // boolean - Is new product
  isFeatured: false, // boolean - Is featured product
  brand: '', // string - Brand name
  colors: [], // Array<string> - Available colors
  sizes: [], // Array<string> - Available sizes
  stock: null, // number - Available stock
  sku: '', // string - Stock keeping unit
  description: '', // string - Product description
  specifications: {}, // Object - Technical specifications
  tags: [], // Array<string> - Product tags
  seo: {
    title: '', // string - SEO title
    description: '' // string - SEO description
  }
};

export const Category = {
  id: null, // number
  name: '', // string - Persian name
  slug: '', // string - URL slug
  icon: '', // string - Emoji icon
  productCount: null, // number - Number of products in category
  description: '', // string - Category description
  image: '' // string - Category image URL
};

export const CartItem = {
  productId: null, // number
  quantity: null, // number
  selectedColor: '', // string
  selectedSize: '', // string (optional)
  price: null, // number - Price at time of adding
  addedAt: '', // string - ISO date string
  product: Product // Product object
};

export const AddToCartOptions = {
  quantity: 1, // number
  selectedColor: '', // string
  selectedSize: '' // string
};

export const ShippingInfo = {
  firstName: '', // string
  lastName: '', // string
  email: '', // string
  phone: '', // string
  address: '', // string
  city: '', // string
  state: '', // string
  postalCode: '', // string
  country: 'ایران' // string
};

export const PaymentInfo = {
  method: 'credit_card', // 'credit_card' | 'debit_card' | 'paypal' | 'cash_on_delivery'
  cardNumber: '', // string
  expiryDate: '', // string
  cvv: '', // string
  cardholderName: '' // string
};

export const OrderData = {
  items: [], // Array<CartItem>
  shippingInfo: ShippingInfo,
  paymentInfo: PaymentInfo,
  total: null, // number
  subtotal: null, // number
  shipping: null, // number
  tax: null // number
};

export const BreadcrumbItem = {
  label: '', // string
  href: '' // string
};

export const FilterState = {
  category: null, // string | null
  priceRange: [0, Infinity], // [number, number]
  brand: null, // string | null
  inStock: true, // boolean
  search: '' // string
};

export const UIState = {
  loading: false, // boolean
  error: null, // string | null
  success: null, // string | null
  modalOpen: false, // boolean
  activeModal: null // string | null
};

// Utility type helpers
export const isValidProduct = (product) => {
  return product && 
         typeof product.id === 'number' && 
         typeof product.name === 'string' && 
         typeof product.price === 'number';
};

export const isValidCartItem = (item) => {
  return item && 
         typeof item.productId === 'number' && 
         typeof item.quantity === 'number' && 
         item.product && 
         isValidProduct(item.product);
};

export const formatPrice = (price) => {
  if (typeof price !== 'number') return '0 تومان';
  return new Intl.NumberFormat('fa-IR').format(price) + ' تومان';
};

export const calculateDiscount = (originalPrice, currentPrice) => {
  if (!originalPrice || !currentPrice || originalPrice <= currentPrice) return 0;
  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
};

export const generateSKU = (productId, color = '', size = '') => {
  const colorCode = color ? color.substring(0, 3).toUpperCase() : '';
  const sizeCode = size ? size.replace(/\s/g, '').toUpperCase() : '';
  return `PROD${productId}${colorCode}${sizeCode}`;
};

export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePhone = (phone) => {
  const re = /^(\+98|0)?9\d{9}$/;
  return re.test(phone.replace(/\s/g, ''));
};

export const validatePostalCode = (postalCode) => {
  const re = /^\d{10}$/;
  return re.test(postalCode);
};

// Persian number formatting
export const toPersianNumbers = (str) => {
  const persianNumbers = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return str.replace(/\d/g, (d) => persianNumbers[d]);
};

export const fromPersianNumbers = (str) => {
  const persianNumbers = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  const englishNumbers = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
  return str.replace(/[۰-۹]/g, (d) => englishNumbers[persianNumbers.indexOf(d)]);
};

// Export all types and utilities
export default {
  Product,
  Category,
  CartItem,
  AddToCartOptions,
  ShippingInfo,
  PaymentInfo,
  OrderData,
  BreadcrumbItem,
  FilterState,
  UIState,
  isValidProduct,
  isValidCartItem,
  formatPrice,
  calculateDiscount,
  generateSKU,
  debounce,
  validateEmail,
  validatePhone,
  validatePostalCode,
  toPersianNumbers,
  fromPersianNumbers
};