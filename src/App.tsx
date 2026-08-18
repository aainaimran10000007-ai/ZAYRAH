import React from 'react';
import { AppProvider } from './context/AppContext';
import { ToastContainer } from './components/common/ToastContainer';
import { LocationModal } from './components/common/LocationModal';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { BackToTop } from './components/common/BackToTop';

import { ZayrahGsapHero } from './components/landing/ZayrahGsapHero';
import { CategorySection } from './components/landing/CategorySection';
import { MarketsNearYou } from './components/landing/MarketsNearYou';
import { FeaturedProducts } from './components/landing/FeaturedProducts';
import { WhyChooseZayrah } from './components/landing/WhyChooseZayrah';
import { FeaturedSellers } from './components/landing/FeaturedSellers';
import { TrendingCollections } from './components/landing/TrendingCollections';
import { RecentlyViewed } from './components/landing/RecentlyViewed';
import { CustomerTestimonials } from './components/landing/CustomerTestimonials';
import { AppDownloadSection } from './components/landing/AppDownloadSection';
import { FaqSection } from './components/landing/FaqSection';

import { ProductDetailsModal } from './components/modals/ProductDetailsModal';
import { BazaarDetailsModal } from './components/modals/BazaarDetailsModal';
import { ShopDetailsModal } from './components/modals/ShopDetailsModal';
import { CartDrawer } from './components/modals/CartDrawer';
import { WishlistDrawer } from './components/modals/WishlistDrawer';
import { AuthModal } from './components/modals/AuthModal';

const LandingPageContent: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#FAF9F5] text-stone-900 flex flex-col font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {/* Toast notification overlay */}
      <ToastContainer />

      {/* Global Modals & Drawers */}
      <LocationModal />
      <ProductDetailsModal />
      <BazaarDetailsModal />
      <ShopDetailsModal />
      <CartDrawer />
      <WishlistDrawer />
      <AuthModal />

      {/* Global Header */}
      <Header />

      {/* Main Landing Sections */}
      <main className="flex-1">
        {/* 1. GSAP Layered Pinning Hero Section (3 Stacked Panels) */}
        <ZayrahGsapHero />

        {/* 2. Horizontal Scrolling Category Section */}
        <CategorySection />

        {/* 3. Markets & Bazaars Near You */}
        <MarketsNearYou />

        {/* 4. Featured Products (Tabs, Filter, Sort, Grid/Carousel) */}
        <FeaturedProducts />

        {/* 5. Why Choose Zayrah */}
        <WhyChooseZayrah />

        {/* 6. Featured Sellers & Artisans */}
        <FeaturedSellers />

        {/* 7. Trending Seasonal Collections */}
        <TrendingCollections />

        {/* 8. Recently Viewed Products (Dynamic) */}
        <RecentlyViewed />

        {/* 9. Customer & Shopkeeper Testimonials */}
        <CustomerTestimonials />

        {/* 10. Mobile App Download CTA */}
        <AppDownloadSection />

        {/* 11. FAQ Section */}
        <FaqSection />
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Back to top scroll button */}
      <BackToTop />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <LandingPageContent />
    </AppProvider>
  );
}
