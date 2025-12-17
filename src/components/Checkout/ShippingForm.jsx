import React, { useState } from 'react';

const iranProvinces = [
  'آذربایجان شرقی', 'آذربایجان غربی', 'اردبیل', 'اصفهان', 'البرز', 'ایلام', 'بوشهر',
  'تهران', 'چهارمحال و بختیاری', 'خراسان جنوبی', 'خراسان رضوی', 'خراسان شمالی',
  'خوزستان', 'زنجان', 'سمنان', 'سیستان و بلوچستان', 'فارس', 'قزوین', 'قم',
  'کردستان', 'کرمان', 'کرمانشاه', 'کهگیلویه و بویراحمد', 'گلستان', 'گیلان',
  'لرستان', 'مازندران', 'مرکزی', 'هرمزگان', 'همدان', 'یزد'
];

const majorCities = {
  'تهران': ['تهران', 'ری', 'شمیرانات', 'اسلامشهر', 'کرج', 'شیراز', 'مشهد', 'اصفهان'],
  'اصفهان': ['اصفهان', 'کاشان', 'نجف‌آباد', 'خمینی‌شهر', 'گلپایگان'],
  'فارس': ['شیراز', 'مرودشت', 'کازرون', 'داراب', 'لار'],
  'خراسان رضوی': ['مشهد', 'نیشابور', 'سبزوار', 'قوچان', 'تربت حیدریه'],
  // Add more cities as needed
};

const ShippingForm = ({ onSubmit, initialData = {}, loading = false }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    province: '',
    postalCode: '',
    deliveryMethod: 'standard',
    specialInstructions: '',
    saveInfo: false,
    ...initialData
  });

  const [errors, setErrors] = useState({});

  const validateField = (name, value) => {
    const newErrors = { ...errors };

    switch (name) {
      case 'firstName':
      case 'lastName':
        if (!value.trim()) {
          newErrors[name] = 'این فیلد الزامی است';
        } else if (value.length < 2) {
          newErrors[name] = 'حداقل ۲ کاراکتر';
        } else {
          delete newErrors[name];
        }
        break;

      case 'email':
        if (!value.trim()) {
          newErrors.email = 'ایمیل الزامی است';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          newErrors.email = 'فرمت ایمیل نامعتبر است';
        } else {
          delete newErrors.email;
        }
        break;

      case 'phone':
        if (!value.trim()) {
          newErrors.phone = 'شماره تماس الزامی است';
        } else if (!/^09[0-9]{9}$/.test(value.replace(/\D/g, ''))) {
          newErrors.phone = 'شماره تماس نامعتبر است (مثال: 09123456789)';
        } else {
          delete newErrors.phone;
        }
        break;

      case 'address':
        if (!value.trim()) {
          newErrors.address = 'آدرس الزامی است';
        } else if (value.length < 10) {
          newErrors.address = 'آدرس باید حداقل ۱۰ کاراکتر باشد';
        } else {
          delete newErrors.address;
        }
        break;

      case 'city':
        if (!value.trim()) {
          newErrors.city = 'شهر الزامی است';
        } else {
          delete newErrors.city;
        }
        break;

      case 'province':
        if (!value.trim()) {
          newErrors.province = 'استان الزامی است';
        } else {
          delete newErrors.province;
        }
        break;

      case 'postalCode':
        if (!value.trim()) {
          newErrors.postalCode = 'کد پستی الزامی است';
        } else if (!/^[0-9]{10}$/.test(value.replace(/\D/g, ''))) {
          newErrors.postalCode = 'کد پستی باید ۱۰ رقم باشد';
        } else {
          delete newErrors.postalCode;
        }
        break;

      default:
        break;
    }

    setErrors(newErrors);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : value;
    
    setFormData(prev => ({
      ...prev,
      [name]: newValue
    }));

    // Real-time validation
    validateField(name, newValue);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate all fields
    const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'address', 'city', 'province', 'postalCode'];
    const newErrors = {};
    
    requiredFields.forEach(field => {
      validateField(field, formData[field]);
      if (!formData[field].trim()) {
        newErrors[field] = 'این فیلد الزامی است';
      }
    });

    if (Object.keys(newErrors).length > 0 || Object.keys(errors).length > 0) {
      return;
    }

    onSubmit(formData);
  };

  const formatPhoneNumber = (value) => {
    // Remove all non-numeric characters
    const numericValue = value.replace(/\D/g, '');
    
    // Format as Iranian mobile number
    if (numericValue.startsWith('98')) {
      return '+98 ' + numericValue.substring(2, 5) + ' ' + numericValue.substring(5);
    } else if (numericValue.startsWith('0')) {
      return numericValue.substring(0, 4) + ' ' + numericValue.substring(4, 7) + ' ' + numericValue.substring(7);
    }
    return value;
  };

  const availableCities = majorCities[formData.province] || [];

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-6">اطلاعات ارسال</h2>
      
      {/* Personal Information */}
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              نام *
            </label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                errors.firstName ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="نام خود را وارد کنید"
            />
            {errors.firstName && (
              <p className="mt-1 text-sm text-red-600">{errors.firstName}</p>
            )}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              نام خانوادگی *
            </label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                errors.lastName ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="نام خانوادگی خود را وارد کنید"
            />
            {errors.lastName && (
              <p className="mt-1 text-sm text-red-600">{errors.lastName}</p>
            )}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              آدرس ایمیل *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                errors.email ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="example@email.com"
              dir="ltr"
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-600">{errors.email}</p>
            )}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              شماره تماس *
            </label>
            <input
              type="tel"
              name="phone"
              value={formatPhoneNumber(formData.phone)}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                errors.phone ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="09123456789"
              dir="ltr"
            />
            {errors.phone && (
              <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
            )}
          </div>
        </div>
      </div>

      {/* Address Information */}
      <div className="mt-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">آدرس تحویل</h3>
        
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                استان *
              </label>
              <select
                name="province"
                value={formData.province}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                  errors.province ? 'border-red-500' : 'border-gray-300'
                }`}
              >
                <option value="">انتخاب استان</option>
                {iranProvinces.map(province => (
                  <option key={province} value={province}>{province}</option>
                ))}
              </select>
              {errors.province && (
                <p className="mt-1 text-sm text-red-600">{errors.province}</p>
              )}
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                شهر *
              </label>
              <select
                name="city"
                value={formData.city}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                  errors.city ? 'border-red-500' : 'border-gray-300'
                }`}
                disabled={!formData.province}
              >
                <option value="">انتخاب شهر</option>
                {availableCities.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
                {!availableCities.includes(formData.city) && formData.city && (
                  <option value={formData.city}>{formData.city}</option>
                )}
              </select>
              {errors.city && (
                <p className="mt-1 text-sm text-red-600">{errors.city}</p>
              )}
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              آدرس کامل *
            </label>
            <textarea
              name="address"
              rows={3}
              value={formData.address}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                errors.address ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="آدرس کامل خود را شامل کوچه، پلاک، واحد و توضیحات اضافی وارد کنید"
            />
            {errors.address && (
              <p className="mt-1 text-sm text-red-600">{errors.address}</p>
            )}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              کد پستی *
            </label>
            <input
              type="text"
              name="postalCode"
              value={formData.postalCode}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                errors.postalCode ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="1234567890"
              dir="ltr"
              maxLength="10"
            />
            {errors.postalCode && (
              <p className="mt-1 text-sm text-red-600">{errors.postalCode}</p>
            )}
          </div>
        </div>
      </div>

      {/* Delivery Method */}
      <div className="mt-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">روش ارسال</h3>
        
        <div className="space-y-3">
          <label className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
            <input
              type="radio"
              name="deliveryMethod"
              value="standard"
              checked={formData.deliveryMethod === 'standard'}
              onChange={handleChange}
              className="ml-3"
            />
            <div className="flex-1">
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-medium text-gray-900">ارسال عادی</p>
                  <p className="text-sm text-gray-500">۳-۵ روز کاری</p>
                </div>
                <p className="font-semibold text-gray-900">رایگان</p>
              </div>
            </div>
          </label>
          
          <label className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
            <input
              type="radio"
              name="deliveryMethod"
              value="express"
              checked={formData.deliveryMethod === 'express'}
              onChange={handleChange}
              className="ml-3"
            />
            <div className="flex-1">
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-medium text-gray-900">ارسال فوری</p>
                  <p className="text-sm text-gray-500">۱-۲ روز کاری</p>
                </div>
                <p className="font-semibold text-gray-900">۵۰,۰۰۰ تومان</p>
              </div>
            </div>
          </label>
        </div>
      </div>

      {/* Special Instructions */}
      <div className="mt-8">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          توضیحات اضافی (اختیاری)
        </label>
        <textarea
          name="specialInstructions"
          rows={3}
          value={formData.specialInstructions}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          placeholder="توضیحات اضافی برای ارسال (اختیاری)"
        />
      </div>

      {/* Save Information */}
      <div className="mt-6">
        <label className="flex items-center">
          <input
            type="checkbox"
            name="saveInfo"
            checked={formData.saveInfo}
            onChange={handleChange}
            className="ml-2"
          />
          <span className="text-sm text-gray-700">
            اطلاعات را برای سفارش‌های بعدی ذخیره کن
          </span>
        </label>
      </div>

      {/* Submit Button */}
      <div className="mt-8">
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary-600 hover:bg-primary-700 disabled:bg-gray-400 text-white py-3 px-6 rounded-lg font-semibold transition-colors"
        >
          {loading ? 'در حال پردازش...' : 'ادامه به پرداخت'}
        </button>
      </div>
    </form>
  );
};

export default ShippingForm;