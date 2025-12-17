import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-gray-300">۴۰۴</h1>
          <div className="w-32 h-1 bg-primary-600 mx-auto mb-4"></div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            صفحه مورد نظر یافت نشد
          </h2>
          <p className="text-gray-600 max-w-md mx-auto">
            متأسفانه صفحه‌ای که به دنبال آن می‌گردید وجود ندارد یا حذف شده است.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="inline-flex items-center px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors"
          >
            <Home className="ml-2" size={20} />
            بازگشت به صفحه اصلی
          </Link>
          
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-lg transition-colors"
          >
            <ArrowLeft className="ml-2" size={20} />
            بازگشت به صفحه قبل
          </button>
        </div>
        
        <div className="mt-12 text-sm text-gray-500">
          <p>اگر مشکل ادامه داشت، لطفاً با پشتیبانی تماس بگیرید.</p>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;