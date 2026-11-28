import React, { useState } from 'react';
import { 
  Search, 
  MapPin, 
  ShoppingBag, 
  RotateCcw, 
  User, 
  Menu, 
  Sparkles, 
  Layers, 
  ChevronDown, 
  ArrowLeft,
  X,
  PlusCircle,
  ShieldCheck,
  TrendingUp,
  Percent
} from 'lucide-react';
import { useStore } from '../../store/useStore';
import { ProductCategory } from '../../types';

export const MarketplaceNavbar: React.FC = () => {
  const { 
    user, 
    activeRole, 
    switchRole, 
    currentLocation, 
    setLocationModalOpen, 
    cart, 
    setCartModalOpen, 
    bookings, 
    currentView,
    setCurrentView,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    openListProductModal,
    openDashboardModal,
    logout
  } = useStore();

  const [departmentOpen, setDepartmentOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);

  const categories: (ProductCategory | 'All')[] = [
    'All',
    'Electronics',
    'Photography',
    'Vehicles',
    'Tools & Equipment',
    'Home Appliances',
    'Sports & Fitness',
    'Fashion & Lifestyle',
    'Events & Equipment'
  ];

  const cartCount = cart.length;
  const activeBookingsCount = bookings.filter(b => b.status === 'Confirmed' || b.status === 'Active').length;

  return (
    <header className="sticky top-0 z-40 bg-[#171717] text-white border-b-2 border-[#171717] shadow-md">
      
      {/* TOP PRIMARY BAR (Amazon-Style in R&R Yellow/Black Identity) */}
      <div className="max-w-[1500px] mx-auto px-3 sm:px-5 py-2.5 flex items-center justify-between gap-3 lg:gap-5">
        
        {/* 1. Brand Logo */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button 
            onClick={() => setCurrentView('marketplace')}
            className="flex items-center gap-2 group text-left"
          >
            <div className="w-9 h-9 bg-[#FFD43B] border-2 border-white flex items-center justify-center font-black text-lg text-[#171717] transition-transform group-hover:-translate-y-0.5">
              R
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="font-display font-black text-lg tracking-tight text-white leading-tight">
                RENT & RETURNS
              </span>
              <span className="text-[9px] font-black uppercase tracking-widest text-[#FFD43B] -mt-0.5">
                Marketplace
              </span>
            </div>
          </button>

          {/* Location Delivery Selector (Amazon Style) */}
          <button
            onClick={() => setLocationModalOpen(true)}
            className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-transparent hover:border-white/30 hover:bg-[#242424] transition-all text-left"
            title="Change Delivery Location"
          >
            <MapPin className="w-4 h-4 text-[#FFD43B] shrink-0" />
            <div className="text-xs leading-tight">
              <p className="text-[10px] text-[#A3A3A3] font-medium">Deliver to</p>
              <p className="font-bold text-white truncate max-w-[120px]">{currentLocation}</p>
            </div>
          </button>
        </div>

        {/* 2. Amazon-Style Search Bar */}
        <div className="flex-1 max-w-3xl">
          <div className="flex items-center bg-white rounded border-2 border-[#171717] focus-within:ring-2 focus-within:ring-[#FFD43B] overflow-hidden">
            
            {/* Category Dropdown */}
            <div className="hidden sm:block relative bg-[#E8E4D8]/80 border-r border-[#171717] text-[#171717]">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value as any)}
                className="appearance-none bg-transparent pl-3 pr-7 py-2.5 text-xs font-bold text-[#171717] cursor-pointer focus:outline-none"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === 'All' ? 'All Departments' : cat}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-[#171717]" />
            </div>

            {/* Search Input */}
            <input
              type="text"
              placeholder="Search cameras, laptops, mountain bikes, power tools, drones nearby..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (currentView !== 'marketplace') setCurrentView('marketplace');
              }}
              className="flex-1 px-3 py-2 text-xs font-semibold text-[#171717] placeholder:text-[#777777] bg-white focus:outline-none"
            />

            {/* Clear button if text */}
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="p-1 text-[#777777] hover:text-[#171717]"
              >
                <X className="w-4 h-4" />
              </button>
            )}

            {/* Magnifying Glass Search Button (Brutalist Yellow) */}
            <button 
              onClick={() => setCurrentView('marketplace')}
              className="bg-[#FFD43B] hover:bg-[#F5C82A] text-[#171717] px-4 py-2.5 flex items-center justify-center transition-colors border-l-2 border-[#171717]"
              title="Search"
            >
              <Search className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>
        </div>

        {/* 3. Action Buttons & Account Control */}
        <div className="flex items-center gap-1 sm:gap-3 shrink-0">
          
          {/* Dual Role Switcher Pill */}
          <div className="hidden xl:flex items-center bg-[#242424] p-1 rounded border border-[#333333]">
            <button
              onClick={() => switchRole('renter')}
              className={`px-2.5 py-1 text-[11px] font-bold rounded transition-all ${
                activeRole === 'renter'
                  ? 'bg-[#FFD43B] text-[#171717]'
                  : 'text-[#A3A3A3] hover:text-white'
              }`}
            >
              Renter
            </button>
            <button
              onClick={() => switchRole('lender')}
              className={`px-2.5 py-1 text-[11px] font-bold rounded transition-all ${
                activeRole === 'lender'
                  ? 'bg-[#FFD43B] text-[#171717]'
                  : 'text-[#A3A3A3] hover:text-white'
              }`}
            >
              Lender
            </button>
          </div>

          {/* List an item (if Lender) */}
          {activeRole === 'lender' ? (
            <button
              onClick={openListProductModal}
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 bg-[#FFD43B] text-[#171717] font-black text-xs uppercase tracking-wider border border-[#171717] hover:bg-[#F5C82A]"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>+ List Item</span>
            </button>
          ) : (
            <button
              onClick={() => switchRole('lender')}
              className="hidden lg:flex items-center gap-1 px-2.5 py-1.5 text-xs text-[#FFD43B] hover:underline font-bold"
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Earn Money</span>
            </button>
          )}

          {/* Returns & Bookings (Amazon Style) */}
          <button
            onClick={() => setCurrentView('orders')}
            className={`px-2.5 py-1.5 rounded border transition-all text-left relative ${
              currentView === 'orders' 
                ? 'border-[#FFD43B] bg-[#242424]' 
                : 'border-transparent hover:border-white/30 hover:bg-[#242424]'
            }`}
          >
            <div className="flex items-center gap-1 text-xs">
              <RotateCcw className="w-3.5 h-3.5 text-[#FFD43B]" />
              <div className="leading-tight">
                <p className="text-[10px] text-[#A3A3A3]">Returns &</p>
                <p className="font-bold text-white">Bookings</p>
              </div>
              {activeBookingsCount > 0 && (
                <span className="w-4 h-4 bg-[#FFD43B] text-[#171717] text-[10px] font-black rounded-full flex items-center justify-center ml-1">
                  {activeBookingsCount}
                </span>
              )}
            </div>
          </button>

          {/* User Account Dropdown */}
          <div className="relative">
            <button
              onClick={() => setAccountMenuOpen(!accountMenuOpen)}
              className="flex items-center gap-2 px-2.5 py-1.5 rounded border border-transparent hover:border-white/30 hover:bg-[#242424] transition-all text-left"
            >
              {user ? (
                <img 
                  src={user.avatar} 
                  alt={user.name} 
                  className="w-6 h-6 rounded-full object-cover border border-[#FFD43B]"
                />
              ) : (
                <User className="w-5 h-5 text-white" />
              )}
              <div className="hidden sm:block text-xs leading-tight">
                <p className="text-[10px] text-[#A3A3A3]">Hello, {user ? user.name.split(' ')[0] : 'Guest'}</p>
                <p className="font-bold text-white flex items-center gap-1">
                  <span>Account</span>
                  <ChevronDown className="w-3 h-3" />
                </p>
              </div>
            </button>

            {/* Dropdown Menu */}
            {accountMenuOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white text-[#171717] border-2 border-[#171717] brut-shadow-sm py-2 z-50">
                <div className="px-4 py-2 border-b border-[#E8E4D8]">
                  <p className="text-xs font-bold text-[#777777]">Signed in as</p>
                  <p className="text-sm font-black text-[#171717] truncate">{user?.name || 'Devika Krishnan'}</p>
                  <span className="inline-block mt-1 text-[10px] font-black uppercase bg-[#FFF8DB] px-1.5 py-0.5 border border-[#171717]">
                    {activeRole.toUpperCase()} MODE ACTIVE
                  </span>
                </div>

                <div className="py-1">
                  <button
                    onClick={() => {
                      setAccountMenuOpen(false);
                      openDashboardModal();
                    }}
                    className="w-full text-left px-4 py-2 text-xs font-bold hover:bg-[#FFD43B] transition-colors"
                  >
                    Unified Dashboard (Earnings & Stats)
                  </button>
                  <button
                    onClick={() => {
                      setAccountMenuOpen(false);
                      setCurrentView('orders');
                    }}
                    className="w-full text-left px-4 py-2 text-xs font-bold hover:bg-[#FFD43B] transition-colors"
                  >
                    Your Rentals & Returns
                  </button>
                  <button
                    onClick={() => {
                      setAccountMenuOpen(false);
                      switchRole();
                    }}
                    className="w-full text-left px-4 py-2 text-xs font-bold hover:bg-[#FFD43B] transition-colors"
                  >
                    Switch to {activeRole === 'renter' ? 'Lender Mode' : 'Renter Mode'}
                  </button>
                  <button
                    onClick={() => {
                      setAccountMenuOpen(false);
                      setCurrentView('landing');
                    }}
                    className="w-full text-left px-4 py-2 text-xs font-bold hover:bg-[#FFD43B] transition-colors"
                  >
                    View Marketing Landing Page
                  </button>
                </div>

                <div className="pt-1 border-t border-[#E8E4D8]">
                  <button
                    onClick={() => {
                      setAccountMenuOpen(false);
                      logout();
                    }}
                    className="w-full text-left px-4 py-2 text-xs font-black text-red-600 hover:bg-red-50"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Rental Cart (Amazon Style) */}
          <button
            onClick={() => setCartModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#FFD43B] text-[#171717] font-black text-xs border-2 border-white hover:bg-[#F5C82A] transition-all"
            title="View Rental Cart"
          >
            <div className="relative">
              <ShoppingBag className="w-4 h-4 stroke-[2.5]" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#171717] text-[#FFD43B] text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </div>
            <span className="hidden sm:inline font-display">Bag ({cartCount})</span>
          </button>

        </div>

      </div>

      {/* SUB-HEADER RIBBON (Amazon-Style Navigation Links) */}
      <div className="bg-[#242424] border-t border-[#333333] px-3 sm:px-5 py-1.5 overflow-x-auto scrollbar-none">
        <div className="max-w-[1500px] mx-auto flex items-center gap-4 text-xs font-bold whitespace-nowrap">
          
          {/* All Departments Toggle */}
          <button
            onClick={() => {
              setSelectedCategory('All');
              setCurrentView('marketplace');
            }}
            className="flex items-center gap-1.5 text-white hover:text-[#FFD43B] py-1 px-2 rounded hover:bg-white/10"
          >
            <Menu className="w-4 h-4" />
            <span>All Categories</span>
          </button>

          <button
            onClick={() => {
              setSelectedCategory('Electronics');
              setCurrentView('marketplace');
            }}
            className="text-[#E8E4D8] hover:text-[#FFD43B] hover:underline"
          >
            Electronics & Laptops
          </button>

          <button
            onClick={() => {
              setSelectedCategory('Photography');
              setCurrentView('marketplace');
            }}
            className="text-[#E8E4D8] hover:text-[#FFD43B] hover:underline"
          >
            Cameras & Cinema
          </button>

          <button
            onClick={() => {
              setSelectedCategory('Tools & Equipment');
              setCurrentView('marketplace');
            }}
            className="text-[#E8E4D8] hover:text-[#FFD43B] hover:underline"
          >
            Power Tools
          </button>

          <button
            onClick={() => {
              setSelectedCategory('Vehicles');
              setCurrentView('marketplace');
            }}
            className="text-[#E8E4D8] hover:text-[#FFD43B] hover:underline"
          >
            Bikes & Mobility
          </button>

          <button
            onClick={() => {
              setSelectedCategory('Sports & Fitness');
              setCurrentView('marketplace');
            }}
            className="text-[#E8E4D8] hover:text-[#FFD43B] hover:underline"
          >
            Camping & Sports
          </button>

          <span className="text-[#444444]">|</span>

          {/* Quick Action: Back to Marketing Landing Page */}
          <button
            onClick={() => setCurrentView('landing')}
            className="flex items-center gap-1.5 text-[#FFD43B] hover:text-white font-extrabold ml-auto py-0.5 px-2 bg-[#171717] border border-[#FFD43B]/40"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Marketing Page</span>
          </button>

        </div>
      </div>

    </header>
  );
};
