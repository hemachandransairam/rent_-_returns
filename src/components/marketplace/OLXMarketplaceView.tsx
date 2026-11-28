import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  Search, 
  MapPin, 
  Heart, 
  Plus, 
  ChevronDown, 
  ArrowLeft, 
  Sparkles, 
  Star, 
  Zap, 
  Clock, 
  ShoppingBag, 
  RotateCcw, 
  User,
  SlidersHorizontal,
  X,
  Check,
  TrendingUp,
  Map,
  Package,
  HelpCircle,
  MessageSquare,
  Percent,
  Timer,
  Repeat
} from 'lucide-react';
import { useStore } from '../../store/useStore';
import { ProductCategory, Product } from '../../types';

// Exciting Interactive Sub-Modules
import { MarketplaceMapRadar } from './MarketplaceMapRadar';
import { MarketplaceBundles } from './MarketplaceBundles';
import { MarketplaceBountyBoard } from './MarketplaceBountyBoard';
import { MarketplaceChatDrawer } from './MarketplaceChatDrawer';

export const OLXMarketplaceView: React.FC = () => {
  const { 
    products, 
    searchQuery, 
    setSearchQuery, 
    selectedCategory, 
    setSelectedCategory, 
    currentLocation, 
    setLocationModalOpen, 
    selectedProduct,
    setSelectedProduct, 
    openListProductModal, 
    favourites, 
    toggleFavourite, 
    bookings, 
    setCurrentView,
    activeRole,
    switchRole,
    user,
    logout
  } = useStore();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [filterChip, setFilterChip] = useState<'all' | 'near' | 'budget' | 'instant'>('all');
  
  // Interactive View Tabs: 'feed' | 'radar' | 'bundles' | 'bounty'
  const [activeTab, setActiveTab] = useState<'feed' | 'radar' | 'bundles' | 'bounty'>('feed');

  // Flash Weekend Drops Countdown Timer
  const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 28, seconds: 15 });
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 6, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Live neighborhood activity stream ticker
  const liveActivities = [
    '⚡ Vikram in Indiranagar just booked Apple MacBook Air M2 (2 mins ago)',
    '🎉 Priya in Bandra confirmed handover of Canon R6 cinema package',
    '🛵 Express courier picked up Trek Mountain Bike in Koramangala',
    '🔥 24 people currently browsing camping tents for weekend trips'
  ];
  const [activityIdx, setActivityIdx] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setActivityIdx(prev => (prev + 1) % liveActivities.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [liveActivities.length]);

  // Categories corresponding to the 2-row icon grid seen in OLX screenshot
  const categoryTiles = [
    {
      id: 'Electronics' as ProductCategory,
      label: 'Laptops & Tech',
      icon: '💻',
      image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=160&q=80'
    },
    {
      id: 'Photography' as ProductCategory,
      label: 'Cameras & Film',
      icon: '📷',
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=160&q=80'
    },
    {
      id: 'Vehicles' as ProductCategory,
      label: 'Bikes & Scooters',
      icon: '🏍️',
      image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=160&q=80'
    },
    {
      id: 'Tools & Equipment' as ProductCategory,
      label: 'Power Tools',
      icon: '🔧',
      image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=160&q=80'
    },
    {
      id: 'Electronics' as ProductCategory,
      label: 'Gaming & PS5',
      icon: '🎮',
      image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=160&q=80'
    },
    {
      id: 'Sports & Fitness' as ProductCategory,
      label: 'Camping & Tents',
      icon: '🏕️',
      image: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=160&q=80'
    },
    // Row 2
    {
      id: 'Electronics' as ProductCategory,
      label: 'iPads & Mobiles',
      icon: '📱',
      image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=160&q=80'
    },
    {
      id: 'Home Appliances' as ProductCategory,
      label: 'Home & Vacuums',
      icon: '🏠',
      image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=160&q=80'
    },
    {
      id: 'Events & Equipment' as ProductCategory,
      label: 'Sound & Parties',
      icon: '🔊',
      image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=160&q=80'
    },
    {
      id: 'Photography' as ProductCategory,
      label: 'Drones & Aerial',
      icon: '🚁',
      image: 'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&w=160&q=80'
    },
    {
      id: 'Fashion & Lifestyle' as ProductCategory,
      label: 'Luxury Fashion',
      icon: '👔',
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=160&q=80'
    },
    {
      id: 'Vehicles' as ProductCategory,
      label: 'Cars & Rentals',
      icon: '🚗',
      image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=160&q=80'
    }
  ];

  // Filter listings
  const filteredProducts = products.filter((p) => {
    const matchesSearch = 
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;

    let matchesChip = true;
    if (filterChip === 'budget') matchesChip = p.dailyPrice <= 300;
    if (filterChip === 'instant') matchesChip = Boolean(p.instantBook);
    if (filterChip === 'near') matchesChip = p.location.toLowerCase().includes('bengaluru') || p.location.toLowerCase().includes('mumbai');

    return matchesSearch && matchesCategory && matchesChip;
  });

  return (
    <div className="min-h-screen bg-[#FFFDF5] text-[#171717] pb-28">
      
      {/* 1. TOP HEADER (Matching the top bar of the OLX screenshot) */}
      <div className="sticky top-0 z-40 bg-white border-b-2 border-[#171717] shadow-sm">
        
        {/* Live Neighborhood Activity Marquee */}
        <div className="bg-[#171717] text-[#FFD43B] px-4 py-1 text-[11px] font-bold flex items-center justify-between overflow-hidden">
          <div className="flex items-center gap-2 truncate">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FFD43B] animate-ping"></span>
            <span className="truncate">{liveActivities[activityIdx]}</span>
          </div>
          <span className="hidden sm:inline text-white text-[10px] uppercase tracking-wider font-extrabold shrink-0">
            P2P Trust Verified
          </span>
        </div>

        <div className="max-w-6xl mx-auto px-4 py-2.5 flex items-center justify-between gap-3">
          
          {/* Left: Hamburger menu + Brand Logo */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setDrawerOpen(true)}
              className="p-1.5 hover:bg-[#FFF8DB] rounded border border-transparent hover:border-[#171717] transition-all"
              title="Open Navigation Drawer"
            >
              <Menu className="w-5 h-5 text-[#171717]" />
            </button>

            <button 
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
                setActiveTab('feed');
              }}
              className="flex items-center gap-2 text-left"
            >
              <div className="w-8 h-8 bg-[#FFD43B] border-2 border-[#171717] flex items-center justify-center font-black text-base text-[#171717] brut-shadow-sm">
                R
              </div>
              <div className="flex flex-col">
                <span className="font-display font-black text-base tracking-tight text-[#171717] leading-none">
                  RENT &amp; RETURNS
                </span>
                <span className="text-[9px] uppercase font-bold tracking-widest text-[#777777]">
                  P2P Marketplace
                </span>
              </div>
            </button>
          </div>

          {/* Right: Location Pill + Heart Wishlist + Bookings + Role */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Location selector (OLX style India / City dropdown) */}
            <button
              onClick={() => setLocationModalOpen(true)}
              className="flex items-center gap-1 px-2.5 py-1 rounded bg-[#FFF8DB] border border-[#171717] text-xs font-bold text-[#171717] hover:bg-[#FFD43B] transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-[#171717]" />
              <span className="truncate max-w-[90px] sm:max-w-[130px]">{currentLocation.split(' ')[0]}</span>
              <ChevronDown className="w-3 h-3 text-[#171717]" />
            </button>

            {/* Heart Wishlist Icon */}
            <button 
              onClick={() => alert(`Saved Favourites: ${favourites.length} items in your wishlist.`)}
              className="relative p-1.5 hover:bg-[#FFF8DB] rounded border border-transparent hover:border-[#171717] transition-colors"
              title="Saved Items"
            >
              <Heart className="w-5 h-5 text-[#171717]" />
              {favourites.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#FFD43B] border border-[#171717] text-[#171717] text-[9px] font-black rounded-full flex items-center justify-center">
                  {favourites.length}
                </span>
              )}
            </button>

            {/* Bookings & Returns */}
            <button
              onClick={() => setCurrentView('orders')}
              className="hidden sm:flex items-center gap-1 px-2.5 py-1 text-xs font-bold border border-[#171717] bg-white hover:bg-[#FFF8DB] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#171717]" />
              <span>Bookings ({bookings.length})</span>
            </button>

            {/* Prominent Switch to Lender Mode Button */}
            <button
              onClick={() => switchRole('lender')}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 bg-[#FFD43B] hover:bg-[#F5C82A] text-[#171717] font-black text-xs uppercase tracking-wider border-2 border-[#171717] brut-shadow-sm transition-all"
              title="Open Owner & Lender Studio"
            >
              <Repeat className="w-3 h-3 stroke-[3]" />
              <span><span className="hidden sm:inline">Switch to </span>Lender Hub</span>
            </button>

            {/* Return to Public Marketing Landing Page */}
            <button
              onClick={() => setCurrentView('landing')}
              className="text-xs font-bold text-[#777777] hover:text-[#171717] hover:underline hidden md:inline ml-1"
            >
              Marketing Page
            </button>

          </div>

        </div>

        {/* 2. MAIN SEARCH INPUT (Matching the wide search bar in the OLX screenshot) */}
        <div className="max-w-6xl mx-auto px-4 pb-3">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 absolute left-3.5 text-[#777777] pointer-events-none" />
            <input
              type="text"
              placeholder='Search "MacBook M2", "Cameras", "Mountain Bikes", "Drills"...'
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-9 py-2.5 bg-white border-2 border-[#171717] text-xs font-semibold text-[#171717] placeholder:text-[#777777] focus:outline-none focus:ring-2 focus:ring-[#FFD43B] brut-shadow-sm rounded"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 text-[#777777] hover:text-[#171717]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

      </div>

      <div className="max-w-6xl mx-auto px-4 pt-4">
        
        {/* FLASH WEEKEND RENTAL DROPS BANNER (Countdown Timer) */}
        <div className="bg-[#171717] text-white p-3 sm:p-4 border-2 border-[#171717] brut-shadow mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#FFD43B] text-[#171717] flex items-center justify-center font-black text-lg shrink-0">
              ⚡
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black uppercase text-[#FFD43B] tracking-wider">
                  Weekend Flash Drop
                </span>
                <span className="bg-[#FFF8DB] text-[#171717] text-[10px] font-black px-1.5 py-0.2">
                  Up to 40% OFF
                </span>
              </div>
              <p className="text-xs text-[#A3A3A3] font-medium">
                Cinema cameras, PS5 bundles &amp; power tools for weekend projects. Zero deposit with verified ID.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto bg-[#242424] px-3 py-1.5 border border-[#444444] rounded">
            <Timer className="w-4 h-4 text-[#FFD43B]" />
            <span className="text-xs font-mono font-black text-[#FFD43B]">
              {String(timeLeft.hours).padStart(2, '0')}h : {String(timeLeft.minutes).padStart(2, '0')}m : {String(timeLeft.seconds).padStart(2, '0')}s
            </span>
          </div>
        </div>

        {/* 3. TWO-ROW ICONIC CATEGORY GRID (EXACTLY LIKE THE OLX SCREENSHOT) */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-black text-sm uppercase tracking-wider text-[#171717]">
              Browse Rental Categories
            </h2>
            {selectedCategory !== 'All' && (
              <button
                onClick={() => setSelectedCategory('All')}
                className="text-xs font-bold text-[#777777] hover:text-[#171717] underline"
              >
                Show All
              </button>
            )}
          </div>

          {/* 2-Row Grid matching the screenshot */}
          <div className="grid grid-cols-4 sm:grid-cols-6 gap-2.5 sm:gap-3.5">
            {categoryTiles.map((tile, idx) => {
              const isSelected = selectedCategory === tile.id;

              return (
                <div
                  key={idx}
                  onClick={() => {
                    setSelectedCategory(tile.id);
                    setActiveTab('feed');
                  }}
                  className="group cursor-pointer flex flex-col items-center text-center"
                >
                  {/* Square category image tile */}
                  <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl border-2 flex items-center justify-center overflow-hidden transition-all duration-200 group-hover:-translate-y-1 ${
                    isSelected 
                      ? 'border-[#171717] bg-[#FFD43B] brut-shadow-sm ring-2 ring-[#171717]' 
                      : 'border-[#171717] bg-white group-hover:border-[#171717] group-hover:shadow-sm'
                  }`}>
                    <img 
                      src={tile.image} 
                      alt={tile.label} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>

                  {/* Clean text label below tile */}
                  <span className={`text-[11px] sm:text-xs font-bold mt-1.5 leading-tight truncate max-w-[85px] sm:max-w-[100px] ${
                    isSelected ? 'text-[#171717] font-black underline' : 'text-[#171717]'
                  }`}>
                    {tile.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4. EXCITING VIEW MODE TOGGLE (Feed vs Radar Map vs Bundles vs Wanted Board) */}
        <div className="bg-white border-2 border-[#171717] p-1.5 brut-shadow-sm mb-6 flex flex-wrap items-center justify-between gap-2">
          
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => setActiveTab('feed')}
              className={`px-3 py-1.5 text-xs font-black uppercase tracking-wider rounded transition-all ${
                activeTab === 'feed'
                  ? 'bg-[#171717] text-[#FFD43B]'
                  : 'text-[#171717] hover:bg-[#FFF8DB]'
              }`}
            >
              ⊞ Listings Grid
            </button>

            <button
              onClick={() => setActiveTab('radar')}
              className={`px-3 py-1.5 text-xs font-black uppercase tracking-wider rounded transition-all flex items-center gap-1.5 ${
                activeTab === 'radar'
                  ? 'bg-[#171717] text-[#FFD43B]'
                  : 'text-[#171717] hover:bg-[#FFF8DB]'
              }`}
            >
              <Map className="w-3.5 h-3.5" />
              <span>🗺️ Radar Map</span>
            </button>

            <button
              onClick={() => setActiveTab('bundles')}
              className={`px-3 py-1.5 text-xs font-black uppercase tracking-wider rounded transition-all flex items-center gap-1.5 ${
                activeTab === 'bundles'
                  ? 'bg-[#171717] text-[#FFD43B]'
                  : 'text-[#171717] hover:bg-[#FFF8DB]'
              }`}
            >
              <Package className="w-3.5 h-3.5" />
              <span>📦 Bundles (-33%)</span>
            </button>

            <button
              onClick={() => setActiveTab('bounty')}
              className={`px-3 py-1.5 text-xs font-black uppercase tracking-wider rounded transition-all flex items-center gap-1.5 ${
                activeTab === 'bounty'
                  ? 'bg-[#171717] text-[#FFD43B]'
                  : 'text-[#171717] hover:bg-[#FFF8DB]'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>🎯 Wanted Board</span>
            </button>
          </div>

          {/* Buy vs Rent Value Pill */}
          <div className="hidden lg:flex items-center gap-1.5 text-xs font-bold text-[#171717] bg-[#FFF8DB] px-2.5 py-1 border border-[#171717]">
            <Percent className="w-3.5 h-3.5 text-emerald-700" />
            <span>Avg Renter Saves <strong>94%</strong> vs Buying New</span>
          </div>

        </div>

        {/* 5. VIEW TAB CONTENT */}
        
        {/* TAB 1: Radar Map */}
        {activeTab === 'radar' && <MarketplaceMapRadar />}

        {/* TAB 2: Curated Bundles */}
        {activeTab === 'bundles' && <MarketplaceBundles />}

        {/* TAB 3: Wanted Bounty Board */}
        {activeTab === 'bounty' && <MarketplaceBountyBoard />}

        {/* TAB 4: Main Listings Feed (OLX Layout from Screenshot) */}
        {activeTab === 'feed' && (
          <div>
            
            {/* Filter Chips Bar */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-4 scrollbar-none">
              <button
                onClick={() => setFilterChip('all')}
                className={`px-3 py-1 text-xs font-bold rounded-full border transition-all whitespace-nowrap ${
                  filterChip === 'all'
                    ? 'bg-[#171717] text-[#FFD43B] border-[#171717]'
                    : 'bg-white text-[#171717] border-[#E8E4D8] hover:border-[#171717]'
                }`}
              >
                All Items ({filteredProducts.length})
              </button>

              <button
                onClick={() => setFilterChip('near')}
                className={`px-3 py-1 text-xs font-bold rounded-full border transition-all whitespace-nowrap flex items-center gap-1 ${
                  filterChip === 'near'
                    ? 'bg-[#171717] text-[#FFD43B] border-[#171717]'
                    : 'bg-white text-[#171717] border-[#E8E4D8] hover:border-[#171717]'
                }`}
              >
                <MapPin className="w-3 h-3" />
                <span>Near Me (&lt;5 km)</span>
              </button>

              <button
                onClick={() => setFilterChip('budget')}
                className={`px-3 py-1 text-xs font-bold rounded-full border transition-all whitespace-nowrap ${
                  filterChip === 'budget'
                    ? 'bg-[#171717] text-[#FFD43B] border-[#171717]'
                    : 'bg-white text-[#171717] border-[#E8E4D8] hover:border-[#171717]'
                }`}
              >
                Under ₹300/day
              </button>

              <button
                onClick={() => setFilterChip('instant')}
                className={`px-3 py-1 text-xs font-bold rounded-full border transition-all whitespace-nowrap flex items-center gap-1 ${
                  filterChip === 'instant'
                    ? 'bg-[#171717] text-[#FFD43B] border-[#171717]'
                    : 'bg-white text-[#171717] border-[#E8E4D8] hover:border-[#171717]'
                }`}
              >
                <Zap className="w-3 h-3 fill-[#171717]" />
                <span>Instant Dispatch</span>
              </button>
            </div>

            {/* "✦ RECOMMENDED FOR YOU" SECTION */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#FFD43B]" />
                <h3 className="font-display font-black text-lg text-[#171717]">
                  Recommended For You
                </h3>
              </div>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setFilterChip('all');
                }}
                className="text-xs font-bold text-[#171717] hover:underline"
              >
                View all
              </button>
            </div>

            {/* OLX Style 2-Column Mobile, 3-4 Column Desktop Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 mb-8">
              {filteredProducts.map((item) => {
                const isFavourited = favourites.includes(item.id);

                return (
                  <div
                    key={item.id}
                    onClick={() => setSelectedProduct(item)}
                    className="group cursor-pointer bg-white border-2 border-[#171717] rounded-lg overflow-hidden flex flex-col justify-between hover:border-[#171717] hover:shadow-[4px_4px_0px_#171717] transition-all"
                  >
                    {/* Product Photo */}
                    <div className="relative aspect-[4/3] bg-neutral-100 overflow-hidden border-b border-[#E8E4D8]">
                      <img
                        src={item.images[0]}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />

                      {/* Top-left Badge */}
                      <div className="absolute top-2 left-2">
                        {item.badge ? (
                          <span className="px-2 py-0.5 bg-[#FFD43B] text-[#171717] text-[9px] font-black uppercase border border-[#171717] shadow-sm">
                            👑 {item.badge}
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 bg-[#171717] text-white text-[9px] font-bold uppercase border border-[#171717]">
                            {item.condition}
                          </span>
                        )}
                      </div>

                      {/* Top-right Heart Wishlist Button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavourite(item.id);
                        }}
                        className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 border border-[#171717] flex items-center justify-center hover:bg-[#FFD43B] transition-colors"
                      >
                        <Heart 
                          className={`w-3.5 h-3.5 ${
                            isFavourited ? 'fill-red-500 text-red-500' : 'text-[#171717]'
                          }`} 
                        />
                      </button>

                      {/* Instant Dispatch icon badge */}
                      {item.instantBook && (
                        <div className="absolute bottom-2 left-2 bg-[#171717]/85 text-[#FFD43B] text-[8px] font-black uppercase px-1.5 py-0.5 border border-[#171717] flex items-center gap-1">
                          <Zap className="w-2.5 h-2.5 fill-[#FFD43B]" />
                          <span>Instant Handover</span>
                        </div>
                      )}
                    </div>

                    {/* Card Content (Matching OLX layout) */}
                    <div className="p-3 flex-1 flex flex-col justify-between">
                      <div>
                        {/* Bold Price */}
                        <div className="flex items-baseline gap-1 mb-1">
                          <span className="font-display font-black text-base sm:text-lg text-[#171717]">
                            ₹ {item.dailyPrice.toLocaleString('en-IN')}
                          </span>
                          <span className="text-[10px] font-bold text-[#777777]">/day</span>
                        </div>

                        {/* Title */}
                        <h4 className="font-bold text-xs sm:text-sm text-[#171717] leading-snug truncate mb-1 group-hover:underline">
                          {item.title}
                        </h4>

                        {/* Tagline / Subtitle */}
                        <p className="text-[11px] text-[#777777] line-clamp-1 mb-2">
                          {item.tagline}
                        </p>
                      </div>

                      {/* Location & Time */}
                      <div className="pt-2 border-t border-[#E8E4D8] flex items-center justify-between text-[10px] font-semibold text-[#777777]">
                        <span className="truncate max-w-[100px]">{item.city}</span>
                        <span>Today</span>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>

            {/* Quick Interactive Inquiry Banner */}
            <div className="bg-[#FFF8DB] border-2 border-[#171717] p-4 flex flex-col sm:flex-row items-center justify-between gap-3 brut-shadow-sm">
              <div className="flex items-center gap-2.5">
                <MessageSquare className="w-5 h-5 text-[#171717]" />
                <div>
                  <h4 className="font-display font-extrabold text-xs uppercase text-[#171717]">
                    Have questions for a verified lender?
                  </h4>
                  <p className="text-[11px] text-[#777777]">
                    Ask about camera lenses, charging cords, early pickup or weekend extensions.
                  </p>
                </div>
              </div>

              <button
                onClick={() => setChatOpen(true)}
                className="px-4 py-2 bg-[#171717] text-[#FFD43B] font-black text-xs uppercase border border-[#171717] hover:bg-neutral-800 shrink-0"
              >
                Open Lender Chat
              </button>
            </div>

          </div>
        )}

      </div>

      {/* 6. SIGNATURE FLOATING ACTION BUTTON (EXACTLY MATCHING "+ Post Ad" IN THE SCREENSHOT) */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
        <button
          onClick={openListProductModal}
          className="flex items-center gap-2 px-6 py-3.5 bg-[#FFD43B] hover:bg-[#F5C82A] text-[#171717] font-black text-xs uppercase tracking-wider rounded-full border-3 border-[#171717] shadow-[4px_4px_0px_#171717] hover:shadow-[6px_6px_0px_#171717] transition-all hover:-translate-y-0.5 active:translate-y-0.5"
        >
          <div className="w-5 h-5 rounded-full bg-[#171717] text-[#FFD43B] flex items-center justify-center font-black">
            <Plus className="w-3.5 h-3.5 stroke-[3]" />
          </div>
          <span className="font-display font-black">List Your Item (+ Post Ad)</span>
        </button>
      </div>

      {/* Quick Chat Drawer */}
      <MarketplaceChatDrawer isOpen={chatOpen} onClose={() => setChatOpen(false)} />

      {/* Slide-out Drawer for Menu */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div 
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          ></div>

          <div className="relative w-72 max-w-[80vw] bg-[#FFFDF5] border-r-3 border-[#171717] h-full p-5 flex flex-col justify-between z-10 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 border-b-2 border-[#171717] mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-[#FFD43B] border-2 border-[#171717] flex items-center justify-center font-black text-base text-[#171717]">
                    R
                  </div>
                  <span className="font-display font-black text-sm">Rent &amp; Returns</span>
                </div>
                <button onClick={() => setDrawerOpen(false)}>
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* User Strip */}
              <div className="p-3 bg-[#FFF8DB] border-2 border-[#171717] mb-4">
                <p className="text-[10px] font-bold text-[#777777]">Account</p>
                <p className="font-black text-xs text-[#171717]">{user?.name || 'Devika Krishnan'}</p>
                <button
                  onClick={() => {
                    switchRole();
                    setDrawerOpen(false);
                  }}
                  className="mt-2 text-[10px] font-black uppercase bg-[#171717] text-[#FFD43B] px-2 py-0.5 border border-[#171717]"
                >
                  Switch to {activeRole === 'renter' ? 'Lender Mode' : 'Renter Mode'}
                </button>
              </div>

              {/* Navigation links */}
              <div className="space-y-1 text-xs font-bold text-[#171717]">
                <button
                  onClick={() => {
                    setCurrentView('marketplace');
                    setActiveTab('feed');
                    setDrawerOpen(false);
                  }}
                  className="w-full text-left py-2 px-3 hover:bg-[#FFD43B] border border-transparent hover:border-[#171717]"
                >
                  Marketplace Home
                </button>
                <button
                  onClick={() => {
                    setActiveTab('radar');
                    setDrawerOpen(false);
                  }}
                  className="w-full text-left py-2 px-3 hover:bg-[#FFD43B] border border-transparent hover:border-[#171717]"
                >
                  🗺️ Neighborhood Radar Map
                </button>
                <button
                  onClick={() => {
                    setActiveTab('bundles');
                    setDrawerOpen(false);
                  }}
                  className="w-full text-left py-2 px-3 hover:bg-[#FFD43B] border border-transparent hover:border-[#171717]"
                >
                  📦 Curated Rental Bundles
                </button>
                <button
                  onClick={() => {
                    setActiveTab('bounty');
                    setDrawerOpen(false);
                  }}
                  className="w-full text-left py-2 px-3 hover:bg-[#FFD43B] border border-transparent hover:border-[#171717]"
                >
                  🎯 Wanted To Rent Board
                </button>
                <button
                  onClick={() => {
                    setCurrentView('orders');
                    setDrawerOpen(false);
                  }}
                  className="w-full text-left py-2 px-3 hover:bg-[#FFD43B] border border-transparent hover:border-[#171717]"
                >
                  My Rentals &amp; Returns
                </button>
                <button
                  onClick={() => {
                    openListProductModal();
                    setDrawerOpen(false);
                  }}
                  className="w-full text-left py-2 px-3 bg-[#FFD43B] font-black border border-[#171717] my-2"
                >
                  + Post Rental Ad
                </button>
                <button
                  onClick={() => {
                    setCurrentView('landing');
                    setDrawerOpen(false);
                  }}
                  className="w-full text-left py-2 px-3 hover:bg-[#FFD43B] border border-transparent hover:border-[#171717]"
                >
                  View Marketing Landing Page
                </button>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E8E4D8]">
              <button
                onClick={() => {
                  logout();
                  setDrawerOpen(false);
                }}
                className="w-full py-2 text-xs font-black text-red-600 hover:bg-red-50 border border-red-200"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
