import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { GooglePlayButton } from './GooglePlayButton';

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Presets', href: '#presets' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'FAQ', href: '#faq' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/75 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 rounded-md"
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
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              className="h-9 w-9 rounded-xl bg-white p-0.5 object-contain shadow-xs ring-1 ring-slate-200/80"
            />
          </picture>
          <span>PS Presets Store</span>
        </a>

        {/* Zone 2: 4 single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 transition-colors hover:text-slate-950 whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-gradient-to-r after:from-blue-600 after:to-emerald-500 after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 rounded-xs"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:block">
            <GooglePlayButton
              variant="compact"
              label="Get it on Google Play"
            />
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 md:hidden hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-blue-600 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200/80 bg-white/95 px-4 py-4 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-950"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2">
              <GooglePlayButton
                variant="compact"
                label="Get it on Google Play"
                onClick={() => setMobileOpen(false)}
                className="w-full justify-center py-3"
              />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
