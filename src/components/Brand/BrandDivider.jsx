import React from 'react';
import { Star, Heart, Flower2 } from 'lucide-react';

const BrandDivider = ({ 
  variant = 'star', 
  className = '',
  direction = 'center' // 'left', 'center', 'right', 'full'
}) => {
  const dividerVariants = {
    star: <Star className="w-6 h-6 text-navid-gold" />,
    heart: <Heart className="w-5 h-5 text-navid-coral" />,
    flower: <Flower2 className="w-6 h-6 text-navid-pink" />,
    line: (
      <div className="h-px bg-gradient-to-r from-transparent via-navid-blue to-transparent flex-1"></div>
    )
  };

  const directionClasses = {
    left: 'justify-start',
    center: 'justify-center',
    right: 'justify-end',
    full: 'justify-between'
  };

  return (
    <div className={`flex items-center w-full ${directionClasses[direction]} ${className}`}>
      {direction === 'left' && (
        <div className="h-px bg-gradient-to-r from-navid-blue to-transparent flex-1 mr-4"></div>
      )}
      
      {dividerVariants[variant]}
      
      {(direction === 'center' || direction === 'full') && (
        <div className="h-px bg-gradient-to-r from-transparent via-navid-blue to-transparent flex-1 mx-4"></div>
      )}
      
      {direction === 'right' && (
        <div className="h-px bg-gradient-to-l from-navid-blue to-transparent flex-1 ml-4"></div>
      )}
      
      {direction === 'full' && (
        <div className="h-px bg-gradient-to-l from-transparent via-navid-blue to-transparent flex-1"></div>
      )}
    </div>
  );
};

export default BrandDivider;