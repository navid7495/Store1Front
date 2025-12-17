import { Outlet } from 'react-router-dom';
import { Header } from '../Header';
import { Footer } from '../Footer';
import { HeroSection } from '../Hero';
import { CategoriesSection } from '../Categories';
import { FeaturedProducts } from '../Products';
import { SpecialOffers } from '../Offers';

const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 transition-colors duration-300" dir="rtl">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section - Only show on homepage */}
        <HeroSection />
        
        {/* Categories Section - Only show on homepage */}
        <CategoriesSection />
        
        {/* Featured Products Section - Only show on homepage */}
        <FeaturedProducts />
        
        {/* Special Offers Section - Only show on homepage */}
        <SpecialOffers />
        
        {/* Page content outlet */}
        <Outlet />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default MainLayout;