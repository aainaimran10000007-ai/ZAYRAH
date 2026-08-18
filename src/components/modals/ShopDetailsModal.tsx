import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  X,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
  Package,
  Calendar,
  Store,
  ShoppingBag,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ShopDetailsModal: React.FC = () => {
  const {
    selectedShopDetail,
    closeShopModal,
    allProducts,
    openProductModal,
    addToCart,
    showToast,
  } = useApp();

  if (!selectedShopDetail) return null;

  const shop = selectedShopDetail;

  // Products belonging to this shop
  const shopProducts = allProducts.filter((p) => p.sellerId === shop.id);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/65 backdrop-blur-sm"
          onClick={closeShopModal}
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-stone-200 overflow-hidden z-10 my-8 max-h-[90vh] flex flex-col"
        >
          {/* Shop Banner Header */}
          <div className="relative h-44 sm:h-52 overflow-hidden bg-stone-900 shrink-0">
            <img
              src={shop.bannerImage}
              alt={shop.name}
              className="w-full h-full object-cover brightness-[0.65]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

            <button
              onClick={closeShopModal}
              className="absolute top-4 right-4 text-white/80 hover:text-white bg-black/40 hover:bg-black/60 p-2 rounded-full backdrop-blur-xs transition"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Shop Avatar & Info Header */}
          <div className="px-6 sm:px-8 pb-4 pt-0 relative border-b border-stone-200 shrink-0 bg-white">
            <div className="-mt-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="flex items-end gap-4">
                <div className="relative">
                  <img
                    src={shop.logo}
                    alt={shop.name}
                    className="w-20 h-20 rounded-2xl object-cover border-4 border-white shadow-xl bg-white"
                  />
                  {shop.verified && (
                    <div className="absolute -bottom-1 -right-1 bg-[#064E3B] text-[#FAF6EE] p-1 rounded-full ring-2 ring-white">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                  )}
                </div>

                <div className="mb-1">
                  <div className="flex items-center gap-2">
                    <h1 className="text-xl sm:text-2xl font-serif-luxury font-bold text-stone-900 leading-tight">
                      {shop.name}
                    </h1>
                  </div>
                  <p className="text-xs text-stone-500">{shop.tagline}</p>
                </div>
              </div>

              {/* Rating & Contact pill */}
              <div className="flex items-center gap-3">
                <div className="bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="text-xs font-bold text-stone-800">{shop.rating}</span>
                  <span className="text-[11px] text-stone-400">({shop.reviewCount} reviews)</span>
                </div>

                {shop.phone && (
                  <button
                    onClick={() => showToast('Direct Shop Call', `Connecting to ${shop.name}: ${shop.phone}`, 'info')}
                    className="bg-emerald-50 text-[#064E3B] hover:bg-emerald-100 border border-emerald-200 px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Shop</span>
                  </button>
                )}
              </div>
            </div>

            {/* Badges bar */}
            <div className="mt-4 pt-3 border-t border-stone-100 flex flex-wrap items-center gap-4 text-xs text-stone-600">
              <div className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#064E3B]" />
                <span>{shop.shopNumber || shop.bazaarName}, {shop.city}</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-stone-400" />
                <span>On Zyrahh since {shop.joinedDate}</span>
              </div>
              <div className="flex items-center gap-1 text-emerald-800 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>100% Physical Stall Verified</span>
              </div>
            </div>
          </div>

          {/* Scrollable Catalog */}
          <div className="overflow-y-auto p-6 sm:p-8 flex-1 space-y-6">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-1.5">
                About The Artisan / Shopkeeper
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                {shop.description}
              </p>
            </div>

            {/* Products List */}
            <div className="space-y-4 pt-2">
              <div className="flex items-center justify-between border-b border-stone-200 pb-2">
                <h3 className="text-base font-bold text-stone-900 flex items-center gap-2">
                  <Package className="w-4 h-4 text-[#064E3B]" />
                  <span>Shop Catalog ({shopProducts.length} Items)</span>
                </h3>
              </div>

              {shopProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {shopProducts.map((prod) => (
                    <div
                      key={prod.id}
                      onClick={() => {
                        closeShopModal();
                        openProductModal(prod);
                      }}
                      className="bg-white rounded-2xl p-3 border border-stone-200 hover:border-[#064E3B] hover:shadow-md transition cursor-pointer group flex flex-col justify-between"
                    >
                      <div>
                        <div className="aspect-square rounded-xl overflow-hidden mb-2 bg-stone-100 relative">
                          <img
                            src={prod.images[0]}
                            alt={prod.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                          />
                          {prod.discountPercent && (
                            <span className="absolute top-2 left-2 bg-rose-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                              -{prod.discountPercent}%
                            </span>
                          )}
                        </div>
                        <h4 className="text-xs font-bold text-stone-900 group-hover:text-[#064E3B] truncate">
                          {prod.name}
                        </h4>
                        <div className="flex items-center gap-1 text-[11px] text-amber-500 mt-1">
                          <Star className="w-3 h-3 fill-amber-400" />
                          <span className="font-bold text-stone-700">{prod.rating}</span>
                          <span className="text-stone-400">({prod.reviewCount})</span>
                        </div>
                      </div>

                      <div className="mt-3 pt-2 border-t border-stone-100 flex items-center justify-between">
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
              ) : (
                <div className="text-center py-8 bg-stone-50 rounded-2xl border border-stone-200 text-stone-500">
                  <p className="text-xs">More items being photographed and uploaded from this shop.</p>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
