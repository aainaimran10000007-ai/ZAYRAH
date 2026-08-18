import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { CATEGORIES } from '../../data/mockData';
import {
  Search,
  MapPin,
  Heart,
  ShoppingBag,
  Bell,
  User,
  ChevronDown,
  Sparkles,
  Store,
  SlidersHorizontal,
  X,
  Clock,
  TrendingUp,
  ShieldCheck,
  LogOut,
  Package,
  Layers,
  HelpCircle,
  Settings,
  ArrowRight,
  Menu,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ZyrahhLogo } from './ZyrahhLogo';

export const Header: React.FC = () => {
  const {
    selectedCity,
    selectedBazaar,
    setIsLocationModalOpen,
    cartCount,
    setIsCartDrawerOpen,
    wishlistCount,
    setIsWishlistDrawerOpen,
    currentUser,
    userRole,
    setUserRole,
    notifications,
    unreadNotificationCount,
    markAllNotificationsRead,
    searchQuery,
    setSearchQuery,
    setSelectedCategory,
    openProductModal,
    openBazaarModal,
    openShopModal,
    allProducts,
    allBazaars,
    allShops,
    setIsAuthModalOpen,
    setAuthModalMode,
    showToast,
  } = useApp();

  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isCategoryMenuOpen, setIsCategoryMenuOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setIsNotificationOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filter search matches
  const trimmedSearch = searchQuery.trim().toLowerCase();
  const matchedProducts = trimmedSearch
    ? allProducts.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmedSearch) ||
          p.category.toLowerCase().includes(trimmedSearch) ||
          p.bazaarName.toLowerCase().includes(trimmedSearch)
      ).slice(0, 4)
    : [];

  const matchedBazaars = trimmedSearch
    ? allBazaars.filter(
        (b) =>
          b.name.toLowerCase().includes(trimmedSearch) ||
          b.city.toLowerCase().includes(trimmedSearch)
      ).slice(0, 3)
    : [];

  const matchedShops = trimmedSearch
    ? allShops.filter(
        (s) =>
          s.name.toLowerCase().includes(trimmedSearch) ||
          s.bazaarName.toLowerCase().includes(trimmedSearch)
      ).slice(0, 3)
    : [];

  const popularSearches = [
    'Bridal Lawn Suits',
    'Tilla Khussa',
    'Anarkali Kundan',
    'Zainab Leather Jacket',
    'Multani Blue Pottery',
    'Kaptaan Chappal',
  ];

  const recentSearches = ['Liberty Market Boutiques', 'Pure Pashmina Shawl', 'Gilgit Chilgoza'];

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-[#043327] text-white text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 overflow-hidden">
            <span className="bg-emerald-600/60 text-emerald-200 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider shrink-0">
              Pakistan Wide
            </span>
            <p className="truncate text-emerald-100/90 text-xs">
              Direct from Ichra, Liberty, Anarkali & Tariq Road • Cash on Delivery across Pakistan • Free Delivery over Rs. 3,500
            </p>
          </div>

          <div className="hidden md:flex items-center gap-4 text-emerald-200 text-xs shrink-0">
            <button
              onClick={() => {
                setUserRole(userRole === 'seller' ? 'customer' : 'seller');
              }}
              className="hover:text-white transition font-medium flex items-center gap-1"
            >
              <Store className="w-3.5 h-3.5" />
              <span>{userRole === 'seller' ? 'Switch to Customer View' : 'Sell on Zyrahh'}</span>
            </button>
            <span className="text-emerald-800">•</span>
            <button
              onClick={() => showToast('WhatsApp Helpline', 'Connecting to 24/7 Zyrahh Concierge: +92 300 1234567', 'info')}
              className="hover:text-white transition"
            >
              Help & WhatsApp: +92 300 1234567
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200 shadow-xs transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 gap-3 sm:gap-6">
            {/* Left: Mobile Menu Toggle & Brand Logo */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
                className="lg:hidden p-2 text-stone-700 hover:text-[#064E3B] hover:bg-stone-100 rounded-lg transition"
                aria-label="Toggle mobile menu"
              >
                <Menu className="w-6 h-6" />
              </button>

              <a href="#" className="flex items-center group shrink-0" aria-label="Zyrahh Homepage">
                <ZyrahhLogo variant="light" size="md" showTagline={true} className="transition-transform group-hover:scale-102" />
              </a>
            </div>

            {/* Location Selector Button */}
            <button
              onClick={() => setIsLocationModalOpen(true)}
              className="hidden sm:flex items-center gap-2.5 px-3 py-2 rounded-xl bg-stone-50 hover:bg-emerald-50 border border-stone-200 hover:border-emerald-300 transition-all text-left max-w-[200px] shrink-0"
              title="Click to change your local city and bazaar"
            >
              <div className="w-7 h-7 rounded-lg bg-emerald-100 text-[#064E3B] flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="flex flex-col overflow-hidden">
                <span className="text-[10px] uppercase font-bold text-stone-400 leading-none tracking-wider">
                  Deliver To
                </span>
                <span className="text-xs font-bold text-stone-800 truncate">
                  {selectedCity || 'All Pakistan'}
                </span>
                <span className="text-[10px] text-stone-500 truncate">
                  {selectedBazaar.replace('All ', '')}
                </span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-stone-400 ml-auto shrink-0" />
            </button>

            {/* Middle: Rich Autocomplete Search Bar */}
            <div ref={searchRef} className="relative flex-1 max-w-xl hidden md:block">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
                  <Search className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  placeholder="Search products, khussas, lawn, Liberty Market, Anarkali..."
                  className="w-full bg-[#F5F5F2] hover:bg-white focus:bg-white border border-stone-200 focus:border-[#064E3B] rounded-full pl-10 pr-10 py-2.5 text-sm text-stone-800 placeholder-stone-400 outline-none transition-all shadow-inner focus:shadow-md"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-stone-400 hover:text-stone-700"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Autocomplete Dropdown */}
              <AnimatePresence>
                {isSearchFocused && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden z-50 max-h-[480px] overflow-y-auto"
                  >
                    {/* If typing query */}
                    {trimmedSearch ? (
                      <div className="p-4 space-y-4">
                        {/* Matched Products */}
                        {matchedProducts.length > 0 && (
                          <div>
                            <div className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-2 flex items-center gap-1.5">
                              <Sparkles className="w-3.5 h-3.5 text-[#064E3B]" />
                              Matching Products
                            </div>
                            <div className="space-y-1">
                              {matchedProducts.map((prod) => (
                                <div
                                  key={prod.id}
                                  onClick={() => {
                                    openProductModal(prod);
                                    setIsSearchFocused(false);
                                  }}
                                  className="flex items-center gap-3 p-2 hover:bg-emerald-50/60 rounded-xl cursor-pointer transition group"
                                >
                                  <img
                                    src={prod.images[0]}
                                    alt={prod.name}
                                    className="w-11 h-11 rounded-lg object-cover border border-stone-200"
                                  />
                                  <div className="flex-1 min-w-0">
                                    <h4 className="text-xs font-semibold text-stone-800 group-hover:text-[#064E3B] truncate">
                                      {prod.name}
                                    </h4>
                                    <p className="text-[11px] text-stone-500 truncate">
                                      {prod.bazaarName} • {prod.sellerName}
                                    </p>
                                  </div>
                                  <div className="text-xs font-bold text-[#064E3B]">
                                    Rs. {prod.price.toLocaleString()}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Matched Bazaars */}
                        {matchedBazaars.length > 0 && (
                          <div className="pt-2 border-t border-stone-100">
                            <div className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-2 flex items-center gap-1.5">
                              <Store className="w-3.5 h-3.5 text-[#064E3B]" />
                              Bazaars & Markets
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {matchedBazaars.map((baz) => (
                                <div
                                  key={baz.id}
                                  onClick={() => {
                                    openBazaarModal(baz);
                                    setIsSearchFocused(false);
                                  }}
                                  className="flex items-center gap-2.5 p-2 bg-stone-50 hover:bg-emerald-50 rounded-xl cursor-pointer border border-stone-200 transition"
                                >
                                  <img
                                    src={baz.coverImage}
                                    alt={baz.name}
                                    className="w-9 h-9 rounded-lg object-cover"
                                  />
                                  <div className="min-w-0">
                                    <div className="text-xs font-bold text-stone-800 truncate">
                                      {baz.name}
                                    </div>
                                    <div className="text-[10px] text-stone-500">
                                      {baz.city} • {baz.shopCount} Shops
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Matched Shops */}
                        {matchedShops.length > 0 && (
                          <div className="pt-2 border-t border-stone-100">
                            <div className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-2 flex items-center gap-1.5">
                              <ShieldCheck className="w-3.5 h-3.5 text-[#064E3B]" />
                              Verified Bazaar Shops
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {matchedShops.map((shop) => (
                                <div
                                  key={shop.id}
                                  onClick={() => {
                                    openShopModal(shop);
                                    setIsSearchFocused(false);
                                  }}
                                  className="flex items-center gap-2.5 p-2 bg-stone-50 hover:bg-emerald-50 rounded-xl cursor-pointer border border-stone-200 transition"
                                >
                                  <img
                                    src={shop.logo}
                                    alt={shop.name}
                                    className="w-8 h-8 rounded-full object-cover border border-stone-300"
                                  />
                                  <div className="min-w-0">
                                    <div className="text-xs font-bold text-stone-800 truncate">
                                      {shop.name}
                                    </div>
                                    <div className="text-[10px] text-stone-500 truncate">
                                      {shop.bazaarName}
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {matchedProducts.length === 0 &&
                          matchedBazaars.length === 0 &&
                          matchedShops.length === 0 && (
                            <div className="text-center py-6 text-stone-500">
                              <Search className="w-8 h-8 mx-auto text-stone-300 mb-2" />
                              <p className="text-xs font-semibold">No direct results for "{searchQuery}"</p>
                              <p className="text-[11px] text-stone-400 mt-1">
                                Try searching for "Liberty", "Khussa", "Lawn", "Kundan", or "Multan".
                              </p>
                            </div>
                          )}
                      </div>
                    ) : (
                      /* If input is empty (show recent and popular) */
                      <div className="p-4 space-y-4">
                        <div>
                          <div className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-2 flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-stone-400" />
                            Recent Searches
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {recentSearches.map((term) => (
                              <button
                                key={term}
                                onClick={() => setSearchQuery(term)}
                                className="text-xs bg-stone-100 hover:bg-emerald-50 hover:text-[#064E3B] text-stone-700 px-3 py-1.5 rounded-lg transition"
                              >
                                {term}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="pt-2 border-t border-stone-100">
                          <div className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-2 flex items-center gap-1.5">
                            <TrendingUp className="w-3.5 h-3.5 text-[#064E3B]" />
                            Trending Bazaar Searches
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {popularSearches.map((term) => (
                              <button
                                key={term}
                                onClick={() => setSearchQuery(term)}
                                className="text-xs bg-emerald-50/80 hover:bg-[#064E3B] hover:text-white text-[#064E3B] px-3 py-1.5 rounded-lg border border-emerald-200 transition font-medium"
                              >
                                {term}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right: Actions (Wishlist, Cart, Notifications, Profile) */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Wishlist Icon */}
              <button
                onClick={() => setIsWishlistDrawerOpen(true)}
                className="relative p-2.5 text-stone-700 hover:text-[#064E3B] hover:bg-emerald-50/70 rounded-xl transition group"
                aria-label="View Wishlist"
              >
                <Heart className="w-5 h-5 group-hover:scale-110 transition-transform" />
                {wishlistCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 bg-rose-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                    {wishlistCount}
                  </span>
                )}
              </button>

              {/* Cart Icon */}
              <button
                onClick={() => setIsCartDrawerOpen(true)}
                className="relative p-2.5 text-stone-700 hover:text-[#064E3B] hover:bg-emerald-50/70 rounded-xl transition group flex items-center gap-2"
                aria-label="View Cart"
              >
                <div className="relative">
                  <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform text-[#064E3B]" />
                  {cartCount > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 bg-[#064E3B] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                      {cartCount}
                    </span>
                  )}
                </div>
                <div className="hidden xl:flex flex-col text-left leading-none">
                  <span className="text-[10px] text-stone-400 font-bold uppercase">Cart</span>
                  <span className="text-xs font-bold text-stone-800">
                    {cartCount > 0 ? `${cartCount} Items` : 'Rs. 0'}
                  </span>
                </div>
              </button>

              {/* Notifications Dropdown */}
              <div ref={notifRef} className="relative">
                <button
                  onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                  className="relative p-2.5 text-stone-700 hover:text-[#064E3B] hover:bg-emerald-50/70 rounded-xl transition"
                  aria-label="Notifications"
                >
                  <Bell className="w-5 h-5" />
                  {unreadNotificationCount > 0 && (
                    <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-amber-500 rounded-full ring-2 ring-white animate-pulse" />
                  )}
                </button>

                <AnimatePresence>
                  {isNotificationOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden z-50"
                    >
                      <div className="p-4 bg-[#064E3B] text-white flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Bell className="w-4 h-4 text-emerald-300" />
                          <span className="text-sm font-semibold">Notifications & Alerts</span>
                        </div>
                        {unreadNotificationCount > 0 && (
                          <button
                            onClick={markAllNotificationsRead}
                            className="text-[11px] text-emerald-200 hover:text-white underline"
                          >
                            Mark all read
                          </button>
                        )}
                      </div>

                      <div className="max-h-80 overflow-y-auto divide-y divide-stone-100">
                        {notifications.map((n) => (
                          <div
                            key={n.id}
                            className={`p-3.5 hover:bg-stone-50 transition cursor-pointer ${
                              !n.read ? 'bg-emerald-50/40' : ''
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <h5 className="text-xs font-bold text-stone-800">{n.title}</h5>
                              <span className="text-[10px] text-stone-400 shrink-0">{n.timestamp}</span>
                            </div>
                            <p className="text-xs text-stone-600 mt-1 leading-relaxed">{n.message}</p>
                          </div>
                        ))}
                      </div>

                      <div className="p-3 bg-stone-50 border-t border-stone-100 text-center">
                        <span className="text-[11px] text-stone-500">
                          Automated updates from your bazaar shops & orders
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Profile Avatar / Menu */}
              <div ref={profileRef} className="relative">
                {currentUser ? (
                  <button
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-stone-100 transition border border-transparent hover:border-stone-200"
                    aria-label="User profile menu"
                  >
                    <img
                      src={currentUser.avatar}
                      alt={currentUser.name}
                      className="w-8 h-8 rounded-full object-cover border-2 border-emerald-600 shadow-xs"
                    />
                    <div className="hidden lg:flex flex-col text-left leading-none">
                      <span className="text-xs font-bold text-stone-800 truncate max-w-[90px]">
                        {currentUser.name.split(' ')[0]}
                      </span>
                      <span className="text-[10px] text-[#064E3B] font-semibold capitalize">
                        {userRole}
                      </span>
                    </div>
                    <ChevronDown className="w-3 h-3 text-stone-400 hidden lg:block" />
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setAuthModalMode('login');
                      setIsAuthModalOpen(true);
                    }}
                    className="bg-[#064E3B] hover:bg-[#043327] text-white text-xs font-semibold px-4 py-2 rounded-xl transition shadow-xs flex items-center gap-1.5"
                  >
                    <User className="w-3.5 h-3.5" />
                    <span>Sign In</span>
                  </button>
                )}

                {/* Profile Dropdown */}
                <AnimatePresence>
                  {isProfileOpen && currentUser && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden z-50"
                    >
                      {/* User Header */}
                      <div className="p-4 bg-stone-50 border-b border-stone-200 flex items-center gap-3">
                        <img
                          src={currentUser.avatar}
                          alt={currentUser.name}
                          className="w-12 h-12 rounded-full object-cover border-2 border-[#064E3B]"
                        />
                        <div className="overflow-hidden">
                          <h4 className="text-sm font-bold text-stone-800 truncate">{currentUser.name}</h4>
                          <p className="text-xs text-stone-500 truncate">{currentUser.email}</p>
                          <div className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full bg-emerald-100 text-[#064E3B] text-[10px] font-bold uppercase">
                            <span>Role: {userRole}</span>
                          </div>
                        </div>
                      </div>

                      {/* Demo Role Switcher for instant evaluation */}
                      <div className="p-3 bg-emerald-50/60 border-b border-emerald-100">
                        <span className="text-[10px] font-bold uppercase text-emerald-900 tracking-wider block mb-1.5">
                          Switch Role Experience:
                        </span>
                        <div className="grid grid-cols-3 gap-1">
                          {(['customer', 'seller', 'admin'] as const).map((r) => (
                            <button
                              key={r}
                              onClick={() => setUserRole(r)}
                              className={`text-[11px] py-1 rounded-lg font-semibold capitalize transition ${
                                userRole === r
                                  ? 'bg-[#064E3B] text-white shadow-xs'
                                  : 'bg-white text-stone-700 hover:bg-emerald-100'
                              }`}
                            >
                              {r}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Navigation links inside profile */}
                      <div className="p-2 space-y-0.5">
                        <button
                          onClick={() => {
                            showToast('My Profile', 'Viewing profile details for ' + currentUser.name, 'info');
                            setIsProfileOpen(false);
                          }}
                          className="w-full flex items-center gap-3 px-3 py-2 text-xs font-medium text-stone-700 hover:bg-stone-100 rounded-xl transition text-left"
                        >
                          <User className="w-4 h-4 text-stone-500" />
                          <span>My Profile & Addresses</span>
                        </button>

                        <button
                          onClick={() => {
                            showToast('My Orders', 'Viewing your recent bazaar purchases & tracking.', 'info');
                            setIsProfileOpen(false);
                          }}
                          className="w-full flex items-center gap-3 px-3 py-2 text-xs font-medium text-stone-700 hover:bg-stone-100 rounded-xl transition text-left"
                        >
                          <Package className="w-4 h-4 text-stone-500" />
                          <span>My Orders & Live Tracking</span>
                        </button>

                        <button
                          onClick={() => {
                            setIsWishlistDrawerOpen(true);
                            setIsProfileOpen(false);
                          }}
                          className="w-full flex items-center gap-3 px-3 py-2 text-xs font-medium text-stone-700 hover:bg-stone-100 rounded-xl transition text-left"
                        >
                          <Heart className="w-4 h-4 text-stone-500" />
                          <span>Saved Wishlist ({wishlistCount})</span>
                        </button>

                        <button
                          onClick={() => {
                            showToast('Settings', 'Account and notification preferences.', 'info');
                            setIsProfileOpen(false);
                          }}
                          className="w-full flex items-center gap-3 px-3 py-2 text-xs font-medium text-stone-700 hover:bg-stone-100 rounded-xl transition text-left"
                        >
                          <Settings className="w-4 h-4 text-stone-500" />
                          <span>Settings & Security</span>
                        </button>

                        <button
                          onClick={() => {
                            showToast('Support Concierge', 'WhatsApp / Call Support is active 24/7.', 'info');
                            setIsProfileOpen(false);
                          }}
                          className="w-full flex items-center gap-3 px-3 py-2 text-xs font-medium text-stone-700 hover:bg-stone-100 rounded-xl transition text-left"
                        >
                          <HelpCircle className="w-4 h-4 text-stone-500" />
                          <span>Help & Pakistani Bazaar Concierge</span>
                        </button>
                      </div>

                      {/* Logout */}
                      <div className="p-2 border-t border-stone-100">
                        <button
                          onClick={() => {
                            showToast('Logged Out', 'You have been logged out safely.', 'info');
                            setIsProfileOpen(false);
                          }}
                          className="w-full flex items-center gap-3 px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 rounded-xl transition text-left"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Logout</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Secondary Sub-Navbar: Categories Mega Menu & Direct Links */}
          <div className="hidden lg:flex items-center justify-between py-2.5 border-t border-stone-100 text-xs">
            <div className="flex items-center gap-6">
              {/* All Categories Mega Menu Trigger */}
              <div
                className="relative"
                onMouseEnter={() => setIsCategoryMenuOpen(true)}
                onMouseLeave={() => setIsCategoryMenuOpen(false)}
              >
                <button className="flex items-center gap-2 font-bold text-stone-800 hover:text-[#064E3B] transition py-1">
                  <Layers className="w-4 h-4 text-[#064E3B]" />
                  <span>All Bazaar Categories</span>
                  <ChevronDown className="w-3.5 h-3.5 text-stone-400" />
                </button>

                {/* Mega Menu Dropdown */}
                <AnimatePresence>
                  {isCategoryMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      className="absolute top-full left-0 mt-1 w-[720px] bg-white rounded-2xl shadow-2xl border border-stone-200 p-6 z-50 grid grid-cols-3 gap-6"
                    >
                      {CATEGORIES.map((cat) => (
                        <div
                          key={cat.id}
                          className="group cursor-pointer"
                          onClick={() => {
                            setSelectedCategory(cat.name);
                            setIsCategoryMenuOpen(false);
                            const el = document.getElementById('featured-products-section');
                            el?.scrollIntoView({ behavior: 'smooth' });
                          }}
                        >
                          <div className="flex items-center gap-2 mb-1.5">
                            <img
                              src={cat.image}
                              alt={cat.name}
                              className="w-8 h-8 rounded-lg object-cover"
                            />
                            <h4 className="text-xs font-bold text-stone-900 group-hover:text-[#064E3B] transition">
                              {cat.name}
                            </h4>
                          </div>
                          <ul className="space-y-1 pl-10">
                            {cat.subcategories.slice(0, 3).map((sub) => (
                              <li key={sub} className="text-[11px] text-stone-500 hover:text-stone-900 transition">
                                • {sub}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Direct Fast Category Links */}
              <button
                onClick={() => {
                  setSelectedCategory('Unstitched Lawn & Fabrics');
                  document.getElementById('featured-products-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="font-medium text-stone-600 hover:text-[#064E3B] transition"
              >
                Unstitched Lawn
              </button>

              <button
                onClick={() => {
                  setSelectedCategory('Traditional Khussa & Footwear');
                  document.getElementById('featured-products-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="font-medium text-stone-600 hover:text-[#064E3B] transition"
              >
                Khussa & Footwear
              </button>

              <button
                onClick={() => {
                  setSelectedCategory('Jewelry, Kundan & Zari');
                  document.getElementById('featured-products-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="font-medium text-stone-600 hover:text-[#064E3B] transition"
              >
                Kundan Jewelry
              </button>

              <button
                onClick={() => {
                  setSelectedCategory('Bridal & Formal Wear');
                  document.getElementById('featured-products-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="font-medium text-stone-600 hover:text-[#064E3B] transition"
              >
                Bridal Couture
              </button>

              <button
                onClick={() => {
                  setSelectedCategory('Multani Crafts & Home Decor');
                  document.getElementById('featured-products-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="font-medium text-stone-600 hover:text-[#064E3B] transition"
              >
                Multani Blue Pottery
              </button>
            </div>

            <div className="flex items-center gap-4 text-stone-600">
              <a
                href="#markets-near-you"
                className="font-semibold text-emerald-800 hover:text-emerald-950 flex items-center gap-1 transition"
              >
                <Store className="w-3.5 h-3.5" />
                <span>Explore Bazaars</span>
              </a>
              <a
                href="#featured-sellers"
                className="font-semibold text-stone-700 hover:text-[#064E3B] flex items-center gap-1 transition"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Verified Shops</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileNavOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsMobileNavOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative w-80 max-w-[85vw] bg-white h-full shadow-2xl flex flex-col z-10 overflow-y-auto"
            >
              <div className="p-4 bg-[#064E3B] text-white flex items-center justify-between">
                <ZyrahhLogo variant="dark" size="sm" showTagline={true} />
                <button
                  onClick={() => setIsMobileNavOpen(false)}
                  className="text-emerald-200 hover:text-white p-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Location Selector */}
              <div className="p-4 bg-stone-50 border-b border-stone-200">
                <button
                  onClick={() => {
                    setIsMobileNavOpen(false);
                    setIsLocationModalOpen(true);
                  }}
                  className="w-full flex items-center gap-3 p-2.5 bg-white border border-stone-200 rounded-xl text-left shadow-xs"
                >
                  <MapPin className="w-5 h-5 text-[#064E3B] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[10px] uppercase font-bold text-stone-400">Selected Location</div>
                    <div className="text-xs font-bold text-stone-800 truncate">{selectedCity}</div>
                    <div className="text-[11px] text-stone-500 truncate">{selectedBazaar}</div>
                  </div>
                </button>
              </div>

              {/* Categories list */}
              <div className="p-4 flex-1">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-3">
                  Shop by Category
                </h4>
                <div className="space-y-1.5">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setSelectedCategory(cat.name);
                        setIsMobileNavOpen(false);
                        document.getElementById('featured-products-section')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-emerald-50 text-left transition text-stone-800"
                    >
                      <img src={cat.image} alt={cat.name} className="w-7 h-7 rounded-lg object-cover" />
                      <span className="text-xs font-medium">{cat.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 border-t border-stone-200 bg-stone-50">
                <button
                  onClick={() => {
                    setIsMobileNavOpen(false);
                    setUserRole(userRole === 'seller' ? 'customer' : 'seller');
                  }}
                  className="w-full bg-[#064E3B] text-white py-2.5 rounded-xl text-xs font-semibold"
                >
                  {userRole === 'seller' ? 'Switch to Customer View' : 'Register Shop as Seller'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
