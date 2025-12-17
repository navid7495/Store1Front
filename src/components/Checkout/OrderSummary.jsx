import React from 'react';
import { useCartStore } from '../../stores/cartStore';

const OrderSummary = ({ editable = false, onUpdateQuantity }) => {
  const { items, subtotal, tax, shippingCost, finalTotal, taxRate, formatPrice } = useCartStore();

  const handleQuantityChange = (productId, newQuantity, selectedColor = '', selectedSize = '') => {
    if (onUpdateQuantity) {
      onUpdateQuantity(productId, newQuantity, selectedColor, selectedSize);
    }
  };

  const isEligibleForFreeShipping = subtotal >= 500000; // Free shipping threshold

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-4">خلاصه سفارش</h2>
      
      {/* Items */}
      <div className="space-y-4 mb-6">
        {items.map((item) => (
          <div key={`${item.productId}-${item.selectedColor}-${item.selectedSize}`} className="flex items-center space-x-3">
            <img
              src={item.product.image || item.product.images?.[0]}
              alt={item.product.name}
              className="w-16 h-16 object-cover rounded-lg border border-gray-200"
            />
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-gray-900 text-sm truncate">{item.product.name}</h3>
              {item.selectedColor && (
                <p className="text-xs text-gray-500">رنگ: {item.selectedColor}</p>
              )}
              {item.selectedSize && (
                <p className="text-xs text-gray-500">سایز: {item.selectedSize}</p>
              )}
              <div className="flex items-center mt-1">
                {editable && (
                  <div className="flex items-center border border-gray-300 rounded">
                    <button
                      onClick={() => handleQuantityChange(item.productId, item.quantity - 1, item.selectedColor, item.selectedSize)}
                      className="px-2 py-1 text-gray-600 hover:text-gray-800"
                      disabled={item.quantity <= 1}
                    >
                      -
                    </button>
                    <span className="px-3 py-1 text-sm font-medium min-w-[2rem] text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => handleQuantityChange(item.productId, item.quantity + 1, item.selectedColor, item.selectedSize)}
                      className="px-2 py-1 text-gray-600 hover:text-gray-800"
                      disabled={item.quantity >= (item.product?.stock || 999)}
                    >
                      +
                    </button>
                  </div>
                )}
                {!editable && (
                  <span className="text-xs text-gray-500">تعداد: {item.quantity}</span>
                )}
              </div>
            </div>
            <div className="text-left">
              <p className="font-semibold text-sm">
                {formatPrice(item.quantity * item.price)}
              </p>
              {item.quantity > 1 && (
                <p className="text-xs text-gray-500">
                  {formatPrice(item.price)} هر عدد
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Pricing Breakdown */}
      <div className="border-t border-gray-200 pt-4 space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-gray-600">جمع کل محصولات:</span>
          <span className="font-medium">{formatPrice(subtotal)}</span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-gray-600">مالیات ({Math.round(taxRate * 100)}%):</span>
          <span className="font-medium">{formatPrice(tax)}</span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-gray-600">هزینه ارسال:</span>
          <span className={`font-medium ${isEligibleForFreeShipping ? 'text-green-600' : ''}`}>
            {isEligibleForFreeShipping ? 'رایگان' : formatPrice(shippingCost)}
          </span>
        </div>
        
        {!isEligibleForFreeShipping && (
          <div className="bg-blue-50 rounded-lg p-3">
            <p className="text-sm text-blue-800">
              برای ارسال رایگان تا {formatPrice(500000 - subtotal)} دیگر خرید کنید
            </p>
          </div>
        )}
        
        <div className="flex justify-between items-center text-lg font-bold border-t border-gray-200 pt-3">
          <span>مبلغ قابل پرداخت:</span>
          <span className="text-primary-600">{formatPrice(finalTotal)}</span>
        </div>
      </div>

      {/* Security Notice */}
      <div className="mt-4 bg-green-50 rounded-lg p-3">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="mr-3">
            <p className="text-sm text-green-800">
              پرداخت شما با رمزنگاری SSL امن است
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;