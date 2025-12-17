import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { offers } from '../../data/offers';

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-rotate carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % offers.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % offers.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + offers.length) % offers.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <section className="relative h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden bg-gray-100 dark:bg-gray-800 transition-colors duration-300">
      {/* Carousel Container */}
      <div className="relative w-full h-full">
        {offers.map((offer, index) => (
          <div
            key={offer.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {/* Background Image with Overlay */}
            <div className="relative w-full h-full">
              <img
                src={offer.backgroundImage}
                alt={offer.title}
                className="w-full h-full object-cover"
              />
              <div className={`absolute inset-0 bg-gradient-to-r ${offer.backgroundColor} opacity-80`} />
            </div>

            {/* Content */}
            <div className="absolute inset-0 flex items-center">
              <div className="container mx-auto px-4">
                <div className="max-w-2xl">
                  {/* Badge */}
                  <div className="inline-block mb-4">
                    <span className="bg-secondary-orange dark:bg-secondary-orange text-white dark:text-white px-4 py-2 rounded-full text-sm font-semibold">
                      {offer.badgeText}
                    </span>
                  </div>

                  {/* Title */}
                  <h1 className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-4 ${offer.textColor}`}>
                    {offer.title}
                  </h1>

                  {/* Subtitle */}
                  <h2 className={`text-xl md:text-2xl lg:text-3xl font-medium mb-6 ${offer.textColor}`}>
                    {offer.subtitle}
                  </h2>

                  {/* Description */}
                  <p className={`text-lg mb-8 ${offer.textColor} opacity-90`}>
                    {offer.description}
                  </p>

                  {/* CTA Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200">
                      {offer.buttonText}
                    </button>
                    <button className="border-2 border-white dark:border-gray-300 text-white dark:text-gray-100 px-8 py-3 rounded-lg font-semibold hover:bg-white dark:hover:bg-gray-300 hover:text-gray-900 dark:hover:text-gray-900 transition-colors duration-200">
                      مشاهده همه محصولات
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 dark:bg-black/20 hover:bg-white/30 dark:hover:bg-black/30 text-white dark:text-gray-100 p-3 rounded-full transition-colors duration-200 backdrop-blur-sm"
        aria-label="اسلاید قبلی"
      >
        <ChevronLeft size={24} />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 dark:bg-black/20 hover:bg-white/30 dark:hover:bg-black/30 text-white dark:text-gray-100 p-3 rounded-full transition-colors duration-200 backdrop-blur-sm"
        aria-label="اسلاید بعدی"
      >
        <ChevronRight size={24} />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {offers.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors duration-200 ${
              index === currentSlide ? 'bg-white dark:bg-gray-300' : 'bg-white/50 dark:bg-gray-300/50'
            }`}
            aria-label={`رفتن به اسلاید ${index + 1}`}
          />
        ))}
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-white/20 dark:bg-black/20">
        <div
          className="h-full bg-white dark:bg-gray-300 transition-all duration-100 ease-linear"
          style={{
            width: `${((currentSlide + 1) / offers.length) * 100}%`,
          }}
        />
      </div>
    </section>
  );
};

export default HeroSection;