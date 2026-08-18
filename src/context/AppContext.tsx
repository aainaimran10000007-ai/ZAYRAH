import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Bazaar, CartItem, NotificationItem, Product, SellerShop, ToastMessage, UserProfile, UserRole } from '../types';
import { PRODUCTS, BAZAARS, SELLER_SHOPS, INITIAL_NOTIFICATIONS } from '../data/mockData';

interface AppContextType {
  // User & Role State
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  currentUser: UserProfile | null;
  setCurrentUser: React.Dispatch<React.SetStateAction<UserProfile | null>>;
  
  // Location
  selectedCity: string;
  selectedBazaar: string;
  isLocationModalOpen: boolean;
  setIsLocationModalOpen: (open: boolean) => void;
  hasLocationOnboarded: boolean;
  setLocation: (city: string, bazaar?: string) => void;
  skipLocationOnboarding: () => void;

  // Cart
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number, selectedVariant?: Record<string, string>) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;
  cartCount: number;
  cartTotal: number;

  // Wishlist
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  isWishlistDrawerOpen: boolean;
  setIsWishlistDrawerOpen: (open: boolean) => void;
  wishlistCount: number;

  // Browsing & Filters
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string | null;
  setSelectedCategory: (category: string | null) => void;
  selectedBazaarFilter: string | null;
  setSelectedBazaarFilter: (bazaarId: string | null) => void;
  recentlyViewed: Product[];
  addRecentlyViewed: (product: Product) => void;
  clearRecentlyViewed: () => void;

  // Modals & Details
  quickViewProduct: Product | null;
  openProductModal: (product: Product) => void;
  closeProductModal: () => void;
  
  selectedBazaarDetail: Bazaar | null;
  openBazaarModal: (bazaar: Bazaar) => void;
  closeBazaarModal: () => void;

  selectedShopDetail: SellerShop | null;
  openShopModal: (shop: SellerShop) => void;
  closeShopModal: () => void;

  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  authModalMode: 'login' | 'register';
  setAuthModalMode: (mode: 'login' | 'register') => void;

  // Notifications & Toasts
  notifications: NotificationItem[];
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  unreadNotificationCount: number;
  
  toasts: ToastMessage[];
  showToast: (title: string, message: string, type?: 'success' | 'info' | 'warning' | 'error', duration?: number) => void;
  removeToast: (id: string) => void;

  // All catalog entities
  allProducts: Product[];
  allBazaars: Bazaar[];
  allShops: SellerShop[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const ONBOARDING_STORAGE_KEY = 'zayrah_location_onboarded_v1';
const CITY_STORAGE_KEY = 'zayrah_selected_city_v1';
const BAZAAR_STORAGE_KEY = 'zayrah_selected_bazaar_v1';

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Role & User
  const [userRole, setUserRoleState] = useState<UserRole>('customer');
  const [currentUser, setCurrentUser] = useState<UserProfile | null>({
    id: 'usr-1',
    name: 'Amina Farooq',
    email: 'amina.farooq@example.com',
    role: 'customer',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    city: 'Lahore',
    phone: '+92 321 4589210',
  });

  // Location onboarding & state
  const [hasLocationOnboarded, setHasLocationOnboarded] = useState<boolean>(() => {
    try {
      return localStorage.getItem(ONBOARDING_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [selectedCity, setSelectedCity] = useState<string>(() => {
    try {
      return localStorage.getItem(CITY_STORAGE_KEY) || 'Lahore';
    } catch {
      return 'Lahore';
    }
  });

  const [selectedBazaar, setSelectedBazaar] = useState<string>(() => {
    try {
      return localStorage.getItem(BAZAAR_STORAGE_KEY) || 'All Lahore Bazaars';
    } catch {
      return 'All Lahore Bazaars';
    }
  });

  const [isLocationModalOpen, setIsLocationModalOpen] = useState<boolean>(() => {
    try {
      const onboarded = localStorage.getItem(ONBOARDING_STORAGE_KEY);
      return !onboarded;
    } catch {
      return true;
    }
  });

  // Cart state
  const [cart, setCart] = useState<CartItem[]>(() => {
    return [
      {
        product: PRODUCTS[0], // Hand-Embroidered Zari Chiffon Festive Suit
        quantity: 1,
        selectedVariant: { color: 'Emerald Green', size: 'Unstitched' },
      },
    ];
  });

  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState<boolean>(false);

  // Wishlist state
  const [wishlist, setWishlist] = useState<string[]>(['prod-2', 'prod-3']);
  const [isWishlistDrawerOpen, setIsWishlistDrawerOpen] = useState<boolean>(false);

  // Recently Viewed state
  const [recentlyViewed, setRecentlyViewed] = useState<Product[]>([PRODUCTS[1], PRODUCTS[4], PRODUCTS[5]]);

  // Navigation, Search & Filters
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedBazaarFilter, setSelectedBazaarFilter] = useState<string | null>(null);

  // Modals
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [selectedBazaarDetail, setSelectedBazaarDetail] = useState<Bazaar | null>(null);
  const [selectedShopDetail, setSelectedShopDetail] = useState<SellerShop | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');

  // Notifications & Toasts
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Entities
  const allProducts = PRODUCTS;
  const allBazaars = BAZAARS;
  const allShops = SELLER_SHOPS;

  const showToast = (title: string, message: string, type: 'success' | 'info' | 'warning' | 'error' = 'success', duration = 4000) => {
    const id = 'toast-' + Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, title, message, type, duration }]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const setUserRole = (role: UserRole) => {
    setUserRoleState(role);
    if (role === 'seller') {
      setCurrentUser({
        id: 'usr-seller-1',
        name: 'Ustad Farooq (Seller)',
        email: 'farooq.khussa@zyrahh.pk',
        role: 'seller',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
        city: 'Lahore',
        phone: '+92 300 4581290',
        sellerShopId: 'shop-ichra-khussa-house',
      });
      showToast('Switched to Seller Mode', 'You are now viewing Zyrahh as Ustad Farooq (Ichra Bazaar Shop Owner).', 'info');
    } else if (role === 'admin') {
      setCurrentUser({
        id: 'usr-admin-1',
        name: 'Zyrahh Admin HQ',
        email: 'admin.moderation@zyrahh.pk',
        role: 'admin',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80',
        city: 'Lahore',
      });
      showToast('Switched to Administrator Mode', 'Full marketplace moderation and oversight active.', 'info');
    } else {
      setCurrentUser({
        id: 'usr-1',
        name: 'Amina Farooq',
        email: 'amina.farooq@example.com',
        role: 'customer',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
        city: 'Lahore',
        phone: '+92 321 4589210',
      });
      showToast('Switched to Customer Mode', 'Exploring bazaars and shops as a customer.', 'info');
    }
  };

  const setLocation = (city: string, bazaar?: string) => {
    const baz = bazaar || `All ${city} Bazaars`;
    setSelectedCity(city);
    setSelectedBazaar(baz);
    setHasLocationOnboarded(true);
    setIsLocationModalOpen(false);

    try {
      localStorage.setItem(CITY_STORAGE_KEY, city);
      localStorage.setItem(BAZAAR_STORAGE_KEY, baz);
      localStorage.setItem(ONBOARDING_STORAGE_KEY, 'true');
    } catch {
      // ignore
    }

    showToast('Location Updated 📍', `Now showing markets and products around ${city} (${baz}).`, 'success');
  };

  const skipLocationOnboarding = () => {
    setHasLocationOnboarded(true);
    setIsLocationModalOpen(false);
    try {
      localStorage.setItem(ONBOARDING_STORAGE_KEY, 'true');
    } catch {
      // ignore
    }
    showToast('Browsing All Pakistan', 'You can change your city anytime from the top navigation bar.', 'info');
  };

  // Cart operations
  const addToCart = (product: Product, quantity = 1, selectedVariant?: Record<string, string>) => {
    if (product.stock <= 0) {
      showToast('Out of Stock', `${product.name} is currently out of stock.`, 'warning');
      return;
    }

    setCart((prev) => {
      const existingIndex = prev.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        const newQty = updated[existingIndex].quantity + quantity;
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: Math.min(newQty, product.stock),
          selectedVariant: selectedVariant || updated[existingIndex].selectedVariant,
        };
        return updated;
      } else {
        return [...prev, { product, quantity: Math.min(quantity, product.stock), selectedVariant }];
      }
    });

    addRecentlyViewed(product);
    showToast('Added to Cart 🛍️', `${product.name} has been added to your shopping bag.`, 'success');
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
    showToast('Item Removed', 'Product removed from your shopping bag.', 'info');
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => {
        if (item.product.id === productId) {
          const clamped = Math.min(quantity, item.product.stock);
          return { ...item, quantity: clamped };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);

  // Wishlist operations
  const toggleWishlist = (productId: string) => {
    const product = allProducts.find((p) => p.id === productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('Removed from Wishlist', `${product?.name || 'Product'} removed from your saved items.`, 'info');
        return prev.filter((id) => id !== productId);
      } else {
        showToast('Saved to Wishlist ❤️', `${product?.name || 'Product'} saved to your wishlist.`, 'success');
        return [...prev, productId];
      }
    });
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);
  const wishlistCount = wishlist.length;

  // Recently Viewed operations
  const addRecentlyViewed = (product: Product) => {
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((p) => p.id !== product.id);
      return [product, ...filtered].slice(0, 8);
    });
  };

  const clearRecentlyViewed = () => {
    setRecentlyViewed([]);
  };

  // Modals
  const openProductModal = (product: Product) => {
    setQuickViewProduct(product);
    addRecentlyViewed(product);
  };

  const closeProductModal = () => {
    setQuickViewProduct(null);
  };

  const openBazaarModal = (bazaar: Bazaar) => {
    setSelectedBazaarDetail(bazaar);
  };

  const closeBazaarModal = () => {
    setSelectedBazaarDetail(null);
  };

  const openShopModal = (shop: SellerShop) => {
    setSelectedShopDetail(shop);
  };

  const closeShopModal = () => {
    setSelectedShopDetail(null);
  };

  // Notifications
  const markNotificationAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    showToast('Notifications Marked Read', 'All alerts have been cleared.', 'info');
  };

  const unreadNotificationCount = notifications.filter((n) => !n.read).length;

  return (
    <AppContext.Provider
      value={{
        userRole,
        setUserRole,
        currentUser,
        setCurrentUser,
        selectedCity,
        selectedBazaar,
        isLocationModalOpen,
        setIsLocationModalOpen,
        hasLocationOnboarded,
        setLocation,
        skipLocationOnboarding,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        cartCount,
        cartTotal,
        wishlist,
        toggleWishlist,
        isWishlisted,
        isWishlistDrawerOpen,
        setIsWishlistDrawerOpen,
        wishlistCount,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        selectedBazaarFilter,
        setSelectedBazaarFilter,
        recentlyViewed,
        addRecentlyViewed,
        clearRecentlyViewed,
        quickViewProduct,
        openProductModal,
        closeProductModal,
        selectedBazaarDetail,
        openBazaarModal,
        closeBazaarModal,
        selectedShopDetail,
        openShopModal,
        closeShopModal,
        isAuthModalOpen,
        setIsAuthModalOpen,
        authModalMode,
        setAuthModalMode,
        notifications,
        markNotificationAsRead,
        markAllNotificationsRead,
        unreadNotificationCount,
        toasts,
        showToast,
        removeToast,
        allProducts,
        allBazaars,
        allShops,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
