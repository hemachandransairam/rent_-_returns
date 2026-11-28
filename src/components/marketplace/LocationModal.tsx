import React, { useState } from 'react';
import { X, MapPin, Check } from 'lucide-react';
import { useStore } from '../../store/useStore';

export const LocationModal: React.FC = () => {
  const { locationModalOpen, setLocationModalOpen, currentLocation, setCurrentLocation } = useStore();
  const [pincode, setPincode] = useState('');

  if (!locationModalOpen) return null;

  const popularLocations = [
    'Bangalore 560038 (Indiranagar)',
    'Bangalore 560034 (Koramangala)',
    'Mumbai 400050 (Bandra West)',
    'New Delhi 110016 (Hauz Khas)',
    'Chennai 600040 (Anna Nagar)',
    'Hyderabad 500033 (Jubilee Hills)'
  ];

  const handleApplyPincode = (e: React.FormEvent) => {
    e.preventDefault();
    if (pincode.trim()) {
      setCurrentLocation(`PIN ${pincode.trim()}`);
      setLocationModalOpen(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#171717]/80 backdrop-blur-sm">
      <div className="relative w-full max-w-md bg-[#FFFDF5] border-3 border-[#171717] brut-shadow-lg overflow-hidden">
        
        {/* Header */}
        <div className="p-4 bg-[#171717] text-white flex items-center justify-between border-b-2 border-[#171717]">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#FFD43B]" />
            <span className="font-display font-black text-xs uppercase tracking-wider text-[#FFD43B]">
              Choose Your Rental Delivery Location
            </span>
          </div>
          <button
            onClick={() => setLocationModalOpen(false)}
            className="p-1 hover:bg-[#333333] text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-5 space-y-4">
          <p className="text-xs text-[#777777] leading-relaxed">
            Rental availability, delivery options, and nearby verified lenders depend on your chosen location.
          </p>

          <form onSubmit={handleApplyPincode} className="flex gap-2">
            <input
              type="text"
              placeholder="Enter 6-digit Indian PIN code"
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
              className="flex-1 px-3 py-2 bg-white border border-[#171717] text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#FFD43B]"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-[#FFD43B] text-[#171717] font-black text-xs uppercase border border-[#171717]"
            >
              Apply
            </button>
          </form>

          <div>
            <p className="text-[11px] font-black uppercase text-[#777777] mb-2">
              Popular Metropolitan Hubs:
            </p>
            <div className="space-y-1.5">
              {popularLocations.map((loc) => {
                const isSelected = currentLocation.includes(loc.split(' ')[0]);
                return (
                  <button
                    key={loc}
                    onClick={() => {
                      setCurrentLocation(loc);
                      setLocationModalOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-xs font-bold border transition-colors flex items-center justify-between ${
                      isSelected
                        ? 'bg-[#FFD43B] text-[#171717] border-[#171717]'
                        : 'bg-white text-[#171717] border-[#E8E4D8] hover:border-[#171717]'
                    }`}
                  >
                    <span>{loc}</span>
                    {isSelected && <Check className="w-4 h-4 stroke-[3]" />}
                  </button>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
