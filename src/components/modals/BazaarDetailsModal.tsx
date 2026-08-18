import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  X,
  MapPin,
  Store,
  Star,
  ShieldCheck,
  Package,
  ArrowRight,
  Sparkles,
  ShoppingBag,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const BazaarDetailsModal: React.FC = () => {
  const {
    selectedBazaarDetail,
    closeBazaarModal,
    allShops,
    allProducts,
    openShopModal,
    openProductModal,
    addToCart,
  } = useApp();

  if (!selectedBazaarDetail) return null;

  const bazaar = selectedBazaarDetail;

  // Shops in this bazaar
  const bazaarShops = allShops.filter(
    (s) => s.bazaarId === bazaar.id || s.bazaarName.toLowerCase().includes(bazaar.name.toLowerCase())
  );

  // Products from this bazaar
  const bazaarProducts = allProducts.filter(
    (p) => p.bazaarId === bazaar.id || p.bazaarName.toLowerCase().includes(bazaar.name.toLowerCase())
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/65 backdrop-blur-sm"
          onClick={closeBazaarModal}
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-stone-200 overflow-hidden z-10 my-8 max-h-[90vh] flex flex-col"
        >
          {/* Cover Header */}
          <div className="relative h-60 sm:h-72 overflow-hidden bg-stone-900 shrink-0">
            <img
              src={bazaar.coverImage}
              alt={bazaar.name}
              className="w-full h-full object-cover brightness-[0.60]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

            <button
              onClick={closeBazaarModal}
              className="absolute top-4 right-4 text-white/80 hover:text-white bg-black/40 hover:bg-black/60 p-2 rounded-full backdrop-blur-xs transition"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
              <div className="flex items-center gap-2">
                <span className="bg-[#064E3B] text-[#FAF6EE] text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {bazaar.city}
                </span>
                {bazaar.established && (
                  <span className="bg-white/20 text-white text-xs font-medium px-2.5 py-1 rounded-full backdrop-blur-xs">
                    Historic Market • Est. {bazaar.established}
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-4xl font-serif-luxury font-bold leading-tight">
                {bazaar.name}
              </h1>
              <p className="text-xs sm:text-sm text-stone-200 line-clamp-1">{bazaar.address}</p>
            </div>
          </div>

          {/* Scrollable Content */}
          <div className="overflow-y-auto p-6 sm:p-8 flex-1 space-y-8">
            {/* Description & Specialties */}
            <div className="space-y-4">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-1.5">
                  About this Market
                </h3>
                <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                  {bazaar.description}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-2">
                  Iconic Specialties & Crafts:
                </h3>
                <div className="flex flex-wrap gap-2">
                  {bazaar.famousFor.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-emerald-50 text-[#064E3B] px-3 py-1.5 rounded-xl font-semibold border border-emerald-200 flex items-center gap-1.5"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Verified Shops in this Bazaar */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-stone-200 pb-2">
                <h3 className="text-base font-bold text-stone-900 flex items-center gap-2">
                  <Store className="w-4 h-4 text-[#064E3B]" />
                  <span>Verified Shops ({bazaarShops.length})</span>
                </h3>
                <span className="text-xs text-stone-500">Physical shopfronts with digital ordering</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {bazaarShops.map((shop) => (
                  <div
                    key={shop.id}
                    onClick={() => {
                      closeBazaarModal();
                      openShopModal(shop);
                    }}
                    className="p-4 rounded-2xl bg-[#FAF9F5] border border-stone-200 hover:border-emerald-600/50 hover:shadow-md transition cursor-pointer flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={shop.logo}
                        alt={shop.name}
                        className="w-12 h-12 rounded-xl object-cover border border-stone-200"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1">
                          <h4 className="text-xs font-bold text-stone-900 group-hover:text-[#064E3B] truncate">
                            {shop.name}
                          </h4>
                          {shop.verified && (
                            <ShieldCheck className="w-3 h-3 text-[#064E3B] shrink-0" />
                          )}
                        </div>
                        <p className="text-[11px] text-stone-500 truncate">{shop.shopNumber}</p>
                        <div className="flex items-center gap-1 text-[11px] text-amber-500 mt-0.5">
                          <Star className="w-3 h-3 fill-amber-400" />
                          <span className="font-bold text-stone-700">{shop.rating}</span>
                          <span className="text-stone-400">({shop.totalProducts} items)</span>
                        </div>
                      </div>
                    </div>

                    <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-[#064E3B] group-hover:translate-x-1 transition shrink-0" />
                  </div>
                ))}
              </div>
            </div>

            {/* Products from this Bazaar */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-stone-200 pb-2">
                <h3 className="text-base font-bold text-stone-900 flex items-center gap-2">
                  <Package className="w-4 h-4 text-[#064E3B]" />
                  <span>Items from {bazaar.name}</span>
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {bazaarProducts.map((prod) => (
                  <div
                    key={prod.id}
                    onClick={() => {
                      closeBazaarModal();
                      openProductModal(prod);
                    }}
                    className="bg-white rounded-xl p-3 border border-stone-200 hover:border-[#064E3B] transition cursor-pointer group flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-square rounded-lg overflow-hidden mb-2 bg-stone-100">
                        <img
                          src={prod.images[0]}
                          alt={prod.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                        />
                      </div>
                      <h4 className="text-xs font-bold text-stone-900 group-hover:text-[#064E3B] truncate">
                        {prod.name}
                      </h4>
                      <p className="text-[10px] text-stone-500">{prod.sellerName}</p>
                    </div>

                    <div className="mt-2 pt-2 border-t border-stone-100 flex items-center justify-between">
                      <span className="text-xs font-bold text-[#064E3B]">
                        Rs. {prod.price.toLocaleString()}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(prod);
                        }}
                        className="p-1.5 rounded-lg bg-emerald-100 hover:bg-[#064E3B] text-[#064E3B] hover:text-white transition"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
