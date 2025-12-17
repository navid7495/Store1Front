import { Loader2 } from 'lucide-react';

const LoadingSpinner = ({
  size = 'medium',
  variant = 'brand',
  className = '',
  text = 'در حال بارگذاری...'
}) => {
  const sizeConfig = {
    small: { spinner: 'w-4 h-4', text: 'text-sm' },
    medium: { spinner: 'w-6 h-6', text: 'text-base' },
    large: { spinner: 'w-8 h-8', text: 'text-lg' },
    xl: { spinner: 'w-12 h-12', text: 'text-xl' }
  };

  const variantConfig = {
    brand: 'text-navid-blue dark:text-navid-blue',
    accent: 'text-navid-amber dark:text-navid-amber',
    success: 'text-green-500 dark:text-green-400',
    danger: 'text-red-500 dark:text-red-400',
    white: 'text-white dark:text-white',
    gray: 'text-gray-400 dark:text-gray-300'
  };

  const currentSize = sizeConfig[size];
  const currentVariant = variantConfig[variant];

  return (
    <div className={`flex flex-col items-center justify-center space-y-3 ${className}`}>
      <div className="relative">
        {/* Outer ring */}
        <div className={`absolute inset-0 ${currentSize.spinner} border-2 border-current border-opacity-20 rounded-full`}></div>
        
        {/* Animated spinner */}
        <Loader2 className={`${currentSize.spinner} ${currentVariant} animate-spin`} />
        
        {/* Pulse effect */}
        <div className={`absolute inset-0 ${currentSize.spinner} border-2 border-current border-opacity-10 rounded-full animate-ping`}></div>
      </div>
      
      {text && (
        <p className={`${currentSize.text} ${currentVariant} font-medium text-center animate-pulse`}>
          {text}
        </p>
      )}
    </div>
  );
};

export default LoadingSpinner;