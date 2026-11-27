# Rent & Returns — Peer-to-Peer Product Rental Marketplace
> **"Don't Buy. Just Rent."**  
> *"Your unused things. Someone else's next need."*

---

## ⚡ Overview

**Rent & Returns** is a modern peer-to-peer rental marketplace where individuals can rent out items they own but rarely use (cameras, laptops, gaming consoles, bikes, power tools), allowing others to rent them temporarily instead of purchasing expensive hardware.

A **single account** acts as **both a Lender and a Renter**, allowing users to switch roles instantly with zero friction.

---

## 🎨 Brand Identity & Design System

- **Primary Yellow**: `#FFD43B` (Signature brand accent)
- **Deep Black**: `#171717` (High-contrast editorial framing)
- **Background**: `#FFFDF5` (Warm editorial off-white paper canvas)
- **White**: `#FFFFFF` (Card surfaces)
- **Secondary Grey**: `#777777` (Subtle typography and metadata)
- **Border**: `#E8E4D8` & `#171717` (Neo-brutalist offset borders)
- **Typography**: Space Grotesk (Editorial headlines) + Plus Jakarta Sans (Body)

---

## 🚀 Key Sections (Phase 1)

1. **Sticky Header & Brand Symbol**
   - Geometric brutalist "R" brand icon with loop indicator.
   - Global navigation: Home, Explore, Categories, How It Works, Trust & Safety.
   - **Interactive Role Switcher Pill**: Toggle between *Renter View* and *Lender View*.
   - User profile dropdown and *List Product* quick launcher.

2. **Asymmetric Hero Section**
   - Editorial headline: *"Why buy it, when you can **rent it?**"* with signature yellow highlight.
   - Dual CTAs: *Explore Products* & *Start Earning*.
   - Live trust metrics ticker: ₹18.4L+ earned, 1,200+ verified items, 4.94★ rating.
   - Artistic product photography composition featuring MacBook Air, Canon EOS R6, PlayStation 5, Trek Mountain Bike, and DeWalt Drill with floating tags: *"Earn ₹600/day"*, *"Available nearby"*, *"Rent. Return. Repeat."*

3. **Brand Statement: "Good things shouldn't sit unused."**
   - High-contrast editorial dark section explaining circular economy economics.
   - Dual perspective cards: *The Lender Advantage* vs *The Renter Freedom*.

4. **Explore Categories**
   - 8 asymmetric category blocks: *Electronics, Photography, Vehicles, Tools & Equipment, Sports & Fitness, Home Appliances, Fashion & Lifestyle, Events & Equipment*.
   - Hover animations, item counts, and direct category filter triggers.

5. **Featured Inventory & Interactive Discovery**
   - Dynamic search by keyword, city, or title.
   - Quick category pills & sorting (Top rated, Price asc/desc, Most rented).
   - Realistic item cards: MacBook Air (₹450/d), Canon EOS R6 (₹600/d), PS5 (₹350/d), Trek MTB (₹250/d), DeWalt Drill (₹120/d), iPad Air 5 (₹300/d).
   - Condition badges, lender trust ratings, daily rates, and refundable security deposit breakdowns.

6. **How It Works: Connected Dual Journeys**
   - Interactive role journey switcher: *For Renters (Borrow Gear)* vs *For Lenders (Earn Cash)*.
   - Connected 5-step editorial journey timeline.

7. **Become a Lender & Interactive Earnings Calculator**
   - Signature bold yellow background (`#FFD43B`).
   - Interactive sliders for daily rental rate (₹50 to ₹2,500) and rented days (1 to 30 days).
   - Instant calculation of estimated gross monthly and annual earnings.
   - Clear disclosure of platform fee and seasonal variance.

8. **Trust & Safety Pillars**
   - 8 concrete operational pillars: Verified profiles, Condition photos, Transparent pricing, Immutable booking records, Digital rental agreements, Escrow deposit management, Dual return confirmation, and Dispute mediation desk.

9. **Interactive Modals**
   - **Product Detail & Rental Calculator**: Select rental dates, preview duration, calculate deposit and 10% platform fee, and submit booking.
   - **Unified Dashboard**: Switch between Lender view (incoming requests, accept/reject, earnings) and Renter view (active trips, escrow deposits).
   - **Lender Listing Modal**: Add a new unused item with category, condition, rate, deposit, and location.
   - **Auth Modal**: Login and signup with dual-role explanation.

---

## 🗄️ Database Architecture (`src/db/schema.sql`)

PostgreSQL / Supabase schema covering all 12 core tables:
- `profiles`
- `categories`
- `products`
- `product_images`
- `bookings` (with PostgreSQL `btree_gist` constraint to mathematically prevent overlapping confirmed bookings)
- `payments`
- `reviews`
- `favourites`
- `conversations`
- `messages`
- `notifications`
- `disputes`
- Full Row Level Security (RLS) policies and performance indexes.

---

## 🛠️ Development & Running Locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```
