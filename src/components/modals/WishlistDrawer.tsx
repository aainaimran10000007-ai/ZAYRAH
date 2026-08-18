import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  X,
  Heart,
  ShoppingBag,
  Trash2,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { motion } from 'motion/react';

export const WishlistDrawer: React.FC = () => {
  const {
    isWishlistOpen,
    setIsWishlistOpen,
    wishlist,
    allProducts,
    toggleWishlist,
    addToCart,
    openProductModal,
  } = useApp();

  if (!isWishlistOpen) return null;

  const wishlistedProducts = allProducts.filter((p) => wishlist.includes(p.id));

  const handleMoveAllToBag = () => {
    wishlistedProducts.forEach((p) => {
      if (p.stock > 0) {
        addToCart(p);
      }
    });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        onClick={() => setIsWishlistOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between"
        >
          {/* Header */}
          <div className="p-5 border-b border-stone-200 flex items-center justify-between bg-[#FAF9F5]">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center">
                <Heart className="w-4 h-4 fill-rose-600" />
              </div>
              <div>
                <h2 className="text-base font-bold text-stone-900">Saved Bazaar Items</h2>
                <p className="text-xs text-stone-500">{wishlistedProducts.length} saved product{wishlistedProducts.length === 1 ? '' : 's'}</p>
              </div>
            </div>

            <button
              onClick={() => setIsWishlistOpen(false)}
              className="p-1.5 text-stone-400 hover:text-stone-700 rounded-full hover:bg-stone-200 transition"
              aria-label="Close Wishlist"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {wishlistedProducts.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-rose-50 flex items-center justify-center text-rose-300">
                  <Heart className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-stone-800">Your wishlist is empty</h3>
                  <p className="text-xs text-stone-500 mt-1 max-w-xs">
                    Tap the heart icon on any bazaar product to save it for later or compare prices.
                  </p>
                </div>
              </div>
            ) : (
              wishlistedProducts.map((product) => (
                <div
                  key={product.id}
                  onClick={() => {
                    setIsWishlistOpen(false);
                    openProductModal(product);
                  }}
                  className="p-3.5 rounded-2xl bg-white border border-stone-200 flex gap-3 shadow-2xs hover:border-emerald-600/40 cursor-pointer transition group"
                >
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-18 h-18 rounded-xl object-cover shrink-0 border border-stone-100"
                  />

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-1">
                        <h4 className="text-xs font-bold text-stone-900 group-hover:text-[#064E3B] truncate">
                          {product.name}
                        </h4>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleWishlist(product.id);
                          }}
                          className="text-stone-400 hover:text-rose-600 transition p-0.5"
                          title="Remove"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <p className="text-[10px] text-stone-500">{product.sellerName} • {product.bazaarName.split(',')[0]}</p>
                    </div>

                    <div className="flex items-center justify-between pt-1.5 border-t border-stone-100 mt-1">
                      <span className="text-xs font-bold text-[#064E3B]">
                        Rs. {product.price.toLocaleString()}
                      </span>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(product);
                        }}
                        className="bg-emerald-50 hover:bg-[#064E3B] text-[#064E3B] hover:text-white text-[11px] font-semibold px-2.5 py-1 rounded-lg transition flex items-center gap-1"
                      >
                        <ShoppingBag className="w-3 h-3" />
                        <span>Add to Bag</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer actions */}
          {wishlistedProducts.length > 0 && (
            <div className="p-5 border-t border-stone-200 bg-[#FAF9F5] space-y-2">
              <button
                onClick={handleMoveAllToBag}
                className="w-full bg-[#064E3B] hover:bg-[#043327] text-white text-xs font-bold py-3 rounded-xl transition shadow-xs flex items-center justify-center gap-1.5"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Move All Available Items to Bag</span>
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};
