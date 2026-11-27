import { Product, ProductCategory } from '../types';

export interface CategoryInfo {
  id: ProductCategory;
  name: string;
  itemCount: number;
  image: string;
  description: string;
  popularItems: string[];
}

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'Electronics',
    name: 'Electronics',
    itemCount: 420,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
    description: 'Laptops, tablets, displays, high-spec audio & smart tech.',
    popularItems: ['MacBook Pro M3', 'iPad Pro', 'Sony WH-1000XM5']
  },
  {
    id: 'Photography',
    name: 'Photography',
    itemCount: 285,
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80',
    description: 'Cinema cameras, prime lenses, gimbals, lighting rigs & drones.',
    popularItems: ['Sony FX3', 'Canon EOS R6', 'DJI Ronin RS3']
  },
  {
    id: 'Vehicles',
    name: 'Vehicles',
    itemCount: 190,
    image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80',
    description: 'Electric scooters, gravel bikes, adventure tourers & city rides.',
    popularItems: ['Trek Marlin 7', 'Ather 450X', 'Royal Enfield Hunter']
  },
  {
    id: 'Tools & Equipment',
    name: 'Tools & Equipment',
    itemCount: 310,
    image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=800&q=80',
    description: 'Rotary hammers, pressure washers, laser levels & workshop gear.',
    popularItems: ['Bosch Cordless Drill', 'Kärcher K5', 'Makita Miter Saw']
  },
  {
    id: 'Sports & Fitness',
    name: 'Sports & Fitness',
    itemCount: 240,
    image: 'https://images.unsplash.com/photo-1517649763962-0c623266ddc0?auto=format&fit=crop&w=800&q=80',
    description: 'Camping tents, paddle boards, ski gear & smart trainers.',
    popularItems: ['Quechua 4-Person Tent', 'SUP Inflatable Board', 'Wahoo Kickr']
  },
  {
    id: 'Home Appliances',
    name: 'Home Appliances',
    itemCount: 165,
    image: 'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&w=800&q=80',
    description: 'Dehumidifiers, portable ACs, carpet cleaners & steam ovens.',
    popularItems: ['Dyson V12 Vacuum', 'Philips Air Purifier', 'Espresso Machine']
  },
  {
    id: 'Fashion & Lifestyle',
    name: 'Fashion & Lifestyle',
    itemCount: 340,
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80',
    description: 'Designer tuxedos, wedding lehengas, luxury watches & bags.',
    popularItems: ['Sabyasachi Sherwani', 'Rolex Submariner', 'Tumi Travel Bag']
  },
  {
    id: 'Events & Equipment',
    name: 'Events & Equipment',
    itemCount: 180,
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80',
    description: 'PA systems, high-lumen projectors, karaoke sets & fog machines.',
    popularItems: ['JBL PartyBox 710', 'Epson 4K Projector', 'Stage Laser Lights']
  }
];

export const FEATURED_PRODUCTS: Product[] = [
  {
    id: 'prod-macbook-air',
    title: 'Apple MacBook Air M2 (16GB, 512GB)',
    tagline: 'Supercharged performance with 18-hour battery life',
    description: 'Midnight Black MacBook Air M2 in pristine condition. Preloaded with Adobe Creative Cloud and development runtimes. Perfect for film editors on location, developers coding sprints, or conference presentations.',
    category: 'Electronics',
    condition: 'Like New',
    dailyPrice: 450,
    weeklyPrice: 2700,
    monthlyPrice: 9500,
    securityDeposit: 3000,
    location: 'Indiranagar, Bengaluru',
    city: 'Bengaluru',
    images: [
      'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80'
    ],
    features: ['13.6" Liquid Retina Display', 'M2 Chip with 8-core CPU & 10-core GPU', 'Includes 67W MagSafe Fast Charger + USB-C Hub', 'Sleeve included'],
    rules: ['Government ID required on handover', 'No liquid spills or heavy impact', 'Must not format or lock iCloud'],
    lenderId: 'user-arjun',
    lenderName: 'Arjun Mehta',
    lenderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    lenderRating: 4.96,
    lenderReviewCount: 38,
    isAvailable: true,
    minRentalDays: 2,
    maxRentalDays: 30,
    badge: 'Popular'
  },
  {
    id: 'prod-canon-eos',
    title: 'Canon EOS R6 Mark II + 24-70mm f/2.8L',
    tagline: 'Professional full-frame mirrorless kit for cinema & stills',
    description: 'Complete studio kit with RF 24-70mm f/2.8L lens, 2x 128GB UHS-II V90 cards, 3 original Canon batteries, and Dual Charger. Tested and sensor-cleaned prior to every rental.',
    category: 'Photography',
    condition: 'Brand New',
    dailyPrice: 600,
    weeklyPrice: 3600,
    monthlyPrice: 12500,
    securityDeposit: 5000,
    location: 'Bandra West, Mumbai',
    city: 'Mumbai',
    images: [
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=1200&q=80'
    ],
    features: ['24.2 MP Full-Frame CMOS Sensor', '4K 60p 10-Bit Internal 4:2:2 C-Log3', 'Weather-sealed body', 'Padded Pelican-style hardcase'],
    rules: ['Professional videographers preferred', 'Handle with camera strap attached', 'Sensor dust caps must be placed when switching lenses'],
    lenderId: 'user-priya',
    lenderName: 'Priya Sharma',
    lenderAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    lenderRating: 4.98,
    lenderReviewCount: 52,
    isAvailable: true,
    minRentalDays: 1,
    maxRentalDays: 14,
    badge: 'Top Rated'
  },
  {
    id: 'prod-ps5',
    title: 'Sony PlayStation 5 Disc Edition + 2 Controllers',
    tagline: 'Next-gen 4K 120Hz gaming with Spider-Man 2 & FIFA 24',
    description: 'PS5 Disc console with 825GB SSD, two DualSense Wireless controllers with haptic feedback, HDMI 2.1 cable, and 4 top-tier games ready to play for weekend parties and staycations.',
    category: 'Electronics',
    condition: 'Like New',
    dailyPrice: 350,
    weeklyPrice: 2000,
    monthlyPrice: 6500,
    securityDeposit: 2500,
    location: 'Koramangala, Bengaluru',
    city: 'Bengaluru',
    images: [
      'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=1200&q=80'
    ],
    features: ['Ray Tracing & Ultra-High Speed SSD', '2 DualSense controllers with dock', 'Loaded with FIFA, Gran Turismo 7 & God of War', 'Travel carrier tote'],
    rules: ['Keep away from dust and direct sun', 'Controllers must be returned in working order', 'No physical disc scratches'],
    lenderId: 'user-rohit',
    lenderName: 'Rohit Verma',
    lenderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    lenderRating: 4.92,
    lenderReviewCount: 29,
    isAvailable: true,
    minRentalDays: 2,
    maxRentalDays: 15,
    badge: 'Trending'
  },
  {
    id: 'prod-bike',
    title: 'Trek Marlin 7 Mountain Bike (Size M/L, 29")',
    tagline: 'Hydraulic disc brakes and RockShox suspension for trail or tarmac',
    description: 'Trail-worthy Trek Marlin 7 hardtail MTB with 1x10 Shimano Deore drivetrain, hydraulic disc brakes, and front suspension lockout. Fully serviced, chain lubricated, includes Giro helmet, high-pressure pump, and cable lock.',
    category: 'Vehicles',
    condition: 'Good',
    dailyPrice: 250,
    weeklyPrice: 1400,
    monthlyPrice: 4500,
    securityDeposit: 1500,
    location: 'Hauz Khas, New Delhi',
    city: 'New Delhi',
    images: [
      'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=1200&q=80'
    ],
    features: ['Alpha Silver Aluminum Frame', 'RockShox Judy fork with lockout', 'Bontrager XR2 Comp 29" tires', 'Giro Helmet & U-Lock included'],
    rules: ['Always lock when unattended', 'No extreme downhill free-riding without notice', 'Return bike wiped clean'],
    lenderId: 'user-kabir',
    lenderName: 'Kabir Sen',
    lenderAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    lenderRating: 4.88,
    lenderReviewCount: 19,
    isAvailable: true,
    minRentalDays: 1,
    maxRentalDays: 30,
    badge: 'Eco Friendly'
  },
  {
    id: 'prod-drill',
    title: 'DeWalt 20V Max XR Brushless Cordless Drill & Impact Driver',
    tagline: 'Heavy-duty dual tool combo kit with 2x 4.0Ah batteries & masonry bits',
    description: 'The contractor-grade DeWalt combo kit. Includes 1/2" Hammer Drill, 1/4" Impact Driver, two high-capacity XR Lithium Ion batteries, fast charger, and 40-piece titanium drill and masonry bit set.',
    category: 'Tools & Equipment',
    condition: 'Like New',
    dailyPrice: 120,
    weeklyPrice: 650,
    monthlyPrice: 2200,
    securityDeposit: 1000,
    location: 'Anna Nagar, Chennai',
    city: 'Chennai',
    images: [
      'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&w=1200&q=80'
    ],
    features: ['Brushless motor up to 57% more runtime', '3-mode LED light with spotlight mode', 'Includes heavy-duty DeWalt contractor bag', 'Safety goggles and work gloves included'],
    rules: ['Wear provided eye protection', 'Wipe down grease/dust before returning', 'Charge batteries with supplied charger only'],
    lenderId: 'user-suresh',
    lenderName: 'Suresh Kumar',
    lenderAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
    lenderRating: 4.95,
    lenderReviewCount: 44,
    isAvailable: true,
    minRentalDays: 1,
    maxRentalDays: 7,
    badge: 'Best Value'
  },
  {
    id: 'prod-ipad',
    title: 'Apple iPad Air 5th Gen (M1, 256GB WiFi) + Apple Pencil 2',
    tagline: 'Ultimate digital sketchbook, notes & media powerhouse',
    description: 'Liquid Retina 10.9-inch iPad Air with Apple M1 chip, paired with Apple Pencil 2 and Smart Folio magnetic case. Pre-configured with Procreate and GoodNotes. Perfect for illustrators, UI designers, and university students during exams.',
    category: 'Electronics',
    condition: 'Like New',
    dailyPrice: 300,
    weeklyPrice: 1750,
    monthlyPrice: 5800,
    securityDeposit: 2000,
    location: 'Jubilee Hills, Hyderabad',
    city: 'Hyderabad',
    images: [
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1561154464-82e9adf32764?auto=format&fit=crop&w=1200&q=80'
    ],
    features: ['Apple M1 8-core CPU / 8-core GPU', 'Apple Pencil 2 with wireless charging', 'Paper-feel screen protector applied', 'Magnetic Origami Case included'],
    rules: ['Keep screen protector intact', 'Do not submerge in liquids', 'Log out of personal accounts before return'],
    lenderId: 'user-ananya',
    lenderName: 'Ananya Roy',
    lenderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    lenderRating: 4.91,
    lenderReviewCount: 22,
    isAvailable: true,
    minRentalDays: 2,
    maxRentalDays: 21,
    badge: 'Creator Pick'
  }
];

export const DEMO_USER = {
  id: 'usr-current-user',
  name: 'Devika Krishnan',
  email: 'devika.k@example.com',
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
  location: 'Koramangala, Bengaluru',
  memberSince: 'March 2024',
  isVerified: true,
  ratingAsLender: 4.94,
  totalLenderReviews: 31,
  ratingAsRenter: 5.0,
  totalRenterReviews: 14,
  activeRole: 'renter' as const,
  earningsTotal: 28450,
  activeRentalsCount: 2
};
