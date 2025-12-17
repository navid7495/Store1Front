import { useState } from 'react';
import { Shield, Eye, EyeOff, Users, Lock, Globe, Smartphone } from 'lucide-react';
import Button from '../UI/Button';

const PrivacySection = ({ user, onUpdateProfile, showMessage }) => {
  const [privacySettings, setPrivacySettings] = useState({
    profileVisibility: user?.profile?.privacy?.profileVisibility || 'public',
    showEmail: user?.profile?.privacy?.showEmail || false,
    showPhone: user?.profile?.privacy?.showPhone || false,
    showLocation: user?.profile?.privacy?.showLocation || false,
    allowMessages: user?.profile?.privacy?.allowMessages || true,
    allowFollow: user?.profile?.privacy?.allowFollow || true,
    showOnlineStatus: user?.profile?.privacy?.showOnlineStatus || true,
    dataSharing: user?.profile?.privacy?.dataSharing || false,
    marketingEmails: user?.profile?.privacy?.marketingEmails || false,
  });

  const handleSettingChange = (setting, value) => {
    setPrivacySettings(prev => ({
      ...prev,
      [setting]: value
    }));
  };

  const handleSave = async () => {
    try {
      await onUpdateProfile({
        privacy: privacySettings
      });
      showMessage('success', 'تنظیمات حریم خصوصی ذخیره شد');
    } catch (error) {
      showMessage('error', 'خطا در ذخیره تنظیمات');
    }
  };

  const visibilityOptions = [
    { value: 'public', label: 'عمومی', description: 'همه می‌توانند پروفایل شما را ببینند', icon: Globe },
    { value: 'friends', label: 'فقط دوستان', description: 'فقط کاربران تأیید شده می‌توانند ببینند', icon: Users },
    { value: 'private', label: 'خصوصی', description: 'هیچ کس جز شما نمی‌تواند ببیند', icon: Lock },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          تنظیمات حریم خصوصی
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          کنترل کنید که چه کسانی می‌توانند اطلاعات شما را ببینند
        </p>
      </div>

      {/* Profile Visibility */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6">
        <div className="flex items-center space-x-3 rtl:space-x-reverse mb-4">
          <Eye className="w-6 h-6 text-navid-blue" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            نمایش پروفایل
          </h3>
        </div>
        
        <div className="space-y-3">
          {visibilityOptions.map((option) => {
            const IconComponent = option.icon;
            return (
              <label
                key={option.value}
                className="flex items-start space-x-4 rtl:space-x-reverse p-4 border border-gray-200 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors"
              >
                <input
                  type="radio"
                  name="profileVisibility"
                  value={option.value}
                  checked={privacySettings.profileVisibility === option.value}
                  onChange={(e) => handleSettingChange('profileVisibility', e.target.value)}
                  className="mt-1 w-4 h-4 text-navid-blue focus:ring-navid-blue border-gray-300 dark:border-gray-600"
                />
                <IconComponent className="w-5 h-5 text-gray-500 dark:text-gray-400 mt-0.5" />
                <div className="flex-1">
                  <div className="font-medium text-gray-900 dark:text-white">
                    {option.label}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {option.description}
                  </div>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* Information Visibility */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6">
        <div className="flex items-center space-x-3 rtl:space-x-reverse mb-4">
          <Smartphone className="w-6 h-6 text-navid-blue" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            نمایش اطلاعات
          </h3>
        </div>
        
        <div className="space-y-4">
          {[
            { key: 'showEmail', label: 'نمایش ایمیل', description: 'اجازه نمایش آدرس ایمیل در پروفایل عمومی' },
            { key: 'showPhone', label: 'نمایش شماره تلفن', description: 'اجازه نمایش شماره تلفن در پروفایل عمومی' },
            { key: 'showLocation', label: 'نمایش موقعیت', description: 'اجازه نمایش شهر و کشور در پروفایل' },
          ].map((item) => (
            <div key={item.key} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-xl">
              <div>
                <div className="font-medium text-gray-900 dark:text-white">
                  {item.label}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {item.description}
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={privacySettings[item.key]}
                  onChange={(e) => handleSettingChange(item.key, e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-navid-blue/20 dark:peer-focus:ring-navid-blue/20 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-navid-blue"></div>
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Interaction Settings */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6">
        <div className="flex items-center space-x-3 rtl:space-x-reverse mb-4">
          <Users className="w-6 h-6 text-navid-blue" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            تنظیمات تعامل
          </h3>
        </div>
        
        <div className="space-y-4">
          {[
            { key: 'allowMessages', label: 'اجازه پیام خصوصی', description: 'سایر کاربران می‌توانند برای شما پیام ارسال کنند' },
            { key: 'allowFollow', label: 'اجازه دنبال کردن', description: 'سایر کاربران می‌توانند شما را دنبال کنند' },
            { key: 'showOnlineStatus', label: 'نمایش وضعیت آنلاین', description: 'نشان دادن زمان آخرین فعالیت شما' },
          ].map((item) => (
            <div key={item.key} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-xl">
              <div>
                <div className="font-medium text-gray-900 dark:text-white">
                  {item.label}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {item.description}
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={privacySettings[item.key]}
                  onChange={(e) => handleSettingChange(item.key, e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-navid-blue/20 dark:peer-focus:ring-navid-blue/20 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-navid-blue"></div>
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Data and Marketing */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6">
        <div className="flex items-center space-x-3 rtl:space-x-reverse mb-4">
          <Shield className="w-6 h-6 text-navid-blue" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            داده‌ها و بازاریابی
          </h3>
        </div>
        
        <div className="space-y-4">
          {[
            { key: 'dataSharing', label: 'اشتراک‌گذاری داده‌ها', description: 'اجازه استفاده از داده‌های شما برای بهبود خدمات' },
            { key: 'marketingEmails', label: 'ایمیل‌های بازاریابی', description: 'دریافت ایمیل‌های تبلیغاتی و تخفیف‌ها' },
          ].map((item) => (
            <div key={item.key} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-xl">
              <div>
                <div className="font-medium text-gray-900 dark:text-white">
                  {item.label}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {item.description}
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={privacySettings[item.key]}
                  onChange={(e) => handleSettingChange(item.key, e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-navid-blue/20 dark:peer-focus:ring-navid-blue/20 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-navid-blue"></div>
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button onClick={handleSave} icon={Shield}>
          ذخیره تنظیمات حریم خصوصی
        </Button>
      </div>

      {/* Privacy Notice */}
      <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-4">
        <h4 className="font-medium text-amber-900 dark:text-amber-200 mb-2">
          یادآوری:
        </h4>
        <ul className="text-sm text-amber-800 dark:text-amber-300 space-y-1">
          <li>• تغییرات تنظیمات حریم خصوصی فوراً اعمال می‌شوند</li>
          <li>• برخی از تنظیمات ممکن است بر عملکرد سایت تأثیر بگذارند</li>
          <li>• در صورت نیاز، می‌توانید تنظیمات را هر زمان تغییر دهید</li>
          <li>• برای حذف کامل حساب، با پشتیبانی تماس بگیرید</li>
        </ul>
      </div>
    </div>
  );
};

export default PrivacySection;