import { Link } from 'react-router-dom';
import { useProductStore } from '../../stores/productStore';

const CategoriesSection = () => {
  const { categories } = useProductStore();

  return (
    <section className="py-16 bg-white dark:bg-gray-800 transition-colors duration-300">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            دسته‌بندی محصولات
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            محصولات مورد نظر خود را در دسته‌بندی‌های مختلف پیدا کنید
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/category/${category.slug}`}
              className="group bg-white dark:bg-gray-700 rounded-lg shadow-sm border border-gray-200 dark:border-gray-600 hover:shadow-lg hover:border-primary-300 dark:hover:border-primary-500 transition-all duration-300 overflow-hidden"
            >
              {/* Category Image */}
              <div className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-600 dark:to-gray-700 flex items-center justify-center p-6 relative overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity duration-300"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-4xl md:text-5xl">{category.icon}</span>
                </div>
              </div>

              {/* Category Info */}
              <div className="p-4 text-center">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-200">
                  {category.name}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                  {category.productCount.toLocaleString('fa-IR')} محصول
                </p>
                
                {/* Explore Button */}
                <button className="w-full bg-gray-100 dark:bg-gray-600 hover:bg-primary-100 dark:hover:bg-primary-800 text-gray-700 dark:text-gray-300 hover:text-primary-700 dark:hover:text-primary-300 py-2 px-4 rounded-lg text-sm font-medium transition-colors duration-200">
                  مشاهده همه
                </button>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Categories Button */}
        <div className="text-center mt-12">
          <Link 
            to="/category/all"
            className="bg-primary-600 hover:bg-primary-700 dark:bg-primary-700 dark:hover:bg-primary-800 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200 inline-block"
          >
            مشاهده همه دسته‌بندی‌ها
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;