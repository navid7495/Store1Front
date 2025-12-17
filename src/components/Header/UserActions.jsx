import { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Heart, Bell, LogOut, Settings, Package, ChevronDown } from 'lucide-react';
import { useAuthActions, useUser, useIsAuthenticated } from '../../stores/authStore';
import AuthModal from '../Auth/AuthModal';

const UserActions = () => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  
  const { logout } = useAuthActions();
  const user = useUser();
  const isAuthenticated = useIsAuthenticated();

  const wishlistCount = 5;
  const notificationsCount = 2;

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
  };

  const userMenuItems = [
    { icon: User, label: 'پروفایل', href: '/profile' },
    { icon: Package, label: 'سفارشات', href: '/orders' },
    { icon: Settings, label: 'تنظیمات', href: '/settings' },
  ];

  return (
    <div className="flex items-center space-x-2 lg:space-x-4 rtl:space-x-reverse">
      {/* User Account */}
      {isAuthenticated ? (
        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center space-x-2 rtl:space-x-reverse p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
            aria-label="User account"
          >
            <div className="w-8 h-8 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center">
              <User size={18} className="text-primary-600 dark:text-primary-400" />
            </div>
            <span className="hidden lg:block text-sm font-medium text-gray-700 dark:text-gray-300">
              {user?.profile?.firstName}
            </span>
            <ChevronDown size={16} className="text-gray-500 dark:text-gray-400" />
          </button>

          {/* User Dropdown Menu */}
          {showUserMenu && (
            <>
              <div 
                className="fixed inset-0 z-10" 
                onClick={() => setShowUserMenu(false)}
              />
              <div className="absolute left-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg border border-gray-200 dark:border-gray-700 z-20">
                <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {user?.profile?.firstName} {user?.profile?.lastName}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{user?.email}</p>
                </div>
                <div className="py-1">
                  {userMenuItems.map((item) => (
                    <Link
                      key={item.label}
                      to={item.href}
                      className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                      onClick={() => setShowUserMenu(false)}
                    >
                      <item.icon size={16} className="ml-3" />
                      {item.label}
                    </Link>
                  ))}
                  <button
                    onClick={handleLogout}
                    className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <LogOut size={16} className="ml-3" />
                    خروج
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      ) : (
        <button
          onClick={() => setShowAuthModal(true)}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full relative transition-colors"
          aria-label="User account"
        >
          <User size={24} className="text-gray-700 dark:text-gray-300" />
        </button>
      )}
      
      {/* Wishlist */}
      <button
        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full relative transition-colors"
        aria-label="Wishlist"
      >
        <Heart size={24} className="text-gray-700 dark:text-gray-300" />
        {wishlistCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
            {wishlistCount}
          </span>
        )}
      </button>
      
      {/* Notifications */}
      <button
        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full relative transition-colors hidden md:block"
        aria-label="Notifications"
      >
        <Bell size={24} className="text-gray-700 dark:text-gray-300" />
        {notificationsCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
            {notificationsCount}
          </span>
        )}
      </button>

      {/* Auth Modal */}
      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)} 
      />
    </div>
  );
};

export default UserActions;