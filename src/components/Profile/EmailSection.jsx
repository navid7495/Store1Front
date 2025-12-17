import { useState } from 'react';
import { Mail, Shield, Send, CheckCircle, Clock } from 'lucide-react';
import Button from '../UI/Button';

const EmailSection = ({ user, onUpdateProfile, showMessage }) => {
  const [isChangingEmail, setIsChangingEmail] = useState(false);
  const [verificationSent, setVerificationSent] = useState(false);
  const [newEmail, setNewEmail] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  const handleSendVerification = async () => {
    if (!newEmail || !newEmail.includes('@')) {
      showMessage('error', 'لطفاً ایمیل معتبر وارد کنید');
      return;
    }

    setVerificationSent(true);
    showMessage('success', 'کد تأیید به ایمیل جدید ارسال شد');
    
    // Simulate sending verification email
    setTimeout(() => {
      showMessage('info', 'کد تأیید: 123456 (برای تست)');
    }, 2000);
  };

  const handleVerifyEmail = async () => {
    if (!verificationCode || verificationCode.length !== 6) {
      showMessage('error', 'لطفاً کد تأیید ۶ رقمی را وارد کنید');
      return;
    }

    if (verificationCode !== '123456') {
      showMessage('error', 'کد تأیید اشتباه است');
      return;
    }

    setIsVerifying(true);
    
    try {
      // Simulate email change
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      showMessage('success', 'ایمیل با موفقیت تغییر یافت');
      setIsChangingEmail(false);
      setVerificationSent(false);
      setNewEmail('');
      setVerificationCode('');
    } catch (error) {
      showMessage('error', 'خطا در تغییر ایمیل');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleCancel = () => {
    setIsChangingEmail(false);
    setVerificationSent(false);
    setNewEmail('');
    setVerificationCode('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          مدیریت ایمیل
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          آدرس ایمیل خود را تغییر دهید یا تأیید کنید
        </p>
      </div>

      {/* Current Email */}
      <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 rtl:space-x-reverse">
            <div className="w-12 h-12 bg-navid-blue rounded-full flex items-center justify-center">
              <Mail className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                ایمیل فعلی
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {user?.email || 'تنظیم نشده'}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2 rtl:space-x-reverse text-green-600 dark:text-green-400">
            <CheckCircle className="w-5 h-5" />
            <span className="text-sm font-medium">تأیید شده</span>
          </div>
        </div>
      </div>

      {/* Change Email Section */}
      {!isChangingEmail ? (
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            تغییر ایمیل
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            برای تغییر ایمیل، روی دکمه زیر کلیک کنید. این عمل نیاز به تأیید دو مرحله‌ای دارد.
          </p>
          <Button
            onClick={() => setIsChangingEmail(true)}
            icon={Mail}
          >
            تغییر ایمیل
          </Button>
        </div>
      ) : (
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6">
          <div className="flex items-center space-x-3 rtl:space-x-reverse mb-6">
            <Shield className="w-6 h-6 text-navid-blue" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              تغییر ایمیل - تأیید دو مرحله‌ای
            </h3>
          </div>

          {!verificationSent ? (
            // Step 1: Enter new email
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  ایمیل جدید
                </label>
                <input
                  type="email"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-navid-blue focus:border-transparent"
                  placeholder="example@domain.com"
                />
              </div>
              
              <div className="flex space-x-3 rtl:space-x-reverse">
                <Button
                  onClick={handleSendVerification}
                  icon={Send}
                  disabled={!newEmail || !newEmail.includes('@')}
                >
                  ارسال کد تأیید
                </Button>
                <Button
                  onClick={handleCancel}
                  variant="ghost"
                >
                  انصراف
                </Button>
              </div>
            </div>
          ) : (
            // Step 2: Enter verification code
            <div className="space-y-4">
              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <p className="text-blue-800 dark:text-blue-200">
                    کد تأیید به ایمیل <strong>{newEmail}</strong> ارسال شد
                  </p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  کد تأیید (۶ رقم)
                </label>
                <input
                  type="text"
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-navid-blue focus:border-transparent text-center text-2xl tracking-widest"
                  placeholder="123456"
                  maxLength={6}
                />
              </div>

              <div className="flex space-x-3 rtl:space-x-reverse">
                <Button
                  onClick={handleVerifyEmail}
                  loading={isVerifying}
                  disabled={verificationCode.length !== 6}
                  icon={CheckCircle}
                >
                  تأیید و تغییر ایمیل
                </Button>
                <Button
                  onClick={handleCancel}
                  variant="ghost"
                >
                  انصراف
                </Button>
              </div>

              <div className="text-sm text-gray-600 dark:text-gray-400">
                <p>کد تأیید برای تست: <strong>123456</strong></p>
                <button
                  onClick={handleSendVerification}
                  className="text-navid-blue hover:underline mt-2"
                >
                  ارسال مجدد کد
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Security Notice */}
      <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-4">
        <h4 className="font-medium text-amber-900 dark:text-amber-200 mb-2">
          نکات امنیتی:
        </h4>
        <ul className="text-sm text-amber-800 dark:text-amber-300 space-y-1">
          <li>• ایمیل جدید باید معتبر و قابل دسترسی باشد</li>
          <li>• کد تأیید فقط برای ۱۰ دقیقه اعتبار دارد</li>
          <li>• پس از تغییر ایمیل، باید با ایمیل جدید وارد شوید</li>
          <li>• در صورت عدم دریافت ایمیل، پوشه اسپم را چک کنید</li>
        </ul>
      </div>
    </div>
  );
};

export default EmailSection;