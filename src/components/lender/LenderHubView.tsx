import React, { useState } from 'react';
import { 
  PlusCircle, 
  DollarSign, 
  TrendingUp, 
  Package, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  Star, 
  Eye, 
  PauseCircle, 
  PlayCircle, 
  Trash2, 
  Edit3, 
  ArrowRight, 
  RotateCcw, 
  ShieldCheck, 
  Calendar, 
  User, 
  MapPin, 
  Banknote,
  Repeat,
  SlidersHorizontal,
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { useStore } from '../../store/useStore';
import { Product } from '../../types';

export const LenderHubView: React.FC = () => {
  const { 
    user, 
    products, 
    bookings, 
    updateBookingStatus, 
    switchRole, 
    openListProductModal, 
    setSelectedProduct,
    setCurrentView,
    logout
  } = useStore();

  const [activeTab, setActiveTab] = useState<'requests' | 'inventory' | 'active_rentals' | 'earnings'>('requests');
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [customPrice, setCustomPrice] = useState<number>(0);

  // Simulated lender's own products
  const [lenderInventory, setLenderInventory] = useState([
    {
      ...products[0], // MacBook Air
      status: 'Active' as 'Active' | 'Paused',
      views: 342,
      rentalCount: 14
    },
    {
      ...products[1], // Canon EOS
      status: 'Active' as 'Active' | 'Paused',
      views: 520,
      rentalCount: 22
    },
    {
      ...products[4], // DeWalt Drill
      status: 'Active' as 'Active' | 'Paused',
      views: 184,
      rentalCount: 9
    }
  ]);

  // Lender requests and bookings
  const pendingRequests = bookings.filter(b => b.status === 'Pending');
  const activeRentals = bookings.filter(b => b.status === 'Confirmed' || b.status === 'Active');
  const completedRentals = bookings.filter(b => b.status === 'Completed');

  const toggleInventoryStatus = (id: string) => {
    setLenderInventory(prev => prev.map(item => {
      if (item.id === id) {
        return {
          ...item,
          status: item.status === 'Active' ? 'Paused' : 'Active'
        };
      }
      return item;
    }));
  };

  const deleteInventoryItem = (id: string) => {
    if (confirm('Are you sure you want to delete this listing?')) {
      setLenderInventory(prev => prev.filter(item => item.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFDF5] text-[#171717] pb-24">
      
      {/* 1. LENDER STUDIO TOP HEADER (Distinct from Renter Mode) */}
      <header className="sticky top-0 z-40 bg-[#171717] text-white border-b-3 border-[#FFD43B] shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          
          {/* Left: Brand + Lender Badge */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#FFD43B] border-2 border-white flex items-center justify-center font-black text-lg text-[#171717] brut-shadow-sm">
              L
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-black text-base tracking-tight text-white">
                  RENT &amp; RETURNS
                </span>
                <span className="bg-[#FFD43B] text-[#171717] text-[10px] font-black uppercase px-2 py-0.2 tracking-wider">
                  Lender Studio
                </span>
              </div>
              <p className="text-[10px] text-[#A3A3A3]">
                Owner Dashboard • Inventory, Requests &amp; Payouts
              </p>
            </div>
          </div>

          {/* Right: Switch to Renter Mode & Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* The Prominent Role Switcher Button */}
            <button
              onClick={() => switchRole('renter')}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#242424] hover:bg-[#333333] text-[#FFD43B] text-xs font-black uppercase tracking-wider rounded border border-[#FFD43B] transition-colors"
              title="Switch back to Renter Marketplace"
            >
              <Repeat className="w-3.5 h-3.5" />
              <span>Switch to Renter Mode</span>
            </button>

            {/* List Product Button */}
            <button
              onClick={openListProductModal}
              className="flex items-center gap-1.5 px-4 py-1.5 bg-[#FFD43B] hover:bg-[#F5C82A] text-[#171717] font-black text-xs uppercase tracking-wider border-2 border-white brut-shadow-sm transition-all"
            >
              <PlusCircle className="w-4 h-4 stroke-[3]" />
              <span>+ List New Item</span>
            </button>

            {/* View Marketing Page */}
            <button
              onClick={() => setCurrentView('landing')}
              className="text-xs font-bold text-[#A3A3A3] hover:text-white hover:underline hidden lg:inline"
            >
              Public Site
            </button>

          </div>

        </div>
      </header>

      {/* 2. MAIN LENDER WORKSPACE */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
        
        {/* Welcome & Quick Summary Banner */}
        <div className="bg-[#FFF8DB] border-2 border-[#171717] p-4 sm:p-5 brut-shadow mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
              <span className="text-xs font-black uppercase text-[#171717] tracking-wider">
                Lender Account Active
              </span>
              <span className="text-xs text-[#777777]">• Verified Bank Escrow Connected</span>
            </div>
            <h1 className="editorial-title text-2xl sm:text-3xl font-black text-[#171717]">
              Welcome back, {user ? user.name.split(' ')[0] : 'Devika'}!
            </h1>
            <p className="text-xs text-[#777777] font-medium">
              You have <strong className="text-[#171717]">{pendingRequests.length} pending requests</strong> requiring approval and <strong className="text-[#171717]">{activeRentals.length} gear items</strong> currently out on rental.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-white p-3 border-2 border-[#171717] text-right">
              <p className="text-[10px] font-black uppercase text-[#777777]">Net Settled Earnings</p>
              <p className="font-display font-black text-2xl text-[#171717]">
                ₹{user?.earningsTotal.toLocaleString('en-IN') || '28,450'}
              </p>
            </div>
          </div>
        </div>

        {/* 3. LENDER ANALYTICS KPI CARDS (Section 8 Requirements) */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-4 mb-8">
          
          <div className="bg-white border-2 border-[#171717] p-4 brut-shadow-sm">
            <p className="text-[10px] font-black uppercase text-[#777777] mb-1">Total Products</p>
            <p className="font-display font-black text-2xl sm:text-3xl text-[#171717]">
              {lenderInventory.length}
            </p>
            <span className="text-[10px] text-emerald-700 font-bold">100% listed online</span>
          </div>

          <div className="bg-white border-2 border-[#171717] p-4 brut-shadow-sm">
            <p className="text-[10px] font-black uppercase text-[#777777] mb-1">Active Listings</p>
            <p className="font-display font-black text-2xl sm:text-3xl text-[#171717]">
              {lenderInventory.filter(i => i.status === 'Active').length}
            </p>
            <span className="text-[10px] text-[#777777] font-semibold">Available for booking</span>
          </div>

          <div className="bg-white border-2 border-[#171717] p-4 brut-shadow-sm">
            <p className="text-[10px] font-black uppercase text-[#777777] mb-1">Pending Requests</p>
            <p className={`font-display font-black text-2xl sm:text-3xl ${pendingRequests.length > 0 ? 'text-amber-600' : 'text-[#171717]'}`}>
              {pendingRequests.length}
            </p>
            <span className="text-[10px] text-amber-700 font-bold">Awaiting your approval</span>
          </div>

          <div className="bg-white border-2 border-[#171717] p-4 brut-shadow-sm">
            <p className="text-[10px] font-black uppercase text-[#777777] mb-1">Active Rentals</p>
            <p className="font-display font-black text-2xl sm:text-3xl text-emerald-600">
              {activeRentals.length}
            </p>
            <span className="text-[10px] text-[#777777] font-semibold">Currently with renters</span>
          </div>

          <div className="bg-white border-2 border-[#171717] p-4 brut-shadow-sm col-span-2 lg:col-span-1">
            <p className="text-[10px] font-black uppercase text-[#777777] mb-1">Lender Score</p>
            <div className="flex items-center gap-1 font-display font-black text-2xl sm:text-3xl text-[#171717]">
              <span>4.96</span>
              <Star className="w-5 h-5 fill-[#FFD43B] text-[#171717]" />
            </div>
            <span className="text-[10px] text-emerald-700 font-bold">Top 2% Lender Badge</span>
          </div>

        </div>

        {/* 4. WORKSPACE NAVIGATION TABS */}
        <div className="flex items-center gap-2 border-b-2 border-[#171717] pb-px mb-6 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveTab('requests')}
            className={`px-4 py-2.5 text-xs font-black uppercase tracking-wider border-2 border-b-0 transition-all whitespace-nowrap flex items-center gap-2 ${
              activeTab === 'requests'
                ? 'bg-[#171717] text-[#FFD43B] border-[#171717]'
                : 'bg-white text-[#171717] border-[#E8E4D8] hover:bg-[#FFF8DB]'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Pending Requests ({pendingRequests.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('inventory')}
            className={`px-4 py-2.5 text-xs font-black uppercase tracking-wider border-2 border-b-0 transition-all whitespace-nowrap flex items-center gap-2 ${
              activeTab === 'inventory'
                ? 'bg-[#171717] text-[#FFD43B] border-[#171717]'
                : 'bg-white text-[#171717] border-[#E8E4D8] hover:bg-[#FFF8DB]'
            }`}
          >
            <Package className="w-3.5 h-3.5" />
            <span>My Listed Inventory ({lenderInventory.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('active_rentals')}
            className={`px-4 py-2.5 text-xs font-black uppercase tracking-wider border-2 border-b-0 transition-all whitespace-nowrap flex items-center gap-2 ${
              activeTab === 'active_rentals'
                ? 'bg-[#171717] text-[#FFD43B] border-[#171717]'
                : 'bg-white text-[#171717] border-[#E8E4D8] hover:bg-[#FFF8DB]'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Active Rentals &amp; Returns ({activeRentals.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('earnings')}
            className={`px-4 py-2.5 text-xs font-black uppercase tracking-wider border-2 border-b-0 transition-all whitespace-nowrap flex items-center gap-2 ${
              activeTab === 'earnings'
                ? 'bg-[#171717] text-[#FFD43B] border-[#171717]'
                : 'bg-white text-[#171717] border-[#E8E4D8] hover:bg-[#FFF8DB]'
            }`}
          >
            <Banknote className="w-3.5 h-3.5" />
            <span>Payouts &amp; Bank Escrow</span>
          </button>
        </div>

        {/* 5. TAB CONTENT */}

        {/* TAB 1: PENDING REQUESTS (Actionable Accept / Reject) */}
        {activeTab === 'requests' && (
          <div className="space-y-4">
            {pendingRequests.length === 0 ? (
              <div className="bg-white border-2 border-[#171717] p-10 text-center brut-shadow">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-2" />
                <h3 className="font-display font-black text-xl text-[#171717] mb-1">
                  All requests processed!
                </h3>
                <p className="text-xs text-[#777777] max-w-sm mx-auto mb-4">
                  You have reviewed and acted on all incoming rental inquiries. You'll receive instant alerts when new renters request gear.
                </p>
              </div>
            ) : (
              <div className="space-y-3.5">
                {pendingRequests.map((req) => (
                  <div
                    key={req.id}
                    className="bg-white border-2 border-[#171717] brut-shadow p-5 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5"
                  >
                    <div className="flex items-start gap-4">
                      <img
                        src={req.productImage}
                        alt={req.productTitle}
                        className="w-20 h-20 object-cover border-2 border-[#171717] shrink-0 bg-[#171717]"
                      />
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] font-black uppercase bg-amber-100 text-amber-900 px-2 py-0.5 border border-amber-300">
                            Awaiting Lender Decision
                          </span>
                          <span className="text-xs text-[#777777]">Received 20 mins ago</span>
                        </div>

                        <h3 className="font-display font-black text-base text-[#171717]">
                          {req.productTitle}
                        </h3>

                        <div className="flex flex-wrap items-center gap-3 text-xs text-[#777777] mt-1 font-medium">
                          <span className="text-[#171717] font-bold">
                            Renter: {req.renterName} (Verified ID ★ 5.0)
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-[#171717]" />
                            {req.startDate} to {req.endDate} ({req.totalDays} days)
                          </span>
                        </div>

                        <p className="text-[11px] text-[#777777] mt-1">
                          Requested handover location: Indiranagar Metro Station or doorstep pickup.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between w-full lg:w-auto pt-3 lg:pt-0 border-t lg:border-0 border-[#E8E4D8] gap-3">
                      <div className="text-left lg:text-right">
                        <p className="font-display font-black text-2xl text-[#171717]">
                          ₹{req.rentalSubtotal}
                        </p>
                        <p className="text-[10px] text-emerald-700 font-bold">
                          + ₹{req.securityDeposit} refundable deposit secured
                        </p>
                      </div>

                      {/* Accept & Reject Action Buttons */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateBookingStatus(req.id, 'Confirmed')}
                          className="px-4 py-2 bg-[#FFD43B] hover:bg-[#F5C82A] text-[#171717] font-black text-xs uppercase tracking-wider border-2 border-[#171717] brut-shadow-sm flex items-center gap-1.5"
                        >
                          <CheckCircle2 className="w-4 h-4 stroke-[3]" />
                          <span>Accept &amp; Schedule Handover</span>
                        </button>

                        <button
                          onClick={() => updateBookingStatus(req.id, 'Rejected')}
                          className="px-3 py-2 bg-neutral-100 hover:bg-neutral-200 text-[#171717] font-bold text-xs uppercase border border-[#171717]"
                        >
                          Decline
                        </button>
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: MY LISTED INVENTORY (Edit, Pause, Deactivate) */}
        {activeTab === 'inventory' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2">
              <p className="text-xs font-bold text-[#777777]">
                Manage your hardware, update daily/weekly rates, or pause listings when in personal use.
              </p>
              <button
                onClick={openListProductModal}
                className="px-3.5 py-1.5 bg-[#FFD43B] text-[#171717] font-black text-xs uppercase border border-[#171717] flex items-center gap-1.5"
              >
                <PlusCircle className="w-3.5 h-3.5" />
                <span>Add Product</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {lenderInventory.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border-2 border-[#171717] brut-shadow p-4 flex flex-col justify-between"
                >
                  <div>
                    {/* Image & Status Tag */}
                    <div className="relative aspect-[16/10] bg-[#171717] border border-[#171717] overflow-hidden mb-3">
                      <img src={item.images[0]} alt={item.title} className="w-full h-full object-cover" />
                      <span className={`absolute top-2 left-2 text-[10px] font-black uppercase px-2 py-0.5 border border-[#171717] ${
                        item.status === 'Active' ? 'bg-[#FFD43B] text-[#171717]' : 'bg-neutral-200 text-[#777777]'
                      }`}>
                        {item.status}
                      </span>
                      <span className="absolute bottom-2 right-2 bg-black/80 text-white text-[10px] font-bold px-2 py-0.5">
                        {item.views} Views • {item.rentalCount} Trips
                      </span>
                    </div>

                    <h4 className="font-display font-black text-base text-[#171717] leading-snug mb-1">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-[#777777] line-clamp-2 mb-3">
                      {item.description}
                    </p>

                    {/* Pricing Row */}
                    <div className="bg-[#FFFDF5] p-2.5 border border-[#E8E4D8] flex items-center justify-between text-xs font-bold mb-3">
                      <div>
                        <span className="text-[#777777] block text-[10px]">Daily Rate:</span>
                        <span className="font-display font-black text-base text-[#171717]">₹{item.dailyPrice}</span>
                      </div>
                      <div>
                        <span className="text-[#777777] block text-[10px]">Security Deposit:</span>
                        <span className="font-display font-black text-base text-[#171717]">₹{item.securityDeposit}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="pt-3 border-t border-[#E8E4D8] flex items-center justify-between gap-2">
                    <button
                      onClick={() => toggleInventoryStatus(item.id)}
                      className={`flex-1 py-1.5 px-2 text-xs font-bold border flex items-center justify-center gap-1 ${
                        item.status === 'Active' 
                          ? 'border-[#171717] text-[#171717] hover:bg-[#FFF8DB]' 
                          : 'border-emerald-600 bg-emerald-50 text-emerald-800'
                      }`}
                    >
                      {item.status === 'Active' ? <PauseCircle className="w-3.5 h-3.5" /> : <PlayCircle className="w-3.5 h-3.5" />}
                      <span>{item.status === 'Active' ? 'Pause Listing' : 'Make Active'}</span>
                    </button>

                    <button
                      onClick={() => deleteInventoryItem(item.id)}
                      className="p-1.5 text-[#777777] hover:text-red-600 border border-transparent hover:border-red-300 rounded"
                      title="Deactivate / Delete Listing"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                </div>
              ))}
            </div>

          </div>
        )}

        {/* TAB 3: ACTIVE RENTALS & RETURN CONFIRMATION */}
        {activeTab === 'active_rentals' && (
          <div className="space-y-4">
            <p className="text-xs text-[#777777]">
              Manage gear currently handed over to renters. Once the renter returns the product, confirm satisfaction below to release their escrow deposit and settle your payment.
            </p>

            {activeRentals.length === 0 ? (
              <div className="bg-white border-2 border-[#171717] p-10 text-center brut-shadow">
                <RotateCcw className="w-10 h-10 text-[#777777] mx-auto mb-2" />
                <h3 className="font-display font-black text-lg text-[#171717] mb-1">
                  No active rentals in progress
                </h3>
                <p className="text-xs text-[#777777]">
                  All current bookings have been safely returned and inspected.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {activeRentals.map((rental) => (
                  <div
                    key={rental.id}
                    className="bg-white border-2 border-[#171717] brut-shadow p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={rental.productImage}
                        alt={rental.productTitle}
                        className="w-16 h-16 object-cover border-2 border-[#171717] shrink-0 bg-[#171717]"
                      />
                      <div>
                        <span className="text-[10px] font-black uppercase bg-[#FFD43B] px-2 py-0.5 border border-[#171717]">
                          Active Rental
                        </span>
                        <h4 className="font-display font-black text-base text-[#171717] mt-1">
                          {rental.productTitle}
                        </h4>
                        <p className="text-xs text-[#777777]">
                          With <strong>{rental.renterName}</strong> • Due Return: <strong>{rental.endDate}</strong>
                        </p>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-0 border-[#E8E4D8] gap-3">
                      <div className="text-right">
                        <p className="font-display font-black text-lg text-[#171717]">
                          ₹{rental.rentalSubtotal}
                        </p>
                        <p className="text-[10px] text-emerald-700 font-bold">
                          ₹{rental.securityDeposit} Deposit in Escrow Vault
                        </p>
                      </div>

                      {/* Confirm Return Action (Releases Escrow) */}
                      <button
                        onClick={() => {
                          if (confirm(`Confirm safe return of ${rental.productTitle}? This will release the ₹${rental.securityDeposit} escrow deposit back to ${rental.renterName} and credit your payout.`)) {
                            updateBookingStatus(rental.id, 'Completed');
                          }
                        }}
                        className="px-4 py-2 bg-[#171717] text-[#FFD43B] hover:bg-neutral-800 font-black text-xs uppercase tracking-wider border-2 border-[#171717] brut-shadow-sm flex items-center gap-1.5"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 stroke-[3]" />
                        <span>Confirm Return &amp; Release Escrow</span>
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: PAYOUTS & BANK ESCROW */}
        {activeTab === 'earnings' && (
          <div className="bg-white border-2 border-[#171717] brut-shadow p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b-2 border-[#171717] gap-2">
              <div>
                <h3 className="font-display font-black text-xl text-[#171717]">
                  Bank Payouts &amp; Settlement Account
                </h3>
                <p className="text-xs text-[#777777]">
                  Automated direct deposit settlements processed through Razorpay Escrow.
                </p>
              </div>
              <span className="text-xs font-black uppercase bg-emerald-100 text-emerald-800 px-3 py-1 border border-emerald-400 self-start sm:self-auto">
                Verified Bank Account
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-[#FFFDF5] p-4 border border-[#171717]">
                <p className="text-[10px] font-black uppercase text-[#777777]">Total Lifetime Earnings</p>
                <p className="font-display font-black text-2xl text-[#171717]">₹28,450.00</p>
              </div>
              <div className="bg-[#FFFDF5] p-4 border border-[#171717]">
                <p className="text-[10px] font-black uppercase text-[#777777]">Next Scheduled Payout</p>
                <p className="font-display font-black text-2xl text-emerald-700">₹6,800.00</p>
                <span className="text-[10px] text-[#777777]">Settling on Monday</span>
              </div>
              <div className="bg-[#FFFDF5] p-4 border border-[#171717]">
                <p className="text-[10px] font-black uppercase text-[#777777]">Linked Account</p>
                <p className="font-bold text-sm text-[#171717]">HDFC Bank •••• 4892</p>
                <span className="text-[10px] text-emerald-700 font-bold">Auto-Withdrawal Active</span>
              </div>
            </div>

            {/* Neighborhood Pricing Intelligence Widget */}
            <div className="bg-[#FFF8DB] p-4 border-2 border-[#171717] flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <TrendingUp className="w-6 h-6 text-[#171717] shrink-0" />
                <div>
                  <h4 className="font-display font-black text-xs uppercase text-[#171717]">
                    Neighborhood Demand Intelligence (Bengaluru)
                  </h4>
                  <p className="text-[11px] text-[#777777]">
                    Camera equipment &amp; power tools are experiencing <strong>42% higher rental velocity</strong> this week. Consider listing any spare lenses or drills.
                  </p>
                </div>
              </div>

              <button
                onClick={openListProductModal}
                className="px-4 py-2 bg-[#171717] text-[#FFD43B] font-bold text-xs uppercase border border-[#171717] shrink-0 hover:bg-neutral-800"
              >
                + List Spare Gear
              </button>
            </div>

          </div>
        )}

      </main>

    </div>
  );
};
