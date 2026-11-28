import React from 'react';
import { Star, SlidersHorizontal, RotateCcw, Zap, MapPin, Check } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { ProductCategory, ProductCondition } from '../../types';

export const MarketplaceFilters: React.FC = () => {
  const { 
    selectedCategory, 
    setSelectedCategory, 
    maxDailyPrice, 
    setMaxDailyPrice, 
    minRating, 
    setMinRating, 
    conditionFilter, 
    setConditionFilter, 
    instantBookOnly, 
    setInstantBookOnly, 
    selectedCity, 
    setSelectedCity,
    setSearchQuery,
    products
  } = useStore();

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

  const conditions: (ProductCondition | 'All')[] = ['All', 'Brand New', 'Like New', 'Good', 'Fair'];
  const cities = ['All', 'Bengaluru', 'Mumbai', 'New Delhi', 'Chennai', 'Hyderabad'];

  const resetAllFilters = () => {
    setSelectedCategory('All');
    setMaxDailyPrice(2000);
    setMinRating(0);
    setConditionFilter('All');
    setInstantBookOnly(false);
    setSelectedCity('All');
    setSearchQuery('');
  };

  return (
    <aside className="w-full lg:w-64 bg-white border-2 border-[#171717] brut-shadow-sm p-4 sm:p-5 h-fit space-y-6">
      
      {/* Filters Header */}
      <div className="flex items-center justify-between pb-3 border-b-2 border-[#171717]">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-[#171717]" />
          <span className="font-display font-black text-sm text-[#171717] uppercase tracking-wider">
            Filters
          </span>
        </div>
        <button
          onClick={resetAllFilters}
          className="text-[11px] font-bold text-[#777777] hover:text-[#171717] underline"
        >
          Clear all
        </button>
      </div>

      {/* 1. Category / Department (Amazon Style) */}
      <div>
        <h4 className="font-display font-extrabold text-xs uppercase tracking-wider text-[#171717] mb-2.5">
          Department
        </h4>
        <div className="space-y-1">
          {categories.map((cat) => {
            const count = cat === 'All' ? products.length : products.filter(p => p.category === cat).length;
            const isSelected = selectedCategory === cat;

            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`w-full text-left px-2 py-1.5 text-xs font-semibold flex items-center justify-between transition-colors ${
                  isSelected
                    ? 'bg-[#FFD43B] text-[#171717] font-black border border-[#171717]'
                    : 'text-[#171717] hover:bg-[#FFF8DB]'
                }`}
              >
                <span className="truncate">{cat === 'All' ? 'All Departments' : cat}</span>
                <span className="text-[10px] text-[#777777] font-bold">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Instant Book (Prime-Style) */}
      <div className="pt-4 border-t border-[#E8E4D8]">
        <label className="flex items-center gap-2 cursor-pointer bg-[#FFF8DB] p-2 border border-[#171717]">
          <input
            type="checkbox"
            checked={instantBookOnly}
            onChange={(e) => setInstantBookOnly(e.target.checked)}
            className="w-4 h-4 accent-[#171717]"
          />
          <div className="text-xs">
            <span className="font-black text-[#171717] flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 fill-[#171717] text-[#171717]" />
              Instant Dispatch
            </span>
            <p className="text-[10px] text-[#777777]">No waiting for approval</p>
          </div>
        </label>
      </div>

      {/* 3. Daily Rental Price (Amazon Style) */}
      <div className="pt-4 border-t border-[#E8E4D8]">
        <div className="flex items-center justify-between mb-2">
          <h4 className="font-display font-extrabold text-xs uppercase tracking-wider text-[#171717]">
            Daily Price
          </h4>
          <span className="text-xs font-black bg-[#FFF8DB] px-1.5 py-0.5 border border-[#171717]">
            Up to ₹{maxDailyPrice}
          </span>
        </div>

        <input
          type="range"
          min="100"
          max="2000"
          step="50"
          value={maxDailyPrice}
          onChange={(e) => setMaxDailyPrice(Number(e.target.value))}
          className="w-full accent-[#171717] cursor-pointer"
        />

        {/* Price Bracket Quick Links */}
        <div className="mt-2.5 space-y-1 text-xs font-semibold text-[#171717]">
          <button 
            onClick={() => setMaxDailyPrice(200)}
            className="block hover:underline text-left"
          >
            Under ₹200/day
          </button>
          <button 
            onClick={() => setMaxDailyPrice(500)}
            className="block hover:underline text-left"
          >
            Under ₹500/day
          </button>
          <button 
            onClick={() => setMaxDailyPrice(1000)}
            className="block hover:underline text-left"
          >
            Under ₹1,000/day
          </button>
        </div>
      </div>

      {/* 4. Customer Review Rating (Amazon Style Stars) */}
      <div className="pt-4 border-t border-[#E8E4D8]">
        <h4 className="font-display font-extrabold text-xs uppercase tracking-wider text-[#171717] mb-2">
          Customer Rating
        </h4>
        <div className="space-y-1.5">
          {[4.9, 4.8, 4.5].map((stars) => (
            <button
              key={stars}
              onClick={() => setMinRating(minRating === stars ? 0 : stars)}
              className={`w-full flex items-center gap-1.5 text-xs px-2 py-1 text-left ${
                minRating === stars ? 'bg-[#FFD43B] font-bold border border-[#171717]' : 'hover:bg-[#FFF8DB]'
              }`}
            >
              <div className="flex text-[#171717]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[#171717]" />
                ))}
              </div>
              <span className="font-bold text-[#171717]">&amp; Up ({stars}★)</span>
            </button>
          ))}
          {minRating > 0 && (
            <button 
              onClick={() => setMinRating(0)}
              className="text-[10px] text-[#777777] underline pl-2"
            >
              Clear rating filter
            </button>
          )}
        </div>
      </div>

      {/* 5. Product Condition */}
      <div className="pt-4 border-t border-[#E8E4D8]">
        <h4 className="font-display font-extrabold text-xs uppercase tracking-wider text-[#171717] mb-2">
          Condition
        </h4>
        <div className="space-y-1">
          {conditions.map((cond) => (
            <label key={cond} className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
              <input
                type="radio"
                name="condition"
                checked={conditionFilter === cond}
                onChange={() => setConditionFilter(cond)}
                className="accent-[#171717]"
              />
              <span>{cond}</span>
            </label>
          ))}
        </div>
      </div>

      {/* 6. City Location */}
      <div className="pt-4 border-t border-[#E8E4D8]">
        <h4 className="font-display font-extrabold text-xs uppercase tracking-wider text-[#171717] mb-2">
          Location
        </h4>
        <div className="space-y-1">
          {cities.map((city) => (
            <button
              key={city}
              onClick={() => setSelectedCity(city)}
              className={`w-full text-left px-2 py-1 text-xs font-semibold rounded ${
                selectedCity === city
                  ? 'bg-[#171717] text-[#FFD43B] font-bold'
                  : 'hover:bg-[#FFF8DB] text-[#171717]'
              }`}
            >
              {city === 'All' ? 'All Cities' : city}
            </button>
          ))}
        </div>
      </div>

    </aside>
  );
};
