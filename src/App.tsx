import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BeforeAfterShowcase } from './components/BeforeAfterShowcase';
import { PresetsShowcase } from './components/PresetsShowcase';
import {
  PRESET_GRID_ITEMS,
  PresetGridItem,
  fetchPresetsOnce,
  getInitialClientPresets,
} from './data/presetsData';

const WorkflowAndFeatures = lazy(() =>
  import('./components/WorkflowAndFeatures').then((m) => ({ default: m.WorkflowAndFeatures }))
);
const SocialProofAndFaq = lazy(() =>
  import('./components/SocialProofAndFaq').then((m) => ({ default: m.SocialProofAndFaq }))
);
const SeasonalEffectsOverlay = lazy(() =>
  import('./components/SeasonalEffectsOverlay').then((m) => ({ default: m.SeasonalEffectsOverlay }))
);
const InstallPlayModal = lazy(() =>
  import('./components/AppModals').then((m) => ({ default: m.InstallPlayModal }))
);
const PresetPreviewModal = lazy(() =>
  import('./components/AppModals').then((m) => ({ default: m.PresetPreviewModal }))
);
const LegalModal = lazy(() =>
  import('./components/AppModals').then((m) => ({ default: m.LegalModal }))
);
import {
  SEO_CATEGORIES,
  findPresetBySlugOrPost,
  getPresetSlug,
} from '../lib/seoConfig';
import {
  getLocalDateKey,
  isPreviewOverrideAllowed,
  resolveActiveSeasonalCampaign,
  resolveCountryFromBrowser,
} from '../lib/seasonalConfig';
import { syncClientSeoHead } from './utils/clientSeo';

const EFFECTS_ENABLED_STORAGE_KEY = 'ps_seasonal_effects_enabled';

declare global {
  interface Window {
    __PS_GEO__?: { country?: string };
  }
}

function parseInitialRouteState(presets: PresetGridItem[]) {
  const pathname = (window.location.pathname || '/').replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(window.location.search);

  let tier: 'All' | 'Free' | 'Pro' = 'All';
  let categorySlug: string | null = null;
  const search = params.get('q') ?? '';
  let initialPreset: PresetGridItem | null = null;
  let shouldScrollToCatalog = false;

  if (pathname === '/free-presets') {
    tier = 'Free';
    shouldScrollToCatalog = true;
  } else if (pathname === '/paid-presets') {
    tier = 'Pro';
    shouldScrollToCatalog = true;
  } else if (pathname === '/presets') {
    shouldScrollToCatalog = true;
  } else if (pathname.startsWith('/categories/')) {
    const slug = pathname.slice('/categories/'.length);
    const cat = SEO_CATEGORIES.find((c) => c.slug === slug);
    if (cat) {
      categorySlug = cat.slug;
      shouldScrollToCatalog = true;
    }
  } else if (pathname.startsWith('/preset/')) {
    const slug = pathname.slice('/preset/'.length);
    initialPreset = findPresetBySlugOrPost(presets, slug) ?? null;
  }

  const targetPost = params.get('post')?.trim();
  if (targetPost) {
    initialPreset = findPresetBySlugOrPost(presets, targetPost) ?? initialPreset;
  }

  if (search) {
    shouldScrollToCatalog = true;
  }

  return { tier, categorySlug, search, initialPreset, shouldScrollToCatalog };
}

export default function App() {
  const [presets, setPresets] = useState<PresetGridItem[]>(() => getInitialClientPresets());
  const [loadingPresets, setLoadingPresets] = useState(
    () => getInitialClientPresets() === PRESET_GRID_ITEMS
  );
  const [fetchError, setFetchError] = useState<string | null>(null);

  const initial = useMemo(() => parseInitialRouteState(presets), []);
  const [tierFilter, setTierFilter] = useState<'All' | 'Free' | 'Pro'>(initial.tier);
  const [categorySlug, setCategorySlug] = useState<string | null>(initial.categorySlug);
  const [searchQuery, setSearchQuery] = useState(initial.search);

  const [installModalOpen, setInstallModalOpen] = useState(false);
  const [installPresetContext, setInstallPresetContext] = useState<PresetGridItem | null>(null);
  const [selectedPreset, setSelectedPreset] = useState<PresetGridItem | null>(
    initial.initialPreset
  );
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | null>(null);

  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [effectsEnabled, setEffectsEnabled] = useState<boolean>(() => {
    try {
      const stored = localStorage.getItem(EFFECTS_ENABLED_STORAGE_KEY);
      return stored === null ? true : stored === 'true';
    } catch {
      return true;
    }
  });

  const [idleReady, setIdleReady] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof w.requestIdleCallback === 'function') {
      const id = w.requestIdleCallback(() => setIdleReady(true), { timeout: 1200 });
      return () => w.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(() => setIdleReady(true), 600);
    return () => window.clearTimeout(timer);
  }, []);

  const activeCampaign = useMemo(() => {
    if (typeof window === 'undefined') return null;
    const params = new URLSearchParams(window.location.search);
    const canPreview = isPreviewOverrideAllowed(window.location.hostname, import.meta.env.DEV);

    const previewDate = canPreview ? params.get('previewDate')?.trim() : undefined;
    const previewCountry = canPreview ? params.get('previewCountry')?.trim().toUpperCase() : undefined;

    const detectedCountry = previewCountry || resolveCountryFromBrowser(window.__PS_GEO__?.country);
    const activeDate = previewDate || getLocalDateKey();

    return resolveActiveSeasonalCampaign({
      dateKey: activeDate,
      countryCode: detectedCountry,
      isPreviewOverride: Boolean(previewDate || previewCountry),
    });
  }, []);

  const handleToggleEffects = () => {
    setEffectsEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(EFFECTS_ENABLED_STORAGE_KEY, String(next));
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
  };

  const pushRoute = (nextPath: string) => {
    try {
      window.history.replaceState(null, '', nextPath);
    } catch {
      // Ignore history restrictions
    }
    syncClientSeoHead(presets);
  };

  const openPresetModal = (preset: PresetGridItem) => {
    setSelectedPreset(preset);
    pushRoute(`/preset/${getPresetSlug(preset)}`);
  };

  const closePresetModal = () => {
    setSelectedPreset(null);
    if (categorySlug) {
      pushRoute(`/categories/${categorySlug}`);
    } else if (tierFilter === 'Free') {
      pushRoute('/free-presets');
    } else if (tierFilter === 'Pro') {
      pushRoute('/paid-presets');
    } else {
      pushRoute('/');
    }
  };

  const handleChangeTier = (tier: 'All' | 'Free' | 'Pro') => {
    setTierFilter(tier);
    setCategorySlug(null);
    if (tier === 'Free') {
      pushRoute('/free-presets');
    } else if (tier === 'Pro') {
      pushRoute('/paid-presets');
    } else {
      pushRoute('/presets');
    }
  };

  const handleSelectCategory = (slug: string | null) => {
    setCategorySlug(slug);
    setTierFilter('All');
    if (slug) {
      pushRoute(`/categories/${slug}`);
    } else {
      pushRoute('/presets');
    }
  };

  const handleChangeSearch = (q: string) => {
    setSearchQuery(q);
    if (q.trim()) {
      pushRoute(`/presets?q=${encodeURIComponent(q.trim())}`);
    } else if (categorySlug) {
      pushRoute(`/categories/${categorySlug}`);
    } else {
      pushRoute('/presets');
    }
  };

  // Load presets from /api/presets and sync route/deep-linked preset & SEO <head>
  useEffect(() => {
    syncClientSeoHead(presets);

    if (initial.shouldScrollToCatalog) {
      window.setTimeout(() => {
        document.getElementById('preset-catalog')?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    }

    let active = true;
    fetchPresetsOnce()
      .then((data) => {
        if (!active) return;
        if (Array.isArray(data.presets) && data.presets.length > 0) {
          const shouldApply =
            data.source === 'airtable' || data.presets.length >= presets.length;
          if (shouldApply) {
            setPresets(data.presets);
            syncClientSeoHead(data.presets);
          }

          const resolvedPresets = shouldApply ? data.presets : presets;
          const pathname = (window.location.pathname || '/').replace(/\/+$/, '') || '/';
          const params = new URLSearchParams(window.location.search);
          const targetPost = params.get('post')?.trim();
          const slugMatch = pathname.startsWith('/preset/')
            ? pathname.slice('/preset/'.length)
            : targetPost || '';

          if (slugMatch) {
            const matched = findPresetBySlugOrPost(resolvedPresets, slugMatch);
            if (matched) {
              setSelectedPreset(matched);
            }
          }
        }
        setFetchError(data.source === 'airtable' ? null : (data.error ?? null));
      })
      .catch(() => {
        if (!active) return;
        setFetchError(null);
      })
      .finally(() => {
        if (active) setLoadingPresets(false);
      });

    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleOpenInstallFromPreset = (preset: PresetGridItem) => {
    closePresetModal();
    setInstallPresetContext(preset);
    setInstallModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
        <Navbar />

        <main>
          <HeroSection />
          <BeforeAfterShowcase />
          <PresetsShowcase
            presets={presets}
            loading={loadingPresets}
            fetchError={fetchError}
            tierFilter={tierFilter}
            categorySlug={categorySlug}
            searchQuery={searchQuery}
            onChangeTier={handleChangeTier}
            onSelectCategory={handleSelectCategory}
            onChangeSearch={handleChangeSearch}
            onSelectPresetPreview={openPresetModal}
          />
          <Suspense fallback={<div className="h-96 bg-[#F8FAFC]" aria-hidden="true" />}>
            <WorkflowAndFeatures />
            <SocialProofAndFaq
              onOpenInstallModal={() => {
                setInstallPresetContext(null);
                setInstallModalOpen(true);
              }}
              onOpenLegalModal={(type) => setLegalModalType(type)}
              onSelectCategory={handleSelectCategory}
              seasonalStatus={
                activeCampaign
                  ? {
                      label: activeCampaign.campaign.label,
                      enabled: effectsEnabled && !reducedMotion,
                    }
                  : null
              }
              onToggleSeasonalEffects={handleToggleEffects}
            />
          </Suspense>
        </main>

        {idleReady && activeCampaign && effectsEnabled && !reducedMotion && (
          <Suspense fallback={null}>
            <SeasonalEffectsOverlay
              activeCampaign={activeCampaign}
              effectsEnabled={effectsEnabled}
              reducedMotion={reducedMotion}
            />
          </Suspense>
        )}

        <Suspense fallback={null}>
          {installModalOpen && (
            <InstallPlayModal
              open={installModalOpen}
              presetContext={installPresetContext}
              onClose={() => {
                setInstallModalOpen(false);
                setInstallPresetContext(null);
              }}
            />
          )}
          {selectedPreset && (
            <PresetPreviewModal
              preset={selectedPreset}
              allPresets={presets}
              onSwitchPreset={openPresetModal}
              onClose={closePresetModal}
              onDownloadPreset={handleOpenInstallFromPreset}
            />
          )}
          {legalModalType && (
            <LegalModal
              type={legalModalType}
              onClose={() => setLegalModalType(null)}
            />
          )}
        </Suspense>
      </div>
    </MotionConfig>
  );
}
