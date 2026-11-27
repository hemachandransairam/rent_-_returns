import React from 'react';
import { ArrowUpRight, ShieldCheck, MapPin, Sparkles, TrendingUp, Zap, Clock } from 'lucide-react';
import { useStore } from '../store/useStore';
import { FEATURED_PRODUCTS } from '../data/mockData';

export const Hero: React.FC = () => {
  const { setSelectedProduct, openListProductModal } = useStore();

  const handleProductQuickSelect = (productId: string) => {
    const item = FEATURED_PRODUCTS.find(p => p.id === productId);
    if (item) setSelectedProduct(item);
  };

  return (
    <section id="home" className="relative pt-8 pb-16 lg:pt-14 lg:pb-24 overflow-hidden border-b-2 border-[#171717]">
      {/* Background Subtle Grid Texture */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#171717 1.5px, transparent 1.5px)`,
          backgroundSize: '24px 24px'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Asymmetric Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* LEFT SIDE: Editorial Typography & Strong Value Proposition (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            {/* Small uppercase kicker badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#171717] text-[#FFD43B] w-fit border border-[#171717] text-[11px] font-extrabold uppercase tracking-widest mb-6">
              <span className="w-2 h-2 rounded-full bg-[#FFD43B] animate-ping"></span>
              <span>THE SMARTER WAY TO GET WHAT YOU NEED</span>
            </div>

            {/* Main Headline */}
            <h1 className="editorial-title text-5xl sm:text-6xl md:text-7xl xl:text-8xl font-black text-[#171717] tracking-tight leading-[0.92] mb-6">
              Why buy it,<br />
              when you can<br />
              <span className="relative inline-block mt-1">
                <span className="relative z-10 px-2 py-0.5 bg-[#FFD43B] text-[#171717] border-2 border-[#171717] shadow-[4px_4px_0px_#171717]">
                  rent it?
                </span>
              </span>
            </h1>

            {/* Description */}
            <p className="text-lg sm:text-xl text-[#171717] font-medium leading-relaxed max-w-xl mb-8">
              Find the things you need, rent them from people nearby, and earn money by sharing what you already own.
            </p>

            {/* Action CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10">
              <a
                href="#explore"
                className="brut-button inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#FFD43B] hover:bg-[#F5C82A] text-[#171717] font-extrabold text-base uppercase tracking-wider border-2 border-[#171717] brut-shadow text-center"
              >
                <span>Explore Products</span>
                <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
              </a>

              <button
                onClick={openListProductModal}
                className="brut-button inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#171717] hover:bg-[#262626] text-[#FFFFFF] font-extrabold text-base uppercase tracking-wider border-2 border-[#171717] shadow-[4px_4px_0px_#777777] text-center"
              >
                <span>Start Earning</span>
                <span className="px-2 py-0.5 text-xs bg-[#FFD43B] text-[#171717] font-black rounded">
                  Lender
                </span>
              </button>
            </div>

            {/* Trust Metrics Bar */}
            <div className="pt-6 border-t border-[#E8E4D8] grid grid-cols-3 gap-4 max-w-lg">
              <div>
                <p className="text-2xl font-black font-display text-[#171717]">₹18.4L+</p>
                <p className="text-xs font-semibold text-[#777777]">Earned by Owners</p>
              </div>
              <div className="border-l border-[#E8E4D8] pl-4">
                <p className="text-2xl font-black font-display text-[#171717]">1,200+</p>
                <p className="text-xs font-semibold text-[#777777]">Verified Items</p>
              </div>
              <div className="border-l border-[#E8E4D8] pl-4">
                <p className="text-2xl font-black font-display text-[#171717]">4.94★</p>
                <p className="text-xs font-semibold text-[#777777]">P2P Trust Rating</p>
              </div>
            </div>

          </div>

          {/* RIGHT SIDE: Artistic Product Photography Composition (5 cols) */}
          <div className="lg:col-span-5 relative">
            
            {/* Visual Frame */}
            <div className="relative bg-[#FFF8DB] p-4 sm:p-6 border-2 border-[#171717] brut-shadow-lg">
              
              {/* Header inside frame */}
              <div className="flex items-center justify-between pb-3 mb-4 border-b-2 border-[#171717]">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-[#171717]"></span>
                  <span className="text-xs font-extrabold tracking-widest uppercase text-[#171717]">
                    Live Rental Gallery
                  </span>
                </div>
                <span className="text-xs font-bold text-[#171717] bg-[#FFD43B] px-2 py-0.5 border border-[#171717]">
                  Instant Dispatch
                </span>
              </div>

              {/* Main Stage Image: Cinema Camera (Canon EOS R6) */}
              <div 
                onClick={() => handleProductQuickSelect('prod-canon-eos')}
                className="group relative cursor-pointer overflow-hidden border-2 border-[#171717] bg-[#171717] aspect-[4/3] mb-4"
              >
                <img
                  src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80"
                  alt="Canon Mirrorless Cinema Camera"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-95 group-hover:opacity-100"
                />
                
                {/* Floating Label 1: Top Left */}
                <div className="absolute top-3 left-3 bg-[#FFD43B] text-[#171717] px-3 py-1 font-extrabold text-xs border-2 border-[#171717] brut-shadow-sm flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>Earn ₹600/day</span>
                </div>

                {/* Floating Label 2: Bottom Right */}
                <div className="absolute bottom-3 right-3 bg-[#FFFFFF] text-[#171717] px-3 py-1 font-bold text-xs border-2 border-[#171717] brut-shadow-sm flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#171717]" />
                  <span>Available nearby (2.4 km)</span>
                </div>

                {/* Hover overlay hint */}
                <div className="absolute inset-0 bg-[#171717]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-[#FFD43B] text-[#171717] font-black text-xs uppercase px-4 py-2 border-2 border-[#171717] brut-shadow-sm">
                    View Rental Details
                  </span>
                </div>
              </div>

              {/* Grid of 4 Asymmetric Real Product Highlights */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                
                {/* 1. Laptop (MacBook Air) */}
                <div 
                  onClick={() => handleProductQuickSelect('prod-macbook-air')}
                  className="group cursor-pointer border-2 border-[#171717] bg-white p-2 hover:bg-[#FFD43B] transition-colors"
                >
                  <div className="aspect-square overflow-hidden border border-[#171717] mb-1.5 bg-[#171717]">
                    <img 
                      src="https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=400&q=80" 
                      alt="MacBook Air" 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <p className="text-[11px] font-extrabold text-[#171717] truncate">MacBook Air M2</p>
                  <p className="text-[10px] font-bold text-[#777777] group-hover:text-[#171717]">₹450/day</p>
                </div>

                {/* 2. Gaming Console (PS5) */}
                <div 
                  onClick={() => handleProductQuickSelect('prod-ps5')}
                  className="group cursor-pointer border-2 border-[#171717] bg-white p-2 hover:bg-[#FFD43B] transition-colors"
                >
                  <div className="aspect-square overflow-hidden border border-[#171717] mb-1.5 bg-[#171717]">
                    <img 
                      src="https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=400&q=80" 
                      alt="PlayStation 5" 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <p className="text-[11px] font-extrabold text-[#171717] truncate">PlayStation 5</p>
                  <p className="text-[10px] font-bold text-[#777777] group-hover:text-[#171717]">₹350/day</p>
                </div>

                {/* 3. Bicycle (Trek Mountain Bike) */}
                <div 
                  onClick={() => handleProductQuickSelect('prod-bike')}
                  className="group cursor-pointer border-2 border-[#171717] bg-white p-2 hover:bg-[#FFD43B] transition-colors"
                >
                  <div className="aspect-square overflow-hidden border border-[#171717] mb-1.5 bg-[#171717]">
                    <img 
                      src="https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=400&q=80" 
                      alt="Mountain Bike" 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <p className="text-[11px] font-extrabold text-[#171717] truncate">Trek Mountain Bike</p>
                  <p className="text-[10px] font-bold text-[#777777] group-hover:text-[#171717]">₹250/day</p>
                </div>

                {/* 4. Power Tools (DeWalt Cordless Drill) */}
                <div 
                  onClick={() => handleProductQuickSelect('prod-drill')}
                  className="group cursor-pointer border-2 border-[#171717] bg-white p-2 hover:bg-[#FFD43B] transition-colors"
                >
                  <div className="aspect-square overflow-hidden border border-[#171717] mb-1.5 bg-[#171717]">
                    <img 
                      src="https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=400&q=80" 
                      alt="DeWalt Drill Kit" 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <p className="text-[11px] font-extrabold text-[#171717] truncate">DeWalt 20V Drill</p>
                  <p className="text-[10px] font-bold text-[#777777] group-hover:text-[#171717]">₹120/day</p>
                </div>

              </div>

              {/* Floating Signature Tagline Badge */}
              <div className="mt-4 pt-3 border-t-2 border-[#171717] flex items-center justify-between">
                <span className="text-[11px] font-black uppercase tracking-wider text-[#171717] flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-[#171717] rounded-full"></span>
                  Rent. Return. Repeat.
                </span>
                <span className="text-[11px] font-bold text-[#777777]">
                  No ownership baggage
                </span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
