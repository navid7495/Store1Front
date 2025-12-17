import { useState, useEffect } from 'react';
import Logo from './Logo';
import SearchBar from './SearchBar';
import UserActions from './UserActions';
import Navigation from './Navigation';
import CartIcon from '../Cart/CartIcon';
import ThemeToggle from '../UI/ThemeToggle';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`sticky top-0 z-50 bg-white dark:bg-gray-900 transition-shadow duration-300 ${
        isScrolled ? 'shadow-md dark:shadow-gray-800' : 'shadow-sm dark:shadow-gray-700'
      }`}
      role="banner"
    >
      <div className="container mx-auto px-4">
        {/* Top Header Row */}
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Logo />
          
          {/* Search Bar - Hidden on mobile, visible on larger screens */}
          <div className="hidden lg:block flex-1 max-w-2xl mx-8">
            <SearchBar />
          </div>
          
          {/* User Actions and Cart */}
          <div className="flex items-center space-x-2 lg:space-x-4 rtl:space-x-reverse">
            {/* Theme Toggle */}
            <ThemeToggle />
            
            <CartIcon />
            <UserActions />
          </div>
          
          {/* Mobile Menu Button */}
          <Navigation />
        </div>
        
        {/* Mobile Search Bar - Only visible on mobile */}
        <div className="lg:hidden pb-4">
          <SearchBar />
        </div>
      </div>
      
      {/* Desktop Navigation Bar */}
      <Navigation />
    </header>
  );
};

export default Header;