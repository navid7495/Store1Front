import { useState } from 'react';
import { useAuthActions, useUser, useIsAuthenticated } from '../stores/authStore';
import { User, Camera, Mail, Lock, Shield, Share2, Save, CheckCircle, XCircle } from 'lucide-react';
import Button from '../components/UI/Button';
import LoadingSpinner from '../components/UI/LoadingSpinner';

// Profile sections components
import AvatarSection from '../components/Profile/AvatarSection';
import PersonalInfoSection from '../components/Profile/PersonalInfoSection';
import EmailSection from '../components/Profile/EmailSection';
import PasswordSection from '../components/Profile/PasswordSection';
import PrivacySection from '../components/Profile/PrivacySection';
import SocialSection from '../components/Profile/SocialSection';

const ProfilePage = () => {
  const [activeSection, setActiveSection] = useState('personal');
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  
  const { updateProfile, changePassword } = useAuthActions();
  const user = useUser();
  const isAuthenticated = useIsAuthenticated();

  // Show loading or redirect if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            دسترسی غیرمجاز
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            برای مشاهده پروفایل باید وارد حساب کاربری خود شوید
          </p>
        </div>
      </div>
    );
  }

  const profileSections = [
    { id: 'personal', label: 'اطلاعات شخصی', icon: User },
    { id: 'avatar', label: 'عکس پروفایل', icon: Camera },
    { id: 'email', label: 'ایمیل', icon: Mail },
    { id: 'password', label: 'رمز عبور', icon: Lock },
    { id: 'privacy', label: 'حریم خصوصی', icon: Shield },
    { id: 'social', label: 'شبکه‌های اجتماعی', icon: Share2 },
  ];

  const showMessage = (type, message) => {
    if (type === 'success') {
      setSuccessMessage(message);
      setTimeout(() => setSuccessMessage(''), 5000);
    } else {
      setErrorMessage(message);
      setTimeout(() => setErrorMessage(''), 5000);
    }
  };

  const renderActiveSection = () => {
    const sectionProps = {
      user,
      onUpdateProfile: updateProfile,
      onChangePassword: changePassword,
      showMessage,
    };

    switch (activeSection) {
      case 'personal':
        return <PersonalInfoSection {...sectionProps} />;
      case 'avatar':
        return <AvatarSection {...sectionProps} />;
      case 'email':
        return <EmailSection {...sectionProps} />;
      case 'password':
        return <PasswordSection {...sectionProps} />;
      case 'privacy':
        return <PrivacySection {...sectionProps} />;
      case 'social':
        return <SocialSection {...sectionProps} />;
      default:
        return <PersonalInfoSection {...sectionProps} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-navid p-6 mb-8">
          <div className="flex items-center space-x-4 rtl:space-x-reverse">
            <div className="w-16 h-16 bg-gradient-to-r from-navid-blue to-navid-indigo rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                پروفایل کاربری
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                مدیریت اطلاعات شخصی و تنظیمات حساب کاربری
              </p>
            </div>
          </div>
        </div>

        {/* Success/Error Messages */}
        {successMessage && (
          <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-4 mb-6 flex items-center space-x-3 rtl:space-x-reverse">
            <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0" />
            <p className="text-green-800 dark:text-green-200">{successMessage}</p>
          </div>
        )}

        {errorMessage && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4 mb-6 flex items-center space-x-3 rtl:space-x-reverse">
            <XCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0" />
            <p className="text-red-800 dark:text-red-200">{errorMessage}</p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-navid p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                بخش‌ها
              </h3>
              <nav className="space-y-2">
                {profileSections.map((section) => {
                  const IconComponent = section.icon;
                  return (
                    <button
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      className={`w-full flex items-center space-x-3 rtl:space-x-reverse px-4 py-3 rounded-xl text-right transition-all duration-300 ${
                        activeSection === section.id
                          ? 'bg-gradient-to-r from-navid-blue to-navid-indigo text-white shadow-navid'
                          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                      }`}
                    >
                      <IconComponent className="w-5 h-5 flex-shrink-0" />
                      <span className="font-medium">{section.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-navid p-6">
              {renderActiveSection()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;