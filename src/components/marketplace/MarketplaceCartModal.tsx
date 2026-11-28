import React, { useState } from 'react';
import { 
  X, 
  Trash2, 
  ArrowRight, 
  ShoppingBag, 
  ShieldCheck, 
  Calendar, 
  Check, 
  CreditCard,
  Plus,
  Minus
} from 'lucide-react';
import { useStore } from '../../store/useStore';

export const MarketplaceCartModal: React.FC = () => {
  const { 
    cart, 
    cartModalOpen, 
    setCartModalOpen, 
    removeFromCart, 
    clearCart, 
    addBooking,
    user,
    setCurrentView
  } = useStore();

  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking'>('upi');

  if (!cartModalOpen) return null;

  const totalRent = cart.reduce((acc, item) => acc + item.subtotal, 0);
  const totalDeposit = cart.reduce((acc, item) => acc + item.deposit, 0);
  const totalFees = cart.reduce((acc, item) => acc + item.serviceFee, 0);
  const grandTotal = totalRent + totalDeposit + totalFees;

  const handleCheckout = () => {
    // Convert cart items into bookings
    cart.forEach((item) => {
      addBooking({
        productId: item.product.id,
        productTitle: item.product.title,
        productImage: item.product.images[0],
        category: item.product.category,
        renterId: user ? user.id : 'usr-current-user',
        renterName: user ? user.name : 'Devika Krishnan',
        lenderId: item.product.lenderId,
        lenderName: item.product.lenderName,
        startDate: item.startDate,
        endDate: item.endDate,
        totalDays: item.days,
        dailyPrice: item.product.dailyPrice,
        rentalSubtotal: item.subtotal,
        securityDeposit: item.deposit,
        serviceFee: item.serviceFee,
        totalAmount: item.total,
        status: 'Confirmed'
      });
    });

    setCheckoutSuccess(true);
    setTimeout(() => {
      clearCart();
      setCheckoutSuccess(false);
      setCartModalOpen(false);
      setCurrentView('orders');
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#171717]/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#FFFDF5] border-3 border-[#171717] brut-shadow-lg my-8 overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="p-4 bg-[#171717] text-white flex items-center justify-between border-b-2 border-[#171717]">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#FFD43B]" />
            <span className="font-display font-black text-sm uppercase tracking-wider text-white">
              Your Rental Bag ({cart.length} items)
            </span>
          </div>
          <button
            onClick={() => setCartModalOpen(false)}
            className="p-1 hover:bg-[#333333] text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 flex-1">
          
          {checkoutSuccess ? (
            <div className="py-12 text-center bg-white border-2 border-[#171717] p-8">
              <div className="w-16 h-16 bg-[#FFD43B] border-2 border-[#171717] flex items-center justify-center mx-auto mb-4 text-[#171717]">
                <Check className="w-10 h-10 stroke-[3]" />
              </div>
              <h3 className="editorial-title text-3xl font-black text-[#171717] mb-2">
                Rental Bookings Confirmed!
              </h3>
              <p className="text-xs text-[#777777] max-w-sm mx-auto mb-4">
                Payment authorized &amp; security deposit placed in verified escrow. Redirecting to your Orders &amp; Returns hub...
              </p>
            </div>
          ) : cart.length === 0 ? (
            <div className="py-12 text-center bg-white border-2 border-[#171717] p-8">
              <ShoppingBag className="w-12 h-12 text-[#777777] mx-auto mb-3" />
              <h3 className="font-display font-black text-xl text-[#171717] mb-1">
                Your rental bag is empty
              </h3>
              <p className="text-xs text-[#777777] mb-6">
                Explore cameras, laptops, mountain bikes, and tools in the marketplace.
              </p>
              <button
                onClick={() => setCartModalOpen(false)}
                className="px-6 py-2.5 bg-[#FFD43B] text-[#171717] font-black text-xs uppercase border-2 border-[#171717] brut-shadow-sm"
              >
                Continue Browsing
              </button>
            </div>
          ) : (
            <>
              {/* Item List */}
              <div className="space-y-3">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white border-2 border-[#171717] p-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.title}
                        className="w-16 h-16 object-cover border border-[#171717] shrink-0"
                      />
                      <div>
                        <h4 className="font-bold text-xs sm:text-sm text-[#171717] leading-snug">
                          {item.product.title}
                        </h4>
                        <p className="text-[11px] text-[#777777]">
                          Lender: <strong>{item.product.lenderName}</strong> • {item.product.location}
                        </p>
                        <div className="flex items-center gap-2 mt-1 text-[11px] font-semibold text-[#171717]">
                          <span className="bg-[#FFF8DB] px-1.5 py-0.2 border border-[#171717]">
                            {item.days} days duration
                          </span>
                          <span>(₹{item.product.dailyPrice}/day)</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-0 border-[#E8E4D8]">
                      <div className="text-right">
                        <p className="font-display font-black text-base text-[#171717]">
                          ₹{item.subtotal}
                        </p>
                        <p className="text-[10px] text-[#777777]">
                          + ₹{item.deposit} deposit
                        </p>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="p-1 text-red-600 hover:text-red-800 transition-colors mt-1"
                        title="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Price Breakdown (Amazon Style) */}
              <div className="bg-[#FFF8DB] border-2 border-[#171717] p-4 space-y-2 text-xs">
                <div className="flex justify-between font-semibold">
                  <span>Rental Subtotal ({cart.length} items):</span>
                  <span>₹{totalRent}</span>
                </div>
                <div className="flex justify-between text-[#777777]">
                  <span>Refundable Security Deposit (Escrow vault):</span>
                  <span>₹{totalDeposit}</span>
                </div>
                <div className="flex justify-between text-[#777777]">
                  <span>Platform Trust &amp; Insurance Fee (10%):</span>
                  <span>₹{totalFees}</span>
                </div>
                <div className="pt-2 border-t border-[#171717]/30 flex justify-between items-baseline font-black text-base text-[#171717]">
                  <span>Grand Total to Pay:</span>
                  <span className="text-2xl font-display font-black">₹{grandTotal}</span>
                </div>
              </div>

              {/* Payment Method Selector */}
              <div>
                <label className="block text-xs font-black uppercase text-[#171717] mb-2">
                  Payment Method
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('upi')}
                    className={`py-2 px-3 text-xs font-bold border-2 text-center transition-all ${
                      paymentMethod === 'upi'
                        ? 'bg-[#171717] text-[#FFD43B] border-[#171717]'
                        : 'bg-white text-[#171717] border-[#171717]'
                    }`}
                  >
                    UPI / QR Code
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`py-2 px-3 text-xs font-bold border-2 text-center transition-all ${
                      paymentMethod === 'card'
                        ? 'bg-[#171717] text-[#FFD43B] border-[#171717]'
                        : 'bg-white text-[#171717] border-[#171717]'
                    }`}
                  >
                    Credit / Debit Card
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('netbanking')}
                    className={`py-2 px-3 text-xs font-bold border-2 text-center transition-all ${
                      paymentMethod === 'netbanking'
                        ? 'bg-[#171717] text-[#FFD43B] border-[#171717]'
                        : 'bg-white text-[#171717] border-[#171717]'
                    }`}
                  >
                    Net Banking
                  </button>
                </div>
              </div>

              {/* Checkout CTA */}
              <button
                onClick={handleCheckout}
                className="w-full brut-button py-3.5 bg-[#FFD43B] hover:bg-[#F5C82A] text-[#171717] font-black text-xs uppercase tracking-wider border-2 border-[#171717] brut-shadow-sm flex items-center justify-center gap-2"
              >
                <span>Authorize &amp; Complete Booking (₹{grandTotal})</span>
                <ArrowRight className="w-4 h-4 stroke-[3]" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[10px] text-[#777777]">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Protected by Razorpay &amp; Rent &amp; Returns Escrow Guarantee</span>
              </div>
            </>
          )}

        </div>

      </div>
    </div>
  );
};
