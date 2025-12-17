import React, { useState } from 'react';
import { Sun, Moon } from 'lucide-react';

const ThemeToggle = ({ className = '' }) => {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('navid-theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  return (
    <button
      onClick={toggleTheme}
      className={`relative w-10 h-10 rounded-full transition-all duration-300 ${className}`}
      style={{
        background: theme === 'light'
          ? 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)'
          : 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
      }}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      <div className="absolute inset-0 rounded-full bg-white/20 backdrop-blur-sm"></div>
      
      <div className="relative flex items-center justify-center">
        {theme === 'light' ? (
          <Sun className="w-5 h-5 text-white animate-pulse" />
        ) : (
          <Moon className="w-5 h-5 text-white animate-pulse" />
        )}
      </div>
      
      {/* Glow effect */}
      <div
        className="absolute inset-0 rounded-full opacity-50 animate-ping"
        style={{
          background: theme === 'light'
            ? 'radial-gradient(circle, #4f46e5 0%, transparent 70%)'
            : 'radial-gradient(circle, #1e293b 0%, transparent 70%)',
        }}
      ></div>
    </button>
  );
};

export default ThemeToggle;