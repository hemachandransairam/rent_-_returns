import React from 'react';
import { Repeat, Heart, ArrowUp } from 'lucide-react';
import { useStore } from '../store/useStore';

export const Footer: React.FC = () => {
  const { openListProductModal, setSelectedCategory } = useStore();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#171717] text-[#FFFFFF] pt-16 pb-12 border-t-2 border-[#171717]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#333333]">
          
          {/* Brand Info (2 cols) */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 bg-[#FFD43B] border-2 border-[#FFFFFF] flex items-center justify-center font-black text-lg text-[#171717]">
                R
              </div>
              <span className="font-display font-extrabold text-xl tracking-tight text-white">
                RENT & RETURNS
              </span>
            </div>

            <p className="text-sm font-semibold text-[#FFD43B] mb-2">
              "Don't Buy. Just Rent."
            </p>
            <p className="text-xs text-[#A3A3A3] font-medium leading-relaxed max-w-sm mb-6">
              Your unused things. Someone else's next need. Rent & Returns is a modern peer-to-peer marketplace 
              connecting owners and renters with complete transparency and trust.
            </p>

            {/* Micro badges */}
            <div className="flex items-center gap-3 text-xs text-[#A3A3A3]">
              <span className="px-2.5 py-1 bg-[#242424] border border-[#444444] text-[11px] font-bold text-white">
                Made for India
              </span>
              <span className="px-2.5 py-1 bg-[#242424] border border-[#444444] text-[11px] font-bold text-white">
                Razorpay & UPI Escrow
              </span>
            </div>
          </div>

          {/* Nav Column 1: Marketplace */}
          <div>
            <h4 className="font-display font-black text-xs uppercase tracking-widest text-[#FFD43B] mb-4">
              Marketplace
            </h4>
            <ul className="space-y-2.5 text-xs font-semibold text-[#A3A3A3]">
              <li>
                <a href="#explore" className="hover:text-[#FFFFFF] transition-colors">
                  Explore Products
                </a>
              </li>
              <li>
                <a 
                  href="#categories" 
                  onClick={() => setSelectedCategory('Electronics')}
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  Electronics & Laptops
                </a>
              </li>
              <li>
                <a 
                  href="#categories" 
                  onClick={() => setSelectedCategory('Photography')}
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  Cameras & Production
                </a>
              </li>
              <li>
                <a 
                  href="#categories" 
                  onClick={() => setSelectedCategory('Vehicles')}
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  Bikes & Scooters
                </a>
              </li>
              <li>
                <a 
                  href="#categories" 
                  onClick={() => setSelectedCategory('Tools & Equipment')}
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  Tools & Workshop
                </a>
              </li>
            </ul>
          </div>

          {/* Nav Column 2: Platform & Earn */}
          <div>
            <h4 className="font-display font-black text-xs uppercase tracking-widest text-[#FFD43B] mb-4">
              Lending & Earning
            </h4>
            <ul className="space-y-2.5 text-xs font-semibold text-[#A3A3A3]">
              <li>
                <button 
                  onClick={openListProductModal} 
                  className="hover:text-[#FFFFFF] transition-colors text-left"
                >
                  List a Product
                </button>
              </li>
              <li>
                <a href="#calculator" className="hover:text-[#FFFFFF] transition-colors">
                  Earnings Calculator
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-[#FFFFFF] transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#trust" className="hover:text-[#FFFFFF] transition-colors">
                  Trust & Safety
                </a>
              </li>
              <li>
                <a href="#trust" className="hover:text-[#FFFFFF] transition-colors">
                  Damage Protection & Escrow
                </a>
              </li>
            </ul>
          </div>

          {/* Nav Column 3: Trust & Legal */}
          <div>
            <h4 className="font-display font-black text-xs uppercase tracking-widest text-[#FFD43B] mb-4">
              Legal & Support
            </h4>
            <ul className="space-y-2.5 text-xs font-semibold text-[#A3A3A3]">
              <li>
                <a href="#" className="hover:text-[#FFFFFF] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#FFFFFF] transition-colors">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#FFFFFF] transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#FFFFFF] transition-colors">
                  Rental Agreement Format
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#FFFFFF] transition-colors">
                  Dispute & Help Desk
                </a>
              </li>
              <li>
                <a href="mailto:support@rentandreturns.internal" className="hover:text-[#FFFFFF] transition-colors">
                  Contact Support
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#777777]">
            © {new Date().getFullYear()} Rent & Returns Inc. All rights reserved. Peer-to-Peer Rental Network.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-xs font-bold text-[#A3A3A3] hover:text-[#FFD43B] transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
};
