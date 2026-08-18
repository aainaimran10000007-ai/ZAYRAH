export interface Product {
  id: string;
  name: string;
  slug: string;
  tagline?: string;
  description: string;
  price: number; // in PKR
  originalPrice?: number; // in PKR (for discount display)
  discountPercent?: number;
  rating: number;
  reviewCount: number;
  category: string;
  subCategory?: string;
  bazaarId: string;
  bazaarName: string;
  city: string;
  sellerId: string;
  sellerName: string;
  sellerVerified: boolean;
  images: string[];
  stock: number;
  isTrending?: boolean;
  isBestSeller?: boolean;
  isLatest?: boolean;
  isRecommended?: boolean;
  viewsCount?: number;
  salesCount?: number;
  variants?: {
    type: 'size' | 'color' | 'material' | 'weight';
    options: string[];
  }[];
  specifications?: Record<string, string>;
  createdAt: string;
}

export interface Bazaar {
  id: string;
  name: string;
  city: string;
  coverImage: string;
  description: string;
  famousFor: string[];
  shopCount: number;
  productCount: number;
  established?: string;
  address: string;
  featured?: boolean;
}

export interface SellerShop {
  id: string;
  name: string;
  tagline: string;
  bazaarId: string;
  bazaarName: string;
  city: string;
  isPhysicalShop: boolean;
  shopNumber?: string;
  bannerImage: string;
  logo: string;
  rating: number;
  reviewCount: number;
  totalProducts: number;
  joinedDate: string;
  verified: boolean;
  phone?: string;
  description: string;
  categories: string[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  itemCount: number;
  image: string;
  description: string;
  subcategories: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVariant?: Record<string, string>;
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  userCity: string;
  avatar?: string;
  rating: number;
  date: string;
  comment: string;
  verifiedPurchase: boolean;
  helpfulCount: number;
}

export interface Testimonial {
  id: string;
  userName: string;
  role: string;
  city: string;
  avatar: string;
  rating: number;
  content: string;
  bazaarMentioned: string;
}

export interface UserLocation {
  city: string;
  bazaar?: string;
}

export type UserRole = 'customer' | 'seller' | 'admin';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  city: string;
  phone?: string;
  sellerShopId?: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
  duration?: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'order' | 'bazaar' | 'promo' | 'system';
  link?: string;
}
