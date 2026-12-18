import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Search,
  Share2,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import { SeoPicture } from './SeoPicture';
import {
  PLAY_STORE_URL,
  PresetGridItem,
  shareOrCopyPresetLink,
} from '../data/presetsData';
import {
  SEARCH_AUTOCOMPLETE_SUGGESTIONS,
  SEO_CATEGORIES,
  buildPresetAltText,
  getPresetSlug,
} from '../../lib/seoConfig';

interface PresetsShowcaseProps {
  presets: PresetGridItem[];
  loading?: boolean;
  fetchError?: string | null;
  tierFilter: 'All' | 'Free' | 'Pro';
  categorySlug: string | null;
  searchQuery: string;
  onChangeTier: (tier: 'All' | 'Free' | 'Pro') => void;
  onSelectCategory: (slug: string | null) => void;
  onChangeSearch: (q: string) => void;
  onSelectPresetPreview: (preset: PresetGridItem) => void;
}

export const PresetsShowcase: React.FC<PresetsShowcaseProps> = ({
  presets,
  loading = false,
  fetchError = null,
  tierFilter,
  categorySlug,
  searchQuery,
  onChangeTier,
  onSelectCategory,
  onChangeSearch,
  onSelectPresetPreview,
}) => {
  const [searchFocused, setSearchFocused] = useState(false);
  const [copiedPostId, setCopiedPostId] = useState<string | null>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const isHoveredOrFocusedRef = useRef(false);
  const manualPauseUntilRef = useRef(0);
  const directionRef = useRef<1 | -1>(1);
  const stepIndexRef = useRef(0);
  const animStateRef = useRef<{
    active: boolean;
    startTime: number;
    duration: number;
    from: number;
    to: number;
    nextAt: number;
  }>({
    active: false,
    startTime: 0,
    duration: 820,
    from: 0,
    to: 0,
    nextAt: 0,
  });
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'slider' | 'grid'>('slider');

  const activeCategory = useMemo(
    () => (categorySlug ? SEO_CATEGORIES.find((c) => c.slug === categorySlug) ?? null : null),
    [categorySlug]
  );

  const handleShareCard = async (item: PresetGridItem) => {
    const result = await shareOrCopyPresetLink(item);
    if (result === 'copied') {
      setCopiedPostId(item.postId);
      setTimeout(() => {
        setCopiedPostId((prev) => (prev === item.postId ? null : prev));
      }, 2000);
    }
  };

  const autocompleteSuggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const pool = [
      ...presets.map((p) => p.title),
      ...SEARCH_AUTOCOMPLETE_SUGGESTIONS,
    ];
    const unique = Array.from(new Set(pool));
    if (!q) return unique.slice(0, 6);
    return unique.filter((term) => term.toLowerCase().includes(q) && term.toLowerCase() !== q).slice(0, 6);
  }, [presets, searchQuery]);

  const filteredPresets = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return presets.filter((item) => {
      const matchesTier = tierFilter === 'All' ? true : item.tier === tierFilter;
      if (!matchesTier) return false;

      if (activeCategory) {
        const haystack = `${item.title} ${item.category} ${item.description}`.toLowerCase();
        const matchesCat = activeCategory.matchTerms.some((term) => haystack.includes(term));
        if (!matchesCat) return false;
      }

      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.postId.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.formats.toLowerCase().includes(q)
      );
    });
  }, [presets, tierFilter, activeCategory, searchQuery]);

  const displayPresets =
    filteredPresets.length === 0 && activeCategory && !searchQuery.trim() && tierFilter === 'All'
      ? presets
      : filteredPresets;

  const CARD_GAP_PX = 16;

  const applyCardDepthEffects = useCallback((reducedMotion = false) => {
    const el = sliderRef.current;
    if (!el) return;
    const children = Array.from(el.children) as HTMLElement[];
    if (children.length === 0) return;

    if (reducedMotion) {
      for (const child of children) {
        child.style.transform = '';
        child.style.opacity = '';
      }
      return;
    }

    const viewportCenter = el.scrollLeft + el.clientWidth / 2;
    const halfView = Math.max(1, el.clientWidth / 2);

    for (const child of children) {
      const childCenter = child.offsetLeft + child.offsetWidth / 2;
      const distNorm = Math.max(-1.4, Math.min(1.4, (childCenter - viewportCenter) / halfView));
      const absDist = Math.abs(distNorm);
      // Center cards stay crisp & subtly lifted; outer edge cards gently scale down & tilt
      const edgeFactor = Math.max(0, absDist - 0.62) / 0.78;
      const scale = 1 - Math.min(0.08, edgeFactor * 0.08);
      const translateY = Math.round((edgeFactor * 7 - Math.max(0, 1 - absDist * 1.4) * 3) * 10) / 10;
      const rotateY = Math.round((-distNorm * Math.min(5.5, edgeFactor * 7)) * 10) / 10;
      const opacity = Math.max(0.76, 1 - edgeFactor * 0.24);

      child.style.transform = `perspective(1000px) translate3d(0, ${translateY}px, 0) scale(${scale.toFixed(4)}) rotateY(${rotateY}deg)`;
      child.style.opacity = opacity.toFixed(3);
    }
  }, []);

  const updateSliderScrollState = useCallback(() => {
    const el = sliderRef.current;
    if (!el) {
      setCanScrollPrev(false);
      setCanScrollNext(false);
      setActiveSlideIndex(0);
      return;
    }
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanScrollPrev(el.scrollLeft > 8);
    setCanScrollNext(el.scrollLeft < maxScroll - 8);

    const firstCard = el.firstElementChild as HTMLElement | null;
    if (firstCard) {
      const step = firstCard.offsetWidth + CARD_GAP_PX;
      const idx = step > 0 ? Math.round(el.scrollLeft / step) : 0;
      const clampedIdx = Math.max(0, Math.min(idx, Math.max(0, displayPresets.length - 1)));
      if (!animStateRef.current.active) {
        stepIndexRef.current = clampedIdx;
      }
      setActiveSlideIndex(clampedIdx);
    }
  }, [displayPresets.length]);

  useEffect(() => {
    if (viewMode !== 'slider') return;
    const el = sliderRef.current;
    if (!el) return;
    el.scrollTo({ left: 0, behavior: 'auto' });
    stepIndexRef.current = 0;
    directionRef.current = 1;
    animStateRef.current.active = false;
    animStateRef.current.nextAt = performance.now() + 1400;
    const raf = requestAnimationFrame(() => {
      updateSliderScrollState();
      applyCardDepthEffects(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    });
    return () => cancelAnimationFrame(raf);
  }, [
    viewMode,
    tierFilter,
    categorySlug,
    searchQuery,
    displayPresets.length,
    updateSliderScrollState,
    applyCardDepthEffects,
  ]);

  useEffect(() => {
    if (viewMode !== 'slider') return;
    updateSliderScrollState();
    const handleResize = () => {
      updateSliderScrollState();
      applyCardDepthEffects(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    };
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, [viewMode, updateSliderScrollState, applyCardDepthEffects]);

  useEffect(() => {
    if (viewMode !== 'slider') return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = mediaQuery.matches;
    const handleMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      applyCardDepthEffects(reducedMotion);
    };
    mediaQuery.addEventListener('change', handleMotionChange);

    let rafId = 0;
    animStateRef.current.nextAt = performance.now() + 1600;

    const easeInOutQuart = (t: number) =>
      t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;

    const tick = (now: number) => {
      const el = sliderRef.current;
      if (el) {
        const anim = animStateRef.current;

        if (
          reducedMotion ||
          document.hidden ||
          isHoveredOrFocusedRef.current ||
          now < manualPauseUntilRef.current
        ) {
          anim.active = false;
          anim.nextAt = Math.max(anim.nextAt, now + 900);
        } else {
          const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
          if (maxScroll > 8) {
            if (anim.active) {
              const progress = Math.min(1, (now - anim.startTime) / anim.duration);
              const eased = easeInOutQuart(progress);
              el.scrollLeft = anim.from + (anim.to - anim.from) * eased;
              if (progress >= 1) {
                anim.active = false;
                anim.nextAt = now + 1900;
              }
            } else if (now >= anim.nextAt) {
              const firstCard = el.firstElementChild as HTMLElement | null;
              const cardStep = firstCard ? firstCard.offsetWidth + CARD_GAP_PX : el.clientWidth / 3;
              const visibleCount = el.clientWidth >= 768 ? 3 : el.clientWidth >= 640 ? 2 : 1;
              const maxIndex = Math.max(1, displayPresets.length - visibleCount);

              let nextIdx = stepIndexRef.current + directionRef.current;
              if (nextIdx > maxIndex) {
                directionRef.current = -1;
                nextIdx = Math.max(0, maxIndex - 1);
              } else if (nextIdx < 0) {
                directionRef.current = 1;
                nextIdx = Math.min(maxIndex, 1);
              }

              const targetCard = el.children[nextIdx] as HTMLElement | undefined;
              const rawTarget = targetCard
                ? targetCard.offsetLeft - (firstCard ? firstCard.offsetLeft : 0)
                : nextIdx * cardStep;
              const clampedTarget = Math.max(0, Math.min(maxScroll, rawTarget));

              stepIndexRef.current = nextIdx;
              anim.from = el.scrollLeft;
              anim.to = clampedTarget;
              anim.startTime = now;
              anim.duration = 820;
              anim.active = true;
            }
          }
        }

        applyCardDepthEffects(reducedMotion);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      mediaQuery.removeEventListener('change', handleMotionChange);
    };
  }, [viewMode, displayPresets.length, applyCardDepthEffects]);

  const scrollSliderBy = (direction: -1 | 1) => {
    const el = sliderRef.current;
    if (!el) return;
    animStateRef.current.active = false;
    manualPauseUntilRef.current = performance.now() + 3000;
    directionRef.current = direction;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const cardStep = firstCard ? firstCard.offsetWidth + CARD_GAP_PX : el.clientWidth * 0.78;
    const visibleCards = el.clientWidth >= 768 ? 3 : el.clientWidth >= 640 ? 2 : 1;
    const distance = cardStep * Math.max(1, visibleCards - 1);
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const target = Math.max(0, Math.min(maxScroll, el.scrollLeft + direction * distance));
    el.scrollTo({ left: target, behavior: 'smooth' });
  };

  const scrollToSlide = (index: number) => {
    const el = sliderRef.current;
    if (!el) return;
    animStateRef.current.active = false;
    manualPauseUntilRef.current = performance.now() + 3000;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const targetCard = el.children[index] as HTMLElement | undefined;
    if (!targetCard) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const targetLeft = Math.max(
      0,
      Math.min(maxScroll, targetCard.offsetLeft - (firstCard ? firstCard.offsetLeft : 0))
    );
    stepIndexRef.current = index;
    el.scrollTo({ left: targetLeft, behavior: 'smooth' });
  };

  return (
    <>
      {/* Section 4: Preset Catalog List & Category Hubs */}
      <section
        id="preset-catalog"
        className="scroll-mt-16 bg-white pt-0 pb-20 sm:pb-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm font-semibold text-orange-600">
                {activeCategory ? `${activeCategory.label} Preset Collection` : 'DNG & XMP Preset Library'}
              </p>
              <h2 className="font-display mt-2 text-balance text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                {activeCategory ? activeCategory.h1 : 'Browse All Presets'}
              </h2>
              <p className="mt-2 max-w-xl text-sm text-slate-600">
                {activeCategory
                  ? activeCategory.description
                  : 'Inspect raw vs edited Before & After previews, check each Post ID, and install PS Presets Store on Android to download.'}
              </p>
            </div>

            {/* Search Autocomplete & Tier Filter Controls */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setTimeout(() => setSearchFocused(false), 160)}
                  onChange={(e) => onChangeSearch(e.target.value)}
                  placeholder="Search presets, style, or Post ID..."
                  aria-label="Search Adobe Lightroom presets by style, title, or Post ID"
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] py-2 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none sm:w-64"
                />
                {searchFocused && autocompleteSuggestions.length > 0 && (
                  <div
                    role="listbox"
                    aria-label="Preset search suggestions"
                    className="absolute left-0 right-0 top-full z-20 mt-1.5 overflow-hidden rounded-2xl border border-slate-200 bg-white py-1.5 shadow-xl"
                  >
                    {autocompleteSuggestions.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onMouseDown={(e) => {
                          e.preventDefault();
                          onChangeSearch(term);
                          setSearchFocused(false);
                        }}
                        className="flex w-full items-center gap-2 px-3.5 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-600 cursor-pointer"
                      >
                        <Search className="h-3 w-3 text-slate-400" />
                        <span>{term}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div
                role="group"
                aria-label="Filter presets by license tier"
                className="inline-flex w-fit items-center gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1"
              >
                {[
                  { key: 'All' as const, label: 'All', href: '/presets' },
                  { key: 'Free' as const, label: 'Free DNG', href: '/free-presets' },
                  { key: 'Pro' as const, label: 'Pro XMP', href: '/paid-presets' },
                ].map((opt) => (
                  <a
                    key={opt.key}
                    href={opt.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onChangeTier(opt.key);
                    }}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      tierFilter === opt.key
                        ? 'bg-white text-slate-950 shadow-xs'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {opt.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Crawl-Friendly Category Hub Silo Bar */}
          <nav
            aria-label="Lightroom preset categories"
            className="mt-6 flex flex-wrap items-center gap-2 border-y border-slate-100 py-4"
          >
            <a
              href="/presets"
              onClick={(e) => {
                e.preventDefault();
                onSelectCategory(null);
              }}
              className={`rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                !categorySlug
                  ? 'border-blue-600 bg-blue-600 text-white'
                  : 'border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-slate-300 hover:bg-slate-100'
              }`}
            >
              All Styles
            </a>
            {SEO_CATEGORIES.map((cat) => {
              const isSelected = categorySlug === cat.slug;
              return (
                <a
                  key={cat.slug}
                  href={`/categories/${cat.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectCategory(cat.slug);
                  }}
                  className={`rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    isSelected
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {cat.label}
                </a>
              );
            })}
          </nav>

          {fetchError && (
            <div className="mt-6 rounded-2xl border border-orange-200 bg-orange-50 px-4 py-3 text-xs text-orange-800">
              Showing catalog preview while syncing Airtable ({fetchError}).
            </div>
          )}

          {/* Horizontal Preset Slider */}
          <div className="mt-8">
            {loading && presets.length === 0 ? (
              <div className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-10 text-center text-sm text-slate-500">
                Loading presets...
              </div>
            ) : displayPresets.length === 0 ? (
              <div className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-10 text-center">
                <p className="font-display text-base font-bold text-slate-900">
                  No presets matched &ldquo;{searchQuery || activeCategory?.label}&rdquo;
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onChangeSearch('');
                    onChangeTier('All');
                    onSelectCategory(null);
                  }}
                  className="mt-3 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div>
                {/* Slider Header Controls */}
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs font-medium text-slate-500">
                    Loaded{' '}
                    <span className="font-semibold text-slate-900 tabular-nums">
                      {displayPresets.length}
                    </span>{' '}
                    {displayPresets.length === 1 ? 'preset' : 'presets'} from catalog ·{' '}
                    {viewMode === 'slider' ? 'Swipe or slide horizontally' : 'Showing all posts'}
                  </p>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setViewMode((prev) => (prev === 'slider' ? 'grid' : 'slider'))}
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-xs transition-all hover:border-blue-600 hover:text-blue-600 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600"
                    >
                      <LayoutGrid className="h-3.5 w-3.5 text-blue-600" />
                      <span>
                        {viewMode === 'slider'
                          ? `Show All (${displayPresets.length})`
                          : '3-Card Slider'}
                      </span>
                    </button>

                    {viewMode === 'slider' && (
                      <>
                        <button
                          type="button"
                          onClick={() => scrollSliderBy(-1)}
                          disabled={!canScrollPrev}
                          aria-label="Previous presets"
                          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-xs transition-all hover:border-blue-600 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-200 disabled:hover:text-slate-700 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => scrollSliderBy(1)}
                          disabled={!canScrollNext}
                          aria-label="Next presets"
                          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-xs transition-all hover:border-blue-600 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-200 disabled:hover:text-slate-700 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {viewMode === 'grid' ? (
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
                    {displayPresets.map((item, idx) => {
                      const presetHref = `/preset/${getPresetSlug(item)}`;
                      return (
                        <article
                          key={item.id}
                          className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-950/10"
                        >
                          <a
                            href={presetHref}
                            onClick={(e) => {
                              e.preventDefault();
                              onSelectPresetPreview(item);
                            }}
                            className="block w-full text-left focus-visible:outline-2 focus-visible:outline-blue-600"
                          >
                            <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
                              <SeoPicture
                                src={item.afterImage}
                                alt={buildPresetAltText(item, 'after')}
                                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 350px"
                                loading={idx < 9 ? 'eager' : 'lazy'}
                                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                              />
                              {item.beforeImage && item.beforeImage !== item.afterImage && (
                                <>
                                  <div
                                    aria-hidden="true"
                                    style={{ clipPath: 'inset(0 50% 0 0)' }}
                                    className="absolute inset-0 overflow-hidden"
                                  >
                                    <SeoPicture
                                      src={item.beforeImage}
                                      alt={buildPresetAltText(item, 'before')}
                                      ariaHidden
                                      sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 350px"
                                      loading={idx < 9 ? 'eager' : 'lazy'}
                                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                    />
                                  </div>
                                  <div
                                    aria-hidden="true"
                                    className="absolute inset-y-0 left-1/2 w-[1.5px] -translate-x-1/2 bg-white/95 shadow-xs"
                                  />
                                  <div className="pointer-events-none absolute top-2.5 left-2.5 rounded-md bg-slate-950/65 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-md">
                                    Before
                                  </div>
                                  <div className="pointer-events-none absolute top-2.5 right-2.5 rounded-md bg-gradient-to-r from-blue-600/90 to-emerald-500/90 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-md">
                                    After
                                  </div>
                                </>
                              )}
                            </div>

                            <div className="p-4 pb-3">
                              <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] text-slate-500">
                                <span className="font-mono font-semibold text-blue-600 tabular-nums">
                                  ID: {item.postId}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span className="truncate">{item.category}</span>
                                <span aria-hidden="true">·</span>
                                <span
                                  className={
                                    item.tier === 'Free'
                                      ? 'font-semibold text-emerald-600'
                                      : 'font-semibold text-orange-600'
                                  }
                                >
                                  {item.tier}
                                </span>
                              </div>
                              <h3 className="font-display mt-1.5 line-clamp-1 text-base font-bold tracking-tight text-slate-950 transition-colors group-hover:text-blue-600">
                                {item.title}
                              </h3>
                              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
                                {item.description}
                              </p>
                            </div>
                          </a>

                          <div className="flex items-center justify-between gap-2 border-t border-slate-100 px-4 py-2.5">
                            <button
                              type="button"
                              onClick={() => handleShareCard(item)}
                              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600"
                            >
                              {copiedPostId === item.postId ? (
                                <>
                                  <Check className="h-3 w-3 text-emerald-600" />
                                  <span className="text-emerald-700">Copied</span>
                                </>
                              ) : (
                                <>
                                  <Share2 className="h-3 w-3 text-blue-600" />
                                  <span>Share</span>
                                </>
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() => onSelectPresetPreview(item)}
                              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-[#F8FAFC] px-2.5 py-1.5 text-[11px] font-semibold text-slate-800 transition-all hover:border-blue-600 hover:bg-blue-600 hover:text-white whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600"
                            >
                              <SlidersHorizontal className="h-3 w-3" />
                              <span>Compare</span>
                              <ArrowRight className="h-3 w-3" />
                            </button>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                ) : (
                  <>
                    {/* Horizontal 3-Card Auto-Slide Track with Depth Perspective Animation */}
                    <div
                      ref={sliderRef}
                      onScroll={updateSliderScrollState}
                      onMouseEnter={() => {
                        isHoveredOrFocusedRef.current = true;
                      }}
                      onMouseLeave={() => {
                        isHoveredOrFocusedRef.current = false;
                      }}
                      onFocus={() => {
                        isHoveredOrFocusedRef.current = true;
                      }}
                      onBlur={(e) => {
                        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                          isHoveredOrFocusedRef.current = false;
                        }
                      }}
                      onTouchStart={() => {
                        animStateRef.current.active = false;
                        manualPauseUntilRef.current = performance.now() + 3000;
                      }}
                      onWheel={() => {
                        animStateRef.current.active = false;
                        manualPauseUntilRef.current = performance.now() + 2600;
                      }}
                      role="region"
                      aria-roledescription="carousel"
                      aria-label="Presets 3-card horizontal auto-sliding carousel"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'ArrowRight') {
                          e.preventDefault();
                          scrollSliderBy(1);
                        } else if (e.key === 'ArrowLeft') {
                          e.preventDefault();
                          scrollSliderBy(-1);
                        }
                      }}
                      className="relative -mx-4 flex gap-4 overflow-x-auto px-4 pt-2 pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:px-0 focus:outline-none"
                    >
                      {displayPresets.map((item, idx) => {
                        const presetHref = `/preset/${getPresetSlug(item)}`;
                        const shouldPreload = idx <= activeSlideIndex + 8;
                        return (
                          <div
                            key={item.id}
                            className="w-[76%] shrink-0 will-change-transform sm:w-[calc(50%-0.5rem)] md:w-[calc((100%-2rem)/3)]"
                          >
                            <article className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-950/10">
                              <a
                                href={presetHref}
                                onClick={(e) => {
                                  e.preventDefault();
                                  onSelectPresetPreview(item);
                                }}
                                className="block w-full text-left focus-visible:outline-2 focus-visible:outline-blue-600"
                              >
                                {/* Compact Photo Preview (exact Airtable image; split Before/After when two images exist) */}
                                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
                                  <SeoPicture
                                    src={item.afterImage}
                                    alt={buildPresetAltText(item, 'after')}
                                    sizes="(max-width: 640px) 76vw, (max-width: 768px) 46vw, 350px"
                                    loading={shouldPreload ? 'eager' : 'lazy'}
                                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                  />
                                  {item.beforeImage && item.beforeImage !== item.afterImage && (
                                    <>
                                      <div
                                        aria-hidden="true"
                                        style={{ clipPath: 'inset(0 50% 0 0)' }}
                                        className="absolute inset-0 overflow-hidden"
                                      >
                                        <SeoPicture
                                          src={item.beforeImage}
                                          alt={buildPresetAltText(item, 'before')}
                                          ariaHidden
                                          sizes="(max-width: 640px) 76vw, (max-width: 768px) 46vw, 350px"
                                          loading={shouldPreload ? 'eager' : 'lazy'}
                                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                        />
                                      </div>

                                      <div
                                        aria-hidden="true"
                                        className="absolute inset-y-0 left-1/2 w-[1.5px] -translate-x-1/2 bg-white/95 shadow-xs"
                                      />
                                      <div className="pointer-events-none absolute top-2.5 left-2.5 rounded-md bg-slate-950/65 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-md">
                                        Before
                                      </div>
                                      <div className="pointer-events-none absolute top-2.5 right-2.5 rounded-md bg-gradient-to-r from-blue-600/90 to-emerald-500/90 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-md">
                                        After
                                      </div>
                                    </>
                                  )}
                                </div>

                                {/* Compact Card Body: Post ID, Title & Description */}
                                <div className="p-4 pb-3">
                                  <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] text-slate-500">
                                    <span className="font-mono font-semibold text-blue-600 tabular-nums">
                                      ID: {item.postId}
                                    </span>
                                    <span aria-hidden="true">·</span>
                                    <span className="truncate">{item.category}</span>
                                    <span aria-hidden="true">·</span>
                                    <span
                                      className={
                                        item.tier === 'Free'
                                          ? 'font-semibold text-emerald-600'
                                          : 'font-semibold text-orange-600'
                                      }
                                    >
                                      {item.tier}
                                    </span>
                                  </div>

                                  <h3 className="font-display mt-1.5 line-clamp-1 text-base font-bold tracking-tight text-slate-950 transition-colors group-hover:text-blue-600">
                                    {item.title}
                                  </h3>

                                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
                                    {item.description}
                                  </p>
                                </div>
                              </a>

                              {/* Compact Card Footer Actions: Share Link + Compare */}
                              <div className="flex items-center justify-between gap-2 border-t border-slate-100 px-4 py-2.5">
                                <button
                                  type="button"
                                  onClick={() => handleShareCard(item)}
                                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600"
                                >
                                  {copiedPostId === item.postId ? (
                                    <>
                                      <Check className="h-3 w-3 text-emerald-600" />
                                      <span className="text-emerald-700">Copied</span>
                                    </>
                                  ) : (
                                    <>
                                      <Share2 className="h-3 w-3 text-blue-600" />
                                      <span>Share</span>
                                    </>
                                  )}
                                </button>

                                <button
                                  type="button"
                                  onClick={() => onSelectPresetPreview(item)}
                                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-[#F8FAFC] px-2.5 py-1.5 text-[11px] font-semibold text-slate-800 transition-all hover:border-blue-600 hover:bg-blue-600 hover:text-white whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600"
                                >
                                  <SlidersHorizontal className="h-3 w-3" />
                                  <span>Compare</span>
                                  <ArrowRight className="h-3 w-3" />
                                </button>
                              </div>
                            </article>
                          </div>
                        );
                      })}
                    </div>

                    {/* Windowed Slide Indicator Dots + Position Counter */}
                    {displayPresets.length > 1 && (() => {
                      const maxDots = 7;
                      const total = displayPresets.length;
                      const half = Math.floor(maxDots / 2);
                      const start =
                        total <= maxDots
                          ? 0
                          : Math.max(0, Math.min(total - maxDots, activeSlideIndex - half));
                      const end = Math.min(total, start + maxDots);
                      const visibleIndices = Array.from(
                        { length: end - start },
                        (_, i) => start + i
                      );

                      return (
                        <div
                          className="mt-2 flex items-center justify-center gap-3"
                          aria-label="Slide position indicators"
                        >
                          <div className="flex items-center gap-1.5">
                            {visibleIndices.map((idx) => {
                              const item = displayPresets[idx];
                              const isActive = idx === activeSlideIndex;
                              return (
                                <button
                                  key={item.id}
                                  type="button"
                                  onClick={() => scrollToSlide(idx)}
                                  aria-label={`Go to preset ${idx + 1}: ${item.title}`}
                                  aria-current={isActive ? 'true' : undefined}
                                  className={`h-2 rounded-full transition-all cursor-pointer ${
                                    isActive
                                      ? 'w-6 bg-blue-600'
                                      : 'w-2 bg-slate-300 hover:bg-slate-400'
                                  }`}
                                />
                              );
                            })}
                          </div>
                          <span className="font-mono text-[11px] font-semibold text-slate-500 tabular-nums">
                            {activeSlideIndex + 1} / {total}
                          </span>
                        </div>
                      );
                    })()}
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Section 5: Free & Paid Lightroom Presets Overview */}
      <section className="relative overflow-hidden bg-[#F8FAFC] py-20 sm:py-24 [content-visibility:auto] [contain-intrinsic-size:auto_560px]">
        <div
          className="pointer-events-none absolute top-1/2 left-0 h-80 w-80 -translate-y-1/2 rounded-full bg-emerald-400/12 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-1/3 right-0 h-80 w-80 rounded-full bg-orange-400/12 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-2xl text-center"
          >
            <p className="text-sm font-semibold text-emerald-600">Free Preset Access</p>
            <h2 className="font-display mt-2 text-balance text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              One-tap Adobe Lightroom presets ready to download
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Every pack inside PS Presets Store delivers non-destructive DNG &amp; XMP color
              grading for Lightroom Mobile, CC, and Classic with zero watermarks.
            </p>
          </motion.div>

          <div className="mx-auto mt-12 max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-900/5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-emerald-600">
                    Daily Updated · Zero Cost
                  </span>
                  <span className="font-display text-2xl font-extrabold text-slate-950">Free</span>
                </div>

                <h3 className="font-display mt-3 text-2xl font-bold tracking-tight text-slate-950">
                  Free DNG &amp; XMP Presets Pack
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Built for Instagram, Reels, Pinterest, wedding, and travel creators looking for
                  skin-tone safe Lightroom color grading on Android and Desktop.
                </p>

                <ul className="mt-7 grid grid-cols-1 gap-3.5 border-t border-slate-100 pt-6 text-sm text-slate-700 sm:grid-cols-2">
                  <li className="flex items-start gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>Daily updated library of DNG &amp; XMP raw presets</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>1-tap mobile DNG import into free Lightroom Mobile</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>Official Google Play Android download (no APK risks)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>Natural skin tones with non-destructive LUT sliders</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-800 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600"
                >
                  <Sparkles className="h-4 w-4 text-emerald-400" />
                  <span>Download Free Presets on Google Play</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};
