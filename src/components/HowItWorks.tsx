import React, { useState } from 'react';
import { 
  UserCheck, 
  UploadCloud, 
  DollarSign, 
  BellRing, 
  Banknote, 
  Compass, 
  CalendarRange, 
  SendHorizontal, 
  CreditCard, 
  RotateCcw,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { useStore } from '../store/useStore';

export const HowItWorks: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'lender' | 'renter'>('renter');
  const { openListProductModal } = useStore();

  const lenderSteps = [
    {
      num: '01',
      title: 'Sign Up & Verify ID',
      desc: 'Create your account in under 60 seconds with a verified government ID check to protect your valuable gear.',
      icon: UserCheck
    },
    {
      num: '02',
      title: 'List Your Unused Product',
      desc: 'Pick your item category, specify brand & model, and note condition accurately with transparent tags.',
      icon: UploadCloud
    },
    {
      num: '03',
      title: 'Set Rates & Requirements',
      desc: 'Define your daily, weekly, or monthly rates and set required refundable security deposits.',
      icon: DollarSign
    },
    {
      num: '04',
      title: 'Receive & Review Requests',
      desc: 'Get notified when neighbors request your gear. Review renter ratings, dates, and purpose before approving.',
      icon: BellRing
    },
    {
      num: '05',
      title: 'Handover & Get Paid',
      desc: 'Hand over item with digital checklist photos. Earnings are directly deposited into your bank upon return.',
      icon: Banknote
    }
  ];

  const renterSteps = [
    {
      num: '01',
      title: 'Discover Local Products',
      desc: 'Search our inventory by location, category, date availability, and verified lender rating.',
      icon: Compass
    },
    {
      num: '02',
      title: 'Choose Rental Dates',
      desc: 'Select start and end dates. System verifies instant availability and calculates clear upfront pricing.',
      icon: CalendarRange
    },
    {
      num: '03',
      title: 'Send Booking Request',
      desc: 'Lender receives your request. Once accepted, payment and refundable deposit are secured in escrow.',
      icon: SendHorizontal
    },
    {
      num: '04',
      title: 'Complete Secure Payment',
      desc: 'Pay using UPI, NetBanking, or Cards. Security deposit is held safely until return inspection.',
      icon: CreditCard
    },
    {
      num: '05',
      title: 'Use & Return On Time',
      desc: 'Pick up or arrange drop-off. Enjoy using high-end gear and return it on time to get your deposit back.',
      icon: RotateCcw
    }
  ];

  const currentSteps = activeTab === 'lender' ? lenderSteps : renterSteps;

  return (
    <section id="how-it-works" className="py-20 lg:py-28 bg-[#FFFDF5] border-b-2 border-[#171717]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-black uppercase tracking-widest text-[#777777] block mb-2">
            TRANSPARENT P2P CIRCULAR WORKFLOW
          </span>
          <h2 className="editorial-title text-4xl sm:text-5xl md:text-6xl font-black text-[#171717] tracking-tight mb-6">
            How Rent & Returns Works.
          </h2>
          <p className="text-sm sm:text-base font-medium text-[#777777] leading-relaxed">
            A single verified account unlocks both journeys. Toggle below to explore how you can earn as a lender 
            or save 90%+ on gear as a renter.
          </p>

          {/* Interactive Role Journey Switcher */}
          <div className="inline-flex mt-8 p-1.5 bg-[#E8E4D8]/60 border-2 border-[#171717] brut-shadow-sm">
            <button
              onClick={() => setActiveTab('renter')}
              className={`px-6 py-2.5 text-xs font-black uppercase tracking-wider transition-all ${
                activeTab === 'renter'
                  ? 'bg-[#171717] text-[#FFD43B]'
                  : 'text-[#171717] hover:bg-white/50'
              }`}
            >
              For Renters (Borrow Gear)
            </button>
            <button
              onClick={() => setActiveTab('lender')}
              className={`px-6 py-2.5 text-xs font-black uppercase tracking-wider transition-all ${
                activeTab === 'lender'
                  ? 'bg-[#FFD43B] text-[#171717]'
                  : 'text-[#171717] hover:bg-white/50'
              }`}
            >
              For Lenders (Earn Cash)
            </button>
          </div>
        </div>

        {/* Connected Editorial Journey Timeline */}
        <div className="relative">
          
          {/* Connector Line on Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-4 right-4 h-0.5 bg-[#171717] -translate-y-12 z-0"></div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 relative z-10">
            {currentSteps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={idx}
                  className="bg-white border-2 border-[#171717] p-6 brut-shadow hover:brut-shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Top Step Number and Icon */}
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-display font-black text-2xl text-[#171717] bg-[#FFF8DB] px-2.5 py-0.5 border border-[#171717]">
                        {step.num}
                      </span>
                      <div className="w-10 h-10 bg-[#FFD43B] border-2 border-[#171717] flex items-center justify-center text-[#171717]">
                        <Icon className="w-5 h-5 stroke-[2.5]" />
                      </div>
                    </div>

                    <h3 className="font-display font-black text-base text-[#171717] mb-2 leading-tight">
                      {step.title}
                    </h3>

                    <p className="text-xs text-[#777777] font-medium leading-relaxed">
                      {step.desc}
                    </p>
                  </div>

                  {/* Step status ticker */}
                  <div className="mt-6 pt-3 border-t border-[#E8E4D8] text-[10px] font-black uppercase tracking-widest text-[#777777]">
                    Step {idx + 1} of 5
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Bottom CTA for active workflow */}
        <div className="mt-14 text-center">
          {activeTab === 'lender' ? (
            <button
              onClick={openListProductModal}
              className="brut-button inline-flex items-center gap-2 px-8 py-4 bg-[#FFD43B] text-[#171717] font-black text-xs uppercase tracking-wider border-2 border-[#171717] brut-shadow"
            >
              <span>List Your First Product Today</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </button>
          ) : (
            <a
              href="#explore"
              className="brut-button inline-flex items-center gap-2 px-8 py-4 bg-[#171717] text-[#FFD43B] font-black text-xs uppercase tracking-wider border-2 border-[#171717] brut-shadow"
            >
              <span>Browse Products Nearby</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </a>
          )}
        </div>

      </div>
    </section>
  );
};
