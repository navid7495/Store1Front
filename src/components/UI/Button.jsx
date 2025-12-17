import { forwardRef } from 'react';
import { Loader2 } from 'lucide-react';

const Button = forwardRef(
  (
    {
      children,
      variant = 'primary',
      size = 'medium',
      loading = false,
      disabled = false,
      className = '',
      icon,
      iconPosition = 'left',
      ...props
    },
    ref
  ) => {
    const baseClasses = 'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 active:scale-95 will-change-transform';
    
    const variantClasses = {
      primary: 'bg-gradient-to-r from-navid-blue to-navid-indigo hover:from-navid-indigo hover:to-navid-purple text-white focus:ring-navid-blue shadow-navid hover:shadow-navid-md dark:bg-gradient-to-r dark:from-gray-800 dark:to-gray-700 dark:hover:from-gray-700 dark:hover:to-gray-600 dark:text-white dark:focus:ring-gray-600 dark:shadow-gray-900 dark:hover:shadow-gray-900/50',
      secondary: 'bg-white hover:bg-gray-50 text-navid-blue border-2 border-navid-blue focus:ring-navid-blue shadow-navid-sm hover:shadow-navid dark:bg-gray-800 dark:hover:bg-gray-700 dark:text-white dark:border-2 dark:border-gray-600 dark:focus:ring-gray-600 dark:shadow-gray-900/50 dark:hover:shadow-gray-900',
      accent: 'bg-gradient-to-r from-navid-amber to-navid-orange hover:from-navid-gold hover:to-navid-amber text-white focus:ring-navid-amber shadow-navid hover:shadow-navid-md dark:bg-gradient-to-r dark:from-gray-700 dark:to-gray-600 dark:hover:from-gray-600 dark:hover:to-gray-500 dark:text-white dark:focus:ring-gray-500 dark:shadow-gray-900 dark:hover:shadow-gray-900/50',
      outline: 'border-2 border-navid-blue text-navid-blue hover:bg-navid-blue hover:text-white focus:ring-navid-blue dark:border-2 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white dark:focus:ring-gray-600',
      danger: 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white focus:ring-red-500 shadow-navid hover:shadow-navid-md dark:bg-gradient-to-r dark:from-red-700 dark:to-red-800 dark:hover:from-red-800 dark:hover:to-red-900 dark:text-white dark:focus:ring-red-700 dark:shadow-gray-900 dark:hover:shadow-gray-900/50',
      success: 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white focus:ring-green-500 shadow-navid hover:shadow-navid-md dark:bg-gradient-to-r dark:from-green-700 dark:to-green-800 dark:hover:from-green-800 dark:hover:to-green-900 dark:text-white dark:focus:ring-green-700 dark:shadow-gray-900 dark:hover:shadow-gray-900/50',
      ghost: 'text-navid-blue hover:bg-navid-blue/10 focus:ring-navid-blue dark:text-gray-300 dark:hover:bg-gray-700/50 dark:focus:ring-gray-600',
      cultural: 'bg-gradient-to-r from-iran-green to-persian-teal hover:from-iran-green/90 hover:to-persian-teal/90 text-white focus:ring-iran-green shadow-navid hover:shadow-navid-md dark:bg-gradient-to-r dark:from-gray-800 dark:to-gray-700 dark:hover:from-gray-700 dark:hover:to-gray-600 dark:text-white dark:focus:ring-gray-600 dark:shadow-gray-900 dark:hover:shadow-gray-900/50'
    };

    const sizeClasses = {
      small: 'px-4 py-2 text-sm gap-2',
      medium: 'px-6 py-3 text-base gap-3',
      large: 'px-8 py-4 text-lg gap-3',
      xl: 'px-10 py-5 text-xl gap-4'
    };

    const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

    const IconComponent = icon ? icon : null;

    return (
      <button
        ref={ref}
        className={classes}
        disabled={disabled || loading}
        {...props}
      >
        {loading && (
          <Loader2 className="animate-spin h-4 w-4" />
        )}
        {!loading && IconComponent && iconPosition === 'left' && (
          <IconComponent className="h-4 w-4" />
        )}
        <span>{children}</span>
        {!loading && IconComponent && iconPosition === 'right' && (
          <IconComponent className="h-4 w-4" />
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;