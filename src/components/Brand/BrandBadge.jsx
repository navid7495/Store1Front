import React from 'react';
import { Star, Crown, Gift, Sparkles } from 'lucide-react';

const BrandBadge = ({ 
  children, 
  variant = 'star',
  size = 'medium',
  color = 'navid-gold',
  className = '',
  ...props 
}) => {
  const iconMap = {
    star: Star,
    crown: Crown,
    gift: Gift,
    sparkles: Sparkles
  };

  const sizeClasses = {
    small: 'text-xs px-2 py-1',
    medium: 'text-sm px-3 py-1.5',
    large: 'text-base px-4 py-2'
  };

  const colorClasses = {
    'navid-gold': 'bg-navid-gold text-white',
    'navid-amber': 'bg-navid-amber text-white',
    'navid-coral': 'bg-navid-coral text-white',
    'iran-green': 'bg-iran-green text-white',
    'navid-blue': 'bg-navid-blue text-white',
    'persian-blue': 'bg-persian-blue text-white'
  };

  const IconComponent = iconMap[variant];

  return (
    <span 
      className={`inline-flex items-center gap-1 rounded-full font-medium ${sizeClasses[size]} ${colorClasses[color]} ${className}`}
      {...props}
    >
      {IconComponent && <IconComponent className="w-3 h-3" />}
      {children}
    </span>
  );
};

export default BrandBadge;