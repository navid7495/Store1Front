import { useState, useRef } from 'react';
import { Search, Mic, X } from 'lucide-react';

const SearchBar = () => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isExpanded, setIsExpanded] = useState(false);
  const searchRef = useRef(null);

  const handleSearch = (e) => {
    e.preventDefault();
    // Implement search logic here
    console.log('Searching for:', query);
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    
    // Simple mock suggestions - replace with actual search API
    if (value.length > 2) {
      const mockSuggestions = [
        'گوشی موبایل',
        'لپ تاپ',
        'هدفون',
        'ساعت هوشمند',
        'تبلت'
      ].filter(item => item.includes(value));
      setSuggestions(mockSuggestions);
    } else {
      setSuggestions([]);
    }
  };

  const clearSearch = () => {
    setQuery('');
    setSuggestions([]);
    setIsExpanded(false);
  };

  return (
    <div className="flex-1 max-w-2xl mx-4 lg:mx-8 relative" ref={searchRef}>
      <form onSubmit={handleSearch} className="relative">
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={handleInputChange}
            onFocus={() => setIsExpanded(true)}
            onBlur={() => setTimeout(() => setIsExpanded(false), 200)}
            placeholder="جستجو در محصولات..."
            className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent text-right"
            dir="rtl"
            aria-label="Search products"
          />
          
          {/* Search and Voice buttons */}
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 flex items-center space-x-2 rtl:space-x-reverse">
            <button
              type="button"
              className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Voice search"
            >
              <Mic size={18} />
            </button>
            
            {query && (
              <button
                type="button"
                onClick={clearSearch}
                className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Clear search"
              >
                <X size={18} />
              </button>
            )}
          </div>
          
          <button
            type="submit"
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-primary-blue hover:text-primary-dark transition-colors"
            aria-label="Submit search"
          >
            <Search size={20} />
          </button>
        </div>
      </form>
      
      {/* Search Suggestions Dropdown */}
      {isExpanded && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-lg shadow-lg mt-1 z-50 max-h-64 overflow-y-auto">
          {suggestions.map((suggestion, index) => (
            <div
              key={index}
              className="px-4 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0 transition-colors"
              onClick={() => {
                setQuery(suggestion);
                setSuggestions([]);
              }}
            >
              <div className="flex items-center space-x-3 rtl:space-x-reverse">
                <Search size={16} className="text-gray-400" />
                <span className="text-gray-900">{suggestion}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;