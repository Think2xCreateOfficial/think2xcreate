import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import HeroBrand from './hero/HeroBrand';
import HeroVisualCenter from './hero/HeroVisualCenter';
import HeroFloatingEcosystem from './hero/HeroFloatingEcosystem';
import { Code2, Megaphone, Share2, Video } from 'lucide-react';

/**
 * Enterprise-Grade Hero Section for Think2xCreate.
 * Orchestrated with GSAP Timeline, gsap.matchMedia, and responsive motion architecture.
 *
 * Layer 1: "Animate Anything" style character-split 3D masked typography + tagline + CTAs.
 * Layer 2: Real human visual centerpiece + 6 floating service cards & authentic platform ecosystem across desktop, tablet, AND mobile!
 */
function HeroSection() {
  const containerRef = useRef(null);

  // Animation Refs
  const badgeRef = useRef(null);
  const headlineRef = useRef(null);
  const wordThinkRef = useRef(null);
  const word2xRef = useRef(null);
  const wordCreateRef = useRef(null);
  const taglineRef = useRef(null);
  const ctaRef = useRef(null);
  const personRef = useRef(null);
  const leftCardsRef = useRef(null);
  const rightCardsRef = useRef(null);
  const badgesRef = useRef(null);
  const mobileServicesRef = useRef(null);

  useEffect(() => {
    // GSAP Responsive & Reduced Motion Context
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // ──────────────────────────────────────────────────────────
      // 1. DESKTOP & LARGE SCREENS (min-width: 1024px)
      // ──────────────────────────────────────────────────────────
      mm.add('(min-width: 1024px)', () => {
        const tl = gsap.timeline({
          defaults: { ease: 'power3.out' }
        });

        // Set 3D perspective on headline
        gsap.set(headlineRef.current, { perspective: 900 });

        // Snappy Entrance Timeline (LCP & INP Optimized)
        tl.fromTo(
          badgeRef.current,
          { opacity: 0, y: -12, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.4 }
        )
          // 1. "Think" characters masked 3D slide-up with stagger
          .fromTo(
            '.gs-char-think',
            { yPercent: 60, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.5, stagger: 0.025, ease: 'power3.out' },
            '-=0.2'
          )
          // 2. "2x" characters masked 3D slide-up
          .fromTo(
            '.gs-char-2x',
            { yPercent: 60, scale: 0.85, opacity: 0 },
            { yPercent: 0, scale: 1, opacity: 1, duration: 0.5, stagger: 0.04, ease: 'back.out(1.5)' },
            '-=0.35'
          )
          // 3. "Create" characters masked 3D slide-up
          .fromTo(
            '.gs-char-create',
            { yPercent: 60, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.5, stagger: 0.025, ease: 'power3.out' },
            '-=0.35'
          )
          // Tagline Sequence
          .fromTo(
            '.gs-tagline-item',
            { yPercent: 80, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.4, stagger: 0.05, ease: 'power2.out' },
            '-=0.3'
          )
          // CTAs Reveal
          .fromTo(
            ctaRef.current,
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.35 },
            '-=0.25'
          )
          // Human Visual Rises Smoothly (Natural opacity maintained for instant LCP)
          .fromTo(
            personRef.current,
            { y: 20, scale: 0.98 },
            { y: 0, scale: 1, duration: 0.6, ease: 'power2.out' },
            '-=0.35'
          )
          // Left Service Cards Stagger
          .fromTo(
            '.hidden.lg\\:block #hero-card-web, .hidden.lg\\:block #hero-card-meta, .hidden.lg\\:block #hero-card-social',
            { opacity: 0, x: -20, scale: 0.96 },
            { opacity: 1, x: 0, scale: 1, duration: 0.5, stagger: 0.08, ease: 'power2.out' },
            '-=0.5'
          )
          // Right Service Cards Stagger
          .fromTo(
            '.hidden.lg\\:block #hero-card-video, .hidden.lg\\:block #hero-card-google, .hidden.lg\\:block #hero-card-seo',
            { opacity: 0, x: 20, scale: 0.96 },
            { opacity: 1, x: 0, scale: 1, duration: 0.5, stagger: 0.08, ease: 'power2.out' },
            '-=0.5'
          )
          // Micro Badges Stagger
          .fromTo(
            '.hidden.lg\\:block .hero-badge-pill',
            { opacity: 0, scale: 0.8 },
            { opacity: 1, scale: 1, duration: 0.4, stagger: 0.06, ease: 'back.out(1.2)' },
            '-=0.4'
          );
      });

      // ──────────────────────────────────────────────────────────
      // 2. TABLET VIEWPORT (768px to 1023px)
      // ──────────────────────────────────────────────────────────
      mm.add('(min-width: 768px) and (max-width: 1023px)', () => {
        const tl = gsap.timeline({
          defaults: { ease: 'power2.out' }
        });

        tl.fromTo(badgeRef.current, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.35 })
          .fromTo(
            ['.gs-char-think', '.gs-char-2x', '.gs-char-create'],
            { yPercent: 60, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.45, stagger: 0.02, ease: 'power3.out' },
            '-=0.2'
          )
          .fromTo('.gs-tagline-item', { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.35, stagger: 0.04 }, '-=0.25')
          .fromTo(ctaRef.current, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.3 }, '-=0.2')
          .fromTo(personRef.current, { y: 15, scale: 0.98 }, { y: 0, scale: 1, duration: 0.5 }, '-=0.3')
          .fromTo(
            '.md\\:block .hero-floating-card',
            { opacity: 0, scale: 0.94, y: 10 },
            { opacity: 1, scale: 1, y: 0, duration: 0.4, stagger: 0.06 },
            '-=0.35'
          );
      });

      // ──────────────────────────────────────────────────────────
      // 3. MOBILE VIEWPORT (< 768px): FASTEST LCP & INP
      // ──────────────────────────────────────────────────────────
      mm.add('(max-width: 767px)', () => {
        const tl = gsap.timeline({
          defaults: { ease: 'power2.out' }
        });

        tl.fromTo(badgeRef.current, { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.3 })
          .fromTo(
            ['.gs-char-think', '.gs-char-2x', '.gs-char-create'],
            { yPercent: 50, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.4, stagger: 0.015, ease: 'power3.out' },
            '-=0.15'
          )
          .fromTo('.gs-tagline-item', { yPercent: 50, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.3, stagger: 0.03 }, '-=0.2')
          .fromTo(ctaRef.current, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.3 }, '-=0.15')
          .fromTo(personRef.current, { y: 12, scale: 0.98 }, { y: 0, scale: 1, duration: 0.45 }, '-=0.25')
          .fromTo(
            '.mobile-floating-pill',
            { opacity: 0, scale: 0.85, y: 8 },
            { opacity: 1, scale: 1, y: 0, duration: 0.35, stagger: 0.04, ease: 'back.out(1.2)' },
            '-=0.3'
          )
          .fromTo(
            mobileServicesRef.current,
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.35 },
            '-=0.2'
          );
      });

      // ──────────────────────────────────────────────────────────
      // 4. ACCESSIBILITY: PREFERS REDUCED MOTION
      // ──────────────────────────────────────────────────────────
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(
          [
            badgeRef.current,
            '.gs-char-think',
            '.gs-char-2x',
            '.gs-char-create',
            '.gs-tagline-item',
            ctaRef.current,
            personRef.current,
            '.mobile-floating-pill',
            mobileServicesRef.current,
          ],
          { opacity: 1, y: 0, x: 0, yPercent: 0, scale: 1, filter: 'none' }
        );
      });
    }, containerRef);

    // Guaranteed Clean Teardown
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative w-full bg-[#FDFBF4] overflow-hidden min-h-[90vh] flex flex-col justify-between pt-20 pb-6 sm:pt-24 sm:pb-8 lg:pt-20 lg:pb-8"
      aria-label="Think2xCreate Hero"
    >
      {/* ─── Ambient Glow Atmosphere ────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        {/* Soft Gold / Amber Glow (Left Top) */}
        <div className="absolute top-[-5%] left-[-8%] w-[450px] h-[350px] rounded-full bg-amber-200/35 blur-[100px]" />
        {/* Soft Violet / Blue Ambient Aura (Far Left) */}
        <div className="absolute top-[35%] left-[-10%] w-[380px] h-[380px] rounded-full bg-indigo-200/20 blur-[110px]" />
        {/* Soft Gold / Amber Glow (Right Top) */}
        <div className="absolute top-[5%] right-[-6%] w-[420px] h-[360px] rounded-full bg-yellow-200/35 blur-[95px]" />
        {/* Soft Rose / Violet Ambient Aura (Far Right) */}
        <div className="absolute top-[40%] right-[-10%] w-[400px] h-[400px] rounded-full bg-rose-200/18 blur-[110px]" />
        {/* Subtle center warm glow */}
        <div className="absolute bottom-[8%] left-1/2 -translate-x-1/2 w-[600px] h-[220px] rounded-full bg-amber-100/40 blur-[90px]" />
      </div>

      {/* ─── LAYER 1: BRAND HEADLINE & CONVERSION ACTIONS ───────── */}
      <HeroBrand
        badgeRef={badgeRef}
        headlineRef={headlineRef}
        wordThinkRef={wordThinkRef}
        word2xRef={word2xRef}
        wordCreateRef={wordCreateRef}
        taglineRef={taglineRef}
        ctaRef={ctaRef}
      />

      {/* ─── LAYER 2: HUMAN VISUAL CENTERPIECE & SERVICES SYSTEM ─ */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 mt-2 sm:mt-4 flex-1 flex flex-col justify-end min-h-[340px] sm:min-h-[400px] lg:min-h-[460px]">
        {/* Floating Service Ecosystem (Desktop, Tablet & Mobile Orbits) */}
        <HeroFloatingEcosystem
          leftCardsRef={leftCardsRef}
          rightCardsRef={rightCardsRef}
          badgesRef={badgesRef}
        />

        {/* Central Human Anchor */}
        <HeroVisualCenter personRef={personRef} />
      </div>

      {/* ─── MOBILE SERVICES STRIP (< 768px only) ──────────────── */}
      <div
        ref={mobileServicesRef}
        className="block md:hidden relative z-20 w-full px-4 mt-4 max-w-md mx-auto"
      >
        <div className="bg-white/95 backdrop-blur-sm p-3 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between pb-1.5 mb-2 border-b border-slate-100">
            <span className="text-[11px] font-bold text-slate-800 uppercase tracking-wider">
              Core Digital Services
            </span>
            <span className="text-[10px] font-semibold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
              Full-Suite Growth
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-left">
            <div className="flex items-center gap-2 p-1.5 rounded-lg bg-slate-50/80">
              <div className="w-6 h-6 rounded-md bg-blue-600 text-white flex items-center justify-center flex-shrink-0">
                <Code2 className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-slate-900 truncate">Web Development</p>
                <p className="text-[9px] text-slate-500 truncate">Fast • Modern</p>
              </div>
            </div>

            <div className="flex items-center gap-2 p-1.5 rounded-lg bg-slate-50/80">
              <div className="w-6 h-6 rounded-md bg-sky-500 text-white flex items-center justify-center flex-shrink-0">
                <Megaphone className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-slate-900 truncate">Meta & Google Ads</p>
                <p className="text-[9px] text-slate-500 truncate">Target • Convert</p>
              </div>
            </div>

            <div className="flex items-center gap-2 p-1.5 rounded-lg bg-slate-50/80">
              <div className="w-6 h-6 rounded-md bg-pink-500 text-white flex items-center justify-center flex-shrink-0">
                <Share2 className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-slate-900 truncate">Social Media</p>
                <p className="text-[9px] text-slate-500 truncate">Create • Connect</p>
              </div>
            </div>

            <div className="flex items-center gap-2 p-1.5 rounded-lg bg-slate-50/80">
              <div className="w-6 h-6 rounded-md bg-rose-500 text-white flex items-center justify-center flex-shrink-0">
                <Video className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-slate-900 truncate">Video & Photo</p>
                <p className="text-[9px] text-slate-500 truncate">Reels • Shoots</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;