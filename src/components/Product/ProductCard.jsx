import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Heart, ShoppingCart } from 'lucide-react';
import { useCartStore } from '../../stores/cartStore';

const ProductCard = ({ product, showAddToCart = true, className = '' }) => {
  const { addItem, items } = useCartStore();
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
    
    addItem(product, {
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
    <div className={`bg-white dark:bg-gray-700 rounded-lg shadow-sm border border-gray-200 dark:border-gray-600 hover:shadow-lg transition-all duration-300 group ${className}`}>
      <Link to={`/product/${product.id}`} className="block">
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
            className="absolute top-3 left-3 p-2 bg-white dark:bg-gray-700 rounded-full shadow-md hover:shadow-lg transition-shadow z-10"
            aria-label="افزودن به علاقه‌مندی‌ها"
          >
            <Heart
              size={16}
              className={
                isWishlisted
                  ? 'fill-secondary-red text-secondary-red'
                  : 'text-gray-400 dark:text-gray-500'
              }
            />
          </button>

          {/* Stock Status */}
          {product.stock <= 0 && (
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-20 rounded-t-lg">
              <span className="bg-red-500 text-white px-3 py-1 rounded-md font-semibold">
                ناموجود
              </span>
            </div>
          )}

          {/* Product Image */}
          <div className="aspect-square overflow-hidden rounded-t-lg bg-gray-100 dark:bg-gray-600">
            <img
              src={product.image}
              alt={product.name}
              className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              onLoad={() => setImageLoaded(true)}
            />
            
            {!imageLoaded && (
              <div className="w-full h-full bg-gray-200 dark:bg-gray-500 animate-pulse flex items-center justify-center">
                <div className="text-gray-400 dark:text-gray-300">Loading...</div>
              </div>
            )}
          </div>
        </div>

        <div className="p-4">
          {/* Product Title */}
          <h3 className="font-medium text-gray-900 dark:text-white mb-2 line-clamp-2 min-h-[3rem]">
            {product.name}
          </h3>

          {/* Brand */}
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{product.brand}</p>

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
                      : 'text-gray-300 dark:text-gray-600'
                  }
                />
              ))}
            </div>
            <span className="text-sm text-gray-500 dark:text-gray-400 mr-2">
              ({product.reviewsCount || 0})
            </span>
          </div>

          {/* Price */}
          <div className="mb-4">
            {product.originalPrice && product.originalPrice > product.price ? (
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <span className="text-lg font-bold text-primary-600 dark:text-primary-400">
                  {formatPrice(product.price)}
                </span>
                <span className="text-sm text-gray-500 dark:text-gray-400 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              </div>
            ) : (
              <span className="text-lg font-bold text-primary-600 dark:text-primary-400">
                {formatPrice(product.price)}
              </span>
            )}
          </div>

          {/* Colors Preview */}
          {product.colors && product.colors.length > 0 && (
            <div className="mb-4">
              <div className="flex items-center space-x-1 rtl:space-x-reverse">
                <span className="text-xs text-gray-500 dark:text-gray-400 ml-2">رنگ:</span>
                <div className="flex space-x-1">
                  {product.colors.slice(0, 3).map((color, index) => (
                    <div
                      key={index}
                      className="w-4 h-4 rounded-full border border-gray-300 dark:border-gray-500"
                      style={{
                        backgroundColor: color.includes('سیاه') || color.includes('مشکی') ? '#000' :
                                       color.includes('سفید') ? '#fff' :
                                       color.includes('قرمز') ? '#ef4444' :
                                       color.includes('آبی') ? '#3b82f6' :
                                       color.includes('سبز') ? '#22c55e' :
                                       color.includes('زرد') ? '#eab308' :
                                       color.includes('صورتی') ? '#ec4899' :
                                       color.includes('بنفش') ? '#a855f7' :
                                       '#6b7280'
                      }}
                      title={color}
                    />
                  ))}
                  {product.colors.length > 3 && (
                    <span className="text-xs text-gray-500 dark:text-gray-400">+{product.colors.length - 3}</span>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Add to Cart Button */}
          {showAddToCart && (
            <button
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
              className={`w-full py-2 px-4 rounded-md transition-colors duration-200 flex items-center justify-center space-x-2 rtl:space-x-reverse ${
                product.stock <= 0
                  ? 'bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                  : isInCart
                  ? 'bg-green-600 hover:bg-green-700 text-white'
                  : 'bg-primary-600 hover:bg-primary-700 dark:bg-primary-700 dark:hover:bg-primary-800 text-white'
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
      </Link>
    </div>
  );
};

export default ProductCard;