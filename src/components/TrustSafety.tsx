import React from 'react';
import { 
  ShieldCheck, 
  Camera, 
  FileCheck2, 
  Lock, 
  Receipt, 
  FileSignature, 
  CheckCheck, 
  AlertCircle 
} from 'lucide-react';

export const TrustSafety: React.FC = () => {
  const safetyPillars = [
    {
      title: 'Verified Profiles',
      desc: 'Government ID verification and bank account verification are required before listing high-value items or booking.',
      icon: ShieldCheck,
      badge: 'ID Check'
    },
    {
      title: 'Product Condition Photos',
      desc: 'High-res time-stamped handover and return photos record preexisting cosmetic marks to prevent false damage claims.',
      icon: Camera,
      badge: 'Condition Log'
    },
    {
      title: 'Transparent Pricing',
      desc: 'Zero hidden charges. Complete breakdown of daily rental rate, service fee, and refundable security deposit shown upfront.',
      icon: Receipt,
      badge: 'Upfront Breakdown'
    },
    {
      title: 'Immutable Booking Records',
      desc: 'Every reservation is recorded with date logs, serial number notes, chat histories, and handover signoffs.',
      icon: FileCheck2,
      badge: 'Audit Trail'
    },
    {
      title: 'Digital Rental Agreements',
      desc: 'Legally structured peer-to-peer equipment loan contract automatically generated for both parties prior to pickup.',
      icon: FileSignature,
      badge: 'Legal Terms'
    },
    {
      title: 'Security Deposit Management',
      desc: 'Deposits are held safely in escrow and released back to the renter immediately upon lender return confirmation.',
      icon: Lock,
      badge: 'Escrow Vault'
    },
    {
      title: 'Dual Return Confirmation',
      desc: 'Both renter and lender inspect the item at return and confirm satisfaction in the app before completion.',
      icon: CheckCheck,
      badge: 'Mutual Signoff'
    },
    {
      title: 'Dispute Reporting & Mediation',
      desc: 'Dedicated dispute resolution workflow with photo evidence submission, mediation desk, and fair resolutions.',
      icon: AlertCircle,
      badge: 'Mediation Desk'
    }
  ];

  return (
    <section id="trust" className="py-20 lg:py-28 bg-[#FFFDF5] border-b-2 border-[#171717]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#171717] text-[#FFD43B] text-[10px] font-black uppercase tracking-widest mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>BUILT FOR ABSOLUTE INTEGRITY</span>
          </div>
          
          <h2 className="editorial-title text-4xl sm:text-5xl md:text-6xl font-black text-[#171717] tracking-tight mb-6">
            Every rental deserves peace of mind.
          </h2>
          
          <p className="text-sm sm:text-base font-medium text-[#777777] leading-relaxed">
            P2P rentals rely on real trust. We don't slap meaningless badges on screens — 
            we built eight concrete operational guardrails that protect lenders and renters at every step.
          </p>
        </div>

        {/* 8 Pillar Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {safetyPillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="bg-white border-2 border-[#171717] p-6 brut-shadow hover:brut-shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 bg-[#FFF8DB] border-2 border-[#171717] flex items-center justify-center text-[#171717]">
                      <Icon className="w-5 h-5 stroke-[2.5]" />
                    </div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider bg-[#171717] text-[#FFD43B] px-2 py-0.5 border border-[#171717]">
                      {pillar.badge}
                    </span>
                  </div>

                  <h3 className="font-display font-extrabold text-lg text-[#171717] mb-2 leading-tight">
                    {pillar.title}
                  </h3>

                  <p className="text-xs text-[#777777] font-medium leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-[#E8E4D8] text-[10px] font-bold text-[#171717] flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                  <span>Active Guarantee</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
