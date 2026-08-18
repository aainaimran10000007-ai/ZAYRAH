import React from 'react';
import { useApp } from '../../context/AppContext';
import { Clock, Trash2, ShoppingBag, Eye, Star } from 'lucide-react';
import { motion } from 'motion/react';

export const RecentlyViewed: React.FC = () => {
  const {
    recentlyViewed,
    clearRecentlyViewed,
    openProductModal,
    addToCart,
  } = useApp();

  if (!recentlyViewed || recentlyViewed.length === 0) {
    return null;
  }

  return (
    <section className="py-12 bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-emerald-100 text-[#064E3B] flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-stone-900">Recently Viewed Items</h2>
              <p className="text-xs text-stone-500">Pick up right where you left off</p>
            </div>
          </div>

          <button
            onClick={clearRecentlyViewed}
            className="text-xs text-stone-400 hover:text-rose-600 transition flex items-center gap-1"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear History</span>
          </button>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar scroll-smooth">
          {recentlyViewed.map((product) => (
            <div
              key={product.id}
              onClick={() => openProductModal(product)}
              className="w-48 sm:w-56 shrink-0 bg-[#FAF9F5] rounded-xl p-3 border border-stone-200 hover:border-emerald-600/50 hover:shadow-md transition cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-square rounded-lg overflow-hidden mb-2 bg-stone-100">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                  <div className="absolute bottom-1.5 left-1.5 bg-black/60 text-white text-[10px] px-1.5 py-0.5 rounded backdrop-blur-xs">
                    {product.bazaarName.split(',')[0]}
                  </div>
                </div>

                <h4 className="text-xs font-bold text-stone-900 group-hover:text-[#064E3B] truncate">
                  {product.name}
                </h4>
                <div className="flex items-center gap-1 text-[11px] text-amber-500 mt-1">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <span className="font-semibold text-stone-700">{product.rating}</span>
                </div>
              </div>

              <div className="mt-3 pt-2 border-t border-stone-200/60 flex items-center justify-between">
                <span className="text-xs font-bold text-[#064E3B]">
                  Rs. {product.price.toLocaleString()}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(product);
                  }}
                  className="p-1.5 rounded-lg bg-emerald-100 hover:bg-[#064E3B] text-[#064E3B] hover:text-white transition"
                  title="Add to bag"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
