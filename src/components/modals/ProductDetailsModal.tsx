import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Product, Review } from '../../types';
import { REVIEWS } from '../../data/mockData';
import {
  X,
  Star,
  Heart,
  ShoppingBag,
  Store,
  ShieldCheck,
  Truck,
  RotateCcw,
  MapPin,
  Check,
  Plus,
  Minus,
  MessageSquare,
  Share2,
  AlertTriangle,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ProductDetailsModal: React.FC = () => {
  const {
    quickViewProduct,
    closeProductModal,
    addToCart,
    toggleWishlist,
    isWishlisted,
    openShopModal,
    allShops,
    showToast,
  } = useApp();

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const isOutOfStock = product.stock <= 0;
  const isSaved = isWishlisted(product.id);

  const [selectedImgIndex, setSelectedImgIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    product.variants?.forEach((v) => {
      if (v.options.length > 0) {
        initial[v.type] = v.options[0];
      }
    });
    return initial;
  });

  const [activeTab, setActiveTab] = useState<'details' | 'specs' | 'reviews'>('details');
  const [newReviewComment, setNewReviewComment] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);

  const productReviews = REVIEWS.filter((r) => r.productId === product.id);
  const savings = product.originalPrice ? product.originalPrice - product.price : 0;

  const handleAddToCart = (andClose = false) => {
    if (isOutOfStock) return;
    addToCart(product, quantity, selectedVariants);
    if (andClose) {
      closeProductModal();
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: `Check out ${product.name} from ${product.bazaarName} on Zyrahh!`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      showToast('Link Copied 📋', 'Product link copied to your clipboard.', 'info');
    }
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewComment.trim()) return;
    showToast('Review Submitted ⭐', 'Thank you! Your verified purchase feedback is now visible.', 'success');
    setNewReviewComment('');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/65 backdrop-blur-sm"
          onClick={closeProductModal}
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-stone-200 overflow-hidden z-10 my-8 max-h-[90vh] flex flex-col"
        >
          {/* Top Bar with close & share */}
          <div className="p-4 bg-stone-50 border-b border-stone-200 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2 text-xs text-stone-600">
              <span className="font-semibold text-[#064E3B]">{product.category}</span>
              <span>›</span>
              <span className="truncate max-w-[200px]">{product.bazaarName}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleShare}
                className="p-1.5 text-stone-500 hover:text-stone-800 hover:bg-stone-200 rounded-full transition"
                title="Share product"
              >
                <Share2 className="w-4 h-4" />
              </button>
              <button
                onClick={closeProductModal}
                className="p-1.5 text-stone-500 hover:text-stone-800 hover:bg-stone-200 rounded-full transition"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Modal Scrollable Body */}
          <div className="overflow-y-auto p-6 sm:p-8 flex-1 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Left Column: Image Gallery */}
              <div className="space-y-3">
                {/* Main Preview Image */}
                <div className="relative aspect-4/5 rounded-2xl overflow-hidden bg-stone-100 border border-stone-200 shadow-xs">
                  <img
                    src={product.images[selectedImgIndex] || product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  {product.discountPercent && !isOutOfStock && (
                    <span className="absolute top-3 left-3 bg-rose-600 text-white text-xs font-bold px-2.5 py-1 rounded-lg shadow-md">
                      -{product.discountPercent}% OFF
                    </span>
                  )}
                  {isOutOfStock && (
                    <span className="absolute top-3 left-3 bg-stone-900/90 text-white text-xs font-bold px-3 py-1 rounded-lg backdrop-blur-xs">
                      Out of Stock
                    </span>
                  )}
                </div>

                {/* Thumbnails row */}
                {product.images.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                    {product.images.map((img, idx) => (
                      <button
                        key={img}
                        onClick={() => setSelectedImgIndex(idx)}
                        className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition shrink-0 ${
                          selectedImgIndex === idx
                            ? 'border-[#064E3B] ring-2 ring-emerald-600/30'
                            : 'border-stone-200 hover:border-stone-400 opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img src={img} alt="thumb" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}

                {/* Seller & Bazaar Guarantee Card */}
                <div className="p-3.5 rounded-2xl bg-[#FAF9F5] border border-stone-200 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-100 text-[#064E3B] flex items-center justify-center font-bold">
                      <Store className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1">
                        <span className="text-xs font-bold text-stone-900">{product.sellerName}</span>
                        {product.sellerVerified && (
                          <ShieldCheck className="w-3.5 h-3.5 text-[#064E3B]" title="Verified Seller" />
                        )}
                      </div>
                      <p className="text-[11px] text-stone-500">{product.bazaarName}, {product.city}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      const shop = allShops.find((s) => s.id === product.sellerId);
                      if (shop) {
                        closeProductModal();
                        openShopModal(shop);
                      }
                    }}
                    className="text-xs font-bold text-[#064E3B] hover:underline"
                  >
                    Visit Shop
                  </button>
                </div>
              </div>

              {/* Right Column: Details & Variant Selection */}
              <div className="space-y-6">
                {/* Title & Tagline */}
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#064E3B] bg-emerald-50 px-2 py-0.5 rounded">
                      {product.bazaarName.split(',')[0]}
                    </span>
                    <div className="flex items-center text-amber-500 text-xs font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-400 mr-1" />
                      <span>{product.rating}</span>
                      <span className="text-stone-400 font-normal ml-1">({product.reviewCount} reviews)</span>
                    </div>
                  </div>

                  <h1 className="text-xl sm:text-2xl font-serif-luxury font-bold text-stone-900 leading-tight">
                    {product.name}
                  </h1>
                  {product.tagline && (
                    <p className="text-xs text-stone-500 mt-1 font-medium italic">{product.tagline}</p>
                  )}
                </div>

                {/* Price Display */}
                <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-stone-400 uppercase font-bold block">Special Bazaar Price</span>
                    <div className="text-2xl font-bold text-[#064E3B]">
                      Rs. {product.price.toLocaleString()}
                    </div>
                    {product.originalPrice && (
                      <div className="flex items-center gap-2 text-xs text-stone-400 mt-0.5">
                        <span className="line-through">Rs. {product.originalPrice.toLocaleString()}</span>
                        {savings > 0 && (
                          <span className="text-emerald-700 font-bold bg-emerald-100/70 px-1.5 py-0.2 rounded">
                            Save Rs. {savings.toLocaleString()}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="text-right text-xs">
                    <span className="font-bold text-stone-700 block">
                      {isOutOfStock ? (
                        <span className="text-rose-600 flex items-center gap-1 justify-end">
                          <AlertTriangle className="w-3.5 h-3.5" /> Out of stock
                        </span>
                      ) : (
                        <span className="text-emerald-700 flex items-center gap-1 justify-end">
                          <Check className="w-3.5 h-3.5" /> {product.stock} items left in stall
                        </span>
                      )}
                    </span>
                    <span className="text-stone-400 text-[11px]">Delivery in 2-3 days</span>
                  </div>
                </div>

                {/* Variants (Size / Color / Material) */}
                {product.variants && product.variants.length > 0 && (
                  <div className="space-y-4">
                    {product.variants.map((v) => (
                      <div key={v.type}>
                        <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2">
                          Select {v.type}:{' '}
                          <span className="text-[#064E3B] font-semibold">
                            {selectedVariants[v.type] || 'None'}
                          </span>
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {v.options.map((opt) => {
                            const isSelected = selectedVariants[v.type] === opt;
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() =>
                                  setSelectedVariants((prev) => ({ ...prev, [v.type]: opt }))
                                }
                                className={`text-xs px-3.5 py-2 rounded-xl font-semibold border transition ${
                                  isSelected
                                    ? 'bg-[#064E3B] text-white border-[#064E3B] shadow-xs'
                                    : 'bg-white text-stone-700 border-stone-300 hover:border-stone-400 hover:bg-stone-50'
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Quantity & Actions */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center border border-stone-300 rounded-xl bg-white p-1">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        disabled={quantity <= 1 || isOutOfStock}
                        className="p-1.5 text-stone-600 hover:text-stone-900 disabled:opacity-40"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="px-4 text-xs font-bold text-stone-800">{quantity}</span>
                      <button
                        onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                        disabled={quantity >= product.stock || isOutOfStock}
                        className="p-1.5 text-stone-600 hover:text-stone-900 disabled:opacity-40"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    <button
                      onClick={() => toggleWishlist(product.id)}
                      className={`p-3 rounded-xl border transition flex items-center justify-center ${
                        isSaved
                          ? 'bg-rose-50 border-rose-200 text-rose-600'
                          : 'border-stone-300 text-stone-600 hover:border-stone-400 hover:bg-stone-50'
                      }`}
                      title={isSaved ? 'Remove from Wishlist' : 'Add to Wishlist'}
                    >
                      <Heart className={`w-5 h-5 ${isSaved ? 'fill-rose-600' : ''}`} />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      disabled={isOutOfStock}
                      onClick={() => handleAddToCart(false)}
                      className={`py-3.5 px-5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition shadow-md active:scale-[0.98] ${
                        isOutOfStock
                          ? 'bg-stone-200 text-stone-400 cursor-not-allowed'
                          : 'bg-[#064E3B] hover:bg-[#043327] text-white'
                      }`}
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Shopping Bag</span>
                    </button>

                    <button
                      disabled={isOutOfStock}
                      onClick={() => handleAddToCart(true)}
                      className={`py-3.5 px-5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition active:scale-[0.98] ${
                        isOutOfStock
                          ? 'bg-stone-200 text-stone-400 cursor-not-allowed'
                          : 'bg-[#FAF6EE] hover:bg-[#F3ECE0] text-[#064E3B] border border-[#E4DACD] shadow-sm font-bold'
                      }`}
                    >
                      <span>Buy Now with COD</span>
                    </button>
                  </div>
                </div>

                {/* Trust Badges in Modal */}
                <div className="grid grid-cols-2 gap-2 pt-3 border-t border-stone-100 text-[11px] text-stone-600">
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-[#064E3B]" />
                    <span>Nationwide COD & Rapid Delivery</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <RotateCcw className="w-4 h-4 text-[#064E3B]" />
                    <span>7-Day Free Size Exchange</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Tabs: Description, Specs, Reviews */}
            <div className="pt-6 border-t border-stone-200">
              <div className="flex items-center gap-6 border-b border-stone-200 pb-2">
                <button
                  onClick={() => setActiveTab('details')}
                  className={`text-sm font-bold pb-2 transition border-b-2 -mb-2.5 ${
                    activeTab === 'details'
                      ? 'border-[#064E3B] text-[#064E3B]'
                      : 'border-transparent text-stone-400 hover:text-stone-700'
                  }`}
                >
                  Product Details
                </button>
                <button
                  onClick={() => setActiveTab('specs')}
                  className={`text-sm font-bold pb-2 transition border-b-2 -mb-2.5 ${
                    activeTab === 'specs'
                      ? 'border-[#064E3B] text-[#064E3B]'
                      : 'border-transparent text-stone-400 hover:text-stone-700'
                  }`}
                >
                  Specifications
                </button>
                <button
                  onClick={() => setActiveTab('reviews')}
                  className={`text-sm font-bold pb-2 transition border-b-2 -mb-2.5 flex items-center gap-1.5 ${
                    activeTab === 'reviews'
                      ? 'border-[#064E3B] text-[#064E3B]'
                      : 'border-transparent text-stone-400 hover:text-stone-700'
                  }`}
                >
                  <span>Customer Reviews</span>
                  <span className="text-xs bg-stone-100 px-1.5 py-0.2 rounded font-semibold text-stone-600">
                    {productReviews.length}
                  </span>
                </button>
              </div>

              {/* Tab Content */}
              <div className="pt-4 text-xs sm:text-sm text-stone-600 leading-relaxed">
                {activeTab === 'details' && (
                  <div className="space-y-3">
                    <p>{product.description}</p>
                    <div className="bg-[#FAF9F5] p-4 rounded-xl border border-stone-200">
                      <h4 className="font-bold text-stone-900 text-xs mb-1">Authenticity & Quality Guarantee</h4>
                      <p className="text-xs text-stone-600">
                        This item is sourced straight from {product.sellerName} at {product.bazaarName}. Guaranteed 100% original craftsmanship, packaged under strict quality control.
                      </p>
                    </div>
                  </div>
                )}

                {activeTab === 'specs' && (
                  <div className="bg-white rounded-xl border border-stone-200 overflow-hidden">
                    <table className="w-full text-left text-xs">
                      <tbody>
                        {product.specifications &&
                          Object.entries(product.specifications).map(([key, val], idx) => (
                            <tr
                              key={key}
                              className={idx % 2 === 0 ? 'bg-stone-50' : 'bg-white'}
                            >
                              <td className="p-3 font-semibold text-stone-700 border-r border-stone-200 w-1/3">
                                {key}
                              </td>
                              <td className="p-3 text-stone-600">{val}</td>
                            </tr>
                          ))}
                        <tr className="bg-stone-50">
                          <td className="p-3 font-semibold text-stone-700 border-r border-stone-200">
                            Merchant Location
                          </td>
                          <td className="p-3 text-stone-600">
                            {product.bazaarName}, {product.city}, Pakistan
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                )}

                {activeTab === 'reviews' && (
                  <div className="space-y-6">
                    {/* Existing Reviews */}
                    {productReviews.length > 0 ? (
                      <div className="space-y-3">
                        {productReviews.map((rev) => (
                          <div
                            key={rev.id}
                            className="p-4 rounded-2xl bg-[#FAF9F5] border border-stone-200 space-y-2"
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <img
                                  src={rev.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80'}
                                  alt={rev.userName}
                                  className="w-7 h-7 rounded-full object-cover"
                                />
                                <div>
                                  <span className="font-bold text-stone-900 text-xs">{rev.userName}</span>
                                  <span className="text-[10px] text-stone-400 ml-2">{rev.userCity}</span>
                                </div>
                              </div>

                              <div className="flex items-center text-amber-500 text-xs">
                                {[...Array(rev.rating)].map((_, i) => (
                                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                                ))}
                              </div>
                            </div>

                            <p className="text-xs text-stone-700 leading-relaxed">{rev.comment}</p>
                            <div className="text-[10px] text-emerald-800 font-semibold flex items-center gap-1">
                              <Check className="w-3 h-3" />
                              <span>Verified Buyer from {rev.userCity}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-stone-500 italic">
                        Be the first to leave a review for this bazaar specialty!
                      </p>
                    )}

                    {/* Submit Review Form */}
                    <form onSubmit={handleAddReview} className="p-4 rounded-2xl bg-white border border-stone-200 space-y-3">
                      <h4 className="font-bold text-stone-900 text-xs flex items-center gap-1.5">
                        <MessageSquare className="w-4 h-4 text-[#064E3B]" />
                        Leave a Review for this Product
                      </h4>

                      <div className="flex items-center gap-2">
                        <span className="text-xs text-stone-500">Your Rating:</span>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setNewReviewRating(star)}
                              className="text-amber-400 hover:scale-110 transition"
                            >
                              <Star
                                className={`w-4 h-4 ${
                                  star <= newReviewRating ? 'fill-amber-400' : 'text-stone-300'
                                }`}
                              />
                            </button>
                          ))}
                        </div>
                      </div>

                      <textarea
                        value={newReviewComment}
                        onChange={(e) => setNewReviewComment(e.target.value)}
                        placeholder="Describe fabric quality, sizing accuracy, stitching details..."
                        rows={2}
                        className="w-full border border-stone-300 rounded-xl p-3 text-xs focus:ring-2 focus:ring-[#064E3B] outline-none"
                        required
                      />

                      <button
                        type="submit"
                        className="bg-[#064E3B] hover:bg-[#043327] text-white text-xs font-semibold px-4 py-2 rounded-xl transition"
                      >
                        Submit Feedback
                      </button>
                    </form>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
