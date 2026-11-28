import React, { useState } from 'react';
import { Package, Sparkles, Check, ArrowRight, ShieldCheck, Plus, ShoppingBag } from 'lucide-react';
import { useStore } from '../../store/useStore';

export const MarketplaceBundles: React.FC = () => {
  const { addBooking, user, setCurrentView } = useStore();
  const [bookedBundleId, setBookedBundleId] = useState<string | null>(null);

  const bundles = [
    {
      id: 'bundle-creator',
      title: 'The Creator Vlogger Cinema Pack',
      tagline: 'Complete 4K cinema body, prime zoom lens, wireless lav mics & travel tripod',
      items: [
        'Canon EOS R6 Mark II Full-Frame',
        'Canon RF 24-70mm f/2.8L USM Lens',
        'DJI Mic 2 Wireless Transmitter Kit',
        'Manfrotto Carbon Fiber Tripod'
      ],
      individualDaily: 1150,
      bundleDaily: 850,
      savings: 'Save ₹300/day (26% OFF)',
      badge: 'Popular Combo',
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80',
      lenderName: 'Priya Sharma (Film Producer)'
    },
    {
      id: 'bundle-gaming',
      title: 'Weekend Staycation Gaming Pack',
      tagline: 'Next-gen console, 2 controllers, 4 top games & 100" portable HD laser projector',
      items: [
        'Sony PlayStation 5 Disc Console',
        '2x DualSense Wireless Haptic Controllers',
        'Spider-Man 2, FIFA 24, Gran Turismo 7',
        'Anker Nebula 1080p Smart Projector'
      ],
      individualDaily: 750,
      bundleDaily: 550,
      savings: 'Save ₹200/day (27% OFF)',
      badge: 'Party Hit',
      image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=600&q=80',
      lenderName: 'Rohit Verma (Indiranagar)'
    },
    {
      id: 'bundle-diy',
      title: 'Home Renovation & DIY Workshop Kit',
      tagline: 'Contractor-grade hammer drill, cordless impact driver, laser level & 40-pc bits',
      items: [
        'DeWalt 20V Max XR Brushless Drill',
        'DeWalt 1/4" Impact Driver Kit',
        'Bosch Green Cross-Line Laser Level',
        'Heavy-Duty Step Ladder + Goggles'
      ],
      individualDaily: 420,
      bundleDaily: 280,
      savings: 'Save ₹140/day (33% OFF)',
      badge: 'Best Value',
      image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=600&q=80',
      lenderName: 'Suresh Kumar (Chennai)'
    },
    {
      id: 'bundle-trek',
      title: 'Himalayan High-Altitude Camping Kit',
      tagline: '4-person weatherproof blackout tent, 2 sub-zero sleeping bags & camp kitchen',
      items: [
        'Quechua Arpenaz 4.1 Fresh & Black Tent',
        '2x Quechua -5°C Sleeping Bags',
        'Decathlon Portable Butane Stove + Utensils',
        '2x Carbon Fiber Trekking Poles'
      ],
      individualDaily: 550,
      bundleDaily: 380,
      savings: 'Save ₹170/day (31% OFF)',
      badge: 'Adventure Ready',
      image: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=600&q=80',
      lenderName: 'Kabir Sen (Delhi)'
    }
  ];

  const handleBookBundle = (b: typeof bundles[0]) => {
    addBooking({
      productId: b.id,
      productTitle: b.title,
      productImage: b.image,
      category: 'Events & Equipment',
      renterId: user ? user.id : 'usr-current-user',
      renterName: user ? user.name : 'Devika Krishnan',
      lenderId: 'usr-bundle-lender',
      lenderName: b.lenderName,
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      totalDays: 3,
      dailyPrice: b.bundleDaily,
      rentalSubtotal: b.bundleDaily * 3,
      securityDeposit: 3000,
      serviceFee: Math.round(b.bundleDaily * 3 * 0.1),
      totalAmount: b.bundleDaily * 3 + 3000 + Math.round(b.bundleDaily * 3 * 0.1),
      status: 'Confirmed'
    });

    setBookedBundleId(b.id);
    setTimeout(() => {
      setBookedBundleId(null);
      setCurrentView('orders');
    }, 1500);
  };

  return (
    <div className="bg-[#FFF8DB]/50 border-2 border-[#171717] brut-shadow p-4 sm:p-6 mb-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 mb-4 border-b-2 border-[#171717] gap-2">
        <div className="flex items-center gap-2">
          <Package className="w-5 h-5 text-[#171717]" />
          <div>
            <h3 className="font-display font-black text-base uppercase tracking-wider text-[#171717]">
              Curated Rental Bundles (Save Up To 33%)
            </h3>
            <p className="text-xs text-[#777777]">
              Pre-matched equipment kits from verified neighbors. Rent everything together in 1 click.
            </p>
          </div>
        </div>
        <span className="text-xs font-black uppercase bg-[#FFD43B] px-2.5 py-1 border border-[#171717] self-start sm:self-auto">
          All-Inclusive Combos
        </span>
      </div>

      {/* Grid of Bundles */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {bundles.map((b) => (
          <div
            key={b.id}
            className="bg-white border-2 border-[#171717] p-3.5 flex flex-col justify-between hover:shadow-[4px_4px_0px_#171717] transition-all"
          >
            <div>
              {/* Media & Badge */}
              <div className="relative aspect-[16/10] bg-[#171717] border border-[#171717] overflow-hidden mb-2.5">
                <img src={b.image} alt={b.title} className="w-full h-full object-cover" />
                <span className="absolute top-2 left-2 bg-[#FFD43B] text-[#171717] text-[9px] font-black uppercase px-2 py-0.5 border border-[#171717]">
                  {b.badge}
                </span>
              </div>

              {/* Title & Tagline */}
              <h4 className="font-display font-extrabold text-sm text-[#171717] leading-snug mb-1">
                {b.title}
              </h4>
              <p className="text-[11px] text-[#777777] line-clamp-2 mb-3">
                {b.tagline}
              </p>

              {/* Items in Pack */}
              <div className="bg-[#FFFDF5] p-2 border border-[#E8E4D8] space-y-1 mb-3">
                <p className="text-[9px] font-black uppercase text-[#777777]">Included in Pack:</p>
                {b.items.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 text-[10px] text-[#171717] font-semibold">
                    <Check className="w-3 h-3 text-emerald-600 shrink-0 stroke-[3]" />
                    <span className="truncate">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Pricing & CTA */}
            <div className="pt-2 border-t border-[#E8E4D8]">
              <div className="flex items-baseline justify-between mb-1">
                <div>
                  <span className="font-display font-black text-lg text-[#171717]">
                    ₹{b.bundleDaily}
                  </span>
                  <span className="text-[10px] font-bold text-[#777777]">/day</span>
                </div>
                <span className="text-xs text-[#777777] line-through">
                  ₹{b.individualDaily}
                </span>
              </div>

              <p className="text-[10px] font-extrabold text-emerald-700 mb-2.5">
                {b.savings}
              </p>

              <button
                onClick={() => handleBookBundle(b)}
                className="w-full py-2 bg-[#171717] hover:bg-[#262626] text-[#FFD43B] font-black text-[11px] uppercase tracking-wider border border-[#171717] flex items-center justify-center gap-1.5 transition-colors"
              >
                {bookedBundleId === b.id ? (
                  <span>Pack Confirmed!</span>
                ) : (
                  <>
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Rent Whole Pack</span>
                  </>
                )}
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
