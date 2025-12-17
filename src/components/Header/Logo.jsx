import { ShoppingBag, Star } from 'lucide-react';

// Logo Icon Component
const LogoIcon = ({ size }) => (
  <div className={`relative ${size.icon} bg-gradient-to-br from-navid-gold via-navid-amber to-navid-orange rounded-xl flex items-center justify-center shadow-lg group hover:shadow-xl transition-all duration-300 transform hover:scale-105`}>
    {/* Background pattern */}
    <div className="absolute inset-0 bg-gradient-to-br from-navid-gold/20 via-navid-amber/20 to-navid-orange/20 rounded-xl"></div>
    
    {/* Icon content */}
    <div className="relative z-10 flex items-center justify-center">
      <ShoppingBag className="w-3/5 h-3/5 text-white drop-shadow-sm" />
      <Star className="absolute -top-1 -right-1 w-2 h-2 text-navid-gold animate-pulse" />
    </div>
    
    {/* Decorative border */}
    <div className="absolute inset-0 border-2 border-white/20 rounded-xl"></div>
  </div>
);

// Logo Text Component
const LogoText = ({ size }) => (
  <div className="flex flex-col">
    <span className={`${size.text} bg-gradient-to-r from-navid-blue via-navid-indigo to-navid-purple bg-clip-text text-transparent tracking-tight`}>
      navid
    </span>
    <span className={`${size.text.replace('font-bold', 'font-semibold')} text-navid-coral -mt-1 tracking-wide`}>
      Store
    </span>
  </div>
);

const Logo = ({
  size = 'medium',
  variant = 'full', // 'full', 'icon-only', 'text-only'
  className = ''
}) => {
  const sizeClasses = {
    small: {
      container: 'h-8',
      icon: 'w-6 h-6',
      text: 'text-lg font-bold'
    },
    medium: {
      container: 'h-12',
      icon: 'w-8 h-8',
      text: 'text-xl font-bold'
    },
    large: {
      container: 'h-16',
      icon: 'w-12 h-12',
      text: 'text-2xl font-bold'
    }
  };

  const currentSize = sizeClasses[size];

  return (
    <a
      href="/"
      className={`flex items-center space-x-3 rtl:space-x-reverse hover:opacity-90 transition-all duration-300 group ${className}`}
      aria-label="navidStore homepage"
    >
      {variant !== 'text-only' && <LogoIcon size={currentSize} />}
      {variant !== 'icon-only' && <LogoText size={currentSize} />}
    </a>
  );
};

export default Logo;