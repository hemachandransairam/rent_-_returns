import React, { useState } from 'react';
import { 
  RotateCcw, 
  ArrowLeft, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  ShieldCheck, 
  Calendar, 
  FileText, 
  AlertCircle,
  Star
} from 'lucide-react';
import { useStore } from '../../store/useStore';
import { BookingStatus } from '../../types';

export const MarketplaceOrdersView: React.FC = () => {
  const { bookings, updateBookingStatus, setCurrentView, user } = useStore();
  const [filterTab, setFilterTab] = useState<'all' | 'active' | 'completed'>('all');

  const filteredBookings = bookings.filter((b) => {
    if (filterTab === 'active') return b.status === 'Confirmed' || b.status === 'Active' || b.status === 'Pending';
    if (filterTab === 'completed') return b.status === 'Completed' || b.status === 'Rejected' || b.status === 'Cancelled';
    return true;
  });

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8">
      
      {/* Breadcrumb & Navigation */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => setCurrentView('marketplace')}
          className="flex items-center gap-1.5 text-xs font-bold text-[#171717] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Marketplace</span>
        </button>

        <span className="text-xs font-bold text-[#777777]">
          Customer Account: <strong>{user?.name || 'Devika Krishnan'}</strong>
        </span>
      </div>

      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between pb-4 border-b-2 border-[#171717] mb-6 gap-2">
        <div>
          <h1 className="editorial-title text-3xl sm:text-4xl font-black text-[#171717]">
            Your Rentals &amp; Returns
          </h1>
          <p className="text-xs text-[#777777] font-medium">
            Manage your peer-to-peer equipment rentals, initiate return inspections, and download agreements.
          </p>
        </div>

        {/* Tab Filters (Amazon Style) */}
        <div className="flex gap-2">
          <button
            onClick={() => setFilterTab('all')}
            className={`px-3 py-1.5 text-xs font-bold border-2 transition-all ${
              filterTab === 'all'
                ? 'bg-[#171717] text-[#FFD43B] border-[#171717]'
                : 'bg-white text-[#171717] border-[#E8E4D8]'
            }`}
          >
            All ({bookings.length})
          </button>
          <button
            onClick={() => setFilterTab('active')}
            className={`px-3 py-1.5 text-xs font-bold border-2 transition-all ${
              filterTab === 'active'
                ? 'bg-[#171717] text-[#FFD43B] border-[#171717]'
                : 'bg-white text-[#171717] border-[#E8E4D8]'
            }`}
          >
            Active &amp; Upcoming
          </button>
          <button
            onClick={() => setFilterTab('completed')}
            className={`px-3 py-1.5 text-xs font-bold border-2 transition-all ${
              filterTab === 'completed'
                ? 'bg-[#171717] text-[#FFD43B] border-[#171717]'
                : 'bg-white text-[#171717] border-[#E8E4D8]'
            }`}
          >
            Returned &amp; Past
          </button>
        </div>
      </div>

      {/* Orders List */}
      {filteredBookings.length === 0 ? (
        <div className="bg-white border-2 border-[#171717] p-12 text-center brut-shadow">
          <RotateCcw className="w-12 h-12 text-[#777777] mx-auto mb-3" />
          <h3 className="font-display font-black text-xl text-[#171717] mb-1">
            No bookings found in this section
          </h3>
          <p className="text-xs text-[#777777] mb-6">
            Rent cameras, laptops, tools, and sporting gear with zero retail commitments.
          </p>
          <button
            onClick={() => setCurrentView('marketplace')}
            className="px-6 py-2.5 bg-[#FFD43B] text-[#171717] font-black text-xs uppercase border-2 border-[#171717] brut-shadow-sm"
          >
            Explore Marketplace
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredBookings.map((booking) => {
            const isConfirmed = booking.status === 'Confirmed' || booking.status === 'Active';

            return (
              <div
                key={booking.id}
                className="bg-white border-2 border-[#171717] brut-shadow p-5 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5"
              >
                {/* Media & Details */}
                <div className="flex items-start gap-4">
                  <img
                    src={booking.productImage}
                    alt={booking.productTitle}
                    className="w-20 h-20 object-cover border-2 border-[#171717] shrink-0 bg-[#171717]"
                  />

                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-[10px] font-black uppercase px-2 py-0.5 border border-[#171717] ${
                        booking.status === 'Confirmed' ? 'bg-[#FFD43B] text-[#171717]' :
                        booking.status === 'Completed' ? 'bg-neutral-100 text-[#777777]' : 'bg-[#FFF8DB]'
                      }`}>
                        {booking.status}
                      </span>
                      <span className="text-[11px] text-[#777777] font-semibold">
                        Booking ID: {booking.id}
                      </span>
                    </div>

                    <h3 className="font-display font-extrabold text-base text-[#171717] leading-snug">
                      {booking.productTitle}
                    </h3>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-[#777777] font-medium mt-1">
                      <span className="text-[#171717] font-bold">
                        Lender: {booking.lenderName}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#171717]" />
                        {booking.startDate} to {booking.endDate} ({booking.totalDays} days)
                      </span>
                    </div>

                    <p className="text-[11px] text-emerald-700 font-bold mt-1">
                      Refundable Deposit in Escrow: ₹{booking.securityDeposit}
                    </p>
                  </div>
                </div>

                {/* Pricing & Return Actions */}
                <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between w-full lg:w-auto pt-3 lg:pt-0 border-t lg:border-0 border-[#E8E4D8] gap-3">
                  <div className="text-left lg:text-right">
                    <p className="font-display font-black text-xl text-[#171717]">
                      ₹{booking.totalAmount}
                    </p>
                    <p className="text-[10px] text-[#777777]">
                      (₹{booking.dailyPrice}/day × {booking.totalDays}d + deposit)
                    </p>
                  </div>

                  {/* Operational Return & Dispute Actions */}
                  <div className="flex items-center gap-2">
                    {isConfirmed && (
                      <button
                        onClick={() => updateBookingStatus(booking.id, 'Completed')}
                        className="px-3.5 py-2 bg-[#FFD43B] hover:bg-[#F5C82A] text-[#171717] font-black text-xs uppercase border-2 border-[#171717] brut-shadow-sm flex items-center gap-1.5"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Confirm Return</span>
                      </button>
                    )}

                    {booking.status === 'Completed' && (
                      <span className="px-3 py-1.5 bg-emerald-50 text-emerald-800 font-bold text-xs border border-emerald-200 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Deposit Refunded</span>
                      </span>
                    )}

                    <button
                      onClick={() => alert(`Rental Agreement for ${booking.productTitle}\n\nLender: ${booking.lenderName}\nRenter: ${booking.renterName}\nDates: ${booking.startDate} to ${booking.endDate}\nDeposit: ₹${booking.securityDeposit}\nStatus: Verified P2P Contract.`)}
                      className="px-2.5 py-2 bg-white hover:bg-neutral-50 text-[#171717] font-bold text-xs border border-[#171717] flex items-center gap-1"
                      title="View Agreement"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Agreement</span>
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
