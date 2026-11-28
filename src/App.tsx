import React from 'react';
import { useStore } from './store/useStore';

// Marketing Landing Page Components
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BrandStatement } from './components/BrandStatement';
import { ExploreCategories } from './components/ExploreCategories';
import { FeaturedProducts } from './components/FeaturedProducts';
import { HowItWorks } from './components/HowItWorks';
import { BecomeLenderSection } from './components/BecomeLenderSection';
import { TrustSafety } from './components/TrustSafety';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';

// Amazon-Style Marketplace Components
import { MarketplaceNavbar } from './components/marketplace/MarketplaceNavbar';
import { MarketplaceHeroBanners } from './components/marketplace/MarketplaceHeroBanners';
import { MarketplaceFilters } from './components/marketplace/MarketplaceFilters';
import { MarketplaceProductGrid } from './components/marketplace/MarketplaceProductGrid';
import { MarketplaceOrdersView } from './components/marketplace/MarketplaceOrdersView';
import { MarketplaceCartModal } from './components/marketplace/MarketplaceCartModal';
import { LocationModal } from './components/marketplace/LocationModal';

// Shared Modals
import { ProductModal } from './components/ProductModal';
import { AuthModal } from './components/AuthModal';
import { DashboardModal } from './components/DashboardModal';
import { ListProductModal } from './components/ListProductModal';

export const App: React.FC = () => {
  const { currentView } = useStore();

  return (
    <div className="min-h-screen bg-[#FFFDF5] text-[#171717] flex flex-col selection:bg-[#FFD43B] selection:text-[#171717]">
      
      {/* 1. VIEW MODE A: Marketing Landing Page */}
      {currentView === 'landing' && (
        <>
          <Navbar />
          <main className="flex-1">
            <Hero />
            <BrandStatement />
            <ExploreCategories />
            <FeaturedProducts />
            <HowItWorks />
            <BecomeLenderSection />
            <TrustSafety />
            <FinalCTA />
          </main>
          <Footer />
        </>
      )}

      {/* 2. VIEW MODE B: Amazon-Style Full E-Commerce Rental Marketplace */}
      {currentView === 'marketplace' && (
        <>
          <MarketplaceNavbar />
          <main className="flex-1 pb-16">
            <MarketplaceHeroBanners />
            <div className="max-w-[1500px] mx-auto px-3 sm:px-5">
              <div className="flex flex-col lg:flex-row gap-6">
                <MarketplaceFilters />
                <MarketplaceProductGrid />
              </div>
            </div>
          </main>
          <Footer />
        </>
      )}

      {/* 3. VIEW MODE C: Returns & Bookings (Amazon Style Orders Page) */}
      {currentView === 'orders' && (
        <>
          <MarketplaceNavbar />
          <main className="flex-1 pb-16 bg-[#FFFDF5]">
            <MarketplaceOrdersView />
          </main>
          <Footer />
        </>
      )}

      {/* Global Interactive Modals */}
      <ProductModal />
      <AuthModal />
      <DashboardModal />
      <ListProductModal />
      <MarketplaceCartModal />
      <LocationModal />

    </div>
  );
};

export default App;
