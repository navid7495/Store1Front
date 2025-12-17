import { Link } from 'react-router-dom';
import { Trash2, ShoppingBag, Calculator, Truck } from 'lucide-react';
import { useCartStore } from '../stores/cartStore';
import QuantitySelector from '../components/Product/QuantitySelector';
import Breadcrumbs from '../components/Common/Breadcrumbs';
import CartItem from '../components/Cart/CartItem';

const CartPage = () => {
  const { 
    items, 
    totalItems, 
    subtotal, 
    tax, 
    shippingCost, 
    finalTotal, 
    clearCart,
    formatPrice,
    taxRate,
    freeShippingThreshold,
    getCartValidation,
    getCartStats
  } = useCartStore();

  const breadcrumbItems = [
    { label: 'خانه', href: '/' },
    { label: 'سبد خرید', href: '/cart' },
  ];

  const validation = getCartValidation();
  const stats = getCartStats();
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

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
            className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors inline-block"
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
                <div className="flex items-center space-x-4">
                  <button
                    onClick={clearCart}
                    className="text-red-600 hover:text-red-700 text-sm font-medium hover:underline"
                  >
                    پاک کردن سبد
                  </button>
                </div>
              </div>
              
              {/* Cart Validation Messages */}
              {!validation.isValid && (
                <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-md">
                  <h4 className="text-sm font-medium text-red-800 mb-2">مشکلات سبد خرید:</h4>
                  <ul className="text-sm text-red-700 list-disc list-inside">
                    {validation.issues.map((issue, index) => (
                      <li key={index}>{issue}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            
            <div className="divide-y divide-gray-200">
              {items.map((item) => (
                <CartItem key={`${item.productId}-${item.selectedColor}-${item.selectedSize}`} item={item} />
              ))}
            </div>
          </div>
          
          {/* Continue Shopping */}
          <div className="mt-6">
            <Link
              to="/"
              className="text-primary-600 hover:text-primary-700 font-medium hover:underline"
            >
              ← ادامه خرید
            </Link>
          </div>
        </div>
        
        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sticky top-8">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
              <Calculator className="ml-2" size={20} />
              خلاصه سفارش
            </h3>
            
            {/* Cart Stats */}
            <div className="mb-4 p-3 bg-blue-50 rounded-md">
              <div className="text-sm text-blue-800">
                <p>محصولات منحصر به فرد: {stats.uniqueProducts}</p>
                <p>میانگین قیمت: {formatPrice(stats.averageItemPrice)}</p>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">مجموع آیتم‌ها:</span>
                <span className="font-medium">{totalItems} عدد</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">جمع کل:</span>
                <span className="font-medium">{formatPrice(subtotal)}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">مالیات ({(taxRate * 100).toFixed(0)}%):</span>
                <span className="font-medium">{formatPrice(tax)}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-gray-600 flex items-center">
                  <Truck className="ml-1" size={16} />
                  هزینه ارسال:
                </span>
                <span className="font-medium">
                  {shippingCost === 0 ? (
                    <span className="text-green-600">رایگان</span>
                  ) : (
                    formatPrice(shippingCost)
                  )}
                </span>
              </div>
              
              {remainingForFreeShipping > 0 && (
                <div className="text-sm text-gray-500 bg-gray-50 p-3 rounded-md">
                  برای ارسال رایگان {formatPrice(remainingForFreeShipping)} دیگر خرید کنید
                </div>
              )}
              
              <div className="border-t border-gray-200 pt-3">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900">مبلغ قابل پرداخت:</span>
                  <span className="text-xl font-bold text-primary-600">
                    {formatPrice(finalTotal)}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="mt-6 pt-6 border-t border-gray-200 space-y-3">
              <Link
                to="/checkout"
                className="w-full bg-primary-600 hover:bg-primary-700 text-white py-3 px-6 rounded-lg font-semibold text-center block transition-colors"
              >
                ادامه فرآیند خرید
              </Link>
              
              <Link
                to="/"
                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 px-6 rounded-lg font-semibold text-center block transition-colors"
              >
                ادامه خرید
              </Link>
            </div>
            
            {/* Security Notice */}
            <div className="mt-6 p-4 bg-green-50 rounded-lg">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M7a5 5 9V5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="mr-3">
                  <p className="text-sm text-green-800">
                    🔒 خرید امن با ضمانت بازگشت وجه
                  </p>
                </div>
              </div>
            </div>
            
            {/* Accepted Payment Methods */}
            <div className="mt-4 text-center">
              <p className="text-xs text-gray-500 mb-2">روش‌های پرداخت قابل قبول:</p>
              <div className="flex justify-center space-x-2">
                <span className="text-xs bg-gray-100 px-2 py-1 rounded">کارت بانکی</span>
                <span className="text-xs bg-gray-100 px-2 py-1 rounded">پرداخت در محل</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;