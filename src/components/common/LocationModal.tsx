import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { CITIES, CITY_BAZAARS_MAP } from '../../data/mockData';
import { MapPin, Sparkles, X, Check, Building2, Store } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ZyrahhLogo } from './ZyrahhLogo';

export const LocationModal: React.FC = () => {
  const {
    isLocationModalOpen,
    setIsLocationModalOpen,
    selectedCity,
    selectedBazaar,
    setLocation,
    skipLocationOnboarding,
    hasLocationOnboarded,
  } = useApp();

  const [cityInput, setCityInput] = useState<string>(selectedCity || 'Lahore');
  const [bazaarInput, setBazaarInput] = useState<string>(selectedBazaar || 'All Lahore Bazaars');

  // When city changes, update available bazaars and default to all bazaars for that city
  const availableBazaars = cityInput && CITY_BAZAARS_MAP[cityInput]
    ? CITY_BAZAARS_MAP[cityInput]
    : ['All Bazaars'];

  useEffect(() => {
    if (cityInput && CITY_BAZAARS_MAP[cityInput]) {
      const bazzars = CITY_BAZAARS_MAP[cityInput];
      if (!bazzars.includes(bazaarInput)) {
        setBazaarInput(bazzars[0] || `All ${cityInput} Bazaars`);
      }
    }
  }, [cityInput]);

  if (!isLocationModalOpen) return null;

  const handleSave = () => {
    setLocation(cityInput, bazaarInput);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
          onClick={() => {
            if (hasLocationOnboarded) {
              setIsLocationModalOpen(false);
            }
          }}
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden z-10"
        >
          {/* Header Banner */}
          <div className="bg-gradient-to-br from-[#064E3B] via-[#043327] to-[#02221A] text-white p-6 sm:p-7 relative overflow-hidden">
            {/* Subtle decorative ring */}
            <div className="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-emerald-500/10 border border-emerald-400/20 pointer-events-none" />
            
            {hasLocationOnboarded && (
              <button
                onClick={() => setIsLocationModalOpen(false)}
                className="absolute top-4 right-4 text-emerald-200/70 hover:text-white hover:bg-white/10 p-1.5 rounded-full transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            )}

            <div className="flex items-center justify-between mb-4">
              <ZyrahhLogo variant="dark" size="sm" showTagline={false} />
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-800/80 border border-emerald-600/40 text-emerald-200 text-xs font-medium">
                <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
                <span>Hyper-Local Discovery</span>
              </div>
            </div>

            <h2 className="text-2xl sm:text-3xl font-serif-luxury font-bold tracking-tight text-white">
              Welcome to Zyrahh
            </h2>
            <p className="text-sm text-emerald-100/85 mt-2 leading-relaxed">
              Select your location to discover products, shops, and local bazaars near you. You can change this anytime from the navigation bar.
            </p>
          </div>

          {/* Body Form */}
          <div className="p-6 sm:p-7 space-y-5 bg-[#FAF9F5]">
            {/* City Selection */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2 flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-[#064E3B]" />
                Select City
              </label>
              <div className="relative">
                <select
                  value={cityInput}
                  onChange={(e) => setCityInput(e.target.value)}
                  className="w-full bg-white border border-stone-300 rounded-xl px-4 py-3 text-stone-800 text-sm font-medium focus:ring-2 focus:ring-[#064E3B] focus:border-[#064E3B] outline-none shadow-sm transition appearance-none cursor-pointer"
                >
                  {CITIES.filter((c) => c !== 'All Pakistan').map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-stone-500">
                  <MapPin className="w-4 h-4 text-stone-400" />
                </div>
              </div>
              <p className="text-xs text-stone-500 mt-1.5">
                Browse authentic local shops from Lahore, Karachi, Islamabad, Peshawar, Multan & more.
              </p>
            </div>

            {/* Bazaar Selection */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2 flex items-center gap-1.5">
                <Store className="w-4 h-4 text-[#064E3B]" />
                Select Local Bazaar / Market
              </label>
              <div className="relative">
                <select
                  value={bazaarInput}
                  onChange={(e) => setBazaarInput(e.target.value)}
                  className="w-full bg-white border border-stone-300 rounded-xl px-4 py-3 text-stone-800 text-sm font-medium focus:ring-2 focus:ring-[#064E3B] focus:border-[#064E3B] outline-none shadow-sm transition appearance-none cursor-pointer"
                >
                  {availableBazaars.map((baz) => (
                    <option key={baz} value={baz}>
                      {baz}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-stone-500">
                  <Store className="w-4 h-4 text-stone-400" />
                </div>
              </div>
              <p className="text-xs text-stone-500 mt-1.5">
                Shows physical shops with local pickup and express same-day city delivery.
              </p>
            </div>

            {/* Quick Popular Chips */}
            <div className="pt-2">
              <span className="text-xs font-semibold text-stone-500 block mb-2">Popular Shopping Hubs:</span>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { city: 'Lahore', bazaar: 'Liberty Market, Gulberg' },
                  { city: 'Lahore', bazaar: 'Ichra Bazaar, Ferozepur Rd' },
                  { city: 'Karachi', bazaar: 'Tariq Road, PECHS' },
                  { city: 'Karachi', bazaar: 'Zainab Market, Saddar' },
                  { city: 'Rawalpindi', bazaar: 'Raja Bazaar, Old City' },
                ].map((item) => (
                  <button
                    key={item.bazaar}
                    type="button"
                    onClick={() => {
                      setCityInput(item.city);
                      setBazaarInput(item.bazaar);
                    }}
                    className={`text-xs px-2.5 py-1 rounded-lg border transition-all ${
                      cityInput === item.city && bazaarInput === item.bazaar
                        ? 'bg-[#064E3B] text-white border-[#064E3B]'
                        : 'bg-white text-stone-700 border-stone-200 hover:border-emerald-700/50 hover:bg-emerald-50/50'
                    }`}
                  >
                    {item.bazaar.split(',')[0]} ({item.city})
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="p-5 sm:p-6 bg-white border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-3">
            <button
              type="button"
              onClick={skipLocationOnboarding}
              className="w-full sm:w-auto text-xs font-semibold text-stone-500 hover:text-stone-800 transition py-2 px-3 text-center"
            >
              Skip for Now (Explore All Pakistan)
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="w-full sm:w-auto bg-[#064E3B] hover:bg-[#043e2e] active:scale-[0.98] text-white text-sm font-semibold px-6 py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
            >
              <Check className="w-4 h-4" />
              <span>Explore My Bazaars</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
