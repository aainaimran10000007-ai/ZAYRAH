import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ZyrahhLogo } from './ZyrahhLogo';
import {
  MapPin,
  Phone,
  Mail,
  Store,
  ShieldCheck,
  Send,
  Heart,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

export const Footer: React.FC = () => {
  const [emailInput, setEmailInput] = useState('');
  const { showToast, setSelectedCategory, setUserRole } = useApp();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput || !emailInput.includes('@')) {
      showToast('Invalid Email', 'Please enter a valid email address.', 'warning');
      return;
    }
    showToast('Subscribed to Zyrahh Bazaars 💌', `You will now receive weekly bazaar drop notifications at ${emailInput}.`, 'success');
    setEmailInput('');
  };

  return (
    <footer className="bg-[#032219] text-stone-300 pt-16 pb-10 border-t border-emerald-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Seller Registration Banner */}
        <div className="mb-14 p-8 rounded-3xl bg-gradient-to-r from-emerald-900/80 via-[#064E3B] to-[#043327] border border-emerald-600/30 text-white flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4 text-center lg:text-left">
            <div className="w-14 h-14 rounded-2xl bg-amber-400 text-stone-950 flex items-center justify-center shrink-0 shadow-md">
              <Store className="w-7 h-7" />
            </div>
            <div>
              <span className="bg-amber-400/20 text-amber-100 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                Grow Your Bazaar Business
              </span>
              <h3 className="text-xl sm:text-2xl font-serif-luxury font-bold text-white mt-1">
                Do You Own a Shop in a Pakistani Bazaar?
              </h3>
              <p className="text-xs sm:text-sm text-emerald-100/85 mt-0.5 max-w-xl">
                Take your physical shop in Ichra, Liberty, Anarkali, Tariq Road or Zainab Market digital. Reach millions of customers across Pakistan with zero setup fees.
              </p>
            </div>
          </div>

          <button
            onClick={() => setUserRole('seller')}
            className="shrink-0 bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs sm:text-sm font-bold px-6 py-3.5 rounded-xl transition-all shadow-lg hover:scale-105 active:scale-95 flex items-center gap-2"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Register as a Seller Today</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Main Footer Links Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-emerald-900/40 text-xs">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center">
              <ZyrahhLogo variant="dark" size="lg" showTagline={true} />
            </div>

            <p className="text-stone-300 leading-relaxed max-w-sm">
              Pakistan's premier multi-vendor marketplace connecting customers directly with traditional bazaar shopkeepers and master artisans across Lahore, Karachi, Rawalpindi, Peshawar, Multan, and beyond.
            </p>

            <div className="space-y-2 pt-2">
              <div className="flex items-start gap-2 text-stone-300">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Headquarters: Gulberg III, Main Boulevard, Lahore, Pakistan</span>
              </div>
              <div className="flex items-center gap-2 text-stone-300">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Support & WhatsApp: +92 300 1234567</span>
              </div>
              <div className="flex items-center gap-2 text-stone-300">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>concierge@zyrahh.pk</span>
              </div>
            </div>
          </div>

          {/* Historic Bazaars Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              Iconic Bazaars
            </h4>
            <ul className="space-y-2">
              {[
                'Liberty Market, Lahore',
                'Ichra Bazaar, Lahore',
                'Anarkali Bazaar, Lahore',
                'Tariq Road, Karachi',
                'Zainab Market, Karachi',
                'Raja Bazaar, Rawalpindi',
                'Qissa Khwani, Peshawar',
                'Hussain Agahi, Multan',
              ].map((baz) => (
                <li key={baz}>
                  <a
                    href="#markets-near-you"
                    className="hover:text-amber-300 transition block truncate"
                  >
                    {baz}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Bazaar Categories */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              Top Categories
            </h4>
            <ul className="space-y-2">
              {[
                'Unstitched Lawn & Fabrics',
                'Traditional Khussa & Footwear',
                'Jewelry, Kundan & Zari',
                'Bridal & Formal Wear',
                'Multani Crafts & Home Decor',
                'Pure Leather Goods & Jackets',
                'Spices, Dry Fruits & Teas',
                'Kashmiri Shawls & Pashmina',
              ].map((cat) => (
                <li key={cat}>
                  <button
                    onClick={() => {
                      setSelectedCategory(cat);
                      document.getElementById('featured-products-section')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="hover:text-amber-300 transition text-left"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Subscription */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              Bazaar Newsletter
            </h4>
            <p className="text-stone-300 text-xs leading-relaxed">
              Get secret promotional codes and weekend bazaar festival alerts directly in your inbox.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2 pt-1">
              <div className="relative">
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="Enter your email..."
                  className="w-full bg-[#06382B] border border-emerald-700/50 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-stone-400 focus:outline-none focus:border-amber-300 transition"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-2.5 rounded-xl transition shadow-xs flex items-center justify-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Subscribe for Discounts</span>
              </button>
            </form>
          </div>
        </div>

        {/* Payment Methods & Trust Badges */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-emerald-900/30 text-xs">
          <div className="flex items-center gap-3">
            <span className="text-stone-400 font-semibold">Payment Methods:</span>
            <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold">
              <span className="bg-[#06382B] text-emerald-200 border border-emerald-700/60 px-2 py-1 rounded">
                💵 Cash on Delivery (COD)
              </span>
              <span className="bg-[#06382B] text-emerald-200 border border-emerald-700/60 px-2 py-1 rounded">
                🟢 Easypaisa
              </span>
              <span className="bg-[#06382B] text-emerald-200 border border-emerald-700/60 px-2 py-1 rounded">
                🔴 JazzCash
              </span>
              <span className="bg-[#06382B] text-emerald-200 border border-emerald-700/60 px-2 py-1 rounded">
                💳 Visa / Mastercard
              </span>
              <span className="bg-[#06382B] text-emerald-200 border border-emerald-700/60 px-2 py-1 rounded">
                🇵🇰 PayPak
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-stone-400 text-xs">
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition">Terms of Service</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition">Return Policy (7 Days)</a>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-stone-400">
          <div>
            © 2026 Zyrahh Technologies Pvt Ltd. All rights reserved. Where Style Meets Streets — Connecting traditional Pakistani markets with modern digital commerce.
          </div>
          <div className="flex items-center gap-1 text-stone-400">
            <span>Crafted with pride for</span>
            <span className="text-amber-400 font-bold">Pakistan 🇵🇰</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
