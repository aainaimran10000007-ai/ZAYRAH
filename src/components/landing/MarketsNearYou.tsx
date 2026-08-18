import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { BAZAARS, CITIES } from '../../data/mockData';
import { MapPin, Store, ArrowRight, Sparkles, SlidersHorizontal, Eye } from 'lucide-react';
import { motion } from 'motion/react';

export const MarketsNearYou: React.FC = () => {
  const {
    selectedCity,
    selectedBazaar,
    setIsLocationModalOpen,
    openBazaarModal,
    setSelectedBazaarFilter,
  } = useApp();

  const [filterCity, setFilterCity] = useState<string>(
    selectedCity && selectedCity !== 'All Pakistan' ? selectedCity : 'Lahore'
  );

  // Filter bazaars according to selected city tab or all
  const filteredBazaars = BAZAARS.filter((b) => {
    if (filterCity === 'All Pakistan') return true;
    return b.city.toLowerCase() === filterCity.toLowerCase();
  });

  const displayBazaars = filteredBazaars.length > 0 ? filteredBazaars : BAZAARS.slice(0, 6);

  return (
    <section id="markets-near-you" className="py-14 bg-[#FAF9F5] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with location banner */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100/80 border border-amber-300/60 text-amber-900 text-xs font-semibold mb-2">
              <MapPin className="w-3.5 h-3.5 text-amber-700" />
              <span>Hyper-Local Bazaar Discovery</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-stone-900 tracking-tight">
              Markets & Bazaars in {filterCity}
            </h2>
            <p className="text-sm text-stone-600 mt-1 max-w-xl">
              Direct digital storefronts for traditional physical markets. Discover shops, browse alleys, and order with local rapid delivery.
            </p>
          </div>

          {/* Quick City Switcher Pills */}
          <div className="flex flex-wrap items-center gap-1.5 self-start md:self-auto">
            {['Lahore', 'Karachi', 'Rawalpindi', 'Peshawar', 'Multan', 'All Pakistan'].map((city) => (
              <button
                key={city}
                onClick={() => setFilterCity(city)}
                className={`text-xs px-3 py-1.5 rounded-full font-semibold transition-all ${
                  filterCity === city
                    ? 'bg-[#064E3B] text-white shadow-xs'
                    : 'bg-white text-stone-700 hover:bg-emerald-50 border border-stone-200'
                }`}
              >
                {city}
              </button>
            ))}
          </div>
        </div>

        {/* Location personalization notice */}
        <div className="mb-8 p-4 rounded-2xl bg-gradient-to-r from-emerald-900 via-[#064E3B] to-[#043327] text-white shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-10 h-10 rounded-xl bg-emerald-700/80 flex items-center justify-center shrink-0">
              <Store className="w-5 h-5 text-amber-200" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">
                Personalized for: <span className="text-amber-100">{selectedCity}</span> ({selectedBazaar})
              </h4>
              <p className="text-xs text-emerald-100/80 mt-0.5">
                Want to shop from other iconic cities across Pakistan? Update your location in one tap.
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsLocationModalOpen(true)}
            className="shrink-0 bg-white hover:bg-emerald-50 text-[#064E3B] text-xs font-bold px-4 py-2 rounded-xl transition shadow-xs flex items-center gap-1.5"
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>Change City / Bazaar</span>
          </button>
        </div>

        {/* Bazaar Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayBazaars.map((bazaar) => (
            <motion.div
              key={bazaar.id}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-2xl overflow-hidden border border-stone-200/90 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col group"
            >
              {/* Cover Image */}
              <div className="relative h-48 sm:h-52 overflow-hidden bg-stone-100">
                <img
                  src={bazaar.coverImage}
                  alt={bazaar.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                {/* City & Shop Count Badge */}
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="bg-[#064E3B]/90 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg backdrop-blur-xs flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-amber-300" />
                    {bazaar.city}
                  </span>
                  {bazaar.established && (
                    <span className="bg-black/50 text-stone-200 text-[10px] font-medium px-2 py-1 rounded-lg backdrop-blur-xs">
                      Est. {bazaar.established}
                    </span>
                  )}
                </div>

                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-serif-luxury font-bold leading-tight">
                      {bazaar.name}
                    </h3>
                    <span className="text-xs bg-white/20 backdrop-blur-xs px-2.5 py-0.5 rounded-full font-semibold">
                      {bazaar.shopCount} Shops
                    </span>
                  </div>
                  <p className="text-[11px] text-stone-200 truncate mt-0.5">{bazaar.address}</p>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <p className="text-xs text-stone-600 leading-relaxed line-clamp-2">
                    {bazaar.description}
                  </p>

                  {/* Famous For Tags */}
                  <div className="mt-3">
                    <span className="text-[10px] uppercase font-bold text-stone-400 block mb-1.5">
                      Renowned For:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {bazaar.famousFor.map((item) => (
                        <span
                          key={item}
                          className="text-[11px] bg-stone-100 hover:bg-emerald-50 text-stone-700 px-2.5 py-1 rounded-md border border-stone-200 transition"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                  <div className="text-[11px] text-stone-500">
                    <span className="font-bold text-[#064E3B]">{bazaar.productCount.toLocaleString()}+</span> items listed
                  </div>

                  <button
                    onClick={() => openBazaarModal(bazaar)}
                    className="bg-[#064E3B] hover:bg-[#043327] active:scale-[0.98] text-white text-xs font-semibold px-4 py-2 rounded-xl transition shadow-xs flex items-center gap-1.5"
                  >
                    <span>View Bazaar</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
