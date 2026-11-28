import React, { useState } from 'react';
import { MapPin, Navigation, Eye, Star, Zap, Clock, ShieldCheck, ArrowRight, X } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { Product } from '../../types';

export const MarketplaceMapRadar: React.FC = () => {
  const { products, setSelectedProduct, currentLocation } = useStore();
  const [activePin, setActivePin] = useState<Product | null>(products[0] || null);
  const [filterRadius, setFilterRadius] = useState<number>(5); // km

  // Simulated GPS coordinates mapped to a radar/map canvas
  const mapPins = products.map((prod, idx) => {
    // Generate organic radar scatter positions around center
    const angles = [35, 120, 210, 290, 75, 160, 240, 330, 45, 185];
    const distances = [1.2, 2.4, 0.8, 3.1, 1.8, 4.2, 0.5, 2.9, 1.5, 3.6];
    const angle = (angles[idx % angles.length] * Math.PI) / 180;
    const distRatio = Math.min(distances[idx % distances.length] / 5, 0.9);
    
    const x = 50 + Math.cos(angle) * distRatio * 40;
    const y = 50 + Math.sin(angle) * distRatio * 38;

    return {
      product: prod,
      distanceKm: distances[idx % distances.length],
      x,
      y
    };
  });

  const visiblePins = mapPins.filter(pin => pin.distanceKm <= filterRadius);

  return (
    <div className="bg-white border-2 border-[#171717] brut-shadow p-4 sm:p-6 mb-8 overflow-hidden">
      
      {/* Map Radar Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b-2 border-[#171717] mb-5 gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
            <span className="font-display font-black text-sm uppercase tracking-wider text-[#171717]">
              Live Neighborhood Radar Map
            </span>
          </div>
          <p className="text-xs text-[#777777]">
            Showing items within <strong>{filterRadius} km</strong> of {currentLocation}. Click any pin to inspect proximity &amp; walk time.
          </p>
        </div>

        {/* Radius Filter Pills */}
        <div className="flex items-center gap-1.5 self-start sm:self-auto">
          <span className="text-[11px] font-bold text-[#777777]">Radius:</span>
          {[2, 5, 10].map(r => (
            <button
              key={r}
              onClick={() => setFilterRadius(r)}
              className={`px-2.5 py-1 text-xs font-black rounded border transition-all ${
                filterRadius === r
                  ? 'bg-[#171717] text-[#FFD43B] border-[#171717]'
                  : 'bg-white text-[#171717] border-[#E8E4D8] hover:border-[#171717]'
              }`}
            >
              {r} km
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Map Visual Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* Radar Canvas (7 cols) */}
        <div className="lg:col-span-7 relative h-[340px] sm:h-[400px] bg-[#FFFDF5] border-2 border-[#171717] overflow-hidden">
          
          {/* Subtle Map Grid Lines */}
          <div 
            className="absolute inset-0 opacity-[0.06] pointer-events-none"
            style={{
              backgroundImage: `linear-gradient(#171717 1px, transparent 1px), linear-gradient(90deg, #171717 1px, transparent 1px)`,
              backgroundSize: '32px 32px'
            }}
          />

          {/* Radar Distance Rings */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[120px] h-[120px] rounded-full border border-dashed border-[#171717]/25 flex items-center justify-center">
              <span className="text-[9px] font-bold text-[#777777] self-start mt-1">1 km</span>
            </div>
          </div>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[240px] h-[240px] rounded-full border border-dashed border-[#171717]/20 flex items-center justify-center">
              <span className="text-[9px] font-bold text-[#777777] self-start mt-1">3 km</span>
            </div>
          </div>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[360px] h-[360px] rounded-full border border-dashed border-[#171717]/15 flex items-center justify-center">
              <span className="text-[9px] font-bold text-[#777777] self-start mt-1">5 km</span>
            </div>
          </div>

          {/* Center Point: User Location */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10 pointer-events-none">
            <div className="w-5 h-5 rounded-full bg-[#171717] border-2 border-[#FFD43B] flex items-center justify-center shadow-lg">
              <div className="w-2 h-2 rounded-full bg-[#FFD43B]"></div>
            </div>
            <span className="text-[10px] font-black bg-[#171717] text-[#FFD43B] px-1.5 py-0.2 rounded mt-1 border border-white">
              You
            </span>
          </div>

          {/* Render Active Product Pins */}
          {visiblePins.map((pin) => {
            const isSelected = activePin?.id === pin.product.id;

            return (
              <div
                key={pin.product.id}
                style={{ top: `${pin.y}%`, left: `${pin.x}%` }}
                onClick={() => setActivePin(pin.product)}
                className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20 group"
              >
                {/* Pin Head */}
                <div className={`flex items-center gap-1 px-2 py-1 rounded-full border-2 transition-all duration-200 group-hover:scale-110 ${
                  isSelected 
                    ? 'bg-[#FFD43B] text-[#171717] border-[#171717] shadow-[3px_3px_0px_#171717] scale-110 z-30 font-black'
                    : 'bg-white text-[#171717] border-[#171717] shadow-sm hover:bg-[#FFF8DB]'
                }`}>
                  <MapPin className="w-3 h-3 text-[#171717]" />
                  <span className="text-[10px] font-extrabold whitespace-nowrap">
                    ₹{pin.product.dailyPrice} • {pin.distanceKm}km
                  </span>
                </div>

                {/* Pin hover tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 hidden group-hover:block bg-[#171717] text-white text-[10px] font-bold py-1 px-2 rounded whitespace-nowrap z-40 border border-[#FFD43B]">
                  {pin.product.title.split(' ')[0]} {pin.product.title.split(' ')[1]} ({pin.distanceKm} km away)
                </div>
              </div>
            );
          })}

        </div>

        {/* Selected Item Spotlight Card (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          {activePin ? (
            <div className="bg-[#FFFDF5] border-2 border-[#171717] p-4 flex-1 flex flex-col justify-between">
              <div>
                {/* Top Proximity Badge */}
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#E8E4D8]">
                  <div className="flex items-center gap-1.5 text-xs font-black text-emerald-700 bg-emerald-50 px-2 py-0.5 border border-emerald-300">
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Nearby Handover Point</span>
                  </div>
                  <span className="text-[11px] font-bold text-[#777777]">
                    ~12 mins walk
                  </span>
                </div>

                {/* Photo & Details */}
                <div className="flex gap-3 mb-3">
                  <img
                    src={activePin.images[0]}
                    alt={activePin.title}
                    className="w-20 h-20 object-cover border-2 border-[#171717] shrink-0 bg-[#171717]"
                  />
                  <div>
                    <span className="text-[10px] font-black uppercase text-[#777777]">
                      {activePin.category}
                    </span>
                    <h4 className="font-display font-extrabold text-sm text-[#171717] leading-snug line-clamp-2">
                      {activePin.title}
                    </h4>
                    <div className="flex items-center gap-1.5 text-xs text-[#171717] font-bold mt-1">
                      <Star className="w-3.5 h-3.5 fill-[#171717]" />
                      <span>{activePin.lenderRating}</span>
                      <span className="text-[#777777]">({activePin.lenderReviewCount} reviews)</span>
                    </div>
                  </div>
                </div>

                {/* Lender Profile */}
                <div className="bg-white p-2.5 border border-[#171717] text-xs space-y-1 mb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[#777777]">Lender:</span>
                    <span className="font-bold text-[#171717]">{activePin.lenderName} (Verified)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#777777]">Pickup Point:</span>
                    <span className="font-bold text-[#171717]">{activePin.location}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#777777]">Daily Rate:</span>
                    <span className="font-display font-black text-sm text-[#171717]">₹{activePin.dailyPrice}/day</span>
                  </div>
                </div>
              </div>

              {/* Action */}
              <button
                onClick={() => setSelectedProduct(activePin)}
                className="w-full brut-button py-2.5 bg-[#FFD43B] hover:bg-[#F5C82A] text-[#171717] font-black text-xs uppercase tracking-wider border-2 border-[#171717] flex items-center justify-center gap-2"
              >
                <span>View Full Rental Details</span>
                <ArrowRight className="w-4 h-4 stroke-[3]" />
              </button>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center p-6 text-center text-xs text-[#777777] border-2 border-dashed border-[#171717]">
              Click any pin on the map to see distance, walk time, and lender details.
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
