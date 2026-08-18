import React from 'react';
import { Smartphone, QrCode, Bell, Navigation, Video, Zap, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ZyrahhLogo } from '../common/ZyrahhLogo';

export const AppDownloadSection: React.FC = () => {
  const { showToast } = useApp();

  const handleStoreClick = (storeName: string) => {
    showToast('Download Zyrahh App', `Redirecting to ${storeName} for Pakistan region download.`, 'info');
  };

  return (
    <section className="py-16 bg-[#F8F7F2] border-b border-stone-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-[#064E3B] via-[#043327] to-[#02221A] rounded-3xl text-white p-8 sm:p-12 lg:p-14 shadow-2xl relative overflow-hidden">
          {/* Decorative shapes */}
          <div className="absolute right-0 top-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -left-20 bottom-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-800/80 border border-emerald-500/40 text-emerald-200 text-xs font-semibold backdrop-blur-md">
                <Smartphone className="w-3.5 h-3.5 text-amber-300" />
                <span>Zyrahh Mobile Experience</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif-luxury font-bold tracking-tight text-white leading-tight">
                Pakistan’s Bazaars in Your Pocket
              </h2>

              <p className="text-sm sm:text-base text-emerald-100/85 leading-relaxed font-normal max-w-xl">
                Experience virtual video shopping with bazaar shopkeepers, explore interactive offline market maps, get instant courier status alerts, and access exclusive app-only discounts.
              </p>

              {/* App Features List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {[
                  { icon: Video, title: 'Live Video Shop View', desc: 'Inspect unstitched lawn & jewelry live with shopkeepers' },
                  { icon: Navigation, title: 'Offline Bazaar Maps', desc: 'Locate shop stall numbers in Ichra, Liberty & Anarkali' },
                  { icon: Bell, title: 'Instant Courier Alerts', desc: 'Real-time SMS & Push updates directly from rider' },
                  { icon: Zap, title: 'App-Exclusive Flash Sales', desc: 'Extra Rs. 500 discount on your first in-app order' },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex items-start gap-2.5 bg-emerald-950/40 p-3 rounded-xl border border-emerald-700/30">
                      <div className="w-7 h-7 rounded-lg bg-emerald-800 flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-3.5 h-3.5 text-amber-300" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white">{item.title}</h4>
                        <p className="text-[11px] text-emerald-200/80 mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Store Buttons & QR code */}
              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => handleStoreClick('Google Play Store')}
                  className="bg-black/80 hover:bg-black border border-white/20 px-5 py-2.5 rounded-xl transition flex items-center gap-3 shadow-md hover:scale-105 active:scale-95"
                >
                  <div className="text-xl">🤖</div>
                  <div className="text-left">
                    <div className="text-[9px] uppercase font-bold text-stone-300 leading-none">GET IT ON</div>
                    <div className="text-xs font-bold text-white leading-tight">Google Play</div>
                  </div>
                </button>

                <button
                  onClick={() => handleStoreClick('Apple App Store')}
                  className="bg-black/80 hover:bg-black border border-white/20 px-5 py-2.5 rounded-xl transition flex items-center gap-3 shadow-md hover:scale-105 active:scale-95"
                >
                  <div className="text-xl">🍏</div>
                  <div className="text-left">
                    <div className="text-[9px] uppercase font-bold text-stone-300 leading-none">DOWNLOAD ON THE</div>
                    <div className="text-xs font-bold text-white leading-tight">App Store</div>
                  </div>
                </button>

                {/* QR Code Container */}
                <div className="hidden sm:flex items-center gap-3 bg-white/10 p-2 rounded-2xl border border-white/15 backdrop-blur-xs">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center p-1 shadow-xs">
                    <QrCode className="w-10 h-10 text-stone-900" />
                  </div>
                  <div className="text-[11px] text-emerald-100 pr-2">
                    <span className="font-bold block text-white">Scan to Install</span>
                    iOS & Android
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Modern Smartphone Mockup */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-64 sm:w-72 bg-[#121E19] border-4 border-stone-700/60 rounded-[40px] p-3.5 shadow-2xl overflow-hidden ring-8 ring-black/30">
                {/* Speaker & Notch */}
                <div className="w-24 h-4 bg-black rounded-full mx-auto mb-2 flex items-center justify-center">
                  <div className="w-2.5 h-2.5 bg-stone-900 rounded-full border border-stone-800" />
                </div>

                {/* Mockup screen */}
                <div className="bg-[#FAF9F5] rounded-[28px] overflow-hidden text-stone-900 p-3 space-y-3">
                  {/* Mini App Header */}
                  <div className="flex items-center justify-between border-b border-stone-200 pb-2">
                    <ZyrahhLogo variant="light" size="xs" showTagline={false} />
                    <span className="text-[9px] bg-emerald-100 text-emerald-900 px-1.5 py-0.5 rounded font-bold">
                      Lahore 📍
                    </span>
                  </div>

                  {/* Mini Banner */}
                  <div className="bg-[#064E3B] rounded-xl p-2.5 text-white">
                    <span className="text-[8px] bg-amber-400 text-stone-900 font-bold px-1.5 py-0.2 rounded">
                      Liberty Fest
                    </span>
                    <h5 className="text-[11px] font-bold mt-1">Up to 30% Off Lawn</h5>
                  </div>

                  {/* Mini product cards */}
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg border border-stone-200 shadow-2xs">
                      <img
                        src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=100&q=80"
                        alt="khussa"
                        className="w-8 h-8 rounded object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="text-[10px] font-bold text-stone-800 truncate">Multani Velvet Khussa</div>
                        <div className="text-[9px] text-[#064E3B] font-bold">Rs. 3,250</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg border border-stone-200 shadow-2xs">
                      <img
                        src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=100&q=80"
                        alt="kundan"
                        className="w-8 h-8 rounded object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="text-[10px] font-bold text-stone-800 truncate">Mughal Kundan Choker</div>
                        <div className="text-[9px] text-[#064E3B] font-bold">Rs. 7,800</div>
                      </div>
                    </div>
                  </div>

                  {/* Delivery notification badge */}
                  <div className="bg-emerald-50 border border-emerald-200 p-2 rounded-lg flex items-center gap-2 text-[9px] text-emerald-900">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#064E3B] shrink-0" />
                    <span>Rider arriving today via TCS Express</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
