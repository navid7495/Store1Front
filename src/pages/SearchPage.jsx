import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, Grid, List, SlidersHorizontal, X } from 'lucide-react';
import { useProductStore, useProductActions, useFilteredProducts } from '../stores/productStore';
import ProductCard from '../components/Product/ProductCard';
import Breadcrumbs from '../components/Common/Breadcrumbs';
import LoadingSpinner from '../components/UI/LoadingSpinner';

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);
  
  const { updateFilters, resetFilters, setSortBy } = useProductActions();
  const filteredProducts = useFilteredProducts();
  const { filters, sortBy, loading } = useProductStore();
  
  const query = searchParams.get('q') || '';

  useEffect(() => {
    if (query) {
      updateFilters({ search: query });
    }
  }, [query, updateFilters]);

  const handleFilterChange = (filterName, value) => {
    updateFilters({ [filterName]: value });
  };

  const handleSortChange = (newSortBy) => {
    setSortBy(newSortBy);
  };

  const clearFilters = () => {
    resetFilters();
    if (query) {
      updateFilters({ search: query });
    }
  };

  const breadcrumbItems = [
    { label: 'خانه', href: '/' },
    { label: 'جستجو', href: '/search' },
    query ? { label: `"${query}"`, href: `/search?q=${query}` } : null
  ].filter(Boolean);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-16">
          <LoadingSpinner />
          <p className="text-gray-600 mt-4">در حال جستجو...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Breadcrumbs items={breadcrumbItems} />
      
      {/* Search Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          {query ? `نتایج جستجو برای "${query}"` : 'جستجوی محصولات'}
        </h1>
        
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <p className="text-gray-600">
            {filteredProducts.length} محصول یافت شد
          </p>
          
          {/* View Controls */}
          <div className="flex items-center space-x-4 rtl:space-x-reverse">
            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => handleSortChange(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="featured">محبوب‌ترین</option>
              <option value="newest">جدیدترین</option>
              <option value="price-low">ارزان‌ترین</option>
              <option value="price-high">گران‌ترین</option>
              <option value="rating">بیشترین امتیاز</option>
            </select>
            
            {/* View Mode Toggle */}
            <div className="flex border border-gray-300 rounded-lg">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 ${viewMode === 'grid' ? 'bg-primary-100 text-primary-600' : 'text-gray-600'}`}
              >
                <Grid size={20} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 ${viewMode === 'list' ? 'bg-primary-100 text-primary-600' : 'text-gray-600'}`}
              >
                <List size={20} />
              </button>
            </div>
            
            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center space-x-2 rtl:space-x-reverse px-4 py-2 border border-gray-300 rounded-lg"
            >
              <SlidersHorizontal size={20} />
              <span>فیلترها</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <div className={`lg:col-span-1 ${showFilters ? 'block' : 'hidden lg:block'}`}>
          <div className="bg-white rounded-lg border border-gray-200 p-6 sticky top-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">فیلترها</h3>
              <button
                onClick={clearFilters}
                className="text-sm text-primary-600 hover:text-primary-700"
              >
                پاک کردن همه
              </button>
            </div>

            <div className="space-y-6">
              {/* Category Filter */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3">دسته‌بندی</h4>
                <div className="space-y-2">
                  {['electronics', 'clothing', 'home', 'books', 'sports'].map((category) => (
                    <label key={category} className="flex items-center">
                      <input
                        type="radio"
                        name="category"
                        value={category}
                        checked={filters.category === category}
                        onChange={(e) => handleFilterChange('category', e.target.value)}
                        className="ml-2 rtl:mr-2"
                      />
                      <span className="text-sm text-gray-700">{category}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Brand Filter */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3">برند</h4>
                <div className="space-y-2">
                  {['Samsung', 'Apple', 'Sony', 'LG', 'Nike'].map((brand) => (
                    <label key={brand} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={filters.brand === brand}
                        onChange={(e) => handleFilterChange('brand', e.target.checked ? brand : null)}
                        className="ml-2 rtl:mr-2"
                      />
                      <span className="text-sm text-gray-700">{brand}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3">محدوده قیمت</h4>
                <div className="space-y-3">
                  <input
                    type="range"
                    min="0"
                    max="10000000"
                    step="100000"
                    value={filters.priceRange[1]}
                    onChange={(e) => handleFilterChange('priceRange', [0, parseInt(e.target.value)])}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>0 تومان</span>
                    <span>{new Intl.NumberFormat('fa-IR').format(filters.priceRange[1])} تومان</span>
                  </div>
                </div>
              </div>

              {/* Rating Filter */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3">امتیاز</h4>
                <div className="space-y-2">
                  {[4, 3, 2, 1].map((rating) => (
                    <label key={rating} className="flex items-center">
                      <input
                        type="radio"
                        name="rating"
                        value={rating}
                        checked={filters.rating === rating}
                        onChange={(e) => handleFilterChange('rating', parseInt(e.target.value))}
                        className="ml-2 rtl:mr-2"
                      />
                      <span className="text-sm text-gray-700">{rating} ستاره به بالا</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Availability Filter */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3">موجودی</h4>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={filters.inStock}
                    onChange={(e) => handleFilterChange('inStock', e.target.checked)}
                    className="ml-2 rtl:mr-2"
                  />
                  <span className="text-sm text-gray-700">فقط محصولات موجود</span>
                </label>
              </div>

              {/* Discount Filter */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3">تخفیف</h4>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={filters.discount}
                    onChange={(e) => handleFilterChange('discount', e.target.checked)}
                    className="ml-2 rtl:mr-2"
                  />
                  <span className="text-sm text-gray-700">فقط محصولات دارای تخفیف</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="lg:col-span-3">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-gray-400 mb-4">
                <Filter size={64} className="mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">محصولی یافت نشد</h3>
              <p className="text-gray-600 mb-6">لطفاً فیلترهای جستجو را تغییر دهید</p>
              <button
                onClick={clearFilters}
                className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                پاک کردن فیلترها
              </button>
            </div>
          ) : (
            <div className={
              viewMode === 'grid' 
                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
                : 'space-y-4'
            }>
              {filteredProducts.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product}
                  viewMode={viewMode}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Overlay */}
      {showFilters && (
        <div className="lg:hidden fixed inset-0 z-50 overflow-y-auto">
          <div className="fixed inset-0 bg-black bg-opacity-50" onClick={() => setShowFilters(false)} />
          <div className="relative bg-white rounded-lg shadow-xl mx-4 mt-8 mb-8">
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold">فیلترها</h3>
              <button onClick={() => setShowFilters(false)}>
                <X size={24} />
              </button>
            </div>
            <div className="p-4">
              {/* Mobile filter content would go here */}
              <p className="text-gray-600">محتوای فیلتر موبایل</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchPage;