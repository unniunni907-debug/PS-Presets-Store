import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, MoveHorizontal, Share2 } from 'lucide-react';
import { SeoPicture } from './SeoPicture';
import {
  PLAY_STORE_URL,
  PRESET_GRID_ITEMS,
  PresetGridItem,
  fetchPresetsOnce,
  getInitialClientPresets,
  shareOrCopyPresetLink,
} from '../data/presetsData';
import { buildPresetAltText, getPresetSlug } from '../../lib/seoConfig';

const FACE_EXCLUDE_IDS = new Set(['58321']);
const NON_FACE_RE =
  /\b(rose|flower|floral|bloom|petals?|coffee|latte|food|dish|dessert|car|bike|automotive|building|interior|sky|cloud|moon|star|astro|animal|bird|bee|cat|dog)\b/i;
const FACE_HINT_RE =
  /\b(face|portrait|skin|selfie|model|girl|boy|woman|man|couple|wedding|bride|groom)\b/i;

function isFaceBeforeAfterPreset(item: PresetGridItem): boolean {
  if (!item.beforeImage || !item.afterImage || item.beforeImage === item.afterImage) {
    return false;
  }
  if (FACE_EXCLUDE_IDS.has(item.postId.trim())) {
    return false;
  }
  const text = `${item.title} ${item.description} ${item.category}`;
  if (FACE_HINT_RE.test(text)) {
    return true;
  }
  return !NON_FACE_RE.test(text);
}

let sessionLoadCursor: number | null = null;

function getPageLoadCursor(): number {
  if (sessionLoadCursor !== null) {
    return sessionLoadCursor;
  }
  try {
    const prev = Number.parseInt(localStorage.getItem('ps_showcase_face_cursor') ?? '-1', 10);
    const next = Number.isFinite(prev) && prev >= 0 ? prev + 1 : 0;
    localStorage.setItem('ps_showcase_face_cursor', String(next));
    sessionLoadCursor = next;
    return next;
  } catch {
    sessionLoadCursor = Math.floor(Math.random() * 7);
    return sessionLoadCursor;
  }
}

function pickFeaturedShowcasePresets(items: PresetGridItem[]): PresetGridItem[] {
  const facePaired = items.filter(isFaceBeforeAfterPreset);
  const fallbackPaired = items.filter(
    (item) => item.beforeImage && item.afterImage && item.beforeImage !== item.afterImage
  );
  const pool =
    facePaired.length > 0 ? facePaired : fallbackPaired.length > 0 ? fallbackPaired : items;
  if (pool.length <= 1) return pool;

  const startIdx = getPageLoadCursor() % pool.length;
  const rotated: PresetGridItem[] = [];
  const count = Math.min(3, pool.length);
  for (let i = 0; i < count; i += 1) {
    rotated.push(pool[(startIdx + i) % pool.length]);
  }
  return rotated;
}

export const BeforeAfterShowcase: React.FC = () => {
  const [tabPresets, setTabPresets] = useState<PresetGridItem[]>(() =>
    pickFeaturedShowcasePresets(getInitialClientPresets())
  );
  const [activeTabId, setActiveTabId] = useState<string>(() => tabPresets[0]?.id ?? '');
  const [sliderPos, setSliderPos] = useState(52);
  const [imageAspect, setImageAspect] = useState<number>(4 / 3);
  const [linkCopied, setLinkCopied] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const beforeLayerRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const isHoveringRef = useRef(false);
  const resumeAtRef = useRef(0);
  const autoPhaseRef = useRef(0);
  const sliderPosRef = useRef(52);
  const rafIdRef = useRef<number | null>(null);

  useEffect(() => {
    let active = true;

    const loadAirtableShowcase = async () => {
      try {
        const data = await fetchPresetsOnce();
        if (!active || !Array.isArray(data.presets) || data.presets.length === 0) {
          return;
        }
        // When live Airtable records arrive, rotate & showcase them directly
        if (data.source === 'airtable') {
          const rotated = pickFeaturedShowcasePresets(data.presets);
          setTabPresets(rotated);
          setActiveTabId(rotated[0]?.id ?? '');
        }
      } catch {
        // Keep hydrated catalog presets on transient network errors
      }
    };

    loadAirtableShowcase();
    return () => {
      active = false;
    };
  }, []);

  const activePreset =
    tabPresets.find((item) => item.id === activeTabId) ?? tabPresets[0] ?? PRESET_GRID_ITEMS[0];

  const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const { naturalWidth, naturalHeight } = e.currentTarget;
    if (naturalWidth > 0 && naturalHeight > 0) {
      const ratio = naturalWidth / naturalHeight;
      // Clamp cleanly between tall portrait (3:4) and wide landscape (16:10) to avoid stretching/upscaling blur
      setImageAspect(Math.max(0.75, Math.min(1.6, ratio)));
    }
  };

  const applySliderDom = (pct: number) => {
    sliderPosRef.current = pct;
    if (beforeLayerRef.current) {
      beforeLayerRef.current.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    }
    if (handleRef.current) {
      handleRef.current.style.left = `${pct}%`;
    }
  };

  const updateSliderFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, rawPct));
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
    }
    rafIdRef.current = requestAnimationFrame(() => {
      applySliderDom(clamped);
      rafIdRef.current = null;
    });
  };

  const syncPhaseToCurrentPos = () => {
    const clampedSin = Math.max(-1, Math.min(1, (sliderPosRef.current - 50) / 34));
    autoPhaseRef.current = Math.asin(clampedSin);
  };

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = mediaQuery.matches;
    const handleMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
    };
    mediaQuery.addEventListener('change', handleMotionChange);

    let animRaf = 0;
    let lastTime = performance.now();
    // Smooth calm 5.5s full Before <-> After ping-pong sweep
    const angularSpeed = (Math.PI * 2) / 5.5;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (
        !reducedMotion &&
        !document.hidden &&
        !isDraggingRef.current &&
        !isHoveringRef.current &&
        now >= resumeAtRef.current
      ) {
        autoPhaseRef.current += angularSpeed * dt;
        const pct = 50 + 34 * Math.sin(autoPhaseRef.current);
        applySliderDom(pct);
      }

      animRaf = requestAnimationFrame(tick);
    };

    animRaf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(animRaf);
      mediaQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    isDraggingRef.current = true;
    resumeAtRef.current = performance.now() + 2000;
    updateSliderFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    updateSliderFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    syncPhaseToCurrentPos();
    resumeAtRef.current = performance.now() + 1400;
    setSliderPos(Math.round(sliderPosRef.current));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const next = Math.max(4, sliderPosRef.current - 4);
      applySliderDom(next);
      syncPhaseToCurrentPos();
      resumeAtRef.current = performance.now() + 2200;
      setSliderPos(Math.round(next));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = Math.min(96, sliderPosRef.current + 4);
      applySliderDom(next);
      syncPhaseToCurrentPos();
      resumeAtRef.current = performance.now() + 2200;
      setSliderPos(Math.round(next));
    }
  };

  return (
    <section id="presets" className="relative bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Rotating Airtable Preset Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-blue-600">Interactive Preset Lab</p>
            <h2 className="font-display mt-2 text-balance text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Drag to compare Before vs. After PS Preset
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Featured presets rotate on every reload from your collection. Switch tabs and drag
              the slider to inspect each look in real time.
            </p>
          </div>

          {/* Interactive Tab Switcher (3 Rotating Airtable Presets) */}
          <div
            role="tablist"
            aria-label="Preset style comparison"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-2xl border border-slate-200 bg-slate-100/90 p-1.5"
          >
            {tabPresets.map((preset) => {
              const isActive = preset.id === activePreset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTabId(preset.id)}
                  className={`rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600 ${
                    isActive
                      ? 'bg-white text-slate-950 shadow-xs'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {preset.title}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Main Interactive Comparison Canvas + Preset Specs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12"
        >
          {/* Left: Draggable Before / After Image Slider */}
          <div className="lg:col-span-8">
            <div
              ref={containerRef}
              role="slider"
              tabIndex={0}
              aria-label={`Before and after comparison for ${activePreset.title}`}
              aria-valuemin={4}
              aria-valuemax={96}
              aria-valuenow={Math.round(sliderPos)}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onMouseEnter={() => {
                isHoveringRef.current = true;
              }}
              onMouseLeave={() => {
                isHoveringRef.current = false;
                syncPhaseToCurrentPos();
                resumeAtRef.current = performance.now() + 900;
              }}
              onKeyDown={handleKeyDown}
              style={{ aspectRatio: String(imageAspect) }}
              className="group relative max-h-[620px] w-full select-none overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-lg shadow-slate-900/5 touch-none cursor-ew-resize focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              {/* After (Full Edited Photo Base Layer - untouched Airtable colors) */}
              <SeoPicture
                src={activePreset.afterImage}
                alt={buildPresetAltText(activePreset, 'after')}
                sizes="(max-width: 1024px) 100vw, 66vw"
                loading="lazy"
                fetchPriority="auto"
                decoding="async"
                draggable={false}
                onLoad={handleImageLoad}
                style={{ transform: 'translateZ(0)' }}
                className="pointer-events-none h-full w-full object-cover object-[50%_20%]"
              />

              {/* Before (Ungraded Layer clipped cleanly from right) */}
              <div
                ref={beforeLayerRef}
                aria-hidden="true"
                style={{
                  clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
                  willChange: 'clip-path',
                }}
                className="pointer-events-none absolute inset-0 overflow-hidden"
              >
                <SeoPicture
                  src={activePreset.beforeImage}
                  alt={buildPresetAltText(activePreset, 'before')}
                  ariaHidden
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  loading="lazy"
                  fetchPriority="auto"
                  decoding="async"
                  draggable={false}
                  style={{ transform: 'translateZ(0)' }}
                  className="pointer-events-none h-full w-full object-cover object-[50%_20%]"
                />
              </div>

              {/* Corner Labels */}
              <div className="pointer-events-none absolute top-4 left-4 rounded-lg bg-slate-950/70 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                Before
              </div>
              <div className="pointer-events-none absolute top-4 right-4 rounded-lg bg-gradient-to-r from-blue-600/90 to-emerald-500/90 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                {activePreset.title}
              </div>

              {/* Vertical Divider & Drag Handle */}
              <div
                ref={handleRef}
                style={{ left: `${sliderPos}%`, willChange: 'left' }}
                className="pointer-events-none absolute inset-y-0 -translate-x-1/2"
              >
                <div className="h-full w-0.5 bg-white shadow-[0_0_12px_rgba(15,23,42,0.4)]" />
                <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/80 bg-white text-slate-900 shadow-lg transition-transform duration-150 group-hover:scale-105">
                  <MoveHorizontal className="h-5 w-5 text-blue-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Right: Airtable Preset Info Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-[#F8FAFC] p-7 lg:col-span-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                <span className="font-mono font-semibold text-blue-600 tabular-nums">
                  Post ID: {activePreset.postId}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activePreset.category}</span>
                <span aria-hidden="true">·</span>
                <span
                  className={
                    activePreset.tier === 'Free'
                      ? 'font-semibold text-emerald-600'
                      : 'font-semibold text-orange-600'
                  }
                >
                  {activePreset.tier}
                </span>
              </div>

              <h3 className="font-display mt-3 text-2xl font-bold tracking-tight text-slate-950">
                <a
                  href={`/preset/${getPresetSlug(activePreset)}`}
                  className="hover:text-blue-600 transition-colors"
                >
                  {activePreset.title}
                </a>
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {activePreset.description}
              </p>

              {/* Preset Details Breakdown */}
              <div className="mt-7 space-y-3 border-t border-slate-200/80 pt-6">
                <div className="text-xs font-semibold text-slate-800">Preset Specifications</div>
                <div className="grid grid-cols-2 gap-3 font-mono text-xs tabular-nums">
                  <div className="rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5">
                    <div className="text-slate-500">Post ID</div>
                    <div className="mt-0.5 font-semibold text-blue-600">{activePreset.postId}</div>
                  </div>
                  <div className="rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5">
                    <div className="text-slate-500">Format</div>
                    <div className="mt-0.5 font-semibold text-slate-900">
                      {activePreset.formats}
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5">
                    <div className="text-slate-500">Category</div>
                    <div className="mt-0.5 font-semibold text-slate-900">
                      {activePreset.category}
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5">
                    <div className="text-slate-500">Access</div>
                    <div className="mt-0.5 font-semibold text-emerald-600">{activePreset.tier}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-2.5">
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 via-emerald-500 to-orange-500 px-5 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600"
              >
                <span className="btn-shimmer-layer" aria-hidden="true" />
                <span>Download Preset in App</span>
              </a>
              <button
                type="button"
                onClick={async () => {
                  const res = await shareOrCopyPresetLink(activePreset);
                  if (res === 'copied') {
                    setLinkCopied(true);
                    setTimeout(() => setLinkCopied(false), 2200);
                  }
                }}
                className="flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600"
              >
                {linkCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    <span className="text-emerald-700">Post Link Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-3.5 w-3.5 text-blue-600" />
                    <span>Share Post Link</span>
                  </>
                )}
              </button>
              <p className="pt-0.5 text-center text-xs text-slate-500">
                Search ID {activePreset.postId} in PS Presets Store on Android
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
