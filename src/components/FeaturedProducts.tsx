import React, { useState } from 'react';
import { 
  Star, 
  MapPin, 
  ShieldCheck, 
  Heart, 
  ArrowUpRight, 
  SlidersHorizontal, 
  Search, 
  Sparkles,
  Calendar
} from 'lucide-react';
import { FEATURED_PRODUCTS } from '../data/mockData';
import { useStore } from '../store/useStore';
import { ProductCategory, Product } from '../types';

export const FeaturedProducts: React.FC = () => {
  const { 
    products, 
    setSelectedProduct, 
    favourites, 
    toggleFavourite,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy
  } = useStore();

  const [conditionFilter, setConditionFilter] = useState<string>('All');

  // Filter products based on search, category, and condition
  const filteredProducts = products.filter((item) => {
    const matchesSearch = 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesCondition = conditionFilter === 'All' || item.condition === conditionFilter;

    return matchesSearch && matchesCategory && matchesCondition;
  }).sort((a, b) => {
    if (sortBy === 'price-asc') return a.dailyPrice - b.dailyPrice;
    if (sortBy === 'price-desc') return b.dailyPrice - a.dailyPrice;
    if (sortBy === 'newest') return b.lenderReviewCount - a.lenderReviewCount;
    return b.lenderRating - a.lenderRating;
  });

  const categoriesList: (ProductCategory | 'All')[] = [
    'All',
    'Electronics',
    'Photography',
    'Vehicles',
    'Tools & Equipment'
  ];

  return (
    <section id="explore" className="py-20 lg:py-28 bg-[#FFF8DB]/40 border-b-2 border-[#171717]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#171717] text-[#FFD43B] text-[10px] font-black uppercase tracking-widest mb-3">
              <Sparkles className="w-3 h-3 text-[#FFD43B]" />
              <span>HANDPICKED VERIFIED GEAR</span>
            </div>
            <h2 className="editorial-title text-4xl sm:text-5xl md:text-6xl font-black text-[#171717] tracking-tight">
              Find your next rental.
            </h2>
          </div>

          <p className="text-sm font-semibold text-[#777777] max-w-md">
            Every product is backed by identity-verified lenders, real photographic condition logs, 
            and escrow security deposits. Book in seconds.
          </p>
        </div>

        {/* Discovery Filter Controls Toolbar */}
        <div className="bg-white border-2 border-[#171717] brut-shadow p-4 mb-10">
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
            
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#777777]" />
              <input
                type="text"
                placeholder="Search MacBook, Canon, PS5, drills, bikes, city..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-[#FFFDF5] border border-[#171717] text-xs font-semibold text-[#171717] placeholder:text-[#777777] focus:outline-none focus:ring-2 focus:ring-[#FFD43B]"
              />
            </div>

            {/* Quick Category Buttons */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
              {categoriesList.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-2 text-xs font-bold whitespace-nowrap border transition-all ${
                    selectedCategory === cat
                      ? 'bg-[#171717] text-[#FFD43B] border-[#171717] shadow-sm'
                      : 'bg-white text-[#171717] border-[#E8E4D8] hover:border-[#171717]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#777777] whitespace-nowrap">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-3 py-2 bg-[#FFFDF5] border border-[#171717] text-xs font-bold text-[#171717] focus:outline-none"
              >
                <option value="popular">Top Rated</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="newest">Most Rented</option>
              </select>
            </div>

          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => {
            const isFavourited = favourites.includes(product.id);

            return (
              <div
                key={product.id}
                className="group bg-white border-2 border-[#171717] brut-shadow hover:brut-shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
              >
                {/* Top Media Showcase */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#171717] border-b-2 border-[#171717]">
                  <img
                    src={product.images[0]}
                    alt={product.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  
                  {/* Floating Badges */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    {product.badge && (
                      <span className="px-2.5 py-0.5 bg-[#FFD43B] text-[#171717] font-black text-[10px] uppercase border border-[#171717] brut-shadow-sm">
                        {product.badge}
                      </span>
                    )}
                    <span className="px-2 py-0.5 bg-[#171717] text-white font-bold text-[10px] uppercase border border-[#171717]">
                      {product.condition}
                    </span>
                  </div>

                  {/* Favourite Heart Action */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavourite(product.id);
                    }}
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 border border-[#171717] flex items-center justify-center hover:bg-[#FFD43B] transition-colors"
                  >
                    <Heart 
                      className={`w-4 h-4 ${
                        isFavourited ? 'fill-red-500 text-red-500' : 'text-[#171717]'
                      }`} 
                    />
                  </button>

                  {/* Availability Pill */}
                  <div className="absolute bottom-3 left-3 bg-[#171717]/85 backdrop-blur-sm text-white px-2.5 py-1 text-[10px] font-bold border border-[#171717] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    <span>Available Today</span>
                  </div>
                </div>

                {/* Middle Info Details */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Location & Category */}
                    <div className="flex items-center justify-between text-xs font-semibold text-[#777777] mb-2">
                      <span className="flex items-center gap-1 text-[#171717]">
                        <MapPin className="w-3.5 h-3.5 text-[#171717]" />
                        {product.location}
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#777777]">
                        {product.category}
                      </span>
                    </div>

                    {/* Product Name */}
                    <h3 className="font-display font-extrabold text-lg text-[#171717] leading-tight mb-2 group-hover:text-[#171717]">
                      {product.title}
                    </h3>

                    {/* Tagline / Brief spec */}
                    <p className="text-xs text-[#777777] line-clamp-2 leading-relaxed mb-4">
                      {product.tagline}
                    </p>
                  </div>

                  {/* Lender Profile Strip */}
                  <div className="pt-3 border-t border-[#E8E4D8] flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <img
                        src={product.lenderAvatar}
                        alt={product.lenderName}
                        className="w-6 h-6 rounded-full object-cover border border-[#171717]"
                      />
                      <span className="text-xs font-bold text-[#171717]">
                        {product.lenderName}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 text-xs font-extrabold text-[#171717] bg-[#FFF8DB] px-2 py-0.5 border border-[#E8E4D8]">
                      <Star className="w-3 h-3 fill-[#171717] text-[#171717]" />
                      <span>{product.lenderRating}</span>
                      <span className="text-[#777777] font-medium">({product.lenderReviewCount})</span>
                    </div>
                  </div>

                  {/* Bottom: Price and View Details Action */}
                  <div className="pt-3 border-t-2 border-[#171717] flex items-center justify-between">
                    <div>
                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-black font-display text-[#171717]">
                          ₹{product.dailyPrice}
                        </span>
                        <span className="text-xs font-bold text-[#777777]">/day</span>
                      </div>
                      <p className="text-[10px] font-semibold text-[#777777]">
                        Deposit: ₹{product.securityDeposit} (Refundable)
                      </p>
                    </div>

                    <button
                      onClick={() => setSelectedProduct(product)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#FFD43B] hover:bg-[#F5C82A] text-[#171717] font-extrabold text-xs uppercase tracking-wider border-2 border-[#171717] brut-shadow-sm transition-all hover:-translate-y-0.5"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5 stroke-[3]" />
                    </button>
                  </div>

                </div>

              </div>
            );
          })}
        </div>

        {/* Empty state fallback */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-16 bg-white border-2 border-[#171717] p-8">
            <h3 className="text-xl font-black text-[#171717] mb-2">No matching products found</h3>
            <p className="text-sm text-[#777777] mb-6">
              Try adjusting your search terms or select "All" categories.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setConditionFilter('All');
              }}
              className="px-5 py-2.5 bg-[#FFD43B] text-[#171717] font-bold text-xs uppercase border-2 border-[#171717] brut-shadow-sm"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
