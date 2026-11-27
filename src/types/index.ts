export type UserRole = 'lender' | 'renter';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  phone?: string;
  location: string;
  memberSince: string;
  isVerified: boolean;
  ratingAsLender: number;
  totalLenderReviews: number;
  ratingAsRenter: number;
  totalRenterReviews: number;
  activeRole: UserRole;
  earningsTotal: number;
  activeRentalsCount: number;
}

export type ProductCategory = 
  | 'Electronics'
  | 'Vehicles'
  | 'Tools & Equipment'
  | 'Fashion & Lifestyle'
  | 'Home Appliances'
  | 'Sports & Fitness'
  | 'Photography'
  | 'Events & Equipment';

export type ProductCondition = 'Brand New' | 'Like New' | 'Good' | 'Fair';

export interface Product {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: ProductCategory;
  condition: ProductCondition;
  dailyPrice: number;
  weeklyPrice?: number;
  monthlyPrice?: number;
  securityDeposit: number;
  location: string;
  city: string;
  images: string[];
  features: string[];
  rules: string[];
  lenderId: string;
  lenderName: string;
  lenderAvatar: string;
  lenderRating: number;
  lenderReviewCount: number;
  isAvailable: boolean;
  minRentalDays: number;
  maxRentalDays: number;
  badge?: string;
}

export type BookingStatus = 
  | 'Pending'
  | 'Accepted'
  | 'Rejected'
  | 'Payment Pending'
  | 'Confirmed'
  | 'Active'
  | 'Completed'
  | 'Cancelled'
  | 'Disputed';

export interface Booking {
  id: string;
  productId: string;
  productTitle: string;
  productImage: string;
  category: ProductCategory;
  renterId: string;
  renterName: string;
  lenderId: string;
  lenderName: string;
  startDate: string;
  endDate: string;
  totalDays: number;
  dailyPrice: number;
  rentalSubtotal: number;
  securityDeposit: number;
  serviceFee: number;
  totalAmount: number;
  status: BookingStatus;
  createdAt: string;
}

export interface Review {
  id: string;
  bookingId: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  targetRole: 'lender' | 'renter';
  rating: number;
  comment: string;
  createdAt: string;
}
