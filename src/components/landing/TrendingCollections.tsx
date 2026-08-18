import React from 'react';
import { COLLECTIONS } from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import { Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export const TrendingCollections: React.FC = () => {
  const { setSelectedCategory } = useApp();

  const handleCollectionClick = (categoryFilter: string) => {
    setSelectedCategory(categoryFilter);
    const el = document.getElementById('featured-products-section');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-16 bg-[#FAF9F5] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-700" />
            <span>Curated Thematic Lookbooks</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-stone-900 tracking-tight">
            Trending Seasonal Collections
          </h2>
          <p className="text-sm text-stone-600 mt-1">
            Hand-curated edits uniting the finest regional Pakistani bazaars for festive occasions and everyday elegance.
          </p>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {COLLECTIONS.map((col, idx) => (
            <motion.div
              key={col.id}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.25 }}
              onClick={() => handleCollectionClick(col.categoryFilter)}
              className="relative h-96 rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all duration-300 group flex flex-col justify-end p-6 border border-stone-200"
            >
              {/* Background Image */}
              <img
                src={col.image}
                alt={col.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-[0.75]"
                loading="lazy"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${col.color}`} />

              {/* Top Badge */}
              <div className="absolute top-4 left-4">
                <span className="bg-white/20 backdrop-blur-md text-amber-100 border border-white/20 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                  {col.badge}
                </span>
              </div>

              {/* Content */}
              <div className="relative z-10 space-y-2 text-white">
                <span className="text-[11px] font-semibold text-emerald-200">
                  {col.itemCount}
                </span>
                <h3 className="text-xl font-serif-luxury font-bold leading-tight">
                  {col.title}
                </h3>
                <p className="text-xs text-stone-200 line-clamp-2 leading-relaxed">
                  {col.subtitle}
                </p>

                <div className="pt-2 flex items-center gap-2 text-xs font-bold text-amber-200 group-hover:text-white transition">
                  <span>Explore Lookbook</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
