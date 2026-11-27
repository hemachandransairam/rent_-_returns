import React, { useState } from 'react';
import { 
  X, 
  Layers, 
  ShoppingBag, 
  PlusCircle, 
  CheckCircle, 
  Clock, 
  Calendar, 
  DollarSign, 
  Star,
  Check,
  RotateCcw
} from 'lucide-react';
import { useStore } from '../store/useStore';

export const DashboardModal: React.FC = () => {
  const { 
    dashboardModalOpen, 
    closeDashboardModal, 
    user, 
    activeRole, 
    switchRole,
    bookings,
    updateBookingStatus,
    openListProductModal
  } = useStore();

  const [tab, setTab] = useState<'lender' | 'renter'>(activeRole);

  if (!dashboardModalOpen || !user) return null;

  // Filter bookings based on role
  const lenderBookings = bookings.filter((b) => b.lenderId === user.id);
  const renterBookings = bookings.filter((b) => b.renterId === user.id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#171717]/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-5xl bg-[#FFFDF5] border-3 border-[#171717] brut-shadow-lg my-8 max-h-[92vh] flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="p-4 bg-[#171717] text-white flex items-center justify-between border-b-2 border-[#171717]">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 bg-[#FFD43B] text-[#171717] font-black flex items-center justify-center text-xs">
              R
            </div>
            <div>
              <h3 className="font-display font-black text-sm text-[#FFFFFF] tracking-tight">
                {user.name} — Unified Member Portal
              </h3>
              <p className="text-[10px] text-[#A3A3A3]">
                Single account • Instant Lender / Renter switching
              </p>
            </div>
          </div>

          <button
            onClick={closeDashboardModal}
            className="p-1 hover:bg-[#333333] text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Role Switcher Nav */}
        <div className="p-4 bg-[#FFF8DB] border-b-2 border-[#171717] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setTab('renter');
                switchRole('renter');
              }}
              className={`px-4 py-2 text-xs font-black uppercase tracking-wider border-2 transition-all ${
                tab === 'renter'
                  ? 'bg-[#171717] text-[#FFD43B] border-[#171717] brut-shadow-sm'
                  : 'bg-white text-[#171717] border-[#171717]'
              }`}
            >
              Renter Dashboard ({renterBookings.length} Bookings)
            </button>

            <button
              onClick={() => {
                setTab('lender');
                switchRole('lender');
              }}
              className={`px-4 py-2 text-xs font-black uppercase tracking-wider border-2 transition-all ${
                tab === 'lender'
                  ? 'bg-[#FFD43B] text-[#171717] border-[#171717] brut-shadow-sm'
                  : 'bg-white text-[#171717] border-[#171717]'
              }`}
            >
              Lender Dashboard (₹{user.earningsTotal.toLocaleString('en-IN')})
            </button>
          </div>

          {tab === 'lender' && (
            <button
              onClick={() => {
                closeDashboardModal();
                openListProductModal();
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#171717] text-white font-bold text-xs uppercase border border-[#171717]"
            >
              <PlusCircle className="w-4 h-4 text-[#FFD43B]" />
              <span>List New Item</span>
            </button>
          )}
        </div>

        {/* Content Body: Scrollable */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6">
          
          {/* TAB 1: LENDER DASHBOARD VIEW */}
          {tab === 'lender' && (
            <div className="space-y-6">
              
              {/* Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-white border-2 border-[#171717] p-4 brut-shadow-sm">
                  <p className="text-[10px] font-black uppercase text-[#777777]">Total Earnings</p>
                  <p className="text-2xl font-black font-display text-[#171717]">
                    ₹{user.earningsTotal.toLocaleString('en-IN')}
                  </p>
                </div>

                <div className="bg-white border-2 border-[#171717] p-4 brut-shadow-sm">
                  <p className="text-[10px] font-black uppercase text-[#777777]">Active Listings</p>
                  <p className="text-2xl font-black font-display text-[#171717]">3 Items</p>
                </div>

                <div className="bg-white border-2 border-[#171717] p-4 brut-shadow-sm">
                  <p className="text-[10px] font-black uppercase text-[#777777]">Pending Requests</p>
                  <p className="text-2xl font-black font-display text-amber-600">
                    {lenderBookings.filter(b => b.status === 'Pending').length}
                  </p>
                </div>

                <div className="bg-white border-2 border-[#171717] p-4 brut-shadow-sm">
                  <p className="text-[10px] font-black uppercase text-[#777777]">Lender Rating</p>
                  <p className="text-2xl font-black font-display text-[#171717] flex items-center gap-1">
                    <span>{user.ratingAsLender}</span>
                    <Star className="w-4 h-4 fill-[#171717]" />
                  </p>
                </div>
              </div>

              {/* Incoming Booking Requests */}
              <div>
                <h4 className="text-sm font-black uppercase tracking-wider text-[#171717] mb-3">
                  Rental Requests & Active Contracts
                </h4>

                {lenderBookings.length === 0 ? (
                  <div className="bg-white border-2 border-[#171717] p-8 text-center">
                    <p className="text-xs text-[#777777] font-semibold">
                      No active incoming rental requests yet.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {lenderBookings.map((bk) => (
                      <div
                        key={bk.id}
                        className="bg-white border-2 border-[#171717] p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={bk.productImage}
                            alt={bk.productTitle}
                            className="w-14 h-14 object-cover border border-[#171717]"
                          />
                          <div>
                            <span className="text-[10px] font-black uppercase bg-[#FFF8DB] px-2 py-0.5 border border-[#171717] text-[#171717]">
                              {bk.status}
                            </span>
                            <h5 className="font-bold text-sm text-[#171717] mt-1">
                              {bk.productTitle}
                            </h5>
                            <p className="text-xs text-[#777777]">
                              Renter: <strong>{bk.renterName}</strong> • {bk.startDate} to {bk.endDate} ({bk.totalDays}d)
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <p className="font-display font-black text-base text-[#171717]">
                              ₹{bk.rentalSubtotal}
                            </p>
                            <p className="text-[10px] text-[#777777]">
                              + ₹{bk.securityDeposit} deposit
                            </p>
                          </div>

                          {bk.status === 'Pending' && (
                            <div className="flex gap-2">
                              <button
                                onClick={() => updateBookingStatus(bk.id, 'Confirmed')}
                                className="px-3 py-1.5 bg-[#FFD43B] text-[#171717] font-black text-xs uppercase border border-[#171717]"
                              >
                                Accept
                              </button>
                              <button
                                onClick={() => updateBookingStatus(bk.id, 'Rejected')}
                                className="px-3 py-1.5 bg-neutral-100 text-[#171717] font-bold text-xs uppercase border border-[#171717]"
                              >
                                Decline
                              </button>
                            </div>
                          )}

                          {bk.status === 'Confirmed' && (
                            <button
                              onClick={() => updateBookingStatus(bk.id, 'Completed')}
                              className="px-3 py-1.5 bg-[#171717] text-white font-bold text-xs uppercase border border-[#171717]"
                            >
                              Confirm Return
                            </button>
                          )}
                        </div>

                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>
          )}

          {/* TAB 2: RENTER DASHBOARD VIEW */}
          {tab === 'renter' && (
            <div className="space-y-6">
              
              {/* Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-white border-2 border-[#171717] p-4 brut-shadow-sm">
                  <p className="text-[10px] font-black uppercase text-[#777777]">Active Rentals</p>
                  <p className="text-2xl font-black font-display text-[#171717]">
                    {renterBookings.filter(b => b.status === 'Confirmed').length}
                  </p>
                </div>

                <div className="bg-white border-2 border-[#171717] p-4 brut-shadow-sm">
                  <p className="text-[10px] font-black uppercase text-[#777777]">Total Trips</p>
                  <p className="text-2xl font-black font-display text-[#171717]">
                    {renterBookings.length}
                  </p>
                </div>

                <div className="bg-white border-2 border-[#171717] p-4 brut-shadow-sm">
                  <p className="text-[10px] font-black uppercase text-[#777777]">Deposit in Escrow</p>
                  <p className="text-2xl font-black font-display text-emerald-600">
                    ₹5,000
                  </p>
                </div>

                <div className="bg-white border-2 border-[#171717] p-4 brut-shadow-sm">
                  <p className="text-[10px] font-black uppercase text-[#777777]">Renter Score</p>
                  <p className="text-2xl font-black font-display text-[#171717] flex items-center gap-1">
                    <span>{user.ratingAsRenter}</span>
                    <Star className="w-4 h-4 fill-[#171717]" />
                  </p>
                </div>
              </div>

              {/* Renter Bookings List */}
              <div>
                <h4 className="text-sm font-black uppercase tracking-wider text-[#171717] mb-3">
                  My Booked Gear & History
                </h4>

                <div className="space-y-3">
                  {renterBookings.map((bk) => (
                    <div
                      key={bk.id}
                      className="bg-white border-2 border-[#171717] p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={bk.productImage}
                          alt={bk.productTitle}
                          className="w-14 h-14 object-cover border border-[#171717]"
                        />
                        <div>
                          <span className={`text-[10px] font-black uppercase px-2 py-0.5 border border-[#171717] ${
                            bk.status === 'Confirmed' ? 'bg-[#FFD43B] text-[#171717]' : 'bg-[#FFF8DB]'
                          }`}>
                            {bk.status}
                          </span>
                          <h5 className="font-bold text-sm text-[#171717] mt-1">
                            {bk.productTitle}
                          </h5>
                          <p className="text-xs text-[#777777]">
                            Lender: <strong>{bk.lenderName}</strong> • {bk.startDate} to {bk.endDate}
                          </p>
                        </div>
                      </div>

                      <div className="text-right">
                        <p className="font-display font-black text-base text-[#171717]">
                          ₹{bk.totalAmount}
                        </p>
                        <p className="text-[10px] text-[#777777]">
                          Includes ₹{bk.securityDeposit} refundable deposit
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
