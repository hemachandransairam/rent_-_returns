import { create } from 'zustand';
import { UserRole, Product, ProductCategory, Booking } from '../types';
import { DEMO_USER, FEATURED_PRODUCTS as initialProducts } from '../data/mockData';

interface AppState {
  // User & Role State (Single account acts as BOTH Lender and Renter)
  user: typeof DEMO_USER | null;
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
  sortBy: 'newest' | 'price-asc' | 'price-desc' | 'popular';
  setSortBy: (sort: 'newest' | 'price-asc' | 'price-desc' | 'popular') => void;

  // Bookings & Favourites
  bookings: Booking[];
  favourites: string[]; // product IDs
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
  user: DEMO_USER,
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
  sortBy: 'popular',
  setSortBy: (sortBy) => set({ sortBy }),

  bookings: [
    {
      id: 'book-101',
      productId: 'prod-canon-eos',
      productTitle: 'Canon EOS R6 Mark II + 24-70mm f/2.8L',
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
      productTitle: 'Apple MacBook Air M2 (16GB, 512GB)',
      productImage: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=400&q=80',
      category: 'Electronics',
      renterId: 'user-karthik',
      renterName: 'Karthik Rao',
      lenderId: 'usr-current-user', // Current user is lender here!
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
  favourites: ['prod-canon-eos', 'prod-ps5'],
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
