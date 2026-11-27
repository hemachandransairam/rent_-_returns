import React, { useState } from 'react';
import { X, Upload, Plus, Check, DollarSign } from 'lucide-react';
import { useStore } from '../store/useStore';
import { ProductCategory, ProductCondition, Product } from '../types';

export const ListProductModal: React.FC = () => {
  const { listProductModalOpen, closeListProductModal, user } = useStore();
  const [title, setTitle] = useState('');
  const [tagline, setTagline] = useState('');
  const [category, setCategory] = useState<ProductCategory>('Electronics');
  const [condition, setCondition] = useState<ProductCondition>('Like New');
  const [dailyPrice, setDailyPrice] = useState<number>(350);
  const [securityDeposit, setSecurityDeposit] = useState<number>(2000);
  const [location, setLocation] = useState('Indiranagar, Bengaluru');
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!listProductModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      closeListProductModal();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#171717]/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#FFFDF5] border-3 border-[#171717] brut-shadow-lg my-8 overflow-hidden">
        
        {/* Header */}
        <div className="p-4 bg-[#FFD43B] text-[#171717] flex items-center justify-between border-b-2 border-[#171717]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-[#171717]"></span>
            <span className="text-xs font-black uppercase tracking-wider text-[#171717]">
              Lender Portal: List an Unused Item
            </span>
          </div>
          <button
            onClick={closeListProductModal}
            className="p-1 hover:bg-[#F5C82A] text-[#171717] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-10 text-center bg-white">
            <div className="w-12 h-12 bg-[#FFD43B] border-2 border-[#171717] flex items-center justify-center mx-auto mb-3 text-[#171717]">
              <Check className="w-7 h-7 stroke-[3]" />
            </div>
            <h3 className="font-display font-black text-2xl text-[#171717] mb-2">
              Product Listed Successfully!
            </h3>
            <p className="text-xs text-[#777777]">
              Your product is now visible to nearby renters. You'll receive instant alerts when someone books.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
            
            {/* Title & Tagline */}
            <div>
              <label className="block text-xs font-black uppercase text-[#171717] mb-1">
                Product Title *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Sony Alpha A7 IV Camera Body"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-[#171717] text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#FFD43B]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-black uppercase text-[#171717] mb-1">
                  Category *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ProductCategory)}
                  className="w-full px-3 py-2 bg-white border border-[#171717] text-xs font-semibold focus:outline-none"
                >
                  <option value="Electronics">Electronics</option>
                  <option value="Photography">Photography</option>
                  <option value="Vehicles">Vehicles</option>
                  <option value="Tools & Equipment">Tools & Equipment</option>
                  <option value="Sports & Fitness">Sports & Fitness</option>
                  <option value="Home Appliances">Home Appliances</option>
                  <option value="Fashion & Lifestyle">Fashion & Lifestyle</option>
                  <option value="Events & Equipment">Events & Equipment</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-black uppercase text-[#171717] mb-1">
                  Condition *
                </label>
                <select
                  value={condition}
                  onChange={(e) => setCondition(e.target.value as ProductCondition)}
                  className="w-full px-3 py-2 bg-white border border-[#171717] text-xs font-semibold focus:outline-none"
                >
                  <option value="Brand New">Brand New</option>
                  <option value="Like New">Like New</option>
                  <option value="Good">Good</option>
                  <option value="Fair">Fair</option>
                </select>
              </div>
            </div>

            {/* Pricing Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-black uppercase text-[#171717] mb-1">
                  Daily Rental Price (₹) *
                </label>
                <input
                  type="number"
                  min="50"
                  required
                  value={dailyPrice}
                  onChange={(e) => setDailyPrice(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-white border border-[#171717] text-xs font-semibold focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-black uppercase text-[#171717] mb-1">
                  Refundable Security Deposit (₹) *
                </label>
                <input
                  type="number"
                  min="0"
                  required
                  value={securityDeposit}
                  onChange={(e) => setSecurityDeposit(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-white border border-[#171717] text-xs font-semibold focus:outline-none"
                />
              </div>
            </div>

            {/* Location */}
            <div>
              <label className="block text-xs font-black uppercase text-[#171717] mb-1">
                Item Pickup Location (Neighborhood, City) *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Indiranagar, Bengaluru"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-[#171717] text-xs font-semibold focus:outline-none"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-black uppercase text-[#171717] mb-1">
                Description & Included Accessories *
              </label>
              <textarea
                rows={3}
                required
                placeholder="Describe accessories (chargers, cases, cables) and any specific usage rules..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-[#171717] text-xs font-semibold focus:outline-none"
              />
            </div>

            {/* Image upload preview placeholder */}
            <div className="border-2 border-dashed border-[#171717] p-4 text-center bg-[#FFF8DB]/40 cursor-pointer hover:bg-[#FFF8DB]">
              <Upload className="w-5 h-5 mx-auto text-[#171717] mb-1" />
              <p className="text-xs font-bold text-[#171717]">
                Click to attach high-resolution product photos
              </p>
              <p className="text-[10px] text-[#777777]">
                Capture clear pictures from front, back, and any cosmetic marks for trust records.
              </p>
            </div>

            <button
              type="submit"
              className="w-full brut-button py-3 bg-[#171717] text-[#FFD43B] font-black text-xs uppercase tracking-wider border-2 border-[#171717] brut-shadow-sm flex items-center justify-center gap-2 mt-4"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>Publish Product Listing</span>
            </button>

          </form>
        )}

      </div>
    </div>
  );
};
