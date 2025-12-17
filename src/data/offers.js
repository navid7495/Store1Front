export const offers = [
  {
    id: 1,
    title: "فروش ویژه تکنولوژی",
    subtitle: "تا ۵۰٪ تخفیف",
    description: "بهترین محصولات تکنولوژی با تخفیف‌های استثنایی. فرصت محدود، خرید کنید.",
    badgeText: "فروش ویژه",
    buttonText: "همین حالا خرید کنید",
    backgroundImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&h=600&fit=crop",
    backgroundColor: "from-indigo-600 to-purple-600",
    textColor: "text-white"
  },
  {
    id: 2,
    title: "مد و فشن",
    subtitle: "جدیدترین مدل‌ها",
    description: "مجموعه جدید مد و فشن با کیفیت عالی و قیمت مناسب. استایل خود را ارتقا دهید.",
    badgeText: "جدید",
    buttonText: "مشاهده کلکسیون",
    backgroundImage: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=1200&h=600&fit=crop",
    backgroundColor: "from-pink-600 to-rose-600",
    textColor: "text-white"
  },
  {
    id: 3,
    title: "خانه و آشپزخانه",
    subtitle: "تجهیزات مدرن",
    description: "لوازم خانگی و تجهیزات آشپزخانه با بهترین کیفیت. خانه‌ای مدرن و زیبا بسازید.",
    badgeText: "پیشنهاد ویژه",
    buttonText: "مشاهده محصولات",
    backgroundImage: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=600&fit=crop",
    backgroundColor: "from-emerald-600 to-teal-600",
    textColor: "text-white"
  },
  {
    id: 4,
    title: "ورزش و تناسب اندام",
    subtitle: "تجهیزات حرفه‌ای",
    description: "تجهیزات ورزشی و تناسب اندام برای حفظ سلامتی و قدرت. زندگی فعال را شروع کنید.",
    badgeText: "تخفیف ۳۰٪",
    buttonText: "شروع کنید",
    backgroundImage: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&h=600&fit=crop",
    backgroundColor: "from-orange-600 to-red-600",
    textColor: "text-white"
  }
];

export const flashSales = [
  {
    id: 1,
    name: "آیفون ۱۵ پرو مکس",
    originalPrice: 135000000,
    flashPrice: 125000000,
    discount: 7,
    endDate: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours from now
    productId: 1,
    stock: 15,
    sold: 8,
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300&h=300&fit=crop"
  },
  {
    id: 2,
    name: "لپ تاپ گیمینگ ایسوس",
    originalPrice: 95000000,
    flashPrice: 89000000,
    discount: 6,
    endDate: new Date(Date.now() + 12 * 60 * 60 * 1000), // 12 hours from now
    productId: 2,
    stock: 8,
    sold: 12,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&h=300&fit=crop"
  },
  {
    id: 3,
    name: "هدفون سونی",
    originalPrice: 17000000,
    flashPrice: 15000000,
    discount: 12,
    endDate: new Date(Date.now() + 8 * 60 * 60 * 1000), // 8 hours from now
    productId: 9,
    stock: 20,
    sold: 5,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop"
  },
  {
    id: 4,
    name: "ساعت هوشمند اپل",
    originalPrice: 27000000,
    flashPrice: 25000000,
    discount: 7,
    endDate: new Date(Date.now() + 6 * 60 * 60 * 1000), // 6 hours from now
    productId: 7,
    stock: 25,
    sold: 3,
    image: "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=300&h=300&fit=crop"
  }
];