import React from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { CATEGORIES } from '../data/mockData';
import { useStore } from '../store/useStore';
import { ProductCategory } from '../types';

export const ExploreCategories: React.FC = () => {
  const { setSelectedCategory } = useStore();

  const handleCategoryClick = (categoryName: ProductCategory) => {
    setSelectedCategory(categoryName);
    const exploreSection = document.getElementById('explore');
    if (exploreSection) {
      exploreSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="categories" className="py-20 lg:py-28 bg-[#FFFDF5] border-b-2 border-[#171717]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#777777] block mb-2">
              CURATED INVENTORY DIRECTORY
            </span>
            <h2 className="editorial-title text-4xl sm:text-5xl md:text-6xl font-black text-[#171717] tracking-tight">
              What are you looking for?
            </h2>
          </div>
          <p className="text-sm font-semibold text-[#777777] max-w-sm">
            8 core categories encompassing high-value equipment, lifestyle tools, and creative gears. 
            Inspected and insured for every rental.
          </p>
        </div>

        {/* Asymmetric Category Grid: Unique layout with featured blocks */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((cat, idx) => {
            // Apply subtle asymmetric styling for visual rhythm
            const isWide = idx === 0 || idx === 6;

            return (
              <div
                key={cat.id}
                onClick={() => handleCategoryClick(cat.id)}
                className={`group cursor-pointer relative bg-white border-2 border-[#171717] brut-shadow hover:brut-shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between overflow-hidden ${
                  isWide ? 'lg:col-span-2' : 'lg:col-span-1'
                }`}
              >
                {/* Category Image with dark aesthetic overlay */}
                <div className={`relative w-full overflow-hidden bg-[#171717] ${isWide ? 'h-52 sm:h-64' : 'h-48'}`}>
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108 opacity-85 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/80 via-transparent to-transparent"></div>
                  
                  {/* Top Badge: Item Count */}
                  <div className="absolute top-3 left-3 bg-[#171717] text-[#FFD43B] text-[10px] font-black uppercase px-2.5 py-1 border border-[#FFD43B]">
                    {cat.itemCount}+ Items
                  </div>

                  {/* Top Right Action Arrow */}
                  <div className="absolute top-3 right-3 w-8 h-8 bg-[#FFD43B] border-2 border-[#171717] flex items-center justify-center transition-transform duration-200 group-hover:rotate-45">
                    <ArrowUpRight className="w-4 h-4 text-[#171717] stroke-[3]" />
                  </div>

                  {/* Category Name overlaid on bottom of image */}
                  <div className="absolute bottom-3 left-3 right-3">
                    <h3 className="text-xl sm:text-2xl font-black text-white font-display tracking-tight drop-shadow-sm">
                      {cat.name}
                    </h3>
                  </div>
                </div>

                {/* Card Content & Details */}
                <div className="p-4 bg-white flex flex-col justify-between flex-1 border-t-2 border-[#171717]">
                  <p className="text-xs text-[#777777] font-medium leading-relaxed mb-3">
                    {cat.description}
                  </p>

                  {/* Popular Items Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#E8E4D8]">
                    {cat.popularItems.slice(0, 2).map((item, i) => (
                      <span 
                        key={i} 
                        className="text-[10px] font-semibold bg-[#FFF8DB] text-[#171717] px-2 py-0.5 border border-[#E8E4D8]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
