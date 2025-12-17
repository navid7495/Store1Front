import { useState } from 'react';
import { User, Phone, Calendar, MapPin, Edit3, Save, X } from 'lucide-react';
import Button from '../UI/Button';
import LoadingSpinner from '../UI/LoadingSpinner';

const PersonalInfoSection = ({ user, onUpdateProfile, showMessage }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: user?.profile?.firstName || '',
    lastName: user?.profile?.lastName || '',
    username: user?.profile?.username || '',
    displayName: user?.profile?.displayName || '',
    bio: user?.profile?.bio || '',
    phone: user?.profile?.phone || '',
    dateOfBirth: user?.profile?.dateOfBirth || '',
    gender: user?.profile?.gender || 'unspecified',
    address: user?.profile?.address || '',
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = async () => {
    setIsLoading(true);
    
    try {
      await onUpdateProfile(formData);
      showMessage('success', 'اطلاعات شخصی با موفقیت بروزرسانی شد');
      setIsEditing(false);
    } catch (error) {
      showMessage('error', 'خطا در بروزرسانی اطلاعات');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      firstName: user?.profile?.firstName || '',
      lastName: user?.profile?.lastName || '',
      username: user?.profile?.username || '',
      displayName: user?.profile?.displayName || '',
      bio: user?.profile?.bio || '',
      phone: user?.profile?.phone || '',
      dateOfBirth: user?.profile?.dateOfBirth || '',
      gender: user?.profile?.gender || 'unspecified',
      address: user?.profile?.address || '',
    });
    setIsEditing(false);
  };

  const inputClass = "w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-navid-blue focus:border-transparent transition-all duration-300";
  const labelClass = "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            اطلاعات شخصی
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            اطلاعات شخصی و مشخصات خود را مدیریت کنید
          </p>
        </div>
        
        {!isEditing ? (
          <Button
            onClick={() => setIsEditing(true)}
            variant="outline"
            icon={Edit3}
          >
            ویرایش
          </Button>
        ) : (
          <div className="flex space-x-3 rtl:space-x-reverse">
            <Button
              onClick={handleSave}
              loading={isLoading}
              icon={Save}
            >
              ذخیره
            </Button>
            <Button
              onClick={handleCancel}
              variant="ghost"
              icon={X}
            >
              انصراف
            </Button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* First Name */}
        <div>
          <label className={labelClass}>
            <User className="w-4 h-4 inline ml-2" />
            نام
          </label>
          {isEditing ? (
            <input
              type="text"
              value={formData.firstName}
              onChange={(e) => handleInputChange('firstName', e.target.value)}
              className={inputClass}
              placeholder="نام خود را وارد کنید"
            />
          ) : (
            <div className="px-4 py-3 bg-gray-50 dark:bg-gray-700 rounded-xl text-gray-900 dark:text-white">
              {formData.firstName || 'تنظیم نشده'}
            </div>
          )}
        </div>

        {/* Last Name */}
        <div>
          <label className={labelClass}>
            نام خانوادگی
          </label>
          {isEditing ? (
            <input
              type="text"
              value={formData.lastName}
              onChange={(e) => handleInputChange('lastName', e.target.value)}
              className={inputClass}
              placeholder="نام خانوادگی خود را وارد کنید"
            />
          ) : (
            <div className="px-4 py-3 bg-gray-50 dark:bg-gray-700 rounded-xl text-gray-900 dark:text-white">
              {formData.lastName || 'تنظیم نشده'}
            </div>
          )}
        </div>

        {/* Username */}
        <div>
          <label className={labelClass}>
            نام کاربری
          </label>
          {isEditing ? (
            <input
              type="text"
              value={formData.username}
              onChange={(e) => handleInputChange('username', e.target.value)}
              className={inputClass}
              placeholder="نام کاربری منحصر به فرد"
            />
          ) : (
            <div className="px-4 py-3 bg-gray-50 dark:bg-gray-700 rounded-xl text-gray-900 dark:text-white">
              {formData.username || 'تنظیم نشده'}
            </div>
          )}
        </div>

        {/* Display Name */}
        <div>
          <label className={labelClass}>
            نام نمایشی
          </label>
          {isEditing ? (
            <input
              type="text"
              value={formData.displayName}
              onChange={(e) => handleInputChange('displayName', e.target.value)}
              className={inputClass}
              placeholder="نامی که در سایت نمایش داده می‌شود"
            />
          ) : (
            <div className="px-4 py-3 bg-gray-50 dark:bg-gray-700 rounded-xl text-gray-900 dark:text-white">
              {formData.displayName || 'تنظیم نشده'}
            </div>
          )}
        </div>

        {/* Phone */}
        <div>
          <label className={labelClass}>
            <Phone className="w-4 h-4 inline ml-2" />
            شماره تلفن
          </label>
          {isEditing ? (
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              className={inputClass}
              placeholder="مثال: 09123456789"
            />
          ) : (
            <div className="px-4 py-3 bg-gray-50 dark:bg-gray-700 rounded-xl text-gray-900 dark:text-white">
              {formData.phone || 'تنظیم نشده'}
            </div>
          )}
        </div>

        {/* Date of Birth */}
        <div>
          <label className={labelClass}>
            <Calendar className="w-4 h-4 inline ml-2" />
            تاریخ تولد
          </label>
          {isEditing ? (
            <input
              type="date"
              value={formData.dateOfBirth}
              onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
              className={inputClass}
            />
          ) : (
            <div className="px-4 py-3 bg-gray-50 dark:bg-gray-700 rounded-xl text-gray-900 dark:text-white">
              {formData.dateOfBirth || 'تنظیم نشده'}
            </div>
          )}
        </div>

        {/* Gender */}
        <div>
          <label className={labelClass}>
            جنسیت
          </label>
          {isEditing ? (
            <select
              value={formData.gender}
              onChange={(e) => handleInputChange('gender', e.target.value)}
              className={inputClass}
            >
              <option value="unspecified">انتخاب نکرده</option>
              <option value="male">مرد</option>
              <option value="female">زن</option>
              <option value="other">سایر</option>
            </select>
          ) : (
            <div className="px-4 py-3 bg-gray-50 dark:bg-gray-700 rounded-xl text-gray-900 dark:text-white">
              {formData.gender === 'male' ? 'مرد' : 
               formData.gender === 'female' ? 'زن' : 
               formData.gender === 'other' ? 'سایر' : 'انتخاب نکرده'}
            </div>
          )}
        </div>

        {/* Address */}
        <div>
          <label className={labelClass}>
            <MapPin className="w-4 h-4 inline ml-2" />
            آدرس
          </label>
          {isEditing ? (
            <textarea
              value={formData.address}
              onChange={(e) => handleInputChange('address', e.target.value)}
              className={inputClass}
              rows={3}
              placeholder="آدرس کامل خود را وارد کنید"
            />
          ) : (
            <div className="px-4 py-3 bg-gray-50 dark:bg-gray-700 rounded-xl text-gray-900 dark:text-white min-h-[48px]">
              {formData.address || 'تنظیم نشده'}
            </div>
          )}
        </div>
      </div>

      {/* Bio - Full Width */}
      <div>
        <label className={labelClass}>
          درباره من (بیوگرافی)
        </label>
        {isEditing ? (
          <textarea
            value={formData.bio}
            onChange={(e) => handleInputChange('bio', e.target.value)}
            className={inputClass}
            rows={4}
            placeholder="درباره خودتان بنویسید..."
          />
        ) : (
          <div className="px-4 py-3 bg-gray-50 dark:bg-gray-700 rounded-xl text-gray-900 dark:text-white min-h-[100px]">
            {formData.bio || 'هیچ بیوگرافی تنظیم نشده است'}
          </div>
        )}
      </div>

      {/* Info Card */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
        <h4 className="font-medium text-blue-900 dark:text-blue-200 mb-2">
          نکات مهم:
        </h4>
        <ul className="text-sm text-blue-800 dark:text-blue-300 space-y-1">
          <li>• نام کاربری باید منحصر به فرد باشد</li>
          <li>• نام نمایشی برای سایر کاربران قابل مشاهده است</li>
          <li>• شماره تلفن برای تأیید هویت استفاده می‌شود</li>
          <li>• بیوگرافی اختیاری است و در پروفایل عمومی نمایش داده می‌شود</li>
        </ul>
      </div>
    </div>
  );
};

export default PersonalInfoSection;