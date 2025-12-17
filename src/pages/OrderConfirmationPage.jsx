import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle, Package, Truck, Phone, Mail, Printer, ArrowLeft } from 'lucide-react';
import Breadcrumbs from '../components/Common/Breadcrumbs';

const OrderConfirmationPage = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load order from localStorage
    const loadOrder = () => {
      try {
        const orders = JSON.parse(localStorage.getItem('navidstore-orders') || '[]');
        const foundOrder = orders.find(o => o.id === orderId);
        
        if (foundOrder) {
          setOrder(foundOrder);
        }
      } catch (error) {
        console.error('Error loading order:', error);
      } finally {
        setLoading(false);
      }
    };

    loadOrder();
  }, [orderId]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fa-IR').format(price) + ' تومان';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const persianMonths = [
      'فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور',
      'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'
    ];
    
    return `${date.getDate()} ${persianMonths[date.getMonth()]} ${date.getFullYear()} - ${date.getHours()}:${date.getMinutes().toString().padStart(2, '0')}`;
  };

  const getPaymentMethodName = (method) => {
    const methods = {
      card: 'کارت بانکی',
      transfer: 'انتقال وجه',
      cash: 'پرداخت در محل'
    };
    return methods[method] || method;
  };

  const getStatusColor = (status) => {
    const colors = {
      confirmed: 'text-green-600',
      processing: 'text-blue-600',
      shipped: 'text-purple-600',
      delivered: 'text-green-600',
      cancelled: 'text-red-600'
    };
    return colors[status] || 'text-gray-600';
  };

  const getStatusText = (status) => {
    const statuses = {
      confirmed: 'تأیید شده',
      processing: 'در حال پردازش',
      shipped: 'ارسال شده',
      delivered: 'تحویل داده شده',
      cancelled: 'لغو شده'
    };
    return statuses[status] || status;
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-16">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">در حال بارگذاری اطلاعات سفارش...</p>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Breadcrumbs items={[
          { label: 'خانه', href: '/' },
          { label: 'سفارش یافت نشد', href: '/order-not-found' }
        ]} />
        
        <div className="text-center py-16">
          <div className="bg-red-100 rounded-full h-16 w-16 mx-auto mb-4 flex items-center justify-center">
            <Package className="h-8 w-8 text-red-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">سفارش یافت نشد</h1>
          <p className="text-gray-600 mb-8">متأسفانه سفارش مورد نظر یافت نشد.</p>
          <Link
            to="/"
            className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors inline-flex items-center"
          >
            <ArrowLeft className="ml-2 h-4 w-4" />
            بازگشت به خانه
          </Link>
        </div>
      </div>
    );
  }

  const breadcrumbItems = [
    { label: 'خانه', href: '/' },
    { label: 'تأیید سفارش', href: `/order-confirmation/${orderId}` },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <Breadcrumbs items={breadcrumbItems} />
      
      <div className="max-w-4xl mx-auto">
        {/* Success Header */}
        <div className="text-center mb-8">
          <CheckCircle className="mx-auto h-20 w-20 text-green-500 mb-6" />
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            سفارش شما با موفقیت ثبت شد!
          </h1>
          <p className="text-xl text-gray-600 mb-2">
            سفارش شما تأیید شده و در حال پردازش است
          </p>
          <p className="text-lg text-primary-600 font-semibold">
            شماره سفارش: #{order.id}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Order Status */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">وضعیت سفارش</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="flex items-center mb-3">
                    <div className="bg-green-100 rounded-full p-2 ml-3">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">تأیید سفارش</p>
                      <p className="text-sm text-gray-500">{formatDate(order.orderDate)}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center mb-3">
                    <div className="bg-blue-100 rounded-full p-2 ml-3">
                      <Package className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">آماده‌سازی سفارش</p>
                      <p className="text-sm text-gray-500">۲۴-۴۸ ساعت آینده</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <div className="bg-purple-100 rounded-full p-2 ml-3">
                      <Truck className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">ارسال</p>
                      <p className="text-sm text-gray-500">{order.estimatedDelivery}</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-3">اطلاعات پیگیری</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">کد رهگیری:</span>
                      <span className="font-mono text-sm bg-white px-2 py-1 rounded border">
                        {order.trackingNumber}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">وضعیت:</span>
                      <span className={`font-semibold ${getStatusColor(order.status)}`}>
                        {getStatusText(order.status)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">زمان سفارش:</span>
                      <span className="text-sm">{formatDate(order.orderDate)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Order Items */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">محصولات سفارش</h2>
              
              <div className="space-y-4">
                {order.items.map((item, index) => (
                  <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg border border-gray-200"
                    />
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{item.name}</h3>
                      {item.selectedColor && (
                        <p className="text-sm text-gray-500">رنگ: {item.selectedColor}</p>
                      )}
                      {item.selectedSize && (
                        <p className="text-sm text-gray-500">سایز: {item.selectedSize}</p>
                      )}
                      <p className="text-sm text-gray-500">تعداد: {item.quantity}</p>
                    </div>
                    <div className="text-left">
                      <p className="font-semibold">{formatPrice(item.price * item.quantity)}</p>
                      <p className="text-sm text-gray-500">{formatPrice(item.price)} هر عدد</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping Information */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">اطلاعات ارسال</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">تحویل گیرنده</h3>
                  <p className="text-gray-700">{order.shippingInfo.firstName} {order.shippingInfo.lastName}</p>
                  <p className="text-gray-700">{order.shippingInfo.phone}</p>
                  <p className="text-gray-700">{order.shippingInfo.email}</p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">آدرس تحویل</h3>
                  <p className="text-gray-700">
                    {order.shippingInfo.province}، {order.shippingInfo.city}
                  </p>
                  <p className="text-gray-700">{order.shippingInfo.address}</p>
                  <p className="text-gray-700">کد پستی: {order.shippingInfo.postalCode}</p>
                </div>
              </div>
              
              {order.shippingInfo.specialInstructions && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <h3 className="font-semibold text-gray-900 mb-2">توضیحات اضافی</h3>
                  <p className="text-gray-700">{order.shippingInfo.specialInstructions}</p>
                </div>
              )}
            </div>

            {/* Payment Information */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">اطلاعات پرداخت</h2>
              
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-semibold text-gray-900">
                    {getPaymentMethodName(order.paymentInfo.method)}
                  </p>
                  {order.paymentInfo.method === 'card' && order.paymentInfo.cardData?.cardNumber && (
                    <p className="text-sm text-gray-500">
                      کارت: **** **** **** {order.paymentInfo.cardData.cardNumber.slice(-4)}
                    </p>
                  )}
                </div>
                <div className="text-left">
                  <p className="text-2xl font-bold text-primary-600">{formatPrice(order.total)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sticky top-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">خلاصه سفارش</h2>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">جمع کل محصولات:</span>
                  <span className="font-medium">{formatPrice(order.subtotal)}</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600">مالیات:</span>
                  <span className="font-medium">{formatPrice(order.tax)}</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600">هزینه ارسال:</span>
                  <span className="font-medium">
                    {order.shippingCost === 0 ? 'رایگان' : formatPrice(order.shippingCost)}
                  </span>
                </div>
                
                <div className="flex justify-between items-center text-lg font-bold border-t border-gray-200 pt-3">
                  <span>مبلغ کل:</span>
                  <span className="text-primary-600">{formatPrice(order.total)}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-6 space-y-3">
                <button
                  onClick={handlePrint}
                  className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 px-4 rounded-lg font-semibold transition-colors flex items-center justify-center"
                >
                  <Printer className="ml-2 h-4 w-4" />
                  چاپ فاکتور
                </button>
                
                <Link
                  to="/"
                  className="w-full bg-primary-600 hover:bg-primary-700 text-white py-3 px-4 rounded-lg font-semibold transition-colors text-center block"
                >
                  ادامه خرید
                </Link>
              </div>

              {/* Support */}
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <h3 className="font-semibold text-blue-900 mb-2">نیاز به کمک دارید؟</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center text-blue-800">
                    <Phone className="h-4 w-4 ml-2" />
                    <span dir="ltr">۰۲۱-۱۲۳۴۵۶۷۸</span>
                  </div>
                  <div className="flex items-center text-blue-800">
                    <Mail className="h-4 w-4 ml-2" />
                    <span>support@navidstore.com</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Email Confirmation Notice */}
        <div className="mt-8 bg-green-50 rounded-lg p-6">
          <div className="flex items-center mb-3">
            <Mail className="h-6 w-6 text-green-600 ml-3" />
            <h3 className="font-semibold text-green-900">ایمیل تأیید ارسال شد</h3>
          </div>
          <p className="text-green-800">
            یک ایمیل تأیید به آدرس <strong>{order.shippingInfo.email}</strong> ارسال شده است که شامل جزئیات کامل سفارش و کد رهگیری می‌باشد.
            همچنین می‌توانید از طریق این صفحه وضعیت سفارش خود را پیگیری کنید.
          </p>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmationPage;