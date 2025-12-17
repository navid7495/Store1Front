import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useCartStore } from '../../stores/cartStore';

const CartIcon = () => {
  const { totalItems, toggleCart } = useCartStore();

  return (
    <div className="relative">
      <button 
        onClick={toggleCart}
        className="relative p-2 hover:bg-gray-100 rounded-full transition-colors group"
        aria-label={`سبد خرید - ${totalItems} آیتم`}
      >
        <ShoppingCart 
          size={24} 
          className="text-gray-700 group-hover:text-primary-600 transition-colors" 
        />
        
        {/* Badge with animation */}
        {totalItems > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium animate-bounce">
            {totalItems > 99 ? '99+' : totalItems}
          </span>
        )}
        
        {/* Pulse effect when items are added */}
        {totalItems > 0 && (
          <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-400 rounded-full animate-ping opacity-75"></span>
        )}
      </button>
      
      {/* Quick preview tooltip */}
      {totalItems > 0 && (
        <div className="absolute top-full right-0 mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg p-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
          <div className="text-sm font-medium text-gray-900 mb-2">
            سبد خرید شما
          </div>
          <div className="text-xs text-gray-600 mb-3">
            {totalItems} آیتم در سبد خرید
          </div>
          <Link
            to="/cart"
            className="w-full bg-primary-600 hover:bg-primary-700 text-white text-xs py-2 px-3 rounded-md transition-colors text-center block"
          >
            مشاهده سبد خرید
          </Link>
        </div>
      )}
    </div>
  );
};

export default CartIcon;