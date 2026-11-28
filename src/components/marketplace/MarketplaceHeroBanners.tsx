import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, TrendingUp, ShieldCheck, Zap, ChevronLeft, ChevronRight } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { ProductCategory } from '../../types';

export const MarketplaceHeroBanners: React.FC = () => {
  const { setSelectedCategory, openListProductModal, setSelectedProduct, products } = useStore();
  const [currentSlide, setCurrentSlide] = useState(0);

  const banners = [
    {
      kicker: 'WEEKEND CREATOR PASS',
      title: 'Rent Cinema Cameras & Lenses',
      highlight: 'From ₹450/day.',
      sub: 'Canon R6, Sony FX3, DJI Drones & Gimbals. Fully insured with verified condition logs.',
      category: 'Photography' as ProductCategory,
      bg: 'from-[#171717] via-[#242424] to-[#171717]',
      accentBg: '#FFD43B',
      accentText: '#171717',
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80'
    },
    {
      kicker: 'WHY BUY FOR A 1-DAY TASK?',
      title: 'Heavy Duty Drills & Saws',
      highlight: 'Save 95% vs M.R.P.',
      sub: 'Cordless Bosch & DeWalt kits with extra batteries. Handed over right in your neighborhood.',
      category: 'Tools & Equipment' as ProductCategory,
      bg: 'from-[#221c08] via-[#171717] to-[#171717]',
      accentBg: '#FFD43B',
      accentText: '#171717',
      image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1200&q=80'
    },
    {
      kicker: 'NEIGHBORHOOD ASSET SHARING',
      title: 'Have Unused Electronics At Home?',
      highlight: 'Earn ₹15,000 - ₹35,000/mo.',
      sub: 'Your unused MacBook, PlayStation, or bicycle can generate weekly income safely on Rent & Returns.',
      isLenderCTA: true,
      bg: 'from-[#171717] via-[#1f1a10] to-[#171717]',
      accentBg: '#FFFFFF',
      accentText: '#171717',
      image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=1200&q=80'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [banners.length]);

  const activeBanner = banners[currentSlide];

  // Quick picks for the 4-box Amazon grid cards
  const electronicsPicks = products.filter(p => p.category === 'Electronics').slice(0, 4);
  const budgetPicks = products.filter(p => p.dailyPrice <= 300).slice(0, 4);

  return (
    <div className="relative mb-6">
      
      {/* 1. Large Amazon-Style Rotating Banner */}
      <div className="relative w-full h-[260px] sm:h-[320px] md:h-[380px] bg-[#171717] overflow-hidden border-b-2 border-[#171717]">
        
        {/* Background Image with Gradient Mask */}
        <div className="absolute inset-0">
          <img 
            src={activeBanner.image} 
            alt={activeBanner.title} 
            className="w-full h-full object-cover opacity-35 scale-105 transition-all duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#171717] via-[#171717]/85 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#FFFDF5] via-transparent to-transparent opacity-90"></div>
        </div>

        {/* Banner Content */}
        <div className="relative z-10 max-w-[1500px] mx-auto h-full px-4 sm:px-8 flex flex-col justify-center">
          <div className="max-w-xl">
            
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#FFD43B] text-[#171717] text-[10px] font-black uppercase tracking-widest border border-[#171717] mb-3">
              <Zap className="w-3 h-3" />
              <span>{activeBanner.kicker}</span>
            </div>

            <h1 className="editorial-title text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight mb-2">
              {activeBanner.title} <br />
              <span className="text-[#FFD43B] underline decoration-[#FFD43B] decoration-2">
                {activeBanner.highlight}
              </span>
            </h1>

            <p className="text-xs sm:text-sm text-[#E8E4D8] font-medium leading-relaxed mb-6 line-clamp-2">
              {activeBanner.sub}
            </p>

            {activeBanner.isLenderCTA ? (
              <button
                onClick={openListProductModal}
                className="brut-button inline-flex items-center gap-2 px-6 py-3 bg-[#FFD43B] text-[#171717] font-black text-xs uppercase tracking-wider border-2 border-[#171717] brut-shadow-sm"
              >
                <span>Start Earning as Lender</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() => setSelectedCategory(activeBanner.category || 'All')}
                className="brut-button inline-flex items-center gap-2 px-6 py-3 bg-[#FFD43B] text-[#171717] font-black text-xs uppercase tracking-wider border-2 border-[#171717] brut-shadow-sm"
              >
                <span>Rent This Category</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}

          </div>
        </div>

        {/* Carousel controls */}
        <button
          onClick={() => setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length)}
          className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 border border-[#171717] flex items-center justify-center hover:bg-[#FFD43B] transition-colors z-20"
        >
          <ChevronLeft className="w-5 h-5 text-[#171717]" />
        </button>
        <button
          onClick={() => setCurrentSlide((prev) => (prev + 1) % banners.length)}
          className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 border border-[#171717] flex items-center justify-center hover:bg-[#FFD43B] transition-colors z-20"
        >
          <ChevronRight className="w-5 h-5 text-[#171717]" />
        </button>

      </div>

      {/* 2. Amazon-Style 4-Card Multi-Widget Grid (Floating into the banner) */}
      <div className="max-w-[1500px] mx-auto px-3 sm:px-5 -mt-16 sm:-mt-24 relative z-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          
          {/* Box 1: Electronics Hub (4 mini-cards) */}
          <div className="bg-white border-2 border-[#171717] brut-shadow p-4 flex flex-col justify-between">
            <div>
              <h3 className="font-display font-black text-base text-[#171717] mb-1">
                Laptops & Smart Devices
              </h3>
              <p className="text-[11px] text-[#777777] mb-3">Workstations, iPads & displays</p>

              <div className="grid grid-cols-2 gap-2 mb-3">
                {electronicsPicks.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setSelectedProduct(item)}
                    className="group cursor-pointer bg-[#FFFDF5] border border-[#E8E4D8] p-1.5 hover:border-[#171717] transition-all"
                  >
                    <div className="aspect-square overflow-hidden bg-neutral-100 mb-1">
                      <img 
                        src={item.images[0]} 
                        alt={item.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <p className="text-[10px] font-bold text-[#171717] truncate">{item.title.split(' ')[0]} {item.title.split(' ')[1]}</p>
                    <p className="text-[9px] font-extrabold text-[#777777]">₹{item.dailyPrice}/d</p>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => setSelectedCategory('Electronics')}
              className="text-xs font-bold text-[#171717] hover:text-[#FFD43B] hover:bg-[#171717] px-2 py-1 text-left w-fit transition-colors"
            >
              See all in Electronics →
            </button>
          </div>

          {/* Box 2: Budget Deals under ₹300/day */}
          <div className="bg-white border-2 border-[#171717] brut-shadow p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-display font-black text-base text-[#171717]">
                  Under ₹300/day Rentals
                </h3>
                <span className="text-[10px] font-black bg-[#FFD43B] px-1.5 py-0.5 border border-[#171717]">
                  Best Value
                </span>
              </div>
              <p className="text-[11px] text-[#777777] mb-3">Drills, bikes, gaming & gear</p>

              <div className="grid grid-cols-2 gap-2 mb-3">
                {budgetPicks.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setSelectedProduct(item)}
                    className="group cursor-pointer bg-[#FFFDF5] border border-[#E8E4D8] p-1.5 hover:border-[#171717] transition-all"
                  >
                    <div className="aspect-square overflow-hidden bg-neutral-100 mb-1">
                      <img 
                        src={item.images[0]} 
                        alt={item.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <p className="text-[10px] font-bold text-[#171717] truncate">{item.title.split(' ')[0]} {item.title.split(' ')[1]}</p>
                    <p className="text-[9px] font-extrabold text-emerald-600">₹{item.dailyPrice}/d</p>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => setSelectedCategory('All')}
              className="text-xs font-bold text-[#171717] hover:text-[#FFD43B] hover:bg-[#171717] px-2 py-1 text-left w-fit transition-colors"
            >
              Explore budget rentals →
            </button>
          </div>

          {/* Box 3: Camera & Cinema Gear */}
          <div className="bg-white border-2 border-[#171717] brut-shadow p-4 flex flex-col justify-between">
            <div>
              <h3 className="font-display font-black text-base text-[#171717] mb-1">
                Camera & Cinema Gear
              </h3>
              <p className="text-[11px] text-[#777777] mb-3">For filmmakers, creators & shoots</p>

              <div 
                onClick={() => setSelectedCategory('Photography')}
                className="group cursor-pointer relative aspect-[16/10] overflow-hidden border border-[#171717] mb-3 bg-[#171717]"
              >
                <img 
                  src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80" 
                  alt="Photography"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform" 
                />
                <div className="absolute bottom-2 left-2 bg-[#FFD43B] text-[#171717] px-2 py-0.5 text-[10px] font-black border border-[#171717]">
                  Canon R6 • Sony FX3 • Drones
                </div>
              </div>
            </div>

            <button
              onClick={() => setSelectedCategory('Photography')}
              className="text-xs font-bold text-[#171717] hover:text-[#FFD43B] hover:bg-[#171717] px-2 py-1 text-left w-fit transition-colors"
            >
              Browse cinema packages →
            </button>
          </div>

          {/* Box 4: Lender Monetization Spotlight */}
          <div className="bg-[#FFD43B] border-2 border-[#171717] brut-shadow p-4 flex flex-col justify-between text-[#171717]">
            <div>
              <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider mb-1">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>Earn Passive Income</span>
              </div>
              <h3 className="editorial-title text-xl font-black leading-tight mb-2">
                List What You Don't Use Everyday
              </h3>
              <p className="text-xs font-semibold leading-relaxed mb-4">
                Laptops, camera lenses, power drills, and bikes. Average lenders earn ₹14,200/month with zero hassle.
              </p>

              <div className="bg-white p-2.5 border border-[#171717] text-xs font-bold mb-3 flex items-center justify-between">
                <span>100% ID Verified Renters</span>
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
              </div>
            </div>

            <button
              onClick={openListProductModal}
              className="brut-button w-full py-2.5 bg-[#171717] text-[#FFD43B] font-black text-xs uppercase tracking-wider border-2 border-[#171717] text-center"
            >
              List an Item in 2 Mins
            </button>
          </div>

        </div>
      </div>

    </div>
  );
};
