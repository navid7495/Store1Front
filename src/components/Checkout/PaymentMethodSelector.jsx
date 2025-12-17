import React, { useState } from 'react';
import { CreditCard, Building2, Banknote } from 'lucide-react';

const PaymentMethodSelector = ({ onSubmit, initialData = {}, loading = false }) => {
  const [selectedMethod, setSelectedMethod] = useState(initialData.method || 'card');
  const [saveCard, setSaveCard] = useState(initialData.saveCard || false);
  const [cardData, setCardData] = useState({
    cardNumber: initialData.cardNumber || '',
    expiryDate: initialData.expiryDate || '',
    cvv: initialData.cvv || '',
    cardholderName: initialData.cardholderName || '',
    ...initialData.cardData
  });
  const [errors, setErrors] = useState({});

  const paymentMethods = [
    {
      id: 'card',
      name: 'کارت بانکی',
      description: 'پرداخت با کارت‌های عضو شبکه شتاب',
      icon: CreditCard,
      color: 'blue'
    },
    {
      id: 'transfer',
      name: 'انتقال وجه',
      description: 'پرداخت از طریق واریز به حساب',
      icon: Building2,
      color: 'green'
    },
    {
      id: 'cash',
      name: 'پرداخت در محل',
      description: 'پرداخت نقدی هنگام تحویل کالا',
      icon: Banknote,
      color: 'purple'
    }
  ];

  const validateCardData = () => {
    const newErrors = {};

    if (selectedMethod === 'card') {
      if (!cardData.cardNumber.trim()) {
        newErrors.cardNumber = 'شماره کارت الزامی است';
      } else if (!/^[0-9]{16}$/.test(cardData.cardNumber.replace(/\s/g, ''))) {
        newErrors.cardNumber = 'شماره کارت باید ۱۶ رقم باشد';
      }

      if (!cardData.expiryDate.trim()) {
        newErrors.expiryDate = 'تاریخ انقضا الزامی است';
      } else if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardData.expiryDate)) {
        newErrors.expiryDate = 'فرمت تاریخ نامعتبر است (MM/YY)';
      }

      if (!cardData.cvv.trim()) {
        newErrors.cvv = 'CVV الزامی است';
      } else if (!/^[0-9]{3,4}$/.test(cardData.cvv)) {
        newErrors.cvv = 'CVV باید ۳ یا ۴ رقم باشد';
      }

      if (!cardData.cardholderName.trim()) {
        newErrors.cardholderName = 'نام روی کارت الزامی است';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleMethodChange = (methodId) => {
    setSelectedMethod(methodId);
    setErrors({});
  };

  const handleCardDataChange = (field, value) => {
    let formattedValue = value;

    // Format card number
    if (field === 'cardNumber') {
      formattedValue = value.replace(/\D/g, '').replace(/(\d{4})(?=\d)/g, '$1 ').trim();
      if (formattedValue.length > 19) formattedValue = formattedValue.substring(0, 19);
    }

    // Format expiry date
    if (field === 'expiryDate') {
      formattedValue = value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2').trim();
      if (formattedValue.length > 5) formattedValue = formattedValue.substring(0, 5);
    }

    // Format CVV
    if (field === 'cvv') {
      formattedValue = value.replace(/\D/g, '').trim();
      if (formattedValue.length > 4) formattedValue = formattedValue.substring(0, 4);
    }

    setCardData(prev => ({
      ...prev,
      [field]: formattedValue
    }));

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateCardData()) {
      return;
    }

    const paymentData = {
      method: selectedMethod,
      saveCard,
      ...(selectedMethod === 'card' && { cardData })
    };

    onSubmit(paymentData);
  };

  const getSecurityIndicators = () => {
    if (selectedMethod !== 'card') return null;

    const indicators = [
      { text: 'رمزنگاری SSL 256 بیتی', active: true },
      { text: 'پرداخت امن بانکی', active: true },
      { text: 'حفاظت از اطلاعات کارت', active: true }
    ];

    return (
      <div className="mt-4 p-3 bg-green-50 rounded-lg">
        <div className="flex items-center mb-2">
          <svg className="h-5 w-5 text-green-500 ml-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
          </svg>
          <span className="text-sm font-medium text-green-800">پرداخت امن</span>
        </div>
        <div className="space-y-1">
          {indicators.map((indicator, index) => (
            <div key={index} className="flex items-center text-xs text-green-700">
              <svg className="h-3 w-3 ml-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              {indicator.text}
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-6">روش پرداخت</h2>

      {/* Payment Method Selection */}
      <div className="space-y-4 mb-8">
        {paymentMethods.map((method) => {
          const Icon = method.icon;
          const isSelected = selectedMethod === method.id;

          return (
            <label
              key={method.id}
              className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                isSelected
                  ? `border-${method.color}-500 bg-${method.color}-50`
                  : 'border-gray-200 hover:bg-gray-50'
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                value={method.id}
                checked={isSelected}
                onChange={() => handleMethodChange(method.id)}
                className="ml-4"
              />
              <div className="flex items-center">
                <div className={`p-2 rounded-lg ${isSelected ? `bg-${method.color}-100` : 'bg-gray-100'}`}>
                  <Icon className={`h-6 w-6 ${isSelected ? `text-${method.color}-600` : 'text-gray-600'}`} />
                </div>
                <div className="mr-4">
                  <p className={`font-medium ${isSelected ? 'text-gray-900' : 'text-gray-700'}`}>
                    {method.name}
                  </p>
                  <p className="text-sm text-gray-500">{method.description}</p>
                </div>
              </div>
            </label>
          );
        })}
      </div>

      {/* Card Payment Form */}
      {selectedMethod === 'card' && (
        <div className="border-t border-gray-200 pt-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">اطلاعات کارت</h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                شماره کارت *
              </label>
              <input
                type="text"
                value={cardData.cardNumber}
                onChange={(e) => handleCardDataChange('cardNumber', e.target.value)}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                  errors.cardNumber ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="1234 5678 9012 3456"
                dir="ltr"
              />
              {errors.cardNumber && (
                <p className="mt-1 text-sm text-red-600">{errors.cardNumber}</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  تاریخ انقضا *
                </label>
                <input
                  type="text"
                  value={cardData.expiryDate}
                  onChange={(e) => handleCardDataChange('expiryDate', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                    errors.expiryDate ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="MM/YY"
                  dir="ltr"
                />
                {errors.expiryDate && (
                  <p className="mt-1 text-sm text-red-600">{errors.expiryDate}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  CVV *
                </label>
                <input
                  type="text"
                  value={cardData.cvv}
                  onChange={(e) => handleCardDataChange('cvv', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                    errors.cvv ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="123"
                  dir="ltr"
                />
                {errors.cvv && (
                  <p className="mt-1 text-sm text-red-600">{errors.cvv}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                نام روی کارت *
              </label>
              <input
                type="text"
                value={cardData.cardholderName}
                onChange={(e) => handleCardDataChange('cardholderName', e.target.value)}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                  errors.cardholderName ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="نام کامل دارنده کارت"
              />
              {errors.cardholderName && (
                <p className="mt-1 text-sm text-red-600">{errors.cardholderName}</p>
              )}
            </div>
          </div>

          {/* Save Card Option */}
          <div className="mt-4">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={saveCard}
                onChange={(e) => setSaveCard(e.target.checked)}
                className="ml-2"
              />
              <span className="text-sm text-gray-700">
                اطلاعات کارت را برای سفارش‌های بعدی ذخیره کن
              </span>
            </label>
          </div>

          {/* Security Indicators */}
          {getSecurityIndicators()}
        </div>
      )}

      {/* Bank Transfer Information */}
      {selectedMethod === 'transfer' && (
        <div className="border-t border-gray-200 pt-6">
          <div className="bg-blue-50 rounded-lg p-4">
            <h3 className="font-semibold text-blue-900 mb-2">اطلاعات واریز</h3>
            <div className="space-y-2 text-sm text-blue-800">
              <p><strong>نام بانک:</strong> بانک ملت</p>
              <p><strong>شماره حساب:</strong> ۱۲۳۴۵۶۷۸۹۰</p>
              <p><strong>شماره کارت:</strong> ۶۱۰۴-۱۲۳۴-۵۶۷۸-۹۰۱۲</p>
              <p><strong>به نام:</strong> شرکت نویداستور</p>
              <p className="text-xs text-blue-600 mt-2">
                لطفاً پس از واریز وجه، رسید را به شماره ۰۹۱۲۳۴۵۶۷۸۹ ارسال کنید
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Cash on Delivery Information */}
      {selectedMethod === 'cash' && (
        <div className="border-t border-gray-200 pt-6">
          <div className="bg-green-50 rounded-lg p-4">
            <h3 className="font-semibold text-green-900 mb-2">پرداخت در محل</h3>
            <div className="space-y-2 text-sm text-green-800">
              <p>• پرداخت نقدی هنگام تحویل کالا</p>
              <p>• امکان پرداخت با کارت بانکی به صورت POS</p>
              <p>• بررسی سلامت کالا قبل از پرداخت</p>
              <p>• امکان بازگشت کالا در صورت عدم رضایت</p>
            </div>
          </div>
        </div>
      )}

      {/* Submit Button */}
      <div className="mt-8">
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary-600 hover:bg-primary-700 disabled:bg-gray-400 text-white py-3 px-6 rounded-lg font-semibold transition-colors"
        >
          {loading ? 'در حال پردازش...' : 'ادامه به بررسی سفارش'}
        </button>
      </div>
    </form>
  );
};

export default PaymentMethodSelector;