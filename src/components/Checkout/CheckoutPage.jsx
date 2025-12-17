import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '../../stores/cartStore';
import CheckoutStepper from './CheckoutStepper';
import ShippingForm from './ShippingForm';
import PaymentMethodSelector from './PaymentMethodSelector';
import OrderReview from './OrderReview';
import OrderSummary from './OrderSummary';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { items, updateQuantity, clearCart } = useCartStore();
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [orderData, setOrderData] = useState({
    shippingInfo: {},
    paymentInfo: {}
  });

  // Redirect if cart is empty
  React.useEffect(() => {
    if (items.length === 0) {
      navigate('/cart');
    }
  }, [items.length, navigate]);

  const handleShippingSubmit = (shippingInfo) => {
    setOrderData(prev => ({
      ...prev,
      shippingInfo
    }));
    setCurrentStep(2);
  };

  const handlePaymentSubmit = (paymentInfo) => {
    setOrderData(prev => ({
      ...prev,
      paymentInfo
    }));
    setCurrentStep(3);
  };

  const handleEdit = (section) => {
    if (section === 'shipping') {
      setCurrentStep(1);
    } else if (section === 'payment') {
      setCurrentStep(2);
    }
  };

  const generateOrderId = () => {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    return `${timestamp}${random}`.slice(-10);
  };

  const processOrder = async () => {
    setLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const orderId = generateOrderId();
      
      // Store order in localStorage for demo purposes
      const order = {
        id: orderId,
        items: items.map(item => ({
          productId: item.productId,
          name: item.product.name,
          price: item.price,
          quantity: item.quantity,
          image: item.product.image || item.product.images?.[0],
          selectedColor: item.selectedColor,
          selectedSize: item.selectedSize
        })),
        shippingInfo: orderData.shippingInfo,
        paymentInfo: orderData.paymentInfo,
        subtotal: items.reduce((sum, item) => sum + (item.quantity * item.price), 0),
        tax: items.reduce((sum, item) => sum + (item.quantity * item.price), 0) * 0.09,
        shippingCost: orderData.shippingInfo.deliveryMethod === 'express' ? 50000 : 
                     (items.reduce((sum, item) => sum + (item.quantity * item.price), 0) >= 500000 ? 0 : 50000),
        total: 0, // Will be calculated below
        orderDate: new Date().toISOString(),
        status: 'confirmed',
        estimatedDelivery: orderData.shippingInfo.deliveryMethod === 'express' ? 
                          '1-2 روز کاری' : '3-5 روز کاری',
        trackingNumber: 'TRK' + orderId.padStart(9, '0')
      };
      
      // Calculate final total
      order.total = order.subtotal + order.tax + order.shippingCost;
      
      // Save order
      const existingOrders = JSON.parse(localStorage.getItem('navidstore-orders') || '[]');
      existingOrders.push(order);
      localStorage.setItem('navidstore-orders', JSON.stringify(existingOrders));
      
      // Clear cart
      clearCart();
      
      // Navigate to confirmation
      navigate(`/order-confirmation/${orderId}`);
      
    } catch (error) {
      console.error('Order processing failed:', error);
      // Handle error - show error message
    } finally {
      setLoading(false);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <ShippingForm
            onSubmit={handleShippingSubmit}
            initialData={orderData.shippingInfo}
            loading={loading}
          />
        );
      case 2:
        return (
          <PaymentMethodSelector
            onSubmit={handlePaymentSubmit}
            initialData={orderData.paymentInfo}
            loading={loading}
          />
        );
      case 3:
        return (
          <OrderReview
            shippingInfo={orderData.shippingInfo}
            paymentInfo={orderData.paymentInfo}
            onEdit={handleEdit}
            onConfirm={processOrder}
            loading={loading}
          />
        );
      default:
        return null;
    }
  };

  if (items.length === 0) {
    return null; // Will redirect via useEffect
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">تسویه حساب</h1>
          <p className="text-gray-600">لطفاً مراحل زیر را دنبال کنید</p>
        </div>

        {/* Stepper */}
        <CheckoutStepper currentStep={currentStep} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {renderStepContent()}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <OrderSummary 
                editable={currentStep === 1}
                onUpdateQuantity={updateQuantity}
              />
            </div>
          </div>
        </div>

        {/* Progress Help */}
        {currentStep < 4 && (
          <div className="mt-8 bg-blue-50 rounded-lg p-4">
            <h3 className="font-semibold text-blue-900 mb-2">راهنمای مراحل:</h3>
            <div className="text-sm text-blue-800 space-y-1">
              <p><strong>مرحله ۱:</strong> اطلاعات شخصی و آدرس تحویل خود را وارد کنید</p>
              <p><strong>مرحله ۲:</strong> روش پرداخت مورد نظر خود را انتخاب کنید</p>
              <p><strong>مرحله ۳:</strong> تمام اطلاعات را بررسی و تأیید کنید</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CheckoutPage;