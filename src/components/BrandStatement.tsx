import React from 'react';
import { Sparkles, DollarSign, Leaf, Compass, ArrowRight } from 'lucide-react';
import { useStore } from '../store/useStore';

export const BrandStatement: React.FC = () => {
  const { openListProductModal } = useStore();

  return (
    <section className="py-20 lg:py-28 bg-[#171717] text-[#FFFFFF] relative overflow-hidden">
      
      {/* Decorative Brand Yellow Accent Bar */}
      <div className="absolute top-0 left-0 right-0 h-2 bg-[#FFD43B]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Headline Statement */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <span className="inline-block text-[#FFD43B] text-xs font-black uppercase tracking-widest px-3 py-1 border border-[#FFD43B] mb-6">
            The Philosophy of Circular Living
          </span>

          <h2 className="editorial-title text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-[#FFFFFF] leading-[0.98] mb-8">
            "Good things shouldn't<br />
            <span className="text-[#FFD43B] underline decoration-[#FFD43B] decoration-4 underline-offset-8">
              sit unused.
            </span>"
          </h2>

          <p className="text-lg sm:text-xl text-[#A3A3A3] font-normal leading-relaxed max-w-2xl mx-auto">
            The average drill is used for only 13 minutes in its entire lifespan. 
            Laptops sit idle in drawers, cinema lenses gather dust on shelves, and camping tents wait years for a trip. 
            Rent & Returns connects what you own to someone's next project.
          </p>
        </div>

        {/* Asymmetric Dual Comparison: Lender vs Renter */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch max-w-5xl mx-auto">
          
          {/* Card 1: For the Lender */}
          <div className="bg-[#242424] border-2 border-[#FFD43B] p-8 sm:p-10 flex flex-col justify-between relative group hover:-translate-y-1 transition-transform">
            <div className="absolute top-0 right-0 bg-[#FFD43B] text-[#171717] font-black text-xs px-3 py-1 uppercase tracking-wider">
              For Lenders
            </div>

            <div>
              <div className="w-12 h-12 bg-[#FFD43B] text-[#171717] flex items-center justify-center font-black text-xl mb-6">
                <DollarSign className="w-7 h-7 stroke-[2.5]" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#FFFFFF] font-display mb-3">
                Turn Idle Assets Into Recurring Cash
              </h3>
              <p className="text-[#A3A3A3] text-sm sm:text-base leading-relaxed mb-6">
                Stop letting depreciating hardware drain your wallet. List once, approve when available, 
                and receive secure direct bank deposits with verified ID checks and insurance-backed security deposits.
              </p>
            </div>

            <div className="pt-6 border-t border-[#333333] flex items-center justify-between">
              <span className="text-xs font-bold text-[#FFD43B]">Avg Lender Earns ₹14,200/mo</span>
              <button
                onClick={openListProductModal}
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#FFFFFF] hover:text-[#FFD43B] uppercase tracking-wider"
              >
                <span>List an Item</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Card 2: For the Renter */}
          <div className="bg-[#FFFDF5] text-[#171717] border-2 border-[#FFFFFF] p-8 sm:p-10 flex flex-col justify-between relative group hover:-translate-y-1 transition-transform">
            <div className="absolute top-0 right-0 bg-[#171717] text-[#FFFFFF] font-black text-xs px-3 py-1 uppercase tracking-wider">
              For Renters
            </div>

            <div>
              <div className="w-12 h-12 bg-[#171717] text-[#FFD43B] flex items-center justify-center font-black text-xl mb-6">
                <Sparkles className="w-6 h-6 stroke-[2.5]" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#171717] font-display mb-3">
                Access Premium Gear at 5% of Retail Price
              </h3>
              <p className="text-[#777777] text-sm sm:text-base leading-relaxed mb-6">
                Shoot your short film with an FX3, finish a hackathon on an M2 MacBook, or conquer a Himalayan trek 
                without sinking ₹1,50,000 into equipment you won't touch again.
              </p>
            </div>

            <div className="pt-6 border-t border-[#E8E4D8] flex items-center justify-between">
              <span className="text-xs font-bold text-[#171717]">Book in under 2 minutes</span>
              <a
                href="#explore"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#171717] hover:text-[#777777] uppercase tracking-wider"
              >
                <span>Browse Inventory</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
