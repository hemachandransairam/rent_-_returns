import { create } from 'zustand';
import { UserRole, Product, ProductCategory, Booking, AppView, CartItem, UserProfile } from '../types';
import { DEMO_USER, FEATURED_PRODUCTS as initialProducts } from '../data/mockData';

interface AppState {
  // Navigation & View Mode
  currentView: AppView;
  setCurrentView: (view: AppView) => void;
  
  // Auth state (Starts logged out on the landing page)
  isAuthenticated: boolean;
  user: UserProfile | null;
  login: (asDemo?: boolean) => void;
  logout: () => void;

  // Single account role (Lender / Renter switch)
  activeRole: UserRole;
  switchRole: (role?: UserRole) => void;

  // Products
  products: Product[];
  selectedProduct: Product | null;
  setSelectedProduct: (product: Product | null) => void;

  // Search & Filters
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: ProductCategory | 'All';
  setSelectedCategory: (category: ProductCategory | 'All') => void;
  selectedCity: string;
  setSelectedCity: (city: string) => void;
  maxDailyPrice: number;
  setMaxDailyPrice: (price: number) => void;
  minRating: number;
  setMinRating: (rating: number) => void;
  conditionFilter: string;
  setConditionFilter: (cond: string) => void;
  instantBookOnly: boolean;
  setInstantBookOnly: (instant: boolean) => void;
  sortBy: 'newest' | 'price-asc' | 'price-desc' | 'popular';
  setSortBy: (sort: 'newest' | 'price-asc' | 'price-desc' | 'popular') => void;

  // Location selector
  currentLocation: string;
  setCurrentLocation: (loc: string) => void;
  locationModalOpen: boolean;
  setLocationModalOpen: (open: boolean) => void;

  // Cart & Checkout
  cart: CartItem[];
  cartModalOpen: boolean;
  setCartModalOpen: (open: boolean) => void;
  addToCart: (product: Product, days?: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;

  // Bookings & Favourites
  bookings: Booking[];
  favourites: string[];
  toggleFavourite: (productId: string) => void;
  addBooking: (booking: Omit<Booking, 'id' | 'createdAt'>) => void;
  updateBookingStatus: (id: string, status: Booking['status']) => void;

  // Modals
  authModalOpen: boolean;
  authModalMode: 'login' | 'signup';
  openAuthModal: (mode?: 'login' | 'signup') => void;
  closeAuthModal: () => void;

  dashboardModalOpen: boolean;
  openDashboardModal: () => void;
  closeDashboardModal: () => void;

  listProductModalOpen: boolean;
  openListProductModal: () => void;
  closeListProductModal: () => void;
}

export const useStore = create<AppState>((set, get) => ({
  // Starts on Marketing Landing Page!
  currentView: 'landing',
  setCurrentView: (currentView) => set({ currentView }),

  // Auth starts false so user sees marketing page first
  isAuthenticated: false,
  user: null,

  login: (asDemo = true) => {
    set({
      isAuthenticated: true,
      user: DEMO_USER,
      authModalOpen: false,
      currentView: 'marketplace' // Immediately transition to Amazon-style marketplace!
    });
  },

  logout: () => {
    set({
      isAuthenticated: false,
      user: null,
      currentView: 'landing'
    });
  },

  activeRole: 'renter',
  switchRole: (role) => 
    set((state) => ({ 
      activeRole: role || (state.activeRole === 'renter' ? 'lender' : 'renter') 
    })),

  products: initialProducts,
  selectedProduct: null,
  setSelectedProduct: (product) => set({ selectedProduct: product }),

  searchQuery: '',
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  selectedCategory: 'All',
  setSelectedCategory: (selectedCategory) => set({ selectedCategory }),
  selectedCity: 'All',
  setSelectedCity: (selectedCity) => set({ selectedCity }),
  maxDailyPrice: 2000,
  setMaxDailyPrice: (maxDailyPrice) => set({ maxDailyPrice }),
  minRating: 0,
  setMinRating: (minRating) => set({ minRating }),
  conditionFilter: 'All',
  setConditionFilter: (conditionFilter) => set({ conditionFilter }),
  instantBookOnly: false,
  setInstantBookOnly: (instantBookOnly) => set({ instantBookOnly }),
  sortBy: 'popular',
  setSortBy: (sortBy) => set({ sortBy }),

  currentLocation: 'Bangalore 560038',
  setCurrentLocation: (currentLocation) => set({ currentLocation }),
  locationModalOpen: false,
  setLocationModalOpen: (locationModalOpen) => set({ locationModalOpen }),

  cart: [],
  cartModalOpen: false,
  setCartModalOpen: (cartModalOpen) => set({ cartModalOpen }),

  addToCart: (product, days = 3) => {
    const today = new Date();
    const startDate = today.toISOString().split('T')[0];
    const returnDate = new Date(today.getTime() + days * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    const subtotal = product.dailyPrice * days;
    const deposit = product.securityDeposit;
    const serviceFee = Math.round(subtotal * 0.1);
    const total = subtotal + deposit + serviceFee;

    const newItem: CartItem = {
      id: `cart-${Date.now()}-${product.id}`,
      product,
      startDate,
      endDate: returnDate,
      days,
      subtotal,
      deposit,
      serviceFee,
      total
    };

    set((state) => ({
      cart: [...state.cart, newItem],
      cartModalOpen: true
    }));
  },

  removeFromCart: (itemId) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.id !== itemId)
    })),

  clearCart: () => set({ cart: [] }),

  bookings: [
    {
      id: 'book-101',
      productId: 'prod-canon-eos',
      productTitle: 'Canon EOS R6 Mark II + 24-70mm f/2.8L Full-Frame Kit',
      productImage: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=400&q=80',
      category: 'Photography',
      renterId: 'usr-current-user',
      renterName: 'Devika Krishnan',
      lenderId: 'user-priya',
      lenderName: 'Priya Sharma',
      startDate: '2026-12-05',
      endDate: '2026-12-08',
      totalDays: 3,
      dailyPrice: 600,
      rentalSubtotal: 1800,
      securityDeposit: 5000,
      serviceFee: 180,
      totalAmount: 6980,
      status: 'Confirmed',
      createdAt: '2026-11-20'
    },
    {
      id: 'book-102',
      productId: 'prod-macbook-air',
      productTitle: 'Apple MacBook Air M2 (16GB, 512GB Midnight)',
      productImage: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=400&q=80',
      category: 'Electronics',
      renterId: 'user-karthik',
      renterName: 'Karthik Rao',
      lenderId: 'usr-current-user', // Current user is lender
      lenderName: 'Devika Krishnan',
      startDate: '2026-12-10',
      endDate: '2026-12-15',
      totalDays: 5,
      dailyPrice: 450,
      rentalSubtotal: 2250,
      securityDeposit: 3000,
      serviceFee: 225,
      totalAmount: 5475,
      status: 'Pending',
      createdAt: '2026-11-26'
    }
  ],

  favourites: ['prod-canon-eos', 'prod-ps5', 'prod-macbook-air'],

  toggleFavourite: (productId) =>
    set((state) => ({
      favourites: state.favourites.includes(productId)
        ? state.favourites.filter((id) => id !== productId)
        : [...state.favourites, productId],
    })),

  addBooking: (bookingData) =>
    set((state) => ({
      bookings: [
        {
          ...bookingData,
          id: `book-${Date.now()}`,
          createdAt: new Date().toISOString().split('T')[0],
        },
        ...state.bookings,
      ],
    })),

  updateBookingStatus: (id, status) =>
    set((state) => ({
      bookings: state.bookings.map((b) => (b.id === id ? { ...b, status } : b)),
    })),

  authModalOpen: false,
  authModalMode: 'login',
  openAuthModal: (mode = 'login') => set({ authModalOpen: true, authModalMode: mode }),
  closeAuthModal: () => set({ authModalOpen: false }),

  dashboardModalOpen: false,
  openDashboardModal: () => set({ dashboardModalOpen: true }),
  closeDashboardModal: () => set({ dashboardModalOpen: false }),

  listProductModalOpen: false,
  openListProductModal: () => set({ listProductModalOpen: true }),
  closeListProductModal: () => set({ listProductModalOpen: false }),
}));
