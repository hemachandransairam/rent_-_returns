import React, { useState } from 'react';
import { 
  X, 
  MapPin, 
  Star, 
  Calendar, 
  ShieldCheck, 
  Check, 
  AlertCircle, 
  DollarSign, 
  Clock, 
  ChevronRight,
  Heart,
  ShoppingBag
} from 'lucide-react';
import { useStore } from '../store/useStore';

export const ProductModal: React.FC = () => {
  const { 
    selectedProduct, 
    setSelectedProduct, 
    addBooking, 
    addToCart,
    user, 
    favourites, 
    toggleFavourite,
    openAuthModal,
    openDashboardModal,
    setCurrentView
  } = useStore();

  const todayStr = new Date().toISOString().split('T')[0];
  const nextWeek = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  const [startDate, setStartDate] = useState<string>(todayStr);
  const [endDate, setEndDate] = useState<string>(nextWeek);
  const [activeImageIdx, setActiveImageIdx] = useState<number>(0);
  const [bookingSuccess, setBookingSuccess] = useState<boolean>(false);

  if (!selectedProduct) return null;

  // Calculate rental duration
  const startD = new Date(startDate);
  const endD = new Date(endDate);
  const diffTime = Math.max(endD.getTime() - startD.getTime(), 0);
  const totalDays = Math.max(Math.ceil(diffTime / (1000 * 60 * 60 * 24)), 1);

  // Pricing calculations
  const rentalSubtotal = totalDays * selectedProduct.dailyPrice;
  const securityDeposit = selectedProduct.securityDeposit;
  const serviceFee = Math.round(rentalSubtotal * 0.1);
  const grandTotal = rentalSubtotal + securityDeposit + serviceFee;

  const isFavourited = favourites.includes(selectedProduct.id);

  const handleBookNow = () => {
    addBooking({
      productId: selectedProduct.id,
      productTitle: selectedProduct.title,
      productImage: selectedProduct.images[0],
      category: selectedProduct.category,
      renterId: user ? user.id : 'usr-current-user',
      renterName: user ? user.name : 'Devika Krishnan',
      lenderId: selectedProduct.lenderId,
      lenderName: selectedProduct.lenderName,
      startDate,
      endDate,
      totalDays,
      dailyPrice: selectedProduct.dailyPrice,
      rentalSubtotal,
      securityDeposit,
      serviceFee,
      totalAmount: grandTotal,
      status: 'Confirmed'
    });

    setBookingSuccess(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#171717]/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-[#FFFDF5] border-3 border-[#171717] brut-shadow-lg my-8 max-h-[90vh] flex flex-col overflow-hidden">
        
        {/* Top Modal Header */}
        <div className="p-4 bg-[#171717] text-white flex items-center justify-between border-b-2 border-[#171717]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-[#FFD43B]"></span>
            <span className="text-xs font-black uppercase tracking-wider text-[#FFD43B]">
              Rent &amp; Returns Product Specification
            </span>
          </div>
          <button
            onClick={() => {
              setSelectedProduct(null);
              setBookingSuccess(false);
            }}
            className="p-1 hover:bg-[#333333] text-white transition-colors border border-white/20"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto p-4 sm:p-6 space-y-6">
          
          {bookingSuccess ? (
            /* Booking Confirmation Screen */
            <div className="text-center py-12 px-4 bg-white border-2 border-[#171717] brut-shadow">
              <div className="w-16 h-16 bg-[#FFD43B] border-2 border-[#171717] flex items-center justify-center mx-auto mb-4 text-[#171717]">
                <Check className="w-10 h-10 stroke-[3]" />
              </div>
              <h3 className="editorial-title text-3xl font-black text-[#171717] mb-2">
                Rental Booking Confirmed!
              </h3>
              <p className="text-sm text-[#777777] max-w-md mx-auto mb-6">
                Your reservation for <strong>{selectedProduct.title}</strong> has been confirmed. 
                Refundable security deposit is held securely in escrow.
              </p>

              <div className="max-w-sm mx-auto bg-[#FFF8DB] p-4 border border-[#171717] text-left text-xs space-y-1.5 mb-6">
                <div className="flex justify-between font-semibold">
                  <span>Dates:</span>
                  <span>{startDate} to {endDate} ({totalDays} days)</span>
                </div>
                <div className="flex justify-between font-semibold">
                  <span>Total Amount Paid:</span>
                  <span className="font-bold text-[#171717]">₹{grandTotal}</span>
                </div>
                <div className="flex justify-between text-[#777777]">
                  <span>Refundable Deposit:</span>
                  <span>₹{securityDeposit} (Released upon return inspection)</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={() => {
                    setSelectedProduct(null);
                    setBookingSuccess(false);
                    setCurrentView('orders');
                  }}
                  className="px-6 py-3 bg-[#171717] text-[#FFD43B] font-black text-xs uppercase tracking-wider border-2 border-[#171717] brut-shadow-sm"
                >
                  View in Returns &amp; Bookings
                </button>
                <button
                  onClick={() => {
                    setSelectedProduct(null);
                    setBookingSuccess(false);
                    setCurrentView('marketplace');
                  }}
                  className="px-6 py-3 bg-[#FFD43B] text-[#171717] font-black text-xs uppercase tracking-wider border-2 border-[#171717]"
                >
                  Continue Browsing Marketplace
                </button>
              </div>
            </div>
          ) : (
            /* Product Details & Booking Split (Amazon Style Product View) */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Column: Gallery & Description (7 cols) */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* Main Large Image */}
                <div className="relative aspect-[16/10] bg-[#171717] border-2 border-[#171717] overflow-hidden">
                  <img
                    src={selectedProduct.images[activeImageIdx] || selectedProduct.images[0]}
                    alt={selectedProduct.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-[#FFD43B] text-[#171717] text-xs font-black uppercase px-2.5 py-0.5 border border-[#171717]">
                    {selectedProduct.condition}
                  </div>
                  <button
                    onClick={() => toggleFavourite(selectedProduct.id)}
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white border border-[#171717] flex items-center justify-center"
                  >
                    <Heart className={`w-4 h-4 ${isFavourited ? 'fill-red-500 text-red-500' : 'text-[#171717]'}`} />
                  </button>
                </div>

                {/* Thumbnails */}
                {selectedProduct.images.length > 1 && (
                  <div className="flex gap-2">
                    {selectedProduct.images.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveImageIdx(i)}
                        className={`w-16 h-12 border-2 overflow-hidden ${
                          activeImageIdx === i ? 'border-[#171717] ring-2 ring-[#FFD43B]' : 'border-[#E8E4D8]'
                        }`}
                      >
                        <img src={img} alt="thumb" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}

                {/* Product Title and Description */}
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold text-[#777777] mb-1">
                    <span className="uppercase text-[#171717]">{selectedProduct.category}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1 text-[#171717]">
                      <MapPin className="w-3.5 h-3.5" />
                      {selectedProduct.location}
                    </span>
                  </div>

                  <h2 className="editorial-title text-2xl sm:text-3xl font-black text-[#171717] mb-2">
                    {selectedProduct.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-[#777777] leading-relaxed mb-6 font-medium">
                    {selectedProduct.description}
                  </p>

                  {/* Included Features */}
                  <div className="mb-6">
                    <h4 className="text-xs font-black uppercase tracking-wider text-[#171717] mb-2.5">
                      Included Accessories &amp; Specs:
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {selectedProduct.features.map((feat, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs font-semibold text-[#171717] bg-white p-2 border border-[#E8E4D8]">
                          <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[3]" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Lender Profile Card */}
                  <div className="p-4 bg-white border-2 border-[#171717] flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src={selectedProduct.lenderAvatar}
                        alt={selectedProduct.lenderName}
                        className="w-10 h-10 rounded-full object-cover border-2 border-[#171717]"
                      />
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-black text-[#171717]">
                            {selectedProduct.lenderName}
                          </span>
                          <span className="text-[10px] bg-[#FFD43B] px-1.5 py-0.2 text-[#171717] font-bold border border-[#171717]">
                            Verified Lender
                          </span>
                        </div>
                        <p className="text-[11px] text-[#777777]">
                          Member since 2024 • Response time under 15 mins
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="flex items-center gap-1 text-xs font-black text-[#171717]">
                        <Star className="w-3.5 h-3.5 fill-[#171717] text-[#171717]" />
                        <span>{selectedProduct.lenderRating}</span>
                      </div>
                      <span className="text-[10px] text-[#777777]">
                        {selectedProduct.lenderReviewCount} reviews
                      </span>
                    </div>
                  </div>

                </div>

              </div>

              {/* Right Column: Amazon Buy-Box */}
              <div className="lg:col-span-5">
                
                <div className="bg-white border-2 border-[#171717] p-5 brut-shadow">
                  
                  <div className="flex items-baseline justify-between pb-3 mb-4 border-b-2 border-[#171717]">
                    <div>
                      <span className="font-display font-black text-3xl text-[#171717]">
                        ₹{selectedProduct.dailyPrice}
                      </span>
                      <span className="text-xs font-bold text-[#777777]">/day</span>
                    </div>
                    {selectedProduct.weeklyPrice && (
                      <span className="text-[11px] font-bold text-[#777777]">
                        ₹{selectedProduct.weeklyPrice}/wk
                      </span>
                    )}
                  </div>

                  {/* Dates Selection */}
                  <div className="space-y-3 mb-5">
                    <div>
                      <label className="block text-[11px] font-black uppercase text-[#171717] mb-1">
                        Rental Start Date
                      </label>
                      <input
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="w-full px-3 py-2 bg-[#FFFDF5] border border-[#171717] text-xs font-bold text-[#171717] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-black uppercase text-[#171717] mb-1">
                        Return Date
                      </label>
                      <input
                        type="date"
                        value={endDate}
                        min={startDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        className="w-full px-3 py-2 bg-[#FFFDF5] border border-[#171717] text-xs font-bold text-[#171717] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Dynamic Pricing Breakdown */}
                  <div className="bg-[#FFF8DB] p-4 border border-[#171717] space-y-2 text-xs mb-5">
                    <div className="flex justify-between font-medium">
                      <span>₹{selectedProduct.dailyPrice} × {totalDays} {totalDays === 1 ? 'day' : 'days'}</span>
                      <span className="font-bold text-[#171717]">₹{rentalSubtotal}</span>
                    </div>

                    <div className="flex justify-between text-[#777777]">
                      <span>Platform Trust Fee (10%)</span>
                      <span>₹{serviceFee}</span>
                    </div>

                    <div className="flex justify-between text-[#777777]">
                      <span>Refundable Security Deposit</span>
                      <span>₹{securityDeposit}</span>
                    </div>

                    <div className="pt-2 border-t border-[#171717]/30 flex justify-between items-baseline font-black text-sm text-[#171717]">
                      <span>Grand Total</span>
                      <span className="text-xl font-display font-black">₹{grandTotal}</span>
                    </div>
                  </div>

                  {/* Dual Action Buttons: Rent Now & Add to Bag (Amazon Style) */}
                  <div className="space-y-2 mb-3">
                    <button
                      onClick={handleBookNow}
                      className="w-full brut-button py-3.5 bg-[#FFD43B] hover:bg-[#F5C82A] text-[#171717] font-black text-xs uppercase tracking-wider border-2 border-[#171717] brut-shadow-sm flex items-center justify-center gap-2"
                    >
                      <span>Rent Now ({totalDays} Days)</span>
                      <ChevronRight className="w-4 h-4 stroke-[3]" />
                    </button>

                    <button
                      onClick={() => {
                        addToCart(selectedProduct, totalDays);
                        setSelectedProduct(null);
                      }}
                      className="w-full py-2.5 bg-white hover:bg-[#FFF8DB] text-[#171717] font-bold text-xs border-2 border-[#171717] flex items-center justify-center gap-2"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Rental Bag</span>
                    </button>
                  </div>

                  <p className="text-[10px] text-center text-[#777777] font-medium">
                    Deposit is 100% refundable upon safe return. Handover signed via time-stamped inspection photos.
                  </p>

                </div>

              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
