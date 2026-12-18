import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Instagram, QrCode, Star } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { CREATOR_REVIEWS, FAQ_ITEMS, PLAY_STORE_URL } from '../data/presetsData';
import { SEO_CATEGORIES } from '../../lib/seoConfig';
import { GooglePlayButton } from './GooglePlayButton';

interface SocialProofAndFaqProps {
  onOpenInstallModal: () => void;
  onOpenLegalModal: (type: 'privacy' | 'terms') => void;
  onSelectCategory?: (slug: string | null) => void;
  seasonalStatus?: { label: string; enabled: boolean } | null;
  onToggleSeasonalEffects?: () => void;
}

export const SocialProofAndFaq: React.FC<SocialProofAndFaqProps> = ({
  onOpenInstallModal,
  onOpenLegalModal,
  onSelectCategory,
  seasonalStatus,
  onToggleSeasonalEffects,
}) => {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <>
      {/* Section 8: Creator Reviews */}
      <section className="relative bg-[#F8FAFC] py-20 sm:py-24 [content-visibility:auto] [contain-intrinsic-size:auto_640px]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
          >
            <div>
              <p className="text-sm font-semibold text-blue-600">Creator Reviews</p>
              <h2 className="font-display mt-2 text-balance text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                Trusted by 10,000+ Android photographers
              </h2>
            </div>
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
              <div className="flex items-center gap-0.5 text-orange-500" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <span className="tabular-nums">4.8 average on Google Play</span>
            </div>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CREATOR_REVIEWS.map((review, idx) => (
              <motion.blockquote
                key={review.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-7 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-950/5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className="flex items-center gap-0.5 text-orange-500"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <span className="text-xs font-medium text-emerald-700">{review.outcome}</span>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-slate-700">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <footer className="mt-6 border-t border-slate-100 pt-4">
                  <div className="font-display text-sm font-bold text-slate-950">{review.name}</div>
                  <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-500">
                    <span>{review.role}</span>
                    <span aria-hidden="true">·</span>
                    <span>{review.location}</span>
                  </div>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section id="faq" className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold text-blue-600">Common Questions</p>
            <h2 className="font-display mt-2 text-balance text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Everything about DNG &amp; XMP presets
            </h2>
          </div>

          <div className="mt-10 divide-y divide-slate-200 rounded-3xl border border-slate-200 bg-[#F8FAFC]/60 px-6 sm:px-8">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600 rounded-lg"
                  >
                    <span className="font-display text-base font-bold text-slate-950 sm:text-lg">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-blue-600' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 pr-8 text-sm leading-relaxed text-slate-600">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 9: Final CTA Banner */}
      <section className="bg-white pb-20 pt-4 sm:pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-[2.25rem] bg-gradient-to-r from-blue-600 via-emerald-500 to-orange-500 p-8 text-white shadow-2xl shadow-blue-900/15 sm:p-12 lg:p-14"
          >
            <div className="relative z-10 flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <p className="text-sm font-semibold text-white/90">
                  Exclusively on Google Play Store
                </p>
                <h2 className="font-display mt-2 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
                  Ready to Level Up Your Photography?
                </h2>
                <p className="mt-4 text-base leading-relaxed text-white/90">
                  Download PS Presets Store free on Android today and get instant access to daily
                  DNG drops plus signature Pro collections for Lightroom Mobile and Desktop.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <GooglePlayButton
                    variant="light"
                    label="Get it on Google Play"
                  />
                </div>
              </div>

              {/* QR Code Card for Instant Android Scan */}
              <button
                type="button"
                onClick={onOpenInstallModal}
                aria-label="Enlarge Google Play QR code or copy app link"
                className="flex items-center gap-4 self-stretch rounded-3xl border border-white/30 bg-white/15 p-5 text-left backdrop-blur-xl transition-transform duration-200 hover:-translate-y-0.5 sm:self-auto cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
              >
                <div className="overflow-hidden rounded-2xl bg-white p-2.5 shadow-md">
                  <QRCodeSVG
                    value={PLAY_STORE_URL}
                    size={92}
                    level="M"
                    bgColor="#FFFFFF"
                    fgColor="#0F172A"
                    title="Scan to open PS Presets Store on Google Play"
                  />
                </div>
                <div className="max-w-[150px]">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                    <QrCode className="h-3.5 w-3.5" />
                    <span>Scan on Android</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/85">
                    Point your Android camera or tap to enlarge &amp; copy the Play Store link.
                  </p>
                </div>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <AppFooter
        onOpenLegalModal={onOpenLegalModal}
        onSelectCategory={onSelectCategory}
        seasonalStatus={seasonalStatus}
        onToggleSeasonalEffects={onToggleSeasonalEffects}
      />
    </>
  );
};

interface AppFooterProps {
  onOpenLegalModal: (type: 'privacy' | 'terms') => void;
  onNavigateHome?: (hash?: string) => void;
  onSelectCategory?: (slug: string | null) => void;
  seasonalStatus?: { label: string; enabled: boolean } | null;
  onToggleSeasonalEffects?: () => void;
}

export const AppFooter: React.FC<AppFooterProps> = ({
  onOpenLegalModal,
  onNavigateHome,
  onSelectCategory,
  seasonalStatus,
  onToggleSeasonalEffects,
}) => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    if (onNavigateHome) {
      e.preventDefault();
      onNavigateHome(hash);
    }
  };

  return (
    <footer className="border-t border-slate-200 bg-[#F8FAFC] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a
              href="#top"
              onClick={(e) => handleLinkClick(e, '#top')}
              className="font-display inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-900"
            >
              <picture className="contents">
                <source
                  type="image/avif"
                  srcSet="/images/ps-presets-store-logo-96w.avif 1x, /images/ps-presets-store-logo-192w.avif 2x"
                />
                <img
                  src="/images/ps-presets-store-logo-96w.webp"
                  srcSet="/images/ps-presets-store-logo-96w.webp 1x, /images/ps-presets-store-logo-192w.webp 2x"
                  alt="PS Presets Store Google Play Android App Logo"
                  width={36}
                  height={36}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-9 w-9 rounded-xl bg-white p-0.5 object-contain shadow-xs ring-1 ring-slate-200/80"
                />
              </picture>
              <span>PS Presets Store</span>
            </a>
            <p className="mt-2 text-sm text-slate-500">
              Free &amp; Paid Adobe Lightroom Presets (DNG &amp; XMP) for Android Mobile &amp; Desktop Classic.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-medium text-slate-600"
          >
            <a
              href="/presets"
              onClick={(e) => {
                if (onSelectCategory) {
                  e.preventDefault();
                  onSelectCategory(null);
                  document.getElementById('preset-catalog')?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="hover:text-slate-950 transition-colors"
            >
              All Presets
            </a>
            <a
              href="#features"
              onClick={(e) => handleLinkClick(e, '#features')}
              className="hover:text-slate-950 transition-colors"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              onClick={(e) => handleLinkClick(e, '#how-it-works')}
              className="hover:text-slate-950 transition-colors"
            >
              How It Works
            </a>
            <a
              href="#faq"
              onClick={(e) => handleLinkClick(e, '#faq')}
              className="hover:text-slate-950 transition-colors"
            >
              FAQ
            </a>
            <button
              type="button"
              onClick={() => onOpenLegalModal('privacy')}
              className="hover:text-slate-950 transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="PS Presets Store on Instagram"
              className="inline-flex items-center gap-1.5 text-slate-700 hover:text-slate-950 transition-colors"
            >
              <Instagram className="h-4 w-4 text-orange-500" />
              <span>Instagram</span>
            </a>
          </nav>
        </div>

        {/* Crawlable Category Silo Directory */}
        <nav
          aria-label="Lightroom preset style collections"
          className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-200/70 pt-6 text-xs text-slate-500"
        >
          <span className="font-semibold text-slate-700">Preset Collections:</span>
          {SEO_CATEGORIES.map((cat) => (
            <a
              key={cat.slug}
              href={`/categories/${cat.slug}`}
              onClick={(e) => {
                if (onSelectCategory) {
                  e.preventDefault();
                  onSelectCategory(cat.slug);
                  document.getElementById('preset-catalog')?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="hover:text-blue-600 transition-colors"
            >
              {cat.label}
            </a>
          ))}
          <a href="/free-presets" className="hover:text-blue-600 transition-colors">
            Free DNG Presets
          </a>
          <a href="/paid-presets" className="hover:text-blue-600 transition-colors">
            Paid XMP Bundles
          </a>
          <a href="/sitemap.xml" className="hover:text-blue-600 transition-colors">
            Sitemap
          </a>
        </nav>

        <div className="mt-6 flex flex-col justify-between gap-4 border-t border-slate-200/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} PS Presets Store. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            {seasonalStatus && onToggleSeasonalEffects && (
              <button
                type="button"
                onClick={onToggleSeasonalEffects}
                className="font-medium text-slate-600 underline decoration-slate-300 underline-offset-2 hover:text-blue-600 cursor-pointer"
              >
                {seasonalStatus.label} · Effects: {seasonalStatus.enabled ? 'On' : 'Off'}
              </button>
            )}
            <p>Exclusively on Google Play Store · Adobe Lightroom is a trademark of Adobe Inc.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
