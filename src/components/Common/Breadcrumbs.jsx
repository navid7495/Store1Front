import { Link } from 'react-router-dom';
import { ChevronLeft, Home } from 'lucide-react';

const Breadcrumbs = ({ items = [], className = '' }) => {
  if (items.length === 0) return null;

  return (
    <nav 
      className={`flex items-center space-x-2 text-sm text-gray-500 ${className}`}
      aria-label="مسیر ناوبری"
    >
      {/* Home Link */}
      <Link 
        to="/" 
        className="flex items-center hover:text-primary-600 transition-colors"
        aria-label="صفحه اصلی"
      >
        <Home size={16} />
      </Link>
      
      {/* Breadcrumb Items */}
      {items.map((item, index) => (
        <div key={index} className="flex items-center">
          {/* Separator */}
          <ChevronLeft size={14} className="mx-1 text-gray-400" />
          
          {/* Breadcrumb Item */}
          {index === items.length - 1 ? (
            // Current page (not clickable)
            <span 
              className="text-gray-900 font-medium"
              aria-current="page"
            >
              {item.label}
            </span>
          ) : (
            // Clickable breadcrumb item
            <Link 
              to={item.href}
              className="hover:text-primary-600 transition-colors"
            >
              {item.label}
            </Link>
          )}
        </div>
      ))}
    </nav>
  );
};

export default Breadcrumbs;