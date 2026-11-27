import React, { useState } from 'react';
import { Calculator, ArrowRight, CheckCircle2, TrendingUp, HelpCircle } from 'lucide-react';
import { useStore } from '../store/useStore';

export const BecomeLenderSection: React.FC = () => {
  const { openListProductModal } = useStore();

  // Interactive Earnings Calculator State
  const [dailyPrice, setDailyPrice] = useState<number>(300);
  const [rentalDays, setRentalDays] = useState<number>(10);

  // Calculations
  const estimatedMonthlyGross = dailyPrice * rentalDays;
  const estimatedYearlyGross = estimatedMonthlyGross * 12;

  // Preset example items for quick calculation
  const presets = [
    { name: 'MacBook', price: 450, days: 12 },
    { name: 'DSLR Camera', price: 600, days: 8 },
    { name: 'PS5 Console', price: 350, days: 10 },
    { name: 'Power Drill', price: 120, days: 14 },
    { name: 'Mountain Bike', price: 250, days: 10 },
  ];

  return (
    <section id="calculator" className="py-20 lg:py-28 bg-[#FFD43B] text-[#171717] border-b-2 border-[#171717] relative overflow-hidden">
      
      {/* Decorative brutalist background accents */}
      <div className="absolute top-4 right-4 text-9xl font-black text-[#171717]/5 select-none pointer-events-none font-display">
        EARN
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Bold Headline & Context (6 cols) */}
          <div className="lg:col-span-6">
            
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#171717] text-[#FFD43B] text-xs font-black uppercase tracking-wider mb-6">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Lender Opportunity</span>
            </div>

            <h2 className="editorial-title text-4xl sm:text-5xl md:text-6xl font-black text-[#171717] tracking-tight leading-[0.95] mb-6">
              Your unused products can earn you money.
            </h2>

            <p className="text-base sm:text-lg text-[#171717] font-semibold leading-relaxed mb-8 max-w-xl">
              That laptop, camera, bicycle, or tool sitting in your room could be useful to someone else. 
              List it in under 3 minutes, approve requests on your own terms, and start earning passive income today.
            </p>

            {/* Feature Checklist */}
            <div className="space-y-3 mb-8">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#171717] stroke-[2.5]" />
                <span className="text-sm font-bold text-[#171717]">
                  You decide the rental rate and security deposit
                </span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#171717] stroke-[2.5]" />
                <span className="text-sm font-bold text-[#171717]">
                  Escrow protection & mandatory government ID verification
                </span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#171717] stroke-[2.5]" />
                <span className="text-sm font-bold text-[#171717]">
                  Full ownership retained — take items offline whenever you want
                </span>
              </div>
            </div>

            {/* CTA */}
            <button
              onClick={openListProductModal}
              className="brut-button inline-flex items-center gap-3 px-8 py-4 bg-[#171717] text-white hover:bg-[#262626] font-black text-sm uppercase tracking-wider border-2 border-[#171717] shadow-[5px_5px_0px_#FFFFFF]"
            >
              <span>Become a Lender</span>
              <ArrowRight className="w-4 h-4 stroke-[3]" />
            </button>

          </div>

          {/* Right Column: Interactive Earnings Calculator (6 cols) */}
          <div className="lg:col-span-6">
            
            <div className="bg-white border-3 border-[#171717] p-6 sm:p-8 brut-shadow-lg">
              
              <div className="flex items-center justify-between pb-4 mb-6 border-b-2 border-[#171717]">
                <div className="flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-[#171717]" />
                  <span className="font-display font-black text-lg text-[#171717]">
                    Earnings Calculator
                  </span>
                </div>
                <span className="text-xs font-black uppercase bg-[#FFD43B] px-2 py-0.5 border border-[#171717]">
                  Live Estimate
                </span>
              </div>

              {/* Quick Presets */}
              <div className="mb-6">
                <p className="text-xs font-bold text-[#777777] mb-2 uppercase tracking-wide">
                  Try an example product:
                </p>
                <div className="flex flex-wrap gap-2">
                  {presets.map((preset) => (
                    <button
                      key={preset.name}
                      onClick={() => {
                        setDailyPrice(preset.price);
                        setRentalDays(preset.days);
                      }}
                      className="text-xs font-bold px-2.5 py-1 bg-[#FFFDF5] hover:bg-[#FFD43B] border border-[#171717] transition-colors"
                    >
                      {preset.name} (₹{preset.price}/d)
                    </button>
                  ))}
                </div>
              </div>

              {/* Slider 1: Daily Price */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-black uppercase tracking-wider text-[#171717]">
                    Daily Rental Price
                  </label>
                  <span className="font-display font-black text-lg text-[#171717] bg-[#FFF8DB] px-2 py-0.5 border border-[#171717]">
                    ₹{dailyPrice}
                  </span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="2500"
                  step="25"
                  value={dailyPrice}
                  onChange={(e) => setDailyPrice(Number(e.target.value))}
                  className="w-full h-2 bg-[#E8E4D8] accent-[#171717] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-bold text-[#777777] mt-1">
                  <span>₹50/day</span>
                  <span>₹2,500/day</span>
                </div>
              </div>

              {/* Slider 2: Rental Days */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-black uppercase tracking-wider text-[#171717]">
                    Estimated Rented Days per Month
                  </label>
                  <span className="font-display font-black text-lg text-[#171717] bg-[#FFF8DB] px-2 py-0.5 border border-[#171717]">
                    {rentalDays} {rentalDays === 1 ? 'day' : 'days'}
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="30"
                  step="1"
                  value={rentalDays}
                  onChange={(e) => setRentalDays(Number(e.target.value))}
                  className="w-full h-2 bg-[#E8E4D8] accent-[#171717] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-bold text-[#777777] mt-1">
                  <span>1 day</span>
                  <span>30 days (full month)</span>
                </div>
              </div>

              {/* Estimated Results Display */}
              <div className="bg-[#FFF8DB] border-2 border-[#171717] p-5 mb-4">
                
                <div className="flex items-baseline justify-between mb-2">
                  <span className="text-xs font-extrabold uppercase tracking-wide text-[#777777]">
                    Formula
                  </span>
                  <span className="text-xs font-bold text-[#171717]">
                    ₹{dailyPrice} × {rentalDays} days
                  </span>
                </div>

                <div className="flex items-baseline justify-between pt-2 border-t border-[#171717]/20">
                  <span className="text-sm font-black uppercase tracking-wide text-[#171717]">
                    Estimated Gross Monthly
                  </span>
                  <span className="font-display font-black text-3xl sm:text-4xl text-[#171717]">
                    ₹{estimatedMonthlyGross.toLocaleString('en-IN')}
                  </span>
                </div>

                <div className="mt-2 text-right">
                  <span className="text-xs font-bold text-[#777777]">
                    Projected ~ ₹{estimatedYearlyGross.toLocaleString('en-IN')}/year
                  </span>
                </div>

              </div>

              {/* Disclaimer from requirements */}
              <p className="text-[11px] text-[#777777] font-medium leading-relaxed italic border-t border-[#E8E4D8] pt-3">
                * Note: Clearly mention that actual earnings depend on bookings, platform fees, seasonal demand, 
                and applicable charges.
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
