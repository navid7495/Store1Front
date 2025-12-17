import { Minus, Plus } from 'lucide-react';

const QuantitySelector = ({ 
  quantity, 
  onChange, 
  min = 1, 
  max = 99, 
  disabled = false,
  size = 'md' // 'sm' | 'md' | 'lg'
}) => {
  const handleDecrease = () => {
    if (quantity > min && !disabled) {
      onChange(quantity - 1);
    }
  };

  const handleIncrease = () => {
    if (quantity < max && !disabled) {
      onChange(quantity + 1);
    }
  };

  const handleInputChange = (e) => {
    const value = parseInt(e.target.value);
    if (!isNaN(value) && value >= min && value <= max && !disabled) {
      onChange(value);
    }
  };

  const sizeClasses = {
    sm: 'w-12 text-sm',
    md: 'w-16 text-base',
    lg: 'w-20 text-lg'
  };

  const buttonSizeClasses = {
    sm: 'p-1',
    md: 'p-2',
    lg: 'p-3'
  };

  const iconSizeClasses = {
    sm: 12,
    md: 16,
    lg: 20
  };

  return (
    <div className={`flex items-center border border-gray-300 rounded-md ${disabled ? 'opacity-50' : ''}`}>
      <button
        type="button"
        onClick={handleDecrease}
        disabled={quantity <= min || disabled}
        className={`${buttonSizeClasses[size]} hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors`}
        aria-label="کاهش تعداد"
      >
        <Minus size={iconSizeClasses[size]} />
      </button>
      
      <input
        type="number"
        value={quantity}
        onChange={handleInputChange}
        min={min}
        max={max}
        disabled={disabled}
        className={`${sizeClasses[size]} text-center border-none focus:outline-none focus:ring-0 py-2 bg-transparent`}
        aria-label="تعداد"
      />
      
      <button
        type="button"
        onClick={handleIncrease}
        disabled={quantity >= max || disabled}
        className={`${buttonSizeClasses[size]} hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors`}
        aria-label="افزایش تعداد"
      >
        <Plus size={iconSizeClasses[size]} />
      </button>
    </div>
  );
};

export default QuantitySelector;