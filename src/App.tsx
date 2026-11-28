import React from 'react';
import { useStore } from './store/useStore';

// Marketing Landing Page Components (Viewing / Brand Marketing only, no nearby listings)
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BrandStatement } from './components/BrandStatement';
import { ExploreCategories } from './components/ExploreCategories';
import { HowItWorks } from './components/HowItWorks';
import { BecomeLenderSection } from './components/BecomeLenderSection';
import { TrustSafety } from './components/TrustSafety';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';

// Renter UI Component: OLX-Style Marketplace (Matches user screenshot: 2-row category grid, search, recommendations feed, floating + Post Ad button)
import { OLXMarketplaceView } from './components/marketplace/OLXMarketplaceView';

// Dedicated Lender UI Component: Owner Studio Hub (Analytics, Inventory Manager, Incoming Requests, Escrow Returns)
import { LenderHubView } from './components/lender/LenderHubView';

import { MarketplaceNavbar } from './components/marketplace/MarketplaceNavbar';
import { MarketplaceOrdersView } from './components/marketplace/MarketplaceOrdersView';
import { MarketplaceCartModal } from './components/marketplace/MarketplaceCartModal';
import { LocationModal } from './components/marketplace/LocationModal';

// Modals
import { ProductModal } from './components/ProductModal';
import { AuthModal } from './components/AuthModal';
import { DashboardModal } from './components/DashboardModal';
import { ListProductModal } from './components/ListProductModal';

export const App: React.FC = () => {
  const { currentView, activeRole } = useStore();

  return (
    <div className="min-h-screen bg-[#FFFDF5] text-[#171717] flex flex-col selection:bg-[#FFD43B] selection:text-[#171717]">
      
      {/* 1. MARKETING LANDING PAGE: Pure Brand View (No nearby rental objects) */}
      {currentView === 'landing' && (
        <>
          <Navbar />
          <main className="flex-1">
            <Hero />
            <BrandStatement />
            <ExploreCategories />
            <HowItWorks />
            <BecomeLenderSection />
            <TrustSafety />
            <FinalCTA />
          </main>
          <Footer />
        </>
      )}

      {/* 2. POST-LOGIN: SEPARATE UIs FOR LENDER AND RENTER */}
      {currentView === 'marketplace' && (
        <main className="flex-1">
          {activeRole === 'lender' ? (
            /* Dedicated Lender Studio Hub UI */
            <LenderHubView />
          ) : (
            /* Dedicated Renter Marketplace UI (OLX layout from screenshot) */
            <OLXMarketplaceView />
          )}
        </main>
      )}

      {/* 3. RETURNS & BOOKINGS VIEW */}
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
