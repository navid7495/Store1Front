import { useParams } from 'react-router-dom';
import { useProductStore } from '../stores/productStore';
import ProductCard from '../components/Product/ProductCard';
import Breadcrumbs from '../components/Common/Breadcrumbs';

const CategoryPage = () => {
  const { categorySlug } = useParams();
  const { getProductsByCategory, getCategoryBySlug } = useProductStore();
  
  const category = getCategoryBySlug(categorySlug);
  const products = getProductsByCategory(categorySlug);

  const breadcrumbItems = [
    { label: 'خانه', href: '/' },
    { label: category?.name || 'دسته‌بندی', href: `/category/${categorySlug}` },
  ];

  if (!category) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Breadcrumbs items={breadcrumbItems} />
        <div className="text-center py-16">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">دسته‌بندی یافت نشد</h1>
          <p className="text-gray-600">دسته‌بندی مورد نظر شما وجود ندارد.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Breadcrumbs items={breadcrumbItems} />
      
      {/* Category Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{category.name}</h1>
        <p className="text-gray-600">{category.description}</p>
        <p className="text-sm text-gray-500 mt-2">{products.length} محصول یافت شد</p>
      </div>
      
      {/* Products Grid */}
      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-gray-600">هیچ محصولی در این دسته‌بندی موجود نیست.</p>
        </div>
      )}
    </div>
  );
};

export default CategoryPage;