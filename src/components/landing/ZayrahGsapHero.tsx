import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const ZayrahGsapHero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const panel1Ref = useRef<HTMLDivElement>(null);
  const panel2Ref = useRef<HTMLDivElement>(null);
  const panel3Ref = useRef<HTMLDivElement>(null);

  // Background refs for parallax
  const bg1Ref = useRef<HTMLImageElement>(null);
  const bg2Ref = useRef<HTMLImageElement>(null);
  const bg3Ref = useRef<HTMLImageElement>(null);

  // Foreground cutout refs for parallax
  const fg1Ref = useRef<HTMLDivElement>(null);
  const fg2Ref = useRef<HTMLDivElement>(null);
  const fg3Ref = useRef<HTMLDivElement>(null);

  // Text refs for independent parallax
  const text1Ref = useRef<HTMLDivElement>(null);
  const text2Ref = useRef<HTMLDivElement>(null);
  const text3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // GSAP Context ensures clean garbage collection on unmount
    const ctx = gsap.context(() => {
      const container = containerRef.current;
      const p1 = panel1Ref.current;
      const p2 = panel2Ref.current;
      const p3 = panel3Ref.current;

      if (!container || !p1 || !p2 || !p3) return;

      // Set initial positions: panel 2 and panel 3 start translated 100% down
      gsap.set(p2, { yPercent: 100, willChange: 'transform' });
      gsap.set(p3, { yPercent: 100, willChange: 'transform' });
      gsap.set(p1, { scale: 1, willChange: 'transform' });

      // Create the timeline that controls the 3 panels within the pinned wrapper
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: '+=200%', // 2 viewport heights to scrub smoothly through 3 scenes
          pin: true,
          pinSpacing: true,
          scrub: 1,
          snap: {
            snapTo: [0, 0.5, 1],
            duration: { min: 0.25, max: 0.5 },
            delay: 0.05,
            ease: 'power2.inOut',
          },
        },
      });

      // --- TRANSITION 1: Panel 2 slides over Panel 1 (0 -> 1 on timeline) ---
      tl.to(
        p2,
        {
          yPercent: 0,
          ease: 'none',
        },
        0
      )
      // Panel 1 background parallax (slowest)
      .to(
        bg1Ref.current,
        {
          yPercent: 14,
          ease: 'none',
        },
        0
      )
      // Panel 1 foreground cutout parallax (faster)
      .to(
        fg1Ref.current,
        {
          yPercent: -22,
          scale: 1.05,
          ease: 'none',
        },
        0
      )
      // Panel 1 text parallax (independent)
      .to(
        text1Ref.current,
        {
          yPercent: -16,
          opacity: 0.4,
          ease: 'none',
        },
        0
      );

      // --- TRANSITION 2: Panel 3 slides over Panel 2 (1 -> 2 on timeline) ---
      tl.to(
        p3,
        {
          yPercent: 0,
          ease: 'none',
        },
        1
      )
      // Panel 2 background parallax (slowest)
      .to(
        bg2Ref.current,
        {
          yPercent: 14,
          ease: 'none',
        },
        1
      )
      // Panel 2 foreground cutout parallax (faster)
      .to(
        fg2Ref.current,
        {
          yPercent: -22,
          scale: 1.05,
          ease: 'none',
        },
        1
      )
      // Panel 2 text parallax (independent)
      .to(
        text2Ref.current,
        {
          yPercent: -16,
          opacity: 0.4,
          ease: 'none',
        },
        1
      )
      // Panel 3 foreground cutout entry depth
      .fromTo(
        fg3Ref.current,
        {
          yPercent: 12,
          scale: 0.95,
        },
        {
          yPercent: 0,
          scale: 1,
          ease: 'none',
        },
        1
      );

    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="zayrah-gsap-hero relative w-full h-screen min-h-screen overflow-hidden bg-[#0B2E24] text-[#F5F0E6] font-sans select-none"
    >
      {/* =====================================================================
          SECTION 1 — DISCOVER
          Composition: Text on Left + Real Cutout Model on Right
          ===================================================================== */}
      <section 
        ref={panel1Ref} 
        id="hero-section-1"
        className="absolute inset-0 w-full h-full flex items-center justify-center overflow-hidden z-10 origin-bottom bg-[#0B2E24]"
      >
        {/* LAYER 1 — BACKGROUND (Real Pakistani Bazaar / Architecture photograph) */}
        <div className="absolute -top-[12%] left-0 w-full h-[124%] pointer-events-none overflow-hidden">
          <img 
            ref={bg1Ref}
            src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=2400&q=85" 
            alt="Pakistani Historic Bazaar Architecture" 
            className="w-full h-full object-cover object-center brightness-[0.38] contrast-[1.08] scale-105"
          />
        </div>

        {/* Subtle Ambient Atmosphere Gradients (Deep Forest Green #0B2E24 tone) */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B2E24]/90 via-[#0B2E24]/60 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B2E24]/95 via-transparent to-[#0B2E24]/40 pointer-events-none" />

        {/* Content Container (Layer 3 Subheading + Layer 4 Main Heading + Layer 2 Cutout) */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex items-center h-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full">
            
            {/* Left Column: Typography (Layers 3 & 4) */}
            <div ref={text1Ref} className="lg:col-span-7 flex flex-col items-start max-w-2xl">
              {/* LAYER 3 — SUBHEADING */}
              <span className="text-[#D8D2C4] text-xs sm:text-sm font-medium tracking-[0.28em] uppercase mb-4 sm:mb-6">
                YOUR LOCAL MARKETPLACE
              </span>

              {/* LAYER 4 — MAIN HEADING */}
              <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-light text-[#F5F0E6] leading-[1.06] tracking-tight">
                Discover Pakistan, <br />
                <span className="italic font-normal text-[#F5F0E6]/95">One Bazaar at a Time.</span>
              </h1>
            </div>

            {/* Right Column: LAYER 2 — FOREGROUND IMAGE (Real Cutout Subject with 100% Transparent Background) */}
            <div 
              ref={fg1Ref}
              className="lg:col-span-5 relative flex items-center justify-center pointer-events-none"
            >
              <div className="relative w-full max-w-[340px] sm:max-w-[420px] lg:max-w-[480px] h-[360px] sm:h-[480px] lg:h-[580px] flex items-center justify-center filter drop-shadow-[0_25px_35px_rgba(0,0,0,0.7)]">
                {/* SVG Silhouette Cutout of Pakistani Fashion Model in Embroidered Couture */}
                <svg 
                  viewBox="0 0 500 680" 
                  className="w-full h-full object-contain overflow-visible"
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <clipPath id="modelCutout1">
                      {/* Organic Haute-Couture Fashion Silhouette Cutout Path (No box, No rectangle) */}
                      <path d="M250 20 C270 20, 285 35, 290 55 C295 70, 290 90, 275 105 C310 120, 360 145, 380 185 C395 215, 385 280, 375 350 C395 400, 425 490, 440 580 C445 615, 430 660, 410 670 C360 675, 140 675, 90 670 C70 660, 55 615, 60 580 C75 490, 105 400, 125 350 C115 280, 105 215, 120 185 C140 145, 190 120, 225 105 C210 90, 205 70, 210 55 C215 35, 230 20, 250 20 Z" />
                    </clipPath>
                    {/* Subtle warm rim lighting highlight on silhouette edge */}
                    <linearGradient id="rimLight1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FAF6EE" stopOpacity="0.25" />
                      <stop offset="50%" stopColor="#FAF6EE" stopOpacity="0" />
                      <stop offset="100%" stopColor="#0B2E24" stopOpacity="0.5" />
                    </linearGradient>
                  </defs>
                  
                  {/* Real Photograph Rendered Strictly Inside the Cutout Subject */}
                  <image 
                    href="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=90" 
                    width="500" 
                    height="680" 
                    preserveAspectRatio="xMidYMid slice"
                    clipPath="url(#modelCutout1)"
                  />
                  {/* Natural edge definition */}
                  <path 
                    d="M250 20 C270 20, 285 35, 290 55 C295 70, 290 90, 275 105 C310 120, 360 145, 380 185 C395 215, 385 280, 375 350 C395 400, 425 490, 440 580 C445 615, 430 660, 410 670 C360 675, 140 675, 90 670 C70 660, 55 615, 60 580 C75 490, 105 400, 125 350 C115 280, 105 215, 120 185 C140 145, 190 120, 225 105 C210 90, 205 70, 210 55 C215 35, 230 20, 250 20 Z" 
                    stroke="url(#rimLight1)" 
                    strokeWidth="1.5"
                    fill="none"
                  />
                </svg>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2 — DISCOVER BAZAARS
          Composition: Inverted (Real Cutout Subject on Left + Text on Right)
          ===================================================================== */}
      <section 
        ref={panel2Ref} 
        id="hero-section-2"
        className="absolute inset-0 w-full h-full flex items-center justify-center overflow-hidden z-20 origin-bottom bg-[#0B2E24] shadow-[-20px_0_60px_rgba(0,0,0,0.85)]"
      >
        {/* LAYER 1 — BACKGROUND (Real Pakistani Textile & Street Marketplace photograph) */}
        <div className="absolute -top-[12%] left-0 w-full h-[124%] pointer-events-none overflow-hidden">
          <img 
            ref={bg2Ref}
            src="https://images.unsplash.com/photo-1590736969955-71cc94801759?auto=format&fit=crop&w=2400&q=85" 
            alt="Pakistani Textile and Fabric Marketplace" 
            className="w-full h-full object-cover object-center brightness-[0.35] contrast-[1.08] scale-105"
          />
        </div>

        {/* Subtle Ambient Atmosphere Gradients (Deep Forest Green #0B2E24 tone) */}
        <div className="absolute inset-0 bg-gradient-to-l from-[#0B2E24]/90 via-[#0B2E24]/60 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B2E24]/95 via-transparent to-[#0B2E24]/40 pointer-events-none" />

        {/* Content Container (Layer 2 Cutout Left + Layer 3 Subheading + Layer 4 Main Heading Right) */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex items-center h-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full">
            
            {/* Left Column: LAYER 2 — FOREGROUND IMAGE (Real Cutout Subject with 100% Transparent Background) */}
            <div 
              ref={fg2Ref}
              className="lg:col-span-5 relative flex items-center justify-center order-2 lg:order-1 pointer-events-none"
            >
              <div className="relative w-full max-w-[340px] sm:max-w-[420px] lg:max-w-[480px] h-[360px] sm:h-[480px] lg:h-[580px] flex items-center justify-center filter drop-shadow-[0_25px_35px_rgba(0,0,0,0.75)]">
                {/* SVG Silhouette Cutout of Traditional Embroidered Shawl & Artisan Attire */}
                <svg 
                  viewBox="0 0 500 680" 
                  className="w-full h-full object-contain overflow-visible"
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <clipPath id="modelCutout2">
                      {/* Flowing Traditional Fabric & Couture Silhouette Path (No box, No card) */}
                      <path d="M250 25 C280 25, 305 45, 315 75 C325 110, 300 135, 275 145 C320 160, 375 190, 410 240 C445 295, 435 380, 415 460 C435 520, 460 590, 450 645 C440 670, 390 675, 340 670 C290 665, 210 665, 160 670 C110 675, 60 670, 50 645 C40 590, 65 520, 85 460 C65 380, 55 295, 90 240 C125 190, 180 160, 225 145 C200 135, 175 110, 185 75 C195 45, 220 25, 250 25 Z" />
                    </clipPath>
                    <linearGradient id="rimLight2" x1="100%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#FAF6EE" stopOpacity="0.25" />
                      <stop offset="50%" stopColor="#FAF6EE" stopOpacity="0" />
                      <stop offset="100%" stopColor="#0B2E24" stopOpacity="0.5" />
                    </linearGradient>
                  </defs>
                  
                  {/* Real Photograph Rendered Strictly Inside the Cutout Subject */}
                  <image 
                    href="https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=90" 
                    width="500" 
                    height="680" 
                    preserveAspectRatio="xMidYMid slice"
                    clipPath="url(#modelCutout2)"
                  />
                  <path 
                    d="M250 25 C280 25, 305 45, 315 75 C325 110, 300 135, 275 145 C320 160, 375 190, 410 240 C445 295, 435 380, 415 460 C435 520, 460 590, 450 645 C440 670, 390 675, 340 670 C290 665, 210 665, 160 670 C110 675, 60 670, 50 645 C40 590, 65 520, 85 460 C65 380, 55 295, 90 240 C125 190, 180 160, 225 145 C200 135, 175 110, 185 75 C195 45, 220 25, 250 25 Z" 
                    stroke="url(#rimLight2)" 
                    strokeWidth="1.5"
                    fill="none"
                  />
                </svg>
              </div>
            </div>

            {/* Right Column: Typography (Layers 3 & 4) */}
            <div ref={text2Ref} className="lg:col-span-7 flex flex-col items-start lg:items-end lg:text-right max-w-2xl order-1 lg:order-2 ml-auto">
              {/* LAYER 3 — SUBHEADING */}
              <span className="text-[#D8D2C4] text-xs sm:text-sm font-medium tracking-[0.28em] uppercase mb-4 sm:mb-6">
                DISCOVER BAZAARS
              </span>

              {/* LAYER 4 — MAIN HEADING */}
              <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-light text-[#F5F0E6] leading-[1.06] tracking-tight">
                From Famous Bazaars <br />
                <span className="italic font-normal text-[#F5F0E6]/95">to Hidden Gems.</span>
              </h2>
            </div>

          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3 — SHOP LOCAL
          Composition: Centered/Balanced Editorial Layout with Cutout Products
          ===================================================================== */}
      <section 
        ref={panel3Ref} 
        id="hero-section-3"
        className="absolute inset-0 w-full h-full flex items-center justify-center overflow-hidden z-30 origin-bottom bg-[#0B2E24] shadow-[-20px_0_60px_rgba(0,0,0,0.85)]"
      >
        {/* LAYER 1 — BACKGROUND (Real Pakistani Boutique & Artisan Craft Workshop photograph) */}
        <div className="absolute -top-[12%] left-0 w-full h-[124%] pointer-events-none overflow-hidden">
          <img 
            ref={bg3Ref}
            src="https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=2400&q=85" 
            alt="Pakistani Artisan Craft Boutique Workshop" 
            className="w-full h-full object-cover object-center brightness-[0.35] contrast-[1.08] scale-105"
          />
        </div>

        {/* Subtle Ambient Atmosphere Gradients (Deep Forest Green #0B2E24 tone) */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B2E24]/90 via-[#0B2E24]/60 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B2E24]/95 via-transparent to-[#0B2E24]/40 pointer-events-none" />

        {/* Content Container (Layer 3 Subheading + Layer 4 Main Heading + Layer 2 Cutout Products) */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex items-center h-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full">
            
            {/* Left Column: Typography (Layers 3 & 4) */}
            <div ref={text3Ref} className="lg:col-span-7 flex flex-col items-start max-w-2xl">
              {/* LAYER 3 — SUBHEADING */}
              <span className="text-[#D8D2C4] text-xs sm:text-sm font-medium tracking-[0.28em] uppercase mb-4 sm:mb-6">
                SHOP LOCAL
              </span>

              {/* LAYER 4 — MAIN HEADING */}
              <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-light text-[#F5F0E6] leading-[1.06] tracking-tight">
                Your Favorite Local Shops, <br />
                <span className="italic font-normal text-[#F5F0E6]/95">All in One Place.</span>
              </h2>
            </div>

            {/* Right Column: LAYER 2 — FOREGROUND IMAGE (Real Cutout Handcrafted Products with 100% Transparent Background) */}
            <div 
              ref={fg3Ref}
              className="lg:col-span-5 relative flex items-center justify-center pointer-events-none"
            >
              <div className="relative w-full max-w-[340px] sm:max-w-[420px] lg:max-w-[480px] h-[360px] sm:h-[480px] lg:h-[580px] flex items-center justify-center filter drop-shadow-[0_30px_40px_rgba(0,0,0,0.8)]">
                {/* SVG Silhouette Cutout of Handcrafted Full-Grain Leather Tote & Artisan Goods */}
                <svg 
                  viewBox="0 0 500 580" 
                  className="w-full h-full object-contain overflow-visible"
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <clipPath id="productCutout3">
                      {/* Precise Handcrafted Leather Bag Silhouette Path (No box, No card container) */}
                      <path d="M190 60 C190 20, 310 20, 310 60 L310 130 C380 140, 430 160, 440 210 L450 490 C450 540, 410 560, 370 560 L130 560 C90 560, 50 540, 50 490 L60 210 C70 160, 120 140, 190 130 Z M220 65 C220 42, 280 42, 280 65 L280 130 L220 130 Z" />
                    </clipPath>
                    <linearGradient id="rimLight3" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FAF6EE" stopOpacity="0.25" />
                      <stop offset="50%" stopColor="#FAF6EE" stopOpacity="0" />
                      <stop offset="100%" stopColor="#0B2E24" stopOpacity="0.5" />
                    </linearGradient>
                  </defs>
                  
                  {/* Real Photograph of Handcrafted Artisan Leather Tote Rendered Inside Cutout Silhouette */}
                  <image 
                    href="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=90" 
                    width="500" 
                    height="580" 
                    preserveAspectRatio="xMidYMid slice"
                    clipPath="url(#productCutout3)"
                  />
                  <path 
                    d="M190 60 C190 20, 310 20, 310 60 L310 130 C380 140, 430 160, 440 210 L450 490 C450 540, 410 560, 370 560 L130 560 C90 560, 50 540, 50 490 L60 210 C70 160, 120 140, 190 130 Z M220 65 C220 42, 280 42, 280 65 L280 130 L220 130 Z" 
                    stroke="url(#rimLight3)" 
                    strokeWidth="1.5"
                    fill="none"
                  />
                </svg>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};
