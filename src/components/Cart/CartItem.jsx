import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { useCartStore } from '../../stores/cartStore';
import QuantitySelector from '../Product/QuantitySelector';

const CartItem = ({ item }) => {
  const { updateQuantity, removeItem } = useCartStore();

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fa-IR').format(price) + ' تومان';
  };

  const handleQuantityChange = (newQuantity) => {
    updateQuantity(item.productId, newQuantity, item.selectedColor, item.selectedSize);
  };

  const handleRemove = () => {
    removeItem(item.productId, item.selectedColor, item.selectedSize);
  };

  return (
    <div className="p-6">
      <div className="flex items-center space-x-4">
        {/* Product Image */}
        <Link to={`/product/${item.productId}`} className="flex-shrink-0">
          <img
            src={item.product.image}
            alt={item.product.name}
            className="w-20 h-20 object-cover rounded-lg hover:opacity-75 transition-opacity"
          />
        </Link>
        
        {/* Product Info */}
        <div className="flex-1 min-w-0">
          <Link 
            to={`/product/${item.productId}`}
            className="text-lg font-medium text-gray-900 hover:text-primary-600 line-clamp-2 block"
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
          
          {/* Stock Status */}
          {item.product.stock <= 5 && (
            <p className="text-sm text-orange-600 mt-1">
              تنها {item.product.stock} عدد باقی مانده
            </p>
          )}
          
          {/* Price */}
          <p className="text-lg font-semibold text-primary-600 mt-2">
            {formatPrice(item.price)}
          </p>
        </div>
        
        {/* Quantity and Remove Controls */}
        <div className="flex flex-col items-end space-y-3">
          {/* Quantity Selector */}
          <QuantitySelector
            quantity={item.quantity}
            onChange={handleQuantityChange}
            max={item.product.stock}
            size="sm"
          />
          
          {/* Item Total */}
          <div className="text-right">
            <p className="text-sm text-gray-500">مجموع:</p>
            <p className="font-semibold text-gray-900">
              {formatPrice(item.quantity * item.price)}
            </p>
          </div>
          
          {/* Remove Button */}
          <button
            onClick={handleRemove}
            className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-full transition-colors"
            aria-label="حذف از سبد"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;