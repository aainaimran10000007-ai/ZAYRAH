import React from 'react';
import {
  Store,
  ShieldCheck,
  CreditCard,
  Truck,
  RotateCcw,
  Star,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { motion } from 'motion/react';

const VALUE_PROPS = [
  {
    icon: Store,
    title: 'Shop Real Local Bazaars',
    description: 'Explore verified stalls from Ichra, Liberty, Anarkali, Tariq Road, Zainab Market, and Raja Bazaar without traffic hassle.',
    badge: '100% Authentic',
  },
  {
    icon: ShieldCheck,
    title: 'Verified Physical Shops',
    description: 'Our on-ground market teams physically audit and onboard traditional shopkeepers to guarantee genuine craftsmanship.',
    badge: 'Audited Sellers',
  },
  {
    icon: CreditCard,
    title: 'Cash on Delivery & Secure Wallets',
    description: 'Pay safely upon doorstep delivery or via instant JazzCash, Easypaisa, PayPak, and bank credit/debit cards.',
    badge: 'Flexible Payment',
  },
  {
    icon: Truck,
    title: 'Express Nationwide Logistics',
    description: 'Same-day delivery for intra-city orders and 2-3 business day rapid tracking for intercity shipments across Pakistan.',
    badge: 'Free > Rs. 3500',
  },
  {
    icon: RotateCcw,
    title: '7-Day Easy Size Exchanges',
    description: 'Unsure about your khussa size or dress fit? Exchange or return with zero friction through our doorstep pickup service.',
    badge: 'Doorstep Pickup',
  },
  {
    icon: MapPin,
    title: 'Location-Smart Recommendations',
    description: 'Set your city and neighborhood bazaar to unlock nearby shops with priority local rider dispatching.',
    badge: 'Hyper-Local',
  },
];

export const WhyChooseZayrah: React.FC = () => {
  return (
    <section className="py-16 bg-[#F8F7F2] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-[#064E3B] text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Zyrahh Promise</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-stone-900 tracking-tight">
            Why Shop on Zyrahh?
          </h2>
          <p className="text-sm text-stone-600 mt-2 leading-relaxed">
            We preserve the soul and variety of Pakistan's historic bazaars while delivering the convenience, speed, and trust of modern digital retail.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {VALUE_PROPS.map((prop, idx) => {
            const Icon = prop.icon;
            return (
              <motion.div
                key={prop.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                whileHover={{ y: -3 }}
                className="bg-white rounded-2xl p-6 border border-stone-200 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-emerald-50 group-hover:bg-[#064E3B] text-[#064E3B] group-hover:text-amber-300 flex items-center justify-center transition-colors shadow-xs">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                      {prop.badge}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-stone-900 mb-2 group-hover:text-[#064E3B] transition">
                    {prop.title}
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {prop.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-stone-100 flex items-center text-[11px] font-semibold text-emerald-800">
                  <span>Guaranteed Standards</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
