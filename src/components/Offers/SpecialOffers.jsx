import { useState, useEffect } from 'react';
import { Clock, ShoppingCart, TrendingUp } from 'lucide-react';
import { offers, flashSales } from '../../data/offers';

const SpecialOffers = () => {
  const [timeLeft, setTimeLeft] = useState({});

  // Countdown timer for flash sales
  useEffect(() => {
    const calculateTimeLeft = () => {
      const newTimeLeft = {};
      
      flashSales.forEach(sale => {
        const difference = +new Date(sale.endDate) - +new Date();
        
        if (difference > 0) {
          newTimeLeft[sale.id] = {
            days: Math.floor(difference / (1000 * 60 * 60 * 24)),
            hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
            minutes: Math.floor((difference / 1000 / 60) % 60),
            seconds: Math.floor((difference / 1000) % 60)
          };
        } else {
          newTimeLeft[sale.id] = { expired: true };
        }
      });
      
      setTimeLeft(newTimeLeft);
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fa-IR').format(price) + ' تومان';
  };

  const handleAddToCart = (productId) => {
    console.log('Adding flash sale product to cart:', productId);
  };

  return (
    <section className="py-16 bg-white dark:bg-gray-800 transition-colors duration-300">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            پیشنهادات ویژه
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            فرصت محدود برای خرید با بهترین قیمت‌ها
          </p>
        </div>

        {/* Main Offers */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {offers.map((offer) => (
            <div
              key={offer.id}
              className={`relative rounded-lg overflow-hidden bg-gradient-to-r ${offer.backgroundColor} ${offer.textColor} p-6 group cursor-pointer hover:scale-105 transition-transform duration-300`}
            >
              {/* Badge */}
              <div className="absolute top-4 right-4">
                <span className="bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {offer.badgeText}
                </span>
              </div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-xl font-bold mb-2">{offer.title}</h3>
                <p className="text-lg font-medium mb-4">{offer.subtitle}</p>
                <p className="text-sm opacity-90 mb-6">{offer.description}</p>
                
                <button className="bg-white text-gray-900 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200">
                  {offer.buttonText}
                </button>
              </div>

              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="w-full h-full bg-gradient-to-br from-white/20 to-transparent"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Flash Sales Section */}
        <div className="bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 rounded-xl p-6 md:p-8 transition-colors duration-300">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3 rtl:space-x-reverse">
              <div className="bg-secondary-red dark:bg-red-700 text-white p-3 rounded-full">
                <TrendingUp size={24} />
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                  فروش فوری
                </h3>
                <p className="text-gray-600 dark:text-gray-400">تخفیف‌های محدود با زمان‌بندی</p>
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-2 rtl:space-x-reverse text-secondary-red dark:text-red-400">
              <Clock size={20} />
              <span className="font-semibold">تا پایان تخفیف</span>
            </div>
          </div>

          {/* Flash Sale Products */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {flashSales.map((sale) => (
              <div
                key={sale.id}
                className="bg-white dark:bg-gray-700 rounded-lg shadow-sm border border-gray-200 dark:border-gray-600 p-6 relative transition-colors duration-300"
              >
                {/* Discount Badge */}
                <div className="absolute top-4 right-4 bg-secondary-red dark:bg-red-700 text-white px-3 py-1 rounded-full text-sm font-bold">
                  %{sale.discount} تخفیف
                </div>

                {/* Product Image */}
                <div className="w-24 h-24 mx-auto mb-4 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-600">
                  <img
                    src={sale.image}
                    alt={sale.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Product Info */}
                <div className="text-center mb-4">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                    {sale.name}
                  </h4>
                  
                  {/* Price */}
                  <div className="space-y-1">
                    <div className="text-lg font-bold text-secondary-red dark:text-red-400">
                      {formatPrice(sale.flashPrice)}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400 line-through">
                      {formatPrice(sale.originalPrice)}
                    </div>
                  </div>
                </div>

                {/* Countdown Timer */}
                <div className="mb-4">
                  {!timeLeft[sale.id]?.expired ? (
                    <div className="flex justify-center space-x-1 rtl:space-x-reverse">
                      {timeLeft[sale.id]?.days > 0 && (
                        <div className="text-center">
                          <div className="bg-gray-900 dark:bg-gray-800 text-white px-2 py-1 rounded text-sm font-bold min-w-[40px]">
                            {String(timeLeft[sale.id].days).padStart(2, '0')}
                          </div>
                          <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">روز</div>
                        </div>
                      )}
                      <div className="text-center">
                        <div className="bg-gray-900 dark:bg-gray-800 text-white px-2 py-1 rounded text-sm font-bold min-w-[40px]">
                          {String(timeLeft[sale.id]?.hours || 0).padStart(2, '0')}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">ساعت</div>
                      </div>
                      <div className="text-center">
                        <div className="bg-gray-900 dark:bg-gray-800 text-white px-2 py-1 rounded text-sm font-bold min-w-[40px]">
                          {String(timeLeft[sale.id]?.minutes || 0).padStart(2, '0')}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">دقیقه</div>
                      </div>
                      <div className="text-center">
                        <div className="bg-gray-900 dark:bg-gray-800 text-white px-2 py-1 rounded text-sm font-bold min-w-[40px]">
                          {String(timeLeft[sale.id]?.seconds || 0).padStart(2, '0')}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">ثانیه</div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center text-secondary-red dark:text-red-400 font-semibold">
                      پیشنهاد به پایان رسید
                    </div>
                  )}
                </div>

                {/* Stock Info */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
                    <span>موجودی: {sale.stock} عدد</span>
                    <span>فروخته شده: {sale.sold} عدد</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                    <div
                      className="bg-secondary-red dark:bg-red-700 h-2 rounded-full transition-all duration-300"
                      style={{
                        width: `${Math.min((sale.sold / (sale.sold + sale.stock)) * 100, 100)}%`
                      }}
                    ></div>
                  </div>
                </div>

                {/* Add to Cart Button */}
                <button
                  onClick={() => handleAddToCart(sale.productId)}
                  disabled={timeLeft[sale.id]?.expired}
                  className={`w-full py-2 px-4 rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center space-x-2 rtl:space-x-reverse ${
                    timeLeft[sale.id]?.expired
                      ? 'bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                      : 'bg-secondary-red dark:bg-red-700 hover:bg-red-600 dark:hover:bg-red-800 text-white'
                  }`}
                >
                  <ShoppingCart size={16} />
                  <span>
                    {timeLeft[sale.id]?.expired ? 'به پایان رسید' : 'افزودن به سبد'}
                  </span>
                </button>
              </div>
            ))}
          </div>

          {/* View All Flash Sales */}
          <div className="text-center mt-8">
            <button className="bg-secondary-red dark:bg-red-700 hover:bg-red-600 dark:hover:bg-red-800 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200">
              مشاهده همه فروش‌های فوری
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecialOffers;