import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white dark:bg-gray-900 dark:text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">navidStore</h3>
            <p className="text-gray-300 dark:text-gray-400 mb-4">
              فروشگاه آنلاین معتبر برای خرید انواع محصولات با بهترین کیفیت و قیمت
            </p>
            <div className="flex space-x-4 rtl:space-x-reverse">
              <a href="#" className="text-gray-300 dark:text-gray-400 hover:text-white dark:hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-300 dark:text-gray-400 hover:text-white dark:hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-300 dark:text-gray-400 hover:text-white dark:hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-300 dark:text-gray-400 hover:text-white dark:hover:text-white transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">لینک‌های سریع</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 dark:text-gray-400 hover:text-white dark:hover:text-white transition-colors">درباره ما</a></li>
              <li><a href="#" className="text-gray-300 dark:text-gray-400 hover:text-white dark:hover:text-white transition-colors">تماس با ما</a></li>
              <li><a href="#" className="text-gray-300 dark:text-gray-400 hover:text-white dark:hover:text-white transition-colors">قوانین و مقررات</a></li>
              <li><a href="#" className="text-gray-300 dark:text-gray-400 hover:text-white dark:hover:text-white transition-colors">حریم خصوصی</a></li>
              <li><a href="#" className="text-gray-300 dark:text-gray-400 hover:text-white dark:hover:text-white transition-colors">سوالات متداول</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-lg font-semibold mb-4">خدمات مشتری</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 dark:text-gray-400 hover:text-white dark:hover:text-white transition-colors">راهنمای خرید</a></li>
              <li><a href="#" className="text-gray-300 dark:text-gray-400 hover:text-white dark:hover:text-white transition-colors">شرایط بازگشت کالا</a></li>
              <li><a href="#" className="text-gray-300 dark:text-gray-400 hover:text-white dark:hover:text-white transition-colors">نحوه ارسال</a></li>
              <li><a href="#" className="text-gray-300 dark:text-gray-400 hover:text-white dark:hover:text-white transition-colors">ضمانت نامه</a></li>
              <li><a href="#" className="text-gray-300 dark:text-gray-400 hover:text-white dark:hover:text-white transition-colors">پیگیری سفارش</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">تماس با ما</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 rtl:space-x-reverse">
                <MapPin size={16} className="text-gray-300 dark:text-gray-400" />
                <span className="text-gray-300 dark:text-gray-400 text-sm">تهران، خیابان ولیعصر</span>
              </div>
              <div className="flex items-center space-x-3 rtl:space-x-reverse">
                <Phone size={16} className="text-gray-300 dark:text-gray-400" />
                <span className="text-gray-300 dark:text-gray-400 text-sm">۰۲۱-۱۲۳۴۵۶۷۸</span>
              </div>
              <div className="flex items-center space-x-3 rtl:space-x-reverse">
                <Mail size={16} className="text-gray-300 dark:text-gray-400" />
                <span className="text-gray-300 dark:text-gray-400 text-sm">info@navidstore.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 dark:border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-300 dark:text-gray-400 text-sm">
            © ۱۴۰۳ navidStore. تمامی حقوق محفوظ است.
          </p>
          <div className="flex space-x-6 rtl:space-x-reverse mt-4 md:mt-0">
            <a href="#" className="text-gray-300 dark:text-gray-400 hover:text-white dark:hover:text-white text-sm transition-colors">
              شیوه‌های پرداخت
            </a>
            <a href="#" className="text-gray-300 dark:text-gray-400 hover:text-white dark:hover:text-white text-sm transition-colors">
              امنیت
            </a>
            <a href="#" className="text-gray-300 dark:text-gray-400 hover:text-white dark:hover:text-white text-sm transition-colors">
              نقشه سایت
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;