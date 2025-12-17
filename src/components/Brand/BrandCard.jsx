import React from 'react';

const BrandCard = ({ 
  children, 
  variant = 'default',
  padding = 'medium',
  shadow = 'medium',
  hover = true,
  className = '',
  ...props 
}) => {
  const variantClasses = {
    default: 'card',
    elevated: 'card-elevated',
    glass: 'glass rounded-2xl',
    cultural: 'bg-cultural-gradient text-white rounded-2xl shadow-navid-lg',
    warm: 'bg-warm-gradient text-white rounded-2xl shadow-navid-lg'
  };

  const paddingClasses = {
    none: '',
    small: 'p-4',
    medium: 'p-6',
    large: 'p-8',
    xl: 'p-10'
  };

  const shadowClasses = {
    none: '',
    small: 'shadow-navid-sm',
    medium: 'shadow-navid',
    large: 'shadow-navid-md',
    xl: 'shadow-navid-lg'
  };

  const hoverClasses = hover ? 'hover:-translate-y-2 hover:shadow-navid-lg transition-all duration-300' : '';

  const classes = `${variantClasses[variant]} ${paddingClasses[padding]} ${shadowClasses[shadow]} ${hoverClasses} ${className}`;

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
};

export default BrandCard;