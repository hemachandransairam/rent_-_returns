import React from 'react';
import { ArrowUpRight, PlusCircle } from 'lucide-react';
import { useStore } from '../store/useStore';

export const FinalCTA: React.FC = () => {
  const { openListProductModal } = useStore();

  return (
    <section className="py-20 lg:py-28 bg-[#171717] text-[#FFFFFF] relative overflow-hidden border-b-2 border-[#171717]">
      
      {/* Decorative Yellow Stripe */}
      <div className="absolute top-0 left-0 right-0 h-2 bg-[#FFD43B]"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        <div className="inline-block px-3 py-1 bg-[#FFD43B] text-[#171717] text-xs font-black uppercase tracking-widest border border-[#171717] mb-6">
          THE CIRCULAR FUTURE STARTS NOW
        </div>

        <h2 className="editorial-title text-4xl sm:text-6xl md:text-7xl font-black text-white tracking-tight leading-[0.98] mb-8">
          Need it? <span className="text-[#FFD43B]">Rent it.</span><br />
          Have it? <span className="text-[#FFD43B]">Earn from it.</span>
        </h2>

        <p className="text-base sm:text-lg text-[#A3A3A3] font-medium max-w-xl mx-auto mb-10 leading-relaxed">
          Join thousands of creators, professionals, and smart owners who rent products instead of letting them sit in closets.
        </p>

        {/* Dual CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
          <a
            href="#explore"
            className="brut-button w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#FFD43B] text-[#171717] hover:bg-[#F5C82A] font-black text-xs uppercase tracking-wider border-2 border-[#171717] shadow-[4px_4px_0px_#FFFFFF]"
          >
            <span>Explore Products</span>
            <ArrowUpRight className="w-4 h-4 stroke-[3]" />
          </a>

          <button
            onClick={openListProductModal}
            className="brut-button w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#242424] text-white hover:bg-[#333333] font-black text-xs uppercase tracking-wider border-2 border-[#FFFFFF] shadow-[4px_4px_0px_#FFD43B]"
          >
            <PlusCircle className="w-4 h-4 text-[#FFD43B]" />
            <span>List Your Product</span>
          </button>
        </div>

        {/* Reassurance */}
        <p className="mt-8 text-xs font-semibold text-[#777777]">
          One account works for both renting and listing. No sign-up fee.
        </p>

      </div>
    </section>
  );
};
