import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDownRight, SlidersHorizontal } from 'lucide-react';
import { GooglePlayButton, GooglePlayIcon } from './GooglePlayButton';
import { SeoPicture } from './SeoPicture';
import {
  HERO_APP_SCREENSHOT_WEBP,
  MARQUEE_CATEGORIES,
  PLAY_STORE_URL,
  SHOWCASE_PRESETS,
} from '../data/presetsData';

const AnimatedStatCounter: React.FC<{
  target: number;
  suffix: string;
  decimals?: number;
  label: string;
  detail: string;
}> = ({ target, suffix, decimals = 0, label, detail }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1100;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(target * eased);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target]);

  return (
    <div ref={ref} className="flex flex-col gap-1 px-6 py-5">
      <div className="font-display text-3xl font-extrabold tracking-tight text-slate-900 tabular-nums sm:text-4xl">
        {decimals > 0 ? displayValue.toFixed(decimals) : Math.round(displayValue).toLocaleString()}
        <span className="bg-gradient-to-r from-blue-600 via-emerald-500 to-orange-500 bg-clip-text text-transparent">
          {suffix}
        </span>
      </div>
      <div className="text-sm font-semibold text-slate-800">{label}</div>
      <div className="text-xs text-slate-500">{detail}</div>
    </div>
  );
};

export const HeroSection: React.FC = () => {
  const activePhonePreset = SHOWCASE_PRESETS[0];

  // Subtle 3D tilt parallax for hero phone mockup
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-180, 180], [6, -6]), {
    stiffness: 160,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-180, 180], [-8, 8]), {
    stiffness: 160,
    damping: 22,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section id="top" className="relative overflow-hidden bg-[#F8FAFC] pt-12 pb-8 sm:pt-16 lg:pt-20">
      {/* Soft mesh gradient blobs in background */}
      <div
        className="pointer-events-none absolute -top-28 left-1/4 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-blue-400/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-12 right-0 h-[380px] w-[380px] rounded-full bg-emerald-400/18 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-16 right-1/3 h-[340px] w-[340px] rounded-full bg-orange-400/16 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Headline & Primary Conversion */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-6"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-xs backdrop-blur-md">
              <GooglePlayIcon className="h-4 w-4" />
              <span>Exclusively on Google Play Store</span>
            </div>

            <h1 className="font-display text-balance text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Transform Your Photos in{' '}
              <span className="bg-gradient-to-r from-blue-600 via-emerald-500 to-orange-500 bg-clip-text text-transparent">
                One Tap.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Discover premium Free &amp; Paid Adobe Lightroom Presets (DNG &amp; XMP) crafted for
              mobile and desktop creators. Download now exclusively on Android.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <GooglePlayButton
                variant="primary"
                label="Get it on Google Play"
              />

              <a
                href="#preset-catalog"
                onClick={(e) => {
                  const target = document.getElementById('preset-catalog');
                  if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white/90 px-6 py-4 text-sm font-semibold text-slate-800 shadow-xs backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap shrink-0"
              >
                <span>Explore Presets</span>
                <ArrowDownRight className="h-4 w-4 text-blue-600" />
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-slate-500">
              <span>DNG &amp; XMP Formats</span>
              <span aria-hidden="true">·</span>
              <span>Free Lightroom Mobile Compatible</span>
              <span aria-hidden="true">·</span>
              <span>Zero Watermarks</span>
            </div>
          </motion.div>

          {/* Right Column: Interactive 3D-Tilting Android Phone Mockup + Floating Preview Cards */}
          <div
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className="relative flex items-center justify-center py-4 lg:col-span-6"
            style={{ perspective: 1100 }}
          >
            {/* Floating Preset Card Left */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
              transition={{
                opacity: { duration: 0.5, delay: 0.2 },
                x: { duration: 0.5, delay: 0.2 },
                y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="absolute -left-2 top-12 z-20 hidden w-48 rounded-2xl border border-white/70 bg-white/85 p-3 shadow-xl shadow-blue-950/10 backdrop-blur-xl sm:block lg:-left-4"
            >
              <div className="flex items-center justify-between text-[11px] font-medium text-slate-500">
                <span>DNG + XMP</span>
                <span className="font-semibold text-emerald-600">Free Pack</span>
              </div>
              <div className="mt-2 overflow-hidden rounded-xl">
                <SeoPicture
                  src="https://res.cloudinary.com/ub-editroom/image/upload/q_auto,f_auto/v1795942832/ps%20Preset%20image/axo3lzegqmo7wrkelc1q.webp"
                  alt="Urban Terracotta Adobe Lightroom DNG & XMP preset preview — PS Presets Store"
                  sizes="192px"
                  loading="lazy"
                  className="h-24 w-full object-cover"
                />
              </div>
              <div className="mt-2 font-display text-xs font-bold text-slate-900">
                Urban Terracotta
              </div>
            </motion.div>

            {/* Floating Color Telemetry Card Right */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0, y: [0, 8, 0] }}
              transition={{
                opacity: { duration: 0.5, delay: 0.3 },
                x: { duration: 0.5, delay: 0.3 },
                y: { duration: 6.2, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="absolute -right-2 bottom-14 z-20 hidden w-52 rounded-2xl border border-white/70 bg-white/88 p-3.5 shadow-xl shadow-orange-950/10 backdrop-blur-xl sm:block lg:-right-2"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-orange-500 text-white">
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                </span>
                <div>
                  <div className="font-display text-xs font-bold text-slate-900">
                    1-Tap Lightroom Sync
                  </div>
                  <div className="text-[11px] text-slate-500">Android &amp; Desktop</div>
                </div>
              </div>
              <div className="mt-3 space-y-1.5 font-mono text-[11px] tabular-nums text-slate-600">
                <div className="flex items-center justify-between">
                  <span>Contrast</span>
                  <span className="font-semibold text-blue-600">
                    {activePhonePreset.adjustments.contrast}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Vibrance</span>
                  <span className="font-semibold text-emerald-600">
                    {activePhonePreset.adjustments.vibrance}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Warmth</span>
                  <span className="font-semibold text-orange-600">
                    {activePhonePreset.adjustments.temp}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* 3D Tilting Samsung Galaxy S24 Ultra Titanium Mockup */}
            <motion.div
              style={{ rotateX, rotateY }}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-[274px] sm:w-[294px]"
            >
              {/* Right-side Titanium Volume Rocker & Power Button */}
              <div
                aria-hidden="true"
                className="absolute -right-[3px] top-24 h-14 w-[3px] rounded-r-xs bg-gradient-to-b from-stone-300 via-stone-400 to-stone-500 shadow-xs"
              />
              <div
                aria-hidden="true"
                className="absolute -right-[3px] top-42 h-9 w-[3px] rounded-r-xs bg-gradient-to-b from-stone-300 via-stone-400 to-stone-500 shadow-xs"
              />

              {/* S24 Ultra Brushed Titanium Outer Frame (Sharp Rectangular Corners) */}
              <div className="relative rounded-[15px] bg-gradient-to-br from-stone-300 via-zinc-400 to-stone-500 p-[3px] shadow-[0_32px_70px_-14px_rgba(15,23,42,0.34),0_0_0_1px_rgba(15,23,42,0.08)]">
                {/* Subtle Titanium Antenna Bands */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-7 left-0 h-[1.5px] w-[3px] bg-stone-600/60"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-7 right-0 h-[1.5px] w-[3px] bg-stone-600/60"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-7 left-0 h-[1.5px] w-[3px] bg-stone-600/60"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-7 right-0 h-[1.5px] w-[3px] bg-stone-600/60"
                />

                {/* Ultra-Thin Flat Black AMOLED Bezel */}
                <div className="relative rounded-[12px] bg-slate-950 p-[4px]">
                  {/* Top Micro-Earpiece Speaker Slit */}
                  <div
                    aria-hidden="true"
                    className="mx-auto mb-[3px] h-[2px] w-12 rounded-full bg-zinc-800"
                  />

                  {/* Flat Dynamic AMOLED 2X Screen with Real App Screenshot */}
                  <a
                    href={PLAY_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Preview of PS Presets Store Android app on Samsung Galaxy S24 Ultra — open on Google Play"
                    className="group relative block aspect-[9/19.5] w-full overflow-hidden rounded-[8px] bg-slate-900 focus-visible:outline-2 focus-visible:outline-blue-500"
                  >
                    {/* Centered Infinity-O Punch-Hole Camera */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-2 left-1/2 z-20 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-slate-950 ring-1 ring-slate-800/80 shadow-inner"
                    />

                    <picture className="contents">
                      <source
                        type="image/avif"
                        srcSet="/images/presets/ps-presets-store-android-app-lightroom-presets-600w.avif"
                      />
                      <source type="image/webp" srcSet={HERO_APP_SCREENSHOT_WEBP} />
                      <img
                        src={HERO_APP_SCREENSHOT_WEBP}
                        alt="PS Presets Store Android Google Play app screenshot showcasing Free & Paid DNG XMP Adobe Lightroom presets including Airy Peach, Enchanted Forest, Urban Terracotta, Sage Glow, Soft Mocha, and VSCO Film"
                        width={600}
                        height={1334}
                        loading="eager"
                        fetchPriority="high"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
                      />
                    </picture>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Full-Width Animated Stats Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid grid-cols-1 divide-y divide-slate-200/80 rounded-3xl border border-slate-200/80 bg-white/85 shadow-sm backdrop-blur-xl sm:grid-cols-3 sm:divide-x sm:divide-y-0"
        >
          <AnimatedStatCounter
            target={100}
            suffix="+"
            label="Free & Paid Presets"
            detail="Curated DNG & XMP color grades"
          />
          <AnimatedStatCounter
            target={4.8}
            suffix=" ★"
            decimals={1}
            label="Play Store Rating"
            detail="Verified Android creator reviews"
          />
          <AnimatedStatCounter
            target={10}
            suffix="K+"
            label="Android Downloads"
            detail="Trusted by mobile & desktop editors"
          />
        </motion.div>
      </div>

      {/* Infinite Smooth Horizontal Marquee */}
      <div
        className="mt-10 overflow-hidden border-y border-slate-200/75 bg-white/75 py-4 backdrop-blur-md"
        aria-label="Preset categories marquee"
      >
        <div className="animate-marquee flex items-center gap-8">
          {[...MARQUEE_CATEGORIES, ...MARQUEE_CATEGORIES, ...MARQUEE_CATEGORIES].map(
            (category, index) => (
              <div
                key={`${category}-${index}`}
                className="flex items-center gap-8 whitespace-nowrap"
              >
                <span className="font-display text-sm font-bold tracking-tight text-slate-700 sm:text-base">
                  {category}
                </span>
                <span
                  className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-blue-600 via-emerald-500 to-orange-500"
                  aria-hidden="true"
                />
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
};
