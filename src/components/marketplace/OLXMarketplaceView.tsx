import React, { useState } from 'react';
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
  Check
} from 'lucide-react';
import { useStore } from '../../store/useStore';
import { ProductCategory, Product } from '../../types';

export const OLXMarketplaceView: React.FC = () => {
  const { 
    products, 
    searchQuery, 
    setSearchQuery, 
    selectedCategory, 
    setSelectedCategory, 
    currentLocation, 
    setLocationModalOpen, 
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
  const [filterChip, setFilterChip] = useState<'all' | 'near' | 'budget' | 'instant'>('all');

  // Categories corresponding to the 2-row icon grid seen in OLX screenshot
  const categoryTiles = [
    {
      id: 'Electronics' as ProductCategory,
      label: 'Laptops & Tech',
      icon: '💻',
      color: 'bg-blue-50 border-blue-200',
      image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=160&q=80'
    },
    {
      id: 'Photography' as ProductCategory,
      label: 'Cameras & Film',
      icon: '📷',
      color: 'bg-amber-50 border-amber-200',
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=160&q=80'
    },
    {
      id: 'Vehicles' as ProductCategory,
      label: 'Bikes & Scooters',
      icon: '🏍️',
      color: 'bg-emerald-50 border-emerald-200',
      image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=160&q=80'
    },
    {
      id: 'Tools & Equipment' as ProductCategory,
      label: 'Power Tools',
      icon: '🔧',
      color: 'bg-orange-50 border-orange-200',
      image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=160&q=80'
    },
    {
      id: 'Electronics' as ProductCategory,
      label: 'Gaming & PS5',
      icon: '🎮',
      color: 'bg-indigo-50 border-indigo-200',
      image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=160&q=80'
    },
    {
      id: 'Sports & Fitness' as ProductCategory,
      label: 'Camping & Tents',
      icon: '🏕️',
      color: 'bg-teal-50 border-teal-200',
      image: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=160&q=80'
    },
    // Row 2
    {
      id: 'Electronics' as ProductCategory,
      label: 'iPads & Mobiles',
      icon: '📱',
      color: 'bg-purple-50 border-purple-200',
      image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=160&q=80'
    },
    {
      id: 'Home Appliances' as ProductCategory,
      label: 'Home & Vacuums',
      icon: '🏠',
      color: 'bg-rose-50 border-rose-200',
      image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=160&q=80'
    },
    {
      id: 'Events & Equipment' as ProductCategory,
      label: 'Sound & Parties',
      icon: '🔊',
      color: 'bg-cyan-50 border-cyan-200',
      image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=160&q=80'
    },
    {
      id: 'Photography' as ProductCategory,
      label: 'Drones & Aerial',
      icon: '🚁',
      color: 'bg-sky-50 border-sky-200',
      image: 'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&w=160&q=80'
    },
    {
      id: 'Fashion & Lifestyle' as ProductCategory,
      label: 'Luxury Fashion',
      icon: '👔',
      color: 'bg-yellow-50 border-yellow-200',
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=160&q=80'
    },
    {
      id: 'Vehicles' as ProductCategory,
      label: 'Cars & Rentals',
      icon: '🚗',
      color: 'bg-lime-50 border-lime-200',
      image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=160&q=80'
    }
  ];

  // Filter listings based on category, search, and chips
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
    <div className="min-h-screen bg-[#FFFDF5] text-[#171717] pb-24">
      
      {/* 1. TOP HEADER (Matching the top bar of the OLX screenshot) */}
      <div className="sticky top-0 z-40 bg-white border-b-2 border-[#171717] shadow-sm">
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

          {/* Right: Location Pill + Heart Wishlist + Role Switcher */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Location selector (OLX style India / City dropdown) */}
            <button
              onClick={() => setLocationModalOpen(true)}
              className="flex items-center gap-1 px-2.5 py-1 rounded bg-[#FFF8DB] border border-[#171717] text-xs font-bold text-[#171717] hover:bg-[#FFD43B] transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-[#171717]" />
              <span className="truncate max-w-[100px] sm:max-w-[140px]">{currentLocation.split(' ')[0]}</span>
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

            {/* Returns & Bookings */}
            <button
              onClick={() => setCurrentView('orders')}
              className="hidden sm:flex items-center gap-1 px-2.5 py-1 text-xs font-bold border border-[#171717] bg-white hover:bg-[#FFF8DB] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#171717]" />
              <span>Bookings ({bookings.length})</span>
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

      <div className="max-w-6xl mx-auto px-4 pt-5">
        
        {/* 3. TWO-ROW ICONIC CATEGORY GRID (EXACTLY LIKE THE OLX SCREENSHOT) */}
        <div className="mb-8">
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
                  onClick={() => setSelectedCategory(tile.id)}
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

                  {/* Clean text label below tile (matching the OLX layout) */}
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

        {/* 4. FILTER CHIPS BAR */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 scrollbar-none">
          <button
            onClick={() => setFilterChip('all')}
            className={`px-3 py-1.5 text-xs font-bold rounded-full border transition-all whitespace-nowrap ${
              filterChip === 'all'
                ? 'bg-[#171717] text-[#FFD43B] border-[#171717]'
                : 'bg-white text-[#171717] border-[#E8E4D8] hover:border-[#171717]'
            }`}
          >
            All Items ({filteredProducts.length})
          </button>

          <button
            onClick={() => setFilterChip('near')}
            className={`px-3 py-1.5 text-xs font-bold rounded-full border transition-all whitespace-nowrap flex items-center gap-1 ${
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
            className={`px-3 py-1.5 text-xs font-bold rounded-full border transition-all whitespace-nowrap ${
              filterChip === 'budget'
                ? 'bg-[#171717] text-[#FFD43B] border-[#171717]'
                : 'bg-white text-[#171717] border-[#E8E4D8] hover:border-[#171717]'
            }`}
          >
            Under ₹300/day
          </button>

          <button
            onClick={() => setFilterChip('instant')}
            className={`px-3 py-1.5 text-xs font-bold rounded-full border transition-all whitespace-nowrap flex items-center gap-1 ${
              filterChip === 'instant'
                ? 'bg-[#171717] text-[#FFD43B] border-[#171717]'
                : 'bg-white text-[#171717] border-[#E8E4D8] hover:border-[#171717]'
            }`}
          >
            <Zap className="w-3 h-3 fill-[#171717]" />
            <span>Instant Dispatch</span>
          </button>
        </div>

        {/* 5. "✦ RECOMMENDED FOR YOU" SECTION (Matching the exact card layout in user's image) */}
        <div>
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

          {filteredProducts.length === 0 ? (
            <div className="bg-white border-2 border-[#171717] p-8 text-center brut-shadow">
              <h4 className="font-display font-bold text-base text-[#171717] mb-1">
                No rental products found matching your filter
              </h4>
              <p className="text-xs text-[#777777] mb-4">
                Try resetting your search query or selecting a different category.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                  setFilterChip('all');
                }}
                className="px-4 py-2 bg-[#FFD43B] text-[#171717] font-black text-xs uppercase border border-[#171717]"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            /* OLX Style 2-Column Mobile, 3-4 Column Desktop Grid */
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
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

                      {/* Top-left Badge (Matching the ELITE badge in the screenshot) */}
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

                      {/* Top-right Heart Wishlist Button (Matching the heart in the screenshot) */}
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
                    </div>

                    {/* Card Content (Matching the OLX layout: Price, Title, Location, Date) */}
                    <div className="p-3 flex-1 flex flex-col justify-between">
                      <div>
                        {/* Bold Price */}
                        <div className="flex items-baseline gap-1 mb-1">
                          <span className="font-display font-black text-base sm:text-lg text-[#171717]">
                            ₹ {item.dailyPrice.toLocaleString('en-IN')}
                          </span>
                          <span className="text-[10px] font-bold text-[#777777]">/day</span>
                        </div>

                        {/* Title (Matching the single/two line truncate in screenshot) */}
                        <h4 className="font-bold text-xs sm:text-sm text-[#171717] leading-snug truncate mb-1 group-hover:underline">
                          {item.title}
                        </h4>

                        {/* Tagline / Subtitle */}
                        <p className="text-[11px] text-[#777777] line-clamp-1 mb-2">
                          {item.tagline}
                        </p>
                      </div>

                      {/* Location & Time (Matching bottom strip in screenshot) */}
                      <div className="pt-2 border-t border-[#E8E4D8] flex items-center justify-between text-[10px] font-semibold text-[#777777]">
                        <span className="truncate max-w-[100px]">{item.city}</span>
                        <span>Today</span>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          )}
        </div>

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
                    setDrawerOpen(false);
                  }}
                  className="w-full text-left py-2 px-3 hover:bg-[#FFD43B] border border-transparent hover:border-[#171717]"
                >
                  Marketplace Home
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
