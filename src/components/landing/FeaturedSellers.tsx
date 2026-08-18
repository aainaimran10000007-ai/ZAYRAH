import React from 'react';
import { useApp } from '../../context/AppContext';
import { SELLER_SHOPS } from '../../data/mockData';
import { Star, ShieldCheck, MapPin, Store, ArrowRight, Package, Phone } from 'lucide-react';
import { motion } from 'motion/react';

export const FeaturedSellers: React.FC = () => {
  const { allShops, openShopModal } = useApp();

  return (
    <section id="featured-sellers" className="py-16 bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[#064E3B] text-xs font-semibold mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Verified Pakistani Merchant Guild</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-stone-900 tracking-tight">
              Featured Bazaar Shops & Boutiques
            </h2>
            <p className="text-sm text-stone-500 mt-1 max-w-xl">
              Meet the legendary families and generational craftsmen behind Pakistan's most cherished marketplace stalls.
            </p>
          </div>

          <div className="text-xs text-stone-500 hidden sm:block">
            Showing verified shops from Lahore, Karachi, Peshawar & Multan
          </div>
        </div>

        {/* Sellers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allShops.map((shop) => (
            <motion.div
              key={shop.id}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Shop Banner */}
                <div className="relative h-32 overflow-hidden bg-stone-100">
                  <img
                    src={shop.bannerImage}
                    alt={shop.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  {/* Physical vs Online badge */}
                  <div className="absolute top-2.5 right-2.5">
                    <span className="bg-white/90 text-stone-800 text-[10px] font-bold px-2 py-0.5 rounded-md backdrop-blur-xs shadow-xs flex items-center gap-1">
                      <Store className="w-3 h-3 text-[#064E3B]" />
                      {shop.isPhysicalShop ? 'Physical Shop' : 'Online Merchant'}
                    </span>
                  </div>
                </div>

                {/* Shop Meta & Avatar Header */}
                <div className="px-5 pt-0 pb-2 relative">
                  {/* Floating Logo */}
                  <div className="-mt-7 mb-3 flex items-end justify-between">
                    <div className="relative">
                      <img
                        src={shop.logo}
                        alt={shop.name}
                        className="w-14 h-14 rounded-2xl object-cover border-2 border-white shadow-md bg-white"
                      />
                      {shop.verified && (
                        <div className="absolute -bottom-1 -right-1 bg-[#064E3B] text-white p-0.5 rounded-full ring-2 ring-white" title="Verified Bazaar Shop">
                          <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-1 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-lg">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span className="text-xs font-bold text-stone-800">{shop.rating}</span>
                      <span className="text-[10px] text-stone-400">({shop.reviewCount})</span>
                    </div>
                  </div>

                  {/* Shop Titles */}
                  <h3 className="text-base font-bold text-stone-900 group-hover:text-[#064E3B] transition truncate">
                    {shop.name}
                  </h3>
                  <p className="text-xs text-stone-500 line-clamp-1 mt-0.5">{shop.tagline}</p>

                  {/* Location Info */}
                  <div className="mt-2.5 flex items-center gap-1.5 text-xs text-stone-600 bg-stone-50 p-2 rounded-xl border border-stone-100">
                    <MapPin className="w-3.5 h-3.5 text-[#064E3B] shrink-0" />
                    <span className="truncate font-medium">
                      {shop.bazaarName}, {shop.city}
                    </span>
                  </div>

                  {/* Categories Tags */}
                  <div className="mt-3 flex flex-wrap gap-1">
                    {shop.categories.map((cat) => (
                      <span
                        key={cat}
                        className="text-[10px] bg-emerald-50 text-[#064E3B] px-2 py-0.5 rounded-md font-semibold"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-5 pt-3 border-t border-stone-100 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs text-stone-500">
                  <Package className="w-3.5 h-3.5 text-stone-400" />
                  <span>{shop.totalProducts} Products listed</span>
                </div>

                <button
                  onClick={() => openShopModal(shop)}
                  className="bg-[#064E3B] hover:bg-[#043327] active:scale-[0.98] text-white text-xs font-semibold px-4 py-2 rounded-xl shadow-xs transition flex items-center gap-1.5"
                >
                  <span>Visit Shop</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
