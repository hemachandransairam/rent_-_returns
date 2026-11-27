import React from 'react';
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

// Modals
import { ProductModal } from './components/ProductModal';
import { AuthModal } from './components/AuthModal';
import { DashboardModal } from './components/DashboardModal';
import { ListProductModal } from './components/ListProductModal';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#FFFDF5] text-[#171717] flex flex-col selection:bg-[#FFD43B] selection:text-[#171717]">
      {/* Navigation */}
      <Navbar />

      {/* Main Content Sections */}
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

      {/* Footer */}
      <Footer />

      {/* Interactive Global Modals */}
      <ProductModal />
      <AuthModal />
      <DashboardModal />
      <ListProductModal />
    </div>
  );
};

export default App;
