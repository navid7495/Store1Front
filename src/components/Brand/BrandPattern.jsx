import React from 'react';

const BrandPattern = ({ 
  variant = 'dots', 
  color = 'navid-blue', 
  opacity = 0.1,
  className = '',
  children 
}) => {
  const patternClasses = {
    dots: 'pattern-dots dark:bg-gray-800',
    grid: 'pattern-grid dark:bg-gray-800',
    waves: 'bg-gradient-to-r from-navid-blue/5 via-navid-indigo/5 to-navid-purple/5 dark:from-gray-700/5 dark:via-gray-600/5 dark:to-gray-500/5',
    persian: 'bg-persian-pattern dark:bg-gray-800',
    cultural: 'bg-cultural-gradient opacity-5 dark:bg-gray-800 dark:opacity-5',
    warm: 'bg-warm-gradient opacity-5 dark:bg-gray-800 dark:opacity-5'
  };

  const baseClasses = `${patternClasses[variant]} ${className}`;

  return (
    <div className="relative">
      <div className={`absolute inset-0 ${baseClasses}`} style={{ opacity }}></div>
      {children && (
        <div className="relative z-10">
          {children}
        </div>
      )}
    </div>
  );
};

export default BrandPattern;