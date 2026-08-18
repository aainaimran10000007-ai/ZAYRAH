import React, { useState, useMemo, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { Product } from '../../types';
import {
  Heart,
  ShoppingBag,
  Star,
  Sparkles,
  SlidersHorizontal,
  ChevronDown,
  Store,
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  ArrowRight,
  Grid,
  Columns,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type FilterTab = 'trending' | 'latest' | 'bestSelling' | 'mostViewed' | 'recommended';
type SortOption = 'newest' | 'priceLowToHigh' | 'priceHighToLow' | 'highestRated';

export const FeaturedProducts: React.FC = () => {
  const {
    allProducts,
    selectedCategory,
    setSelectedCategory,
    openProductModal,
    addToCart,
    toggleWishlist,
    isWishlisted,
    openShopModal,
    allShops,
  } = useApp();

  const [activeTab, setActiveTab] = useState<FilterTab>('trending');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'carousel'>('grid');
  const [visibleCount, setVisibleCount] = useState<number>(8);
  const [hoveredProductId, setHoveredProductId] = useState<string | null>(null);

  const carouselRef = useRef<HTMLDivElement>(null);

  // Filter products by active tab & active category
  const filteredProducts = useMemo(() => {
    let list = [...allProducts];

    // Category filter
    if (selectedCategory) {
      list = list.filter((p) => p.category.toLowerCase() === selectedCategory.toLowerCase());
    }

    // Tab filter
    switch (activeTab) {
      case 'trending':
        list = list.filter((p) => p.isTrending);
        break;
      case 'latest':
        list = list.filter((p) => p.isLatest);
        break;
      case 'bestSelling':
        list = list.filter((p) => p.isBestSeller);
        break;
      case 'mostViewed':
        list = list.sort((a, b) => (b.viewsCount || 0) - (a.viewsCount || 0));
        break;
      case 'recommended':
        list = list.filter((p) => p.isRecommended);
        break;
      default:
        break;
    }

    // Sort options
    switch (sortBy) {
      case 'priceLowToHigh':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'priceHighToLow':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'highestRated':
        list.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
      default:
        list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
    }

    return list;
  }, [allProducts, selectedCategory, activeTab, sortBy]);

  const displayedProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;

  const handleScrollCarousel = (dir: 'left' | 'right') => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({
        left: dir === 'left' ? -340 : 340,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="featured-products-section" className="py-16 bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[#064E3B] text-xs font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Direct From Master Craftsmen & Bazaar Shops</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-stone-900 tracking-tight">
              {selectedCategory ? `${selectedCategory} Collection` : 'Trending Bazaar Collections'}
            </h2>
            <p className="text-sm text-stone-500 mt-1 max-w-xl">
              Authentic items verified by on-ground field teams in Ichra, Liberty, Anarkali, and Saddar.
            </p>
          </div>

          {/* Tab & Sort Controls */}
          <div className="flex flex-wrap items-center gap-3">
            {/* View Mode Switcher */}
            <div className="hidden sm:flex items-center bg-stone-100 p-1 rounded-xl border border-stone-200">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg transition ${
                  viewMode === 'grid' ? 'bg-white text-[#064E3B] shadow-xs' : 'text-stone-500 hover:text-stone-800'
                }`}
                title="Grid View"
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('carousel')}
                className={`p-1.5 rounded-lg transition ${
                  viewMode === 'carousel' ? 'bg-white text-[#064E3B] shadow-xs' : 'text-stone-500 hover:text-stone-800'
                }`}
                title="Carousel View"
              >
                <Columns className="w-4 h-4" />
              </button>
            </div>

            {/* Sort Dropdown */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-stone-50 hover:bg-stone-100 border border-stone-200 rounded-xl px-3.5 py-2 text-xs font-semibold text-stone-800 focus:ring-2 focus:ring-[#064E3B] outline-none transition appearance-none pr-8 cursor-pointer"
              >
                <option value="newest">Sort: Newest First</option>
                <option value="priceLowToHigh">Price: Low to High</option>
                <option value="priceHighToLow">Price: High to Low</option>
                <option value="highestRated">Highest Customer Rating</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-stone-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Carousel navigation buttons (if carousel mode) */}
            {viewMode === 'carousel' && (
              <div className="flex items-center gap-1">
                <button
                  onClick={() => handleScrollCarousel('left')}
                  className="p-2 rounded-xl border border-stone-200 hover:bg-emerald-50 text-stone-600 hover:text-[#064E3B]"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleScrollCarousel('right')}
                  className="p-2 rounded-xl border border-stone-200 hover:bg-emerald-50 text-stone-600 hover:text-[#064E3B]"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Filter Tabs Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar border-b border-stone-100">
          {[
            { id: 'trending', label: '🔥 Trending Now' },
            { id: 'latest', label: '✨ Latest Arrivals' },
            { id: 'bestSelling', label: '🏆 Best Selling' },
            { id: 'recommended', label: '💎 Staff Recommended' },
            { id: 'mostViewed', label: '👀 Most Popular' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as FilterTab)}
              className={`text-xs px-4 py-2 rounded-xl font-bold transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-[#064E3B] text-white shadow-md'
                  : 'bg-stone-50 hover:bg-stone-100 text-stone-700 border border-stone-200'
              }`}
            >
              {tab.label}
            </button>
          ))}

          {selectedCategory && (
            <button
              onClick={() => setSelectedCategory(null)}
              className="ml-auto text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200 px-3 py-1.5 rounded-xl hover:bg-rose-100 transition whitespace-nowrap"
            >
              Reset Category ({selectedCategory}) ✕
            </button>
          )}
        </div>

        {/* Product Cards Container: Grid vs Carousel */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-[#FAF9F5] rounded-2xl border border-dashed border-stone-300">
            <ShoppingBag className="w-12 h-12 mx-auto text-stone-400 mb-3" />
            <h3 className="text-base font-bold text-stone-800">No products match this filter</h3>
            <p className="text-xs text-stone-500 mt-1 max-w-sm mx-auto">
              We are constantly adding fresh inventory from local bazaars. Try choosing another category or clearing filters.
            </p>
            <button
              onClick={() => {
                setSelectedCategory(null);
                setActiveTab('trending');
              }}
              className="mt-4 bg-[#064E3B] text-white text-xs font-semibold px-4 py-2 rounded-xl"
            >
              Show All Products
            </button>
          </div>
        ) : viewMode === 'carousel' ? (
          /* Carousel View */
          <div
            ref={carouselRef}
            className="flex gap-6 overflow-x-auto pb-4 no-scrollbar scroll-smooth snap-x snap-mandatory"
          >
            {filteredProducts.map((product) => (
              <div key={product.id} className="w-72 sm:w-80 shrink-0 snap-start">
                <ProductCard
                  product={product}
                  isHovered={hoveredProductId === product.id}
                  onHover={(id) => setHoveredProductId(id)}
                  onOpenModal={() => openProductModal(product)}
                  onAddToCart={() => addToCart(product)}
                  onToggleWishlist={() => toggleWishlist(product.id)}
                  isSaved={isWishlisted(product.id)}
                  onOpenShop={() => {
                    const shop = allShops.find((s) => s.id === product.sellerId);
                    if (shop) openShopModal(shop);
                  }}
                />
              </div>
            ))}
          </div>
        ) : (
          /* Grid View */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isHovered={hoveredProductId === product.id}
                onHover={(id) => setHoveredProductId(id)}
                onOpenModal={() => openProductModal(product)}
                onAddToCart={() => addToCart(product)}
                onToggleWishlist={() => toggleWishlist(product.id)}
                isSaved={isWishlisted(product.id)}
                onOpenShop={() => {
                  const shop = allShops.find((s) => s.id === product.sellerId);
                  if (shop) openShopModal(shop);
                }}
              />
            ))}
          </div>
        )}

        {/* Load More Button (in Grid Mode) */}
        {viewMode === 'grid' && hasMore && (
          <div className="mt-12 text-center">
            <button
              onClick={() => setVisibleCount((prev) => prev + 4)}
              className="bg-white hover:bg-stone-50 active:scale-[0.98] border border-stone-300 text-stone-800 text-xs font-bold px-8 py-3.5 rounded-xl shadow-xs transition hover:border-[#064E3B] inline-flex items-center gap-2"
            >
              <span>Load More Bazaar Products ({filteredProducts.length - visibleCount} remaining)</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

/* Individual Product Card Component */
interface ProductCardProps {
  product: Product;
  isHovered: boolean;
  onHover: (id: string | null) => void;
  onOpenModal: () => void;
  onAddToCart: () => void;
  onToggleWishlist: () => void;
  isSaved: boolean;
  onOpenShop: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isHovered,
  onHover,
  onOpenModal,
  onAddToCart,
  onToggleWishlist,
  isSaved,
  onOpenShop,
}) => {
  const isOutOfStock = product.stock <= 0;
  const hasMultipleImages = product.images.length > 1;
  const currentImg = isHovered && hasMultipleImages ? product.images[1] : product.images[0];
  const savings = product.originalPrice ? product.originalPrice - product.price : 0;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      onMouseEnter={() => onHover(product.id)}
      onMouseLeave={() => onHover(null)}
      className="bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
    >
      {/* Product Image Stage */}
      <div className="relative aspect-4/5 overflow-hidden bg-stone-100 cursor-pointer" onClick={onOpenModal}>
        <img
          src={currentImg}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10">
          {product.discountPercent && !isOutOfStock && (
            <span className="bg-rose-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow-xs">
              -{product.discountPercent}% OFF
            </span>
          )}
          {product.isBestSeller && !isOutOfStock && (
            <span className="bg-[#064E3B] text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-md shadow-xs">
              ★ Best Seller
            </span>
          )}
          {isOutOfStock && (
            <span className="bg-stone-900/90 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-md backdrop-blur-xs">
              Out of Stock
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist();
          }}
          className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center transition-all z-10 ${
            isSaved
              ? 'bg-rose-50 text-rose-600 shadow-md'
              : 'bg-white/80 hover:bg-white text-stone-600 hover:text-rose-600 backdrop-blur-xs shadow-xs'
          }`}
          aria-label="Save to wishlist"
        >
          <Heart className={`w-4 h-4 ${isSaved ? 'fill-rose-600 text-rose-600' : ''}`} />
        </button>

        {/* Quick View Overlay Button on Hover */}
        <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10 hidden sm:block">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenModal();
            }}
            className="w-full bg-white/95 hover:bg-white text-stone-800 text-xs font-semibold py-2 rounded-xl shadow-md backdrop-blur-xs flex items-center justify-center gap-1.5 transition"
          >
            <Eye className="w-3.5 h-3.5 text-[#064E3B]" />
            <span>Quick View</span>
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Bazaar & Shop meta */}
          <div className="flex items-center justify-between text-[11px] text-stone-500 mb-1">
            <span
              onClick={onOpenShop}
              className="font-medium hover:text-[#064E3B] hover:underline cursor-pointer truncate max-w-[130px]"
            >
              {product.sellerName}
            </span>
            <span className="bg-stone-100 px-1.5 py-0.5 rounded text-[10px] text-stone-600 truncate max-w-[110px]">
              {product.bazaarName.split(',')[0]}
            </span>
          </div>

          {/* Product Name */}
          <h3
            onClick={onOpenModal}
            className="text-xs sm:text-sm font-bold text-stone-900 group-hover:text-[#064E3B] transition line-clamp-2 cursor-pointer leading-snug"
          >
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mt-1.5">
            <div className="flex items-center text-amber-500 text-xs">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span className="ml-1 font-bold text-stone-800">{product.rating}</span>
            </div>
            <span className="text-[11px] text-stone-400">({product.reviewCount})</span>
            {product.salesCount && (
              <span className="text-[10px] text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded font-medium ml-auto">
                {product.salesCount} sold
              </span>
            )}
          </div>
        </div>

        {/* Price & Add to Cart Action */}
        <div className="pt-2 border-t border-stone-100 flex items-center justify-between gap-2">
          <div>
            <div className="text-sm sm:text-base font-bold text-[#064E3B]">
              Rs. {product.price.toLocaleString()}
            </div>
            {product.originalPrice && (
              <div className="flex items-center gap-1 text-[11px] text-stone-400">
                <span className="line-through">Rs. {product.originalPrice.toLocaleString()}</span>
                {savings > 0 && <span className="text-emerald-700 font-semibold">Save Rs. {savings}</span>}
              </div>
            )}
          </div>

          <button
            disabled={isOutOfStock}
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart();
            }}
            className={`p-2.5 rounded-xl transition shadow-xs flex items-center justify-center ${
              isOutOfStock
                ? 'bg-stone-200 text-stone-400 cursor-not-allowed'
                : 'bg-[#064E3B] hover:bg-[#043327] active:scale-95 text-white'
            }`}
            title={isOutOfStock ? 'Product Out of Stock' : 'Add to Shopping Bag'}
            aria-label="Add to cart"
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
