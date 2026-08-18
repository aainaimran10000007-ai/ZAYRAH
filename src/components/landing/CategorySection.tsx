import React, { useRef } from 'react';
import { CATEGORIES } from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import { ChevronLeft, ChevronRight, Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export const CategorySection: React.FC = () => {
  const { selectedCategory, setSelectedCategory } = useApp();
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  const handleCategoryClick = (categoryName: string) => {
    if (selectedCategory === categoryName) {
      setSelectedCategory(null); // toggle off
    } else {
      setSelectedCategory(categoryName);
    }
    const el = document.getElementById('featured-products-section');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-12 bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[#064E3B] text-xs font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Traditional Crafts & Modern Essentials</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-stone-900 tracking-tight">
              Explore by Bazaar Specialty
            </h2>
            <p className="text-sm text-stone-500 mt-1 max-w-xl">
              From unstitched Eid lawn in Ichra to regal Kundan jewelry in Anarkali and pure leather in Zainab Market.
            </p>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2 self-end sm:self-auto">
            {selectedCategory && (
              <button
                onClick={() => setSelectedCategory(null)}
                className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 px-3 py-1.5 rounded-lg hover:bg-rose-100 transition mr-2"
              >
                Clear Filter ({selectedCategory})
              </button>
            )}
            <button
              onClick={() => handleScroll('left')}
              className="p-2 rounded-xl border border-stone-200 hover:border-[#064E3B] hover:bg-emerald-50 text-stone-600 hover:text-[#064E3B] transition"
              aria-label="Scroll left categories"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => handleScroll('right')}
              className="p-2 rounded-xl border border-stone-200 hover:border-[#064E3B] hover:bg-emerald-50 text-stone-600 hover:text-[#064E3B] transition"
              aria-label="Scroll right categories"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Scrolling Carousel of Categories */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-4 pt-1 no-scrollbar scroll-smooth snap-x snap-mandatory"
        >
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.name;

            return (
              <motion.div
                key={cat.id}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                onClick={() => handleCategoryClick(cat.name)}
                className={`snap-start shrink-0 w-56 sm:w-64 rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 border ${
                  isSelected
                    ? 'ring-2 ring-[#064E3B] border-[#064E3B] bg-emerald-50/50 shadow-md'
                    : 'border-stone-200/90 bg-white hover:border-emerald-600/40 hover:shadow-lg'
                }`}
              >
                <div className="relative h-36 overflow-hidden bg-stone-100">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white">
                    <span className="text-[11px] font-semibold bg-black/40 backdrop-blur-xs px-2 py-0.5 rounded-md">
                      {cat.itemCount.toLocaleString()} items
                    </span>
                    {isSelected && (
                      <span className="text-[10px] font-bold bg-[#064E3B] text-white px-2 py-0.5 rounded">
                        Active
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-3.5 flex flex-col justify-between">
                  <div>
                    <h3 className={`text-sm font-bold truncate ${isSelected ? 'text-[#064E3B]' : 'text-stone-800'}`}>
                      {cat.name}
                    </h3>
                    <p className="text-xs text-stone-500 line-clamp-1 mt-0.5">
                      {cat.subcategories.join(', ')}
                    </p>
                  </div>

                  <div className="mt-2.5 pt-2 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-[#064E3B]">
                    <span>Browse Collection</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
