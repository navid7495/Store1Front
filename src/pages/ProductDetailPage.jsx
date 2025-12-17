import { useParams } from 'react-router-dom';
import { useState, useMemo } from 'react';
import { Star } from 'lucide-react';
import { useProductStore } from '../stores/productStore';
import { useCartStore } from '../stores/cartStore';
import QuantitySelector from '../components/Product/QuantitySelector';
import Breadcrumbs from '../components/Common/Breadcrumbs';
import ProductCard from '../components/Product/ProductCard';

const ProductDetailPage = () => {
  const { productId } = useParams();
  const { getProductById, getRelatedProducts } = useProductStore();
  const { addItem } = useCartStore();
  
  // Use useMemo to get the product to avoid setState in effect
  const product = useMemo(() => {
    return getProductById(parseInt(productId));
  }, [productId, getProductById]);
  
  // Initialize selected color based on product
  const selectedColor = useMemo(() => {
    if (product && product.colors && product.colors.length > 0) {
      return product.colors[0];
    }
    return '';
  }, [product]);
  
  const [quantity, setQuantity] = useState(1);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fa-IR').format(price) + ' تومان';
  };

  const handleAddToCart = () => {
    if (product) {
      addItem(product, {
        quantity,
        selectedColor,
      });
    }
  };

  const breadcrumbItems = [
    { label: 'خانه', href: '/' },
    { label: product?.category || 'محصول', href: `/category/${product?.category}` },
    { label: product?.name || 'جزئیات محصول', href: `/product/${productId}` },
  ];

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-16">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">محصول یافت نشد</h1>
          <p className="text-gray-600">محصول مورد نظر شما وجود ندارد.</p>
        </div>
      </div>
    );
  }

  const relatedProducts = getRelatedProducts(product.id);

  return (
    <div className="container mx-auto px-4 py-8">
      <Breadcrumbs items={breadcrumbItems} />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="aspect-square overflow-hidden rounded-lg bg-gray-100">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
            <p className="text-lg text-gray-600">{product.brand}</p>
          </div>

          {/* Rating */}
          <div className="flex items-center space-x-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={20}
                  className={
                    i < Math.floor(product.rating || 0)
                      ? 'text-yellow-400 fill-current'
                      : 'text-gray-300'
                  }
                />
              ))}
            </div>
            <span className="text-gray-600">
              {product.rating} ({product.reviewsCount} نظر)
            </span>
          </div>

          {/* Price */}
          <div className="space-y-2">
            {product.originalPrice && product.originalPrice > product.price ? (
              <div className="flex items-center space-x-3">
                <span className="text-3xl font-bold text-primary-600">
                  {formatPrice(product.price)}
                </span>
                <span className="text-xl text-gray-500 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
                <span className="bg-red-100 px-2 py-1 rounded-md text-sm font-medium text-red-800">
                  %{product.discount} تخفیف
                </span>
              </div>
            ) : (
              <span className="text-3xl font-bold text-primary-600">
                {formatPrice(product.price)}
              </span>
            )}
          </div>

          {/* Color Selection */}
          {product.colors && product.colors.length > 0 && (
            <div>
              <h3 className="font-medium text-gray-900 mb-3">رنگ: {selectedColor}</h3>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => {}} // Disabled for now, colors are read-only
                    className={`px-4 py-2 border rounded-md cursor-default ${
                      selectedColor === color
                        ? 'border-primary-600 bg-primary-50 text-primary-600'
                        : 'border-gray-300 text-gray-600'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity Selector */}
          <div>
            <h3 className="font-medium text-gray-900 mb-3">تعداد</h3>
            <QuantitySelector
              quantity={quantity}
              onChange={setQuantity}
              max={product.stock}
            />
            <p className="text-sm text-gray-600 mt-2">
              {product.stock} عدد در انبار موجود است
            </p>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            disabled={product.stock <= 0}
            className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${
              product.stock <= 0
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-primary-600 hover:bg-primary-700 text-white'
            }`}
          >
            {product.stock <= 0 ? 'ناموجود' : 'افزودن به سبد خرید'}
          </button>

          {/* Product Description */}
          <div>
            <h3 className="font-medium text-gray-900 mb-3">توضیحات</h3>
            <p className="text-gray-600 leading-relaxed">{product.description}</p>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">محصولات مرتبط</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((relatedProduct) => (
              <ProductCard key={relatedProduct.id} product={relatedProduct} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetailPage;