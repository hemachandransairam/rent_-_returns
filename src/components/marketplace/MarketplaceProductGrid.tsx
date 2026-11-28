import React from 'react';
import { 
  Star, 
  MapPin, 
  ShieldCheck, 
  Heart, 
  ShoppingBag, 
  Zap, 
  ArrowUpRight, 
  Check, 
  Calendar,
  Clock
} from 'lucide-react';
import { useStore } from '../../store/useStore';
import { Product } from '../../types';

export const MarketplaceProductGrid: React.FC = () => {
  const { 
    products, 
    searchQuery, 
    selectedCategory, 
    selectedCity, 
    maxDailyPrice, 
    minRating, 
    conditionFilter, 
    instantBookOnly, 
    sortBy, 
    setSortBy,
    setSelectedProduct,
    addToCart,
    favourites,
    toggleFavourite
  } = useStore();

  // Filter products
  const filteredProducts = products.filter((p) => {
    const matchesSearch = 
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.location.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesCity = selectedCity === 'All' || p.city === selectedCity;
    const matchesPrice = p.dailyPrice <= maxDailyPrice;
    const matchesRating = minRating === 0 || p.lenderRating >= minRating;
    const matchesCondition = conditionFilter === 'All' || p.condition === conditionFilter;
    const matchesInstant = !instantBookOnly || p.instantBook;

    return matchesSearch && matchesCategory && matchesCity && matchesPrice && matchesRating && matchesCondition && matchesInstant;
  }).sort((a, b) => {
    if (sortBy === 'price-asc') return a.dailyPrice - b.dailyPrice;
    if (sortBy === 'price-desc') return b.dailyPrice - a.dailyPrice;
    if (sortBy === 'newest') return (b.rentedThisMonth || 0) - (a.rentedThisMonth || 0);
    return b.lenderRating - a.lenderRating;
  });

  return (
    <div className="flex-1 space-y-4">
      
      {/* Top Results Header & Sort Controls (Amazon Style) */}
      <div className="bg-white border-2 border-[#171717] brut-shadow-sm p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold text-[#777777]">
            Showing <strong className="text-[#171717]">{filteredProducts.length}</strong> rental products in {selectedCategory === 'All' ? 'All Departments' : selectedCategory}
          </span>
          {searchQuery && (
            <p className="text-xs font-black text-[#171717]">
              Results for <span className="bg-[#FFF8DB] px-1 border border-[#171717]">"{searchQuery}"</span>
            </p>
          )}
        </div>

        {/* Sort selector */}
        <div className="flex items-center gap-2 self-end sm:self-auto">
          <label className="text-xs font-bold text-[#777777] whitespace-nowrap">
            Sort by:
          </label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-3 py-1.5 bg-[#FFFDF5] border border-[#171717] text-xs font-bold text-[#171717] focus:outline-none"
          >
            <option value="popular">Featured & Top Rated</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="newest">Most Rented This Month</option>
          </select>
        </div>
      </div>

      {/* Product List/Grid (Amazon Style Cards in Neo-Brutalist Palette) */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white border-2 border-[#171717] p-12 text-center brut-shadow">
          <h3 className="font-display font-black text-2xl text-[#171717] mb-2">
            No matching products found
          </h3>
          <p className="text-xs text-[#777777] max-w-sm mx-auto mb-6">
            We couldn't find any rentals matching your current filters. Try expanding your price range or choosing "All Departments".
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredProducts.map((product) => {
            const isFavourited = favourites.includes(product.id);
            const savingsPercent = product.retailPrice 
              ? Math.round(((product.retailPrice - product.dailyPrice) / product.retailPrice) * 100)
              : null;

            return (
              <div
                key={product.id}
                className="group bg-white border-2 border-[#171717] brut-shadow hover:brut-shadow-lg transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between"
              >
                {/* Media Showcase */}
                <div 
                  onClick={() => setSelectedProduct(product)}
                  className="relative aspect-[16/10] bg-[#171717] border-b-2 border-[#171717] cursor-pointer overflow-hidden"
                >
                  <img
                    src={product.images[0]}
                    alt={product.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Amazon Style Badge (e.g. R&R Choice / Best Seller) */}
                  <div className="absolute top-2.5 left-2.5 flex flex-col gap-1">
                    {product.badge && (
                      <span className="px-2 py-0.5 bg-[#FFD43B] text-[#171717] text-[10px] font-black uppercase border border-[#171717] brut-shadow-sm">
                        {product.badge}
                      </span>
                    )}
                    {product.instantBook && (
                      <span className="px-2 py-0.5 bg-[#171717] text-white text-[9px] font-black uppercase border border-[#171717] flex items-center gap-1">
                        <Zap className="w-2.5 h-2.5 fill-[#FFD43B] text-[#FFD43B]" />
                        Instant Book
                      </span>
                    )}
                  </div>

                  {/* Favourite Heart */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavourite(product.id);
                    }}
                    className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/95 border border-[#171717] flex items-center justify-center hover:bg-[#FFD43B] transition-colors"
                  >
                    <Heart 
                      className={`w-3.5 h-3.5 ${
                        isFavourited ? 'fill-red-500 text-red-500' : 'text-[#171717]'
                      }`} 
                    />
                  </button>

                  {/* Condition Tag bottom-left */}
                  <div className="absolute bottom-2.5 left-2.5 bg-black/80 backdrop-blur-sm text-white px-2 py-0.5 text-[9px] font-bold border border-white/20">
                    {product.condition}
                  </div>
                </div>

                {/* Card Body (Amazon Metadata Layout) */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Location */}
                    <div className="flex items-center justify-between text-[11px] font-bold text-[#777777] mb-1">
                      <span className="flex items-center gap-1 text-[#171717]">
                        <MapPin className="w-3 h-3 text-[#171717]" />
                        {product.location}
                      </span>
                      <span className="uppercase text-[9px] font-extrabold text-[#777777]">
                        {product.category}
                      </span>
                    </div>

                    {/* Product Title (Amazon style full readable title) */}
                    <h3 
                      onClick={() => setSelectedProduct(product)}
                      className="font-display font-extrabold text-sm sm:text-base text-[#171717] leading-snug mb-1.5 cursor-pointer hover:underline line-clamp-2"
                    >
                      {product.title}
                    </h3>

                    {/* Ratings & Total Reviews (Amazon Star Rating) */}
                    <div className="flex items-center gap-1.5 text-xs mb-2">
                      <div className="flex items-center text-[#171717] bg-[#FFF8DB] px-1.5 py-0.5 border border-[#171717]">
                        <Star className="w-3 h-3 fill-[#171717]" />
                        <span className="font-black ml-1">{product.lenderRating}</span>
                      </div>
                      <span className="text-[#777777] font-semibold text-[11px]">
                        ({product.lenderReviewCount})
                      </span>
                      {product.rentedThisMonth && (
                        <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-1.5 py-0.2 border border-emerald-200">
                          {product.rentedThisMonth}+ rented this month
                        </span>
                      )}
                    </div>

                    {/* Pricing Block (Amazon Style: Daily Rate + M.R.P. Strike + Savings) */}
                    <div className="py-2 border-t border-[#E8E4D8]">
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-display font-black text-2xl text-[#171717]">
                          ₹{product.dailyPrice}
                        </span>
                        <span className="text-xs font-bold text-[#777777]">/day</span>
                        
                        {product.retailPrice && (
                          <span className="text-xs text-[#777777] line-through ml-1">
                            M.R.P. ₹{product.retailPrice.toLocaleString('en-IN')}
                          </span>
                        )}
                      </div>

                      {savingsPercent && (
                        <p className="text-[11px] font-extrabold text-emerald-700">
                          Save {savingsPercent}% vs buying new
                        </p>
                      )}

                      <div className="flex items-center justify-between text-[11px] text-[#777777] font-semibold mt-1">
                        <span>Refundable Deposit: ₹{product.securityDeposit}</span>
                        {product.weeklyPrice && (
                          <span className="text-[#171717] font-bold">
                            ₹{product.weeklyPrice}/wk
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Delivery / Pickup Guarantee */}
                    <div className="flex items-center gap-1.5 text-[11px] text-[#171717] font-medium pt-1">
                      <Clock className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Earliest Pickup: <strong>Today, 3 PM</strong></span>
                    </div>
                  </div>

                  {/* Actions (Amazon-Style Dual Buttons) */}
                  <div className="mt-4 pt-3 border-t-2 border-[#171717] flex items-center gap-2">
                    {/* Add to Bag */}
                    <button
                      onClick={() => addToCart(product, 3)}
                      className="flex-1 py-2 px-3 bg-white hover:bg-[#FFF8DB] text-[#171717] font-bold text-xs border-2 border-[#171717] flex items-center justify-center gap-1.5 transition-colors"
                      title="Add to Rental Cart"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add to Bag</span>
                    </button>

                    {/* Rent Now */}
                    <button
                      onClick={() => setSelectedProduct(product)}
                      className="flex-1 py-2 px-3 bg-[#FFD43B] hover:bg-[#F5C82A] text-[#171717] font-black text-xs uppercase tracking-wider border-2 border-[#171717] brut-shadow-sm flex items-center justify-center gap-1 transition-all"
                    >
                      <span>Rent Now</span>
                      <ArrowUpRight className="w-3.5 h-3.5 stroke-[3]" />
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
