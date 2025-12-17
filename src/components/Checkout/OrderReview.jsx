wimport React from 'react';
import { useCartStore } from '../../stores/cartStore';

const OrderReview = ({ shippingInfo, paymentInfo, onEdit, onConfirm, loading = false }) => {
  const { items, subtotal, tax, shippingCost, taxRate, formatPrice } = useCartStore();

  const isEligibleForFreeShipping = subtotal >= 500000;
  const expressShippingCost = 50000;
  const finalShippingCost = shippingInfo?.deliveryMethod === 'express' ? expressShippingCost : shippingCost;
  const finalOrderTotal = subtotal + tax + finalShippingCost;

  const getPaymentMethodName = (method) => {
    const methods = {
      card: 'کارت بانکی',
      transfer: 'انتقال وجه',
      cash: 'پرداخت در محل'
    };
    return methods[method] || method;
  };

  const getDeliveryTime = () => {
    if (shippingInfo?.deliveryMethod === 'express') {
      return '۱-۲ روز کاری';
    }
    return '۳-۵ روز کاری';
  };

  const getDeliveryDate = () => {
    const now = new Date();
    const daysToAdd = shippingInfo?.deliveryMethod === 'express' ? 2 : 5;
    const deliveryDate = new Date(now.getTime() + (daysToAdd * 24 * 60 * 60 * 1000));
    
    // Persian date formatting
    const persianMonths = [
      'فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور',
      'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'
    ];
    
    return `${deliveryDate.getDate()} ${persianMonths[deliveryDate.getMonth()]} ${deliveryDate.getFullYear()}`;
  };

  const getCardDisplay = (cardData) => {
    if (!cardData?.cardNumber) return null;
    const lastFour = cardData.cardNumber.slice(-4);
    return `**** **** **** ${lastFour}`;
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-6">بررسی سفارش</h2>

      {/* Order Items */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900">محصولات</h3>
          <button
            onClick={() => onEdit('shipping')}
            className="text-primary-600 hover:text-primary-700 text-sm font-medium"
          >
            ویرایش
          </button>
        </div>
        
        <div className="space-y-4">
          {items.map((item) => (
            <div key={`${item.productId}-${item.selectedColor}-${item.selectedSize}`} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <img
                src={item.product.image || item.product.images?.[0]}
                alt={item.product.name}
                className="w-16 h-16 object-cover rounded-lg border border-gray-200"
              />
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-gray-900">{item.product.name}</h4>
                {item.selectedColor && (
                  <p className="text-sm text-gray-500">رنگ: {item.selectedColor}</p>
                )}
                {item.selectedSize && (
                  <p className="text-sm text-gray-500">سایز: {item.selectedSize}</p>
                )}
                <p className="text-sm text-gray-500">تعداد: {item.quantity}</p>
              </div>
              <div className="text-left">
                <p className="font-semibold">{formatPrice(item.quantity * item.price)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Shipping Information */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900">اطلاعات ارسال</h3>
          <button
            onClick={() => onEdit('shipping')}
            className="text-primary-600 hover:text-primary-700 text-sm font-medium"
          >
            ویرایش
          </button>
        </div>
        
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium text-gray-900 mb-2">تحویل گیرنده</h4>
              <p className="text-gray-700">{shippingInfo?.firstName} {shippingInfo?.lastName}</p>
              <p className="text-gray-700">{shippingInfo?.phone}</p>
              <p className="text-gray-700">{shippingInfo?.email}</p>
            </div>
            
            <div>
              <h4 className="font-medium text-gray-900 mb-2">آدرس تحویل</h4>
              <p className="text-gray-700">
                {shippingInfo?.province}، {shippingInfo?.city}
              </p>
              <p className="text-gray-700">{shippingInfo?.address}</p>
              <p className="text-gray-700">کد پستی: {shippingInfo?.postalCode}</p>
            </div>
          </div>
          
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex justify-between items-center">
              <div>
                <p className="font-medium text-gray-900">
                  {shippingInfo?.deliveryMethod === 'express' ? 'ارسال فوری' : 'ارسال عادی'}
                </p>
                <p className="text-sm text-gray-500">
                  زمان تحویل: {getDeliveryTime()} ({getDeliveryDate()})
                </p>
                {shippingInfo?.specialInstructions && (
                  <p className="text-sm text-gray-500 mt-1">
                    توضیحات: {shippingInfo.specialInstructions}
                  </p>
                )}
              </div>
              <p className="font-semibold">
                {shippingInfo?.deliveryMethod === 'express' ? 
                  formatPrice(expressShippingCost) : 
                  (isEligibleForFreeShipping ? 'رایگان' : formatPrice(shippingCost))
                }
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Information */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900">روش پرداخت</h3>
          <button
            onClick={() => onEdit('payment')}
            className="text-primary-600 hover:text-primary-700 text-sm font-medium"
          >
            ویرایش
          </button>
        </div>
        
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex justify-between items-center">
            <div>
              <p className="font-medium text-gray-900">
                {getPaymentMethodName(paymentInfo?.method)}
              </p>
              {paymentInfo?.method === 'card' && paymentInfo?.cardData && (
                <p className="text-sm text-gray-500">
                  کارت: {getCardDisplay(paymentInfo.cardData)}
                </p>
              )}
              {paymentInfo?.saveCard && (
                <p className="text-xs text-blue-600 mt-1">اطلاعات کارت ذخیره شد</p>
              )}
            </div>
            <div className="text-right">
              {paymentInfo?.method === 'cash' && (
                <p className="text-sm text-gray-500">پرداخت هنگام تحویل</p>
              )}
              {paymentInfo?.method === 'transfer' && (
                <p className="text-sm text-gray-500">انتقال وجه</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Order Total */}
      <div className="border-t border-gray-200 pt-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">خلاصه مبلغ</h3>
        
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-gray-600">جمع کل محصولات:</span>
            <span className="font-medium">{formatPrice(subtotal)}</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-gray-600">مالیات ({Math.round(taxRate * 100)}%):</span>
            <span className="font-medium">{formatPrice(tax)}</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-gray-600">هزینه ارسال:</span>
            <span className={`font-medium ${!isEligibleForFreeShipping && shippingInfo?.deliveryMethod !== 'express' ? '' : 'text-green-600'}`}>
              {shippingInfo?.deliveryMethod === 'express' ? 
                formatPrice(expressShippingCost) : 
                (isEligibleForFreeShipping ? 'رایگان' : formatPrice(shippingCost))
              }
            </span>
          </div>
          
          {shippingInfo?.deliveryMethod === 'express' && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">هزینه اضافی ارسال فوری:</span>
              <span className="text-gray-500">+{formatPrice(expressShippingCost - shippingCost)}</span>
            </div>
          )}
          
          <div className="flex justify-between items-center text-lg font-bold border-t border-gray-200 pt-3">
            <span>مبلغ قابل پرداخت:</span>
            <span className="text-primary-600">{formatPrice(finalOrderTotal)}</span>
          </div>
        </div>
      </div>

      {/* Terms and Conditions */}
      <div className="mt-8 p-4 bg-blue-50 rounded-lg">
        <h4 className="font-medium text-blue-900 mb-2">شرایط و قوانین</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• با کلیک روی "تأیید سفارش"، شما با <a href="#" className="underline">قوانین و مقررات</a> ما موافقت می‌کنید</li>
          <li>• محصولات در صورت موجودی ارسال خواهند شد</li>
          <li>• در صورت عدم موجودی، مبلغ طی ۲۴-۴۸ ساعت بازگشت داده می‌شود</li>
          <li>• امکان بازگشت کالا تا ۷ روز پس از تحویل وجود دارد</li>
        </ul>
      </div>

      {/* Confirm Button */}
      <div className="mt-8">
        <button
          onClick={onConfirm}
          disabled={loading}
          className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white py-4 px-6 rounded-lg font-semibold text-lg transition-colors"
        >
          {loading ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white ml-2"></div>
              در حال ثبت سفارش...
            </div>
          ) : (
            `تأیید سفارش و پرداخت ${formatPrice(finalOrderTotal)}`
          )}
        </button>
      </div>

      {/* Security Notice */}
      <div className="mt-4 bg-green-50 rounded-lg p-3">
        <div className="flex items-center">
          <svg className="h-5 w-5 text-green-400 ml-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
          </svg>
          <div>
            <p className="text-sm text-green-800 font-medium">
              سفارش شما با بالاترین استانداردهای امنیتی پردازش می‌شود
            </p>
            <p className="text-xs text-green-600 mt-1">
              اطلاعات شما با رمزنگاری SSL محافظت می‌شود
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderReview;