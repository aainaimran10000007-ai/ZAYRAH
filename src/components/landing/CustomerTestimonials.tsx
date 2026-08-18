import React, { useState, useEffect } from 'react';
import { TESTIMONIALS } from '../../data/mockData';
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle2, HeartHandshake } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const CustomerTestimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const testimonial = TESTIMONIALS[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section
      className="py-16 bg-[#043327] text-white relative overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Decorative subtle patterns */}
      <div className="absolute -left-20 -top-20 w-80 h-80 rounded-full bg-emerald-500/10 border border-emerald-400/10 pointer-events-none" />
      <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-amber-500/10 border border-amber-400/10 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-800/80 border border-emerald-600/40 text-emerald-200 text-xs font-semibold mb-3">
            <HeartHandshake className="w-3.5 h-3.5 text-emerald-300" />
            <span>Real Stories from Across Pakistan</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-serif-luxury font-bold text-white tracking-tight">
            Loved by Shoppers & Bazaar Shop Owners
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100/80 mt-1 max-w-xl mx-auto">
            From bridal wear orders delivered to Karachi to master artisans expanding their reach from Ichra.
          </p>
        </div>

        {/* Testimonial Active Card */}
        <div className="relative min-h-[260px] sm:min-h-[220px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="w-full bg-[#064E3B]/90 border border-emerald-600/30 rounded-3xl p-6 sm:p-8 backdrop-blur-md shadow-2xl"
            >
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
                {/* User Avatar */}
                <div className="relative shrink-0">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.userName}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-amber-300 shadow-md"
                  />
                  <div className="absolute -bottom-2 -right-2 bg-amber-400 text-stone-900 p-1 rounded-full shadow-xs">
                    <Quote className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Review Body */}
                <div className="flex-1 text-center sm:text-left">
                  {/* Stars */}
                  <div className="flex items-center justify-center sm:justify-start gap-1 text-amber-200 mb-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-200 text-amber-200" />
                    ))}
                    <span className="text-xs text-emerald-200 font-bold ml-1">5.0 Verified Experience</span>
                  </div>

                  {/* Comment */}
                  <p className="text-sm sm:text-base text-stone-100 font-normal leading-relaxed italic">
                    "{testimonial.content}"
                  </p>

                  {/* Author Meta */}
                  <div className="mt-4 pt-3 border-t border-emerald-700/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-bold text-white flex items-center justify-center sm:justify-start gap-1.5">
                        <span>{testimonial.userName}</span>
                        <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                      </h4>
                      <p className="text-xs text-emerald-200">
                        {testimonial.role} • {testimonial.city}
                      </p>
                    </div>

                    <div className="inline-flex items-center justify-center gap-1 text-xs text-amber-100 font-semibold bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-700/60">
                      <span>Bazaar: {testimonial.bazaarMentioned}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Navigation Buttons & Dots */}
        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            {TESTIMONIALS.map((t, idx) => (
              <button
                key={t.id}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  currentIndex === idx ? 'w-7 bg-amber-300' : 'w-2 bg-emerald-800 hover:bg-emerald-600'
                }`}
                aria-label={`View testimonial ${idx + 1}`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              className="p-2 rounded-xl bg-emerald-800/80 hover:bg-emerald-700 border border-emerald-600/40 text-emerald-200 hover:text-white transition"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              className="p-2 rounded-xl bg-emerald-800/80 hover:bg-emerald-700 border border-emerald-600/40 text-emerald-200 hover:text-white transition"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
