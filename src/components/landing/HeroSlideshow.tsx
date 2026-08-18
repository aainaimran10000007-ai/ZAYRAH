import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  Store, 
  ShieldCheck, 
  MapPin, 
  Tag, 
  Play, 
  Pause, 
  Flame, 
  CheckCircle2,
  TrendingUp,
  ShoppingBag
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface HeroSlide {
  id: string;
  badge: string;
  badgeIcon: string;
  title: string;
  highlightText: string;
  description: string;
  image: string;
  video: string;
  bazaarTag: string;
  bazaarCity: string;
  promoCode?: string;
  primaryCta: string;
  secondaryCta: string;
  featuredCategory: string;
  highlightCard: {
    title: string;
    subtitle: string;
    price: string;
    rating: number;
    badgeText: string;
    shopName: string;
  };
}

const SLIDE_DURATION = 3000; // 3 seconds per slide

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    badge: 'Direct Bazaar Commerce',
    badgeIcon: '🏛️',
    title: "Discover Pakistan's Local Markets,",
    highlightText: 'All in One Place',
    description: 'Shop authentic bridal couture, handcrafted tilla khussas, Multani blue pottery, and pure spices directly from iconic shops in Liberty Market, Ichra, Anarkali, and Tariq Road.',
    image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1600&q=85',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-woman-embroidering-a-fabric-42099-large.mp4',
    bazaarTag: 'Liberty Market & Ichra Bazaar',
    bazaarCity: 'Lahore',
    promoCode: 'ZYRAHH10',
    primaryCta: 'Shop Featured Products',
    secondaryCta: 'Explore Nearby Bazaars',
    featuredCategory: 'Traditional & Bridal Wear',
    highlightCard: {
      title: 'Hand-Embroidered Zardozi Shawl',
      subtitle: 'Pure Velvet with Antique Dabka Work',
      price: 'Rs. 18,500',
      rating: 4.9,
      badgeText: 'Trending in Liberty Market',
      shopName: 'Maharani Silks & Velvet, Liberty',
    },
  },
  {
    id: 'slide-2',
    badge: 'Karachi Saddar Leather & Denim Fest',
    badgeIcon: '🧥',
    title: 'Export-Grade Pure Leather & Apparel,',
    highlightText: 'From Zainab Market',
    description: 'Handmade full-grain sheepskin jackets, travel duffels, and classic denim straight from Karachi’s most celebrated export market with cash on delivery nationwide.',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1600&q=85',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-craftsman-cutting-a-piece-of-leather-43093-large.mp4',
    bazaarTag: 'Zainab Market, Saddar',
    bazaarCity: 'Karachi',
    promoCode: 'LEATHER15',
    primaryCta: 'View Leather Goods',
    secondaryCta: 'Visit Zainab Market Shops',
    featuredCategory: 'Pure Leather & Export Goods',
    highlightCard: {
      title: 'Vintage Tan Aviator Leather Jacket',
      subtitle: '100% Genuine Full-Grain Sheepskin',
      price: 'Rs. 22,999',
      rating: 5.0,
      badgeText: 'Zainab Market Bestseller',
      shopName: 'Crown Leather Artisans, Saddar',
    },
  },
  {
    id: 'slide-3',
    badge: 'Artisan Heritage Collections',
    badgeIcon: '🏺',
    title: '800-Year Ancient Blue Pottery & Crafts,',
    highlightText: 'From Hussain Agahi',
    description: 'Support traditional Pakistani master craftsmen. Hand-painted Kashi Gari ceramics, Chinioti carved sheesham furniture, and Swati woven wool shawls.',
    image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1600&q=85',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-potter-molding-clay-on-a-wheel-42861-large.mp4',
    bazaarTag: 'Hussain Agahi & Anarkali',
    bazaarCity: 'Multan & Lahore',
    promoCode: 'HERITAGE20',
    primaryCta: 'Discover Artisan Crafts',
    secondaryCta: 'Meet The Sellers',
    featuredCategory: 'Handicrafts & Heritage Decor',
    highlightCard: {
      title: 'Multani Hand-Painted Kashi Urn',
      subtitle: 'Traditional Cobalt & Turquoise Glaze',
      price: 'Rs. 7,400',
      rating: 4.8,
      badgeText: 'Master Artisan Certified',
      shopName: 'Ustad Alam Pottery, Hussain Agahi',
    },
  },
  {
    id: 'slide-4',
    badge: 'Spice & Tea Caravans',
    badgeIcon: '🌿',
    title: 'Pure Spices, Saffron & Dry Fruits,',
    highlightText: 'From Qissa Khwani Bazaar',
    description: 'Fresh Kashmiri saffron, Hunza dry fruits, and aromatic Pakistani spices packaged directly at heritage shops in Peshawar and Rawalpindi.',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1600&q=85',
    video: 'https://cdn.coverr.co/videos/coverr-oriental-spices-in-a-market-5241/1080p.mp4',
    bazaarTag: 'Qissa Khwani & Raja Bazaar',
    bazaarCity: 'Peshawar & Rawalpindi',
    promoCode: 'SPICE10',
    primaryCta: 'Explore Spice Markets',
    secondaryCta: 'View Northern Delicacies',
    featuredCategory: 'Pure Spices & Dry Fruits',
    highlightCard: {
      title: 'Pure Organic Saffron & Green Cardamom',
      subtitle: 'Harvested from Northern Valleys',
      price: 'Rs. 4,200',
      rating: 4.95,
      badgeText: 'Pure Grade A Guaranteed',
      shopName: 'Khyber Spice Merchants, Peshawar',
    },
  },
];

export const HeroSlideshow: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [direction, setDirection] = useState(1); // 1 = next, -1 = prev
  const { setSelectedCategory, showToast } = useApp();

  // Preload all slide images and video assets instantly on mount so transitions are instant
  useEffect(() => {
    HERO_SLIDES.forEach((slide) => {
      const img = new Image();
      img.src = slide.image;
    });
  }, []);

  // Instant 3-second automated slideshow timer (no lagging progress bar)
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setDirection(1);
      setCurrentSlide((curr) => (curr + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION);

    return () => clearInterval(interval);
  }, [isPaused]);

  const slide = HERO_SLIDES[currentSlide];

  const handleNext = () => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goToSlide = (index: number) => {
    if (index === currentSlide) return;
    setDirection(index > currentSlide ? 1 : -1);
    setCurrentSlide(index);
  };

  const handlePrimaryCta = () => {
    const el = document.getElementById('featured-products-section');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSecondaryCta = () => {
    const el = document.getElementById('markets-near-you');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className="relative overflow-hidden bg-[#0A1A14] text-white select-none group/hero"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      id="hero-slideshow"
    >
      {/* Background Video & Slides with Instant Smooth Crossfade & Depth Gradients */}
      <div className="relative min-h-[580px] sm:min-h-[620px] lg:min-h-[660px] flex items-center">
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="absolute inset-0 z-0 overflow-hidden"
          >
            {/* Fallback Poster Image */}
            <img
              src={slide.image}
              alt={slide.title}
              className="absolute inset-0 w-full h-full object-cover object-center filter brightness-[0.35] contrast-[1.05]"
            />

            {/* Ambient Background Video */}
            <video
              key={slide.video}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              poster={slide.image}
              className="absolute inset-0 w-full h-full object-cover object-center filter brightness-[0.38] contrast-[1.08] scale-105 transition-transform duration-[3000ms] ease-out"
            >
              <source src={slide.video} type="video/mp4" />
            </video>

            {/* Depth & Legibility Gradients */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#032219]/95 via-[#032219]/80 to-black/40 sm:w-4/5 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A1A14] via-transparent to-black/40 pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_40%,rgba(16,185,129,0.18),transparent_60%)] pointer-events-none" />
          </motion.div>
        </AnimatePresence>

        {/* Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column: Text content with staggered reveal */}
            <div className="lg:col-span-7 space-y-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={slide.id + '-content'}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -25 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-6"
                >
                  {/* Badge Tag */}
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1, duration: 0.4 }}
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-900/80 border border-emerald-500/40 text-emerald-200 text-xs font-semibold backdrop-blur-md shadow-inner shadow-emerald-700/20"
                  >
                    <span className="text-base animate-pulse">{slide.badgeIcon}</span>
                    <span>{slide.badge}</span>
                    <span className="text-emerald-500">•</span>
                    <span className="text-amber-100 font-mono text-[11px] flex items-center gap-1">
                      <MapPin className="w-3 h-3 inline text-amber-200" /> {slide.bazaarTag} ({slide.bazaarCity})
                    </span>
                  </motion.div>

                  {/* Main Heading */}
                  <div className="space-y-1">
                    <motion.h1 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15, duration: 0.5 }}
                      className="text-3xl sm:text-5xl lg:text-6xl font-serif-luxury font-bold tracking-tight text-white leading-[1.12]"
                    >
                      {slide.title}{' '}
                      <span className="text-amber-100 font-normal italic block sm:inline drop-shadow-xs">
                        {slide.highlightText}
                      </span>
                    </motion.h1>
                  </div>

                  {/* Subtitle / Description */}
                  <motion.p 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25, duration: 0.5 }}
                    className="text-sm sm:text-base text-stone-200/90 leading-relaxed max-w-xl font-normal"
                  >
                    {slide.description}
                  </motion.p>

                  {/* Promo Code Pill & Live indicator */}
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35, duration: 0.5 }}
                    className="flex flex-wrap items-center gap-3 pt-1"
                  >
                    {slide.promoCode && (
                      <div className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 px-3.5 py-1.5 rounded-xl text-xs backdrop-blur-xs transition group">
                        <Tag className="w-3.5 h-3.5 text-amber-200 group-hover:rotate-12 transition-transform" />
                        <span className="text-stone-300">Use promo voucher:</span>
                        <span className="font-mono font-bold text-amber-100 tracking-wider bg-amber-400/20 px-1.5 py-0.5 rounded border border-amber-200/40">
                          {slide.promoCode}
                        </span>
                      </div>
                    )}
                    <div className="inline-flex items-center gap-1.5 text-xs text-emerald-300 bg-emerald-950/60 border border-emerald-600/30 px-3 py-1.5 rounded-xl">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
                      <span>Live Bazaar Delivery</span>
                    </div>
                  </motion.div>

                  {/* Call-to-action buttons */}
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.45, duration: 0.5 }}
                    className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
                  >
                    <button
                      onClick={handlePrimaryCta}
                      className="bg-gradient-to-r from-emerald-500 to-[#064E3B] hover:from-emerald-400 hover:to-[#043327] text-white text-sm font-semibold px-7 py-3.5 rounded-xl shadow-lg shadow-emerald-950/40 hover:shadow-emerald-700/30 transition-all flex items-center justify-center gap-2 group active:scale-[0.98]"
                    >
                      <span>{slide.primaryCta}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                    </button>

                    <button
                      onClick={handleSecondaryCta}
                      className="bg-white/10 hover:bg-white/20 active:scale-[0.98] border border-white/25 text-white text-sm font-semibold px-6 py-3.5 rounded-xl backdrop-blur-md transition flex items-center justify-center gap-2 group"
                    >
                      <Store className="w-4 h-4 text-emerald-300 group-hover:scale-110 transition-transform" />
                      <span>{slide.secondaryCta}</span>
                    </button>
                  </motion.div>

                  {/* Trust stats row */}
                  <div className="pt-4 grid grid-cols-3 gap-4 border-t border-white/15 max-w-lg">
                    <div>
                      <div className="text-lg sm:text-xl font-bold font-serif-luxury text-amber-100">
                        120+
                      </div>
                      <div className="text-[11px] text-stone-300">Historic Bazaars</div>
                    </div>
                    <div>
                      <div className="text-lg sm:text-xl font-bold font-serif-luxury text-amber-100">
                        1,800+
                      </div>
                      <div className="text-[11px] text-stone-300">Verified Shops</div>
                    </div>
                    <div>
                      <div className="text-lg sm:text-xl font-bold font-serif-luxury text-amber-100">
                        100% COD
                      </div>
                      <div className="text-[11px] text-stone-300">Nationwide Delivery</div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Column: Animated Interactive Bazaar Highlight Card (Desktop) */}
            <div className="hidden lg:block lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={slide.id + '-card'}
                  initial={{ opacity: 0, scale: 0.92, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -20 }}
                  transition={{ duration: 0.65, ease: 'easeOut' }}
                  className="relative p-6 rounded-3xl bg-gradient-to-b from-white/15 to-white/5 border border-white/25 backdrop-blur-xl shadow-2xl shadow-black/50 overflow-hidden"
                >
                  {/* Glowing ambient background flare */}
                  <div className="absolute -top-16 -right-16 w-36 h-36 bg-amber-400/20 rounded-full blur-2xl pointer-events-none" />
                  <div className="absolute -bottom-16 -left-16 w-36 h-36 bg-emerald-500/20 rounded-full blur-2xl pointer-events-none" />

                  {/* Header Pill */}
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/15">
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-100 bg-amber-950/70 border border-amber-400/40 px-3 py-1 rounded-full">
                      <Flame className="w-3.5 h-3.5 text-amber-200 animate-bounce" />
                      <span>{slide.highlightCard.badgeText}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-stone-300">
                      <Store className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="truncate max-w-[150px]">{slide.highlightCard.shopName}</span>
                    </div>
                  </div>

                  {/* Product Visual & Info */}
                  <div className="mt-4 flex gap-4 items-center">
                    <div className="relative w-24 h-24 rounded-2xl overflow-hidden border border-white/20 shrink-0 shadow-md">
                      <img 
                        src={slide.image} 
                        alt={slide.highlightCard.title} 
                        className="w-full h-full object-cover object-center hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute bottom-1 right-1 bg-black/70 backdrop-blur-xs text-[10px] text-amber-100 font-bold px-1.5 py-0.5 rounded">
                        ★ {slide.highlightCard.rating}
                      </div>
                    </div>
                    <div className="space-y-1 min-w-0">
                      <div className="text-xs text-emerald-300 font-medium flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Verified Authentic Merchant</span>
                      </div>
                      <h2 className="text-base font-bold text-white leading-tight font-serif-luxury truncate">
                        {slide.highlightCard.title}
                      </h2>
                      <p className="text-xs text-stone-300 line-clamp-1">
                        {slide.highlightCard.subtitle}
                      </p>
                      <div className="pt-1 text-sm font-bold text-amber-100">
                        {slide.highlightCard.price}
                      </div>
                    </div>
                  </div>

                  {/* Dynamic Bazaar Features Badges */}
                  <div className="mt-5 pt-4 border-t border-white/15 grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center gap-1.5 text-stone-200 bg-white/5 p-2 rounded-xl border border-white/10">
                      <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span className="text-[11px]">7-Day Return Policy</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-stone-200 bg-white/5 p-2 rounded-xl border border-white/10">
                      <TrendingUp className="w-4 h-4 text-amber-200 shrink-0" />
                      <span className="text-[11px]">Direct Bazaar Pricing</span>
                    </div>
                  </div>

                  {/* Explore button */}
                  <button
                    onClick={handlePrimaryCta}
                    className="mt-4 w-full py-2.5 px-4 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-xs font-semibold text-white flex items-center justify-center gap-2 transition active:scale-[0.99]"
                  >
                    <ShoppingBag className="w-3.5 h-3.5 text-amber-200" />
                    <span>Explore Products from {slide.bazaarTag}</span>
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>
        </div>
      </div>

      {/* Navigation Arrows with Hover Effect */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/40 hover:bg-[#064E3B] text-white/80 hover:text-white border border-white/20 backdrop-blur-md flex items-center justify-center transition-all opacity-0 group-hover/hero:opacity-100 hidden sm:flex active:scale-95 shadow-lg"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/40 hover:bg-[#064E3B] text-white/80 hover:text-white border border-white/20 backdrop-blur-md flex items-center justify-center transition-all opacity-0 group-hover/hero:opacity-100 hidden sm:flex active:scale-95 shadow-lg"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Bottom Bar Controls: Slide Indicators + Play/Pause Toggle + Counter */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3 bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/15 shadow-xl">
        {/* Play/Pause Button */}
        <button
          onClick={() => setIsPaused(!isPaused)}
          className="p-1 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition"
          title={isPaused ? "Play Slideshow" : "Pause Slideshow"}
          aria-label={isPaused ? "Play Slideshow" : "Pause Slideshow"}
        >
          {isPaused ? <Play className="w-3.5 h-3.5 text-amber-200" /> : <Pause className="w-3.5 h-3.5" />}
        </button>

        <div className="h-3 w-px bg-white/20" />

        {/* Slide Indicators */}
        <div className="flex items-center gap-2">
          {HERO_SLIDES.map((s, idx) => {
            const isActive = currentSlide === idx;
            return (
              <button
                key={s.id}
                onClick={() => goToSlide(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  isActive 
                    ? 'w-7 bg-amber-200 shadow-xs shadow-amber-200/50' 
                    : 'w-2 bg-white/30 hover:bg-white/60'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            );
          })}
        </div>

        <div className="h-3 w-px bg-white/20" />

        {/* Slide Counter */}
        <span className="text-[11px] font-mono font-medium text-stone-300">
          <span className="text-amber-200 font-bold">0{currentSlide + 1}</span> / 0{HERO_SLIDES.length}
        </span>
      </div>
    </div>
  );
};
