import { Sun, Moon } from 'lucide-react';
import { useThemeActions, useIsDark } from '../../stores/themeStore';

const ThemeToggle = ({ className = '' }) => {
  const isDark = useIsDark();
  const { toggleTheme } = useThemeActions();

  return (
    <button
      onClick={toggleTheme}
      className={`
        relative inline-flex h-10 w-10 items-center justify-center 
        rounded-full border-2 border-gray-200 dark:border-gray-700
        bg-white dark:bg-gray-800
        hover:bg-gray-50 dark:hover:bg-gray-700
        transition-all duration-300 ease-in-out
        transform hover:scale-105 active:scale-95
        focus:outline-none focus:ring-2 focus:ring-navid-blue dark:focus:ring-navid-blue
        shadow-sm hover:shadow-md
        ${className}
      `}
      aria-label={isDark ? 'تغییر به حالت روز' : 'تغییر به حالت تاریک'}
      title={isDark ? 'تغییر به حالت روز' : 'تغییر به حالت تاریک'}
    >
      {/* Background circle animation */}
      <div 
        className={`
          absolute inset-0 rounded-full transition-all duration-500 ease-in-out
          ${isDark 
            ? 'bg-gradient-to-r from-gray-700 to-gray-800 scale-100' 
            : 'bg-gradient-to-r from-yellow-100 to-orange-100 scale-100'
          }
        `}
      />
      
      {/* Icon container with rotation animation */}
      <div className="relative z-10 flex items-center justify-center">
        <div className={`
          transition-all duration-500 ease-in-out transform
          ${isDark ? 'rotate-180 scale-100' : 'rotate-0 scale-100'}
        `}>
          {isDark ? (
            <Moon className="h-5 w-5 text-blue-300" />
          ) : (
            <Sun className="h-5 w-5 text-yellow-600" />
          )}
        </div>
      </div>
      
      {/* Pulse effect for visual feedback */}
      <div 
        className={`
          absolute inset-0 rounded-full animate-pulse
          ${isDark ? 'bg-blue-500/20' : 'bg-yellow-500/20'}
          opacity-0 hover:opacity-100 transition-opacity duration-300
        `}
      />
    </button>
  );
};

export default ThemeToggle;