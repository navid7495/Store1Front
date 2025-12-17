import { useState } from 'react';
import { Lock, Eye, EyeOff, Shield, CheckCircle, XCircle } from 'lucide-react';
import Button from '../UI/Button';

const PasswordSection = ({ onChangePassword, showMessage }) => {
  const [isChanging, setIsChanging] = useState(false);
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState({
    score: 0,
    feedback: []
  });

  const togglePasswordVisibility = (field) => {
    setShowPasswords(prev => ({
      ...prev,
      [field]: !prev[field]
    }));
  };

  const handlePasswordChange = (field, value) => {
    setPasswordData(prev => ({
      ...prev,
      [field]: value
    }));
    
    if (field === 'newPassword') {
      evaluatePasswordStrength(value);
    }
  };

  const evaluatePasswordStrength = (password) => {
    const feedback = [];
    let score = 0;

    if (password.length >= 8) {
      score += 1;
    } else {
      feedback.push('حداقل ۸ کاراکتر');
    }

    if (/[a-z]/.test(password)) {
      score += 1;
    } else {
      feedback.push('حداقل یک حرف کوچک');
    }

    if (/[A-Z]/.test(password)) {
      score += 1;
    } else {
      feedback.push('حداقل یک حرف بزرگ');
    }

    if (/\d/.test(password)) {
      score += 1;
    } else {
      feedback.push('حداقل یک عدد');
    }

    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      score += 1;
    } else {
      feedback.push('حداقل یک کاراکتر خاص');
    }

    setPasswordStrength({ score, feedback });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!passwordData.currentPassword) {
      showMessage('error', 'رمز عبور فعلی را وارد کنید');
      return;
    }

    if (!passwordData.newPassword) {
      showMessage('error', 'رمز عبور جدید را وارد کنید');
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      showMessage('error', 'رمزهای عبور جدید مطابقت ندارند');
      return;
    }

    if (passwordData.currentPassword === passwordData.newPassword) {
      showMessage('error', 'رمز عبور جدید باید متفاوت از رمز فعلی باشد');
      return;
    }

    if (passwordStrength.score < 4) {
      showMessage('error', 'رمز عبور جدید باید قوی‌تر باشد');
      return;
    }

    setIsLoading(true);
    
    try {
      await onChangePassword({
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword
      });
      
      showMessage('success', 'رمز عبور با موفقیت تغییر یافت');
      setIsChanging(false);
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      setPasswordStrength({ score: 0, feedback: [] });
    } catch (error) {
      showMessage('error', 'خطا در تغییر رمز عبور');
    } finally {
      setIsLoading(false);
    }
  };

  const getPasswordStrengthColor = (score) => {
    if (score <= 1) return 'bg-red-500';
    if (score <= 2) return 'bg-orange-500';
    if (score <= 3) return 'bg-yellow-500';
    if (score <= 4) return 'bg-blue-500';
    return 'bg-green-500';
  };

  const getPasswordStrengthText = (score) => {
    if (score <= 1) return 'ضعیف';
    if (score <= 2) return 'متوسط';
    if (score <= 3) return 'خوب';
    if (score <= 4) return 'قوی';
    return 'خیلی قوی';
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          تغییر رمز عبور
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          رمز عبور خود را برای افزایش امنیت تغییر دهید
        </p>
      </div>

      {/* Current Status */}
      <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-6">
        <div className="flex items-center space-x-3 rtl:space-x-reverse">
          <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-green-900 dark:text-green-200">
              وضعیت امنیتی
            </h3>
            <p className="text-green-700 dark:text-green-300">
              رمز عبور شما در وضعیت امن قرار دارد
            </p>
          </div>
        </div>
      </div>

      {!isChanging ? (
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            تغییر رمز عبور
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            برای تغییر رمز عبور، روی دکمه زیر کلیک کنید.
          </p>
          <Button
            onClick={() => setIsChanging(true)}
            icon={Lock}
          >
            تغییر رمز عبور
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 space-y-6">
          {/* Current Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              رمز عبور فعلی
            </label>
            <div className="relative">
              <input
                type={showPasswords.current ? 'text' : 'password'}
                value={passwordData.currentPassword}
                onChange={(e) => handlePasswordChange('currentPassword', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-navid-blue focus:border-transparent pr-12"
                placeholder="رمز عبور فعلی خود را وارد کنید"
              />
              <button
                type="button"
                onClick={() => togglePasswordVisibility('current')}
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
              >
                {showPasswords.current ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* New Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              رمز عبور جدید
            </label>
            <div className="relative">
              <input
                type={showPasswords.new ? 'text' : 'password'}
                value={passwordData.newPassword}
                onChange={(e) => handlePasswordChange('newPassword', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-navid-blue focus:border-transparent pr-12"
                placeholder="رمز عبور جدید را وارد کنید"
              />
              <button
                type="button"
                onClick={() => togglePasswordVisibility('new')}
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
              >
                {showPasswords.new ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            {/* Password Strength Indicator */}
            {passwordData.newPassword && (
              <div className="mt-2">
                <div className="flex items-center space-x-2 rtl:space-x-reverse mb-2">
                  <div className="flex-1 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-300 ${getPasswordStrengthColor(passwordStrength.score)}`}
                      style={{ width: `${(passwordStrength.score / 5) * 100}%` }}
                    />
                  </div>
                  <span className={`text-sm font-medium ${
                    passwordStrength.score >= 4 ? 'text-green-600 dark:text-green-400' :
                    passwordStrength.score >= 3 ? 'text-yellow-600 dark:text-yellow-400' :
                    'text-red-600 dark:text-red-400'
                  }`}>
                    {getPasswordStrengthText(passwordStrength.score)}
                  </span>
                </div>
                
                {passwordStrength.feedback.length > 0 && (
                  <div className="text-xs text-gray-600 dark:text-gray-400">
                    <p className="mb-1">رمز عبور باید شامل:</p>
                    <ul className="space-y-1">
                      {passwordStrength.feedback.map((item, index) => (
                        <li key={index} className="flex items-center space-x-2 rtl:space-x-reverse">
                          <XCircle className="w-3 h-3 text-red-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              تأیید رمز عبور جدید
            </label>
            <div className="relative">
              <input
                type={showPasswords.confirm ? 'text' : 'password'}
                value={passwordData.confirmPassword}
                onChange={(e) => handlePasswordChange('confirmPassword', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-navid-blue focus:border-transparent pr-12"
                placeholder="رمز عبور جدید را مجدداً وارد کنید"
              />
              <button
                type="button"
                onClick={() => togglePasswordVisibility('confirm')}
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
              >
                {showPasswords.confirm ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            
            {passwordData.confirmPassword && passwordData.newPassword !== passwordData.confirmPassword && (
              <p className="text-red-600 dark:text-red-400 text-sm mt-1">
                رمزهای عبور مطابقت ندارند
              </p>
            )}
            
            {passwordData.confirmPassword && passwordData.newPassword === passwordData.confirmPassword && (
              <div className="flex items-center space-x-2 rtl:space-x-reverse text-green-600 dark:text-green-400 text-sm mt-1">
                <CheckCircle className="w-4 h-4" />
                <span>رمزهای عبور مطابقت دارند</span>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3 rtl:space-x-reverse">
            <Button
              type="submit"
              loading={isLoading}
              icon={Lock}
            >
              تغییر رمز عبور
            </Button>
            <Button
              type="button"
              onClick={() => {
                setIsChanging(false);
                setPasswordData({
                  currentPassword: '',
                  newPassword: '',
                  confirmPassword: ''
                });
                setPasswordStrength({ score: 0, feedback: [] });
              }}
              variant="ghost"
            >
              انصراف
            </Button>
          </div>
        </form>
      )}

      {/* Security Tips */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
        <h4 className="font-medium text-blue-900 dark:text-blue-200 mb-2">
          نکات امنیتی:
        </h4>
        <ul className="text-sm text-blue-800 dark:text-blue-300 space-y-1">
          <li>• از رمز عبور قوی و منحصر به فرد استفاده کنید</li>
          <li>• رمز عبور را با کسی به اشتراک نگذارید</li>
          <li>• به صورت دوره‌ای رمز عبور خود را تغییر دهید</li>
          <li>• از اطلاعات شخصی مثل نام یا تاریخ تولد در رمز استفاده نکنید</li>
        </ul>
      </div>
    </div>
  );
};

export default PasswordSection;