import type { PresetRecord } from './airtablePresets.ts';
import {
  DEFAULT_OG_IMAGE,
  PLAY_STORE_URL,
  SEO_CATEGORIES,
  SEO_FAQ_ITEMS,
  SITE_NAME,
  buildJsonLdGraph,
  buildPresetAltText,
  getPresetSlug,
  resolveRouteSeo,
  toAbsoluteUrl,
} from './seoConfig.ts';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeJsonForScript(obj: unknown): string {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

export function injectSeoIntoHtml(
  templateHtml: string,
  rawPathname: string,
  rawSearch: string,
  presets: PresetRecord[],
  origin: string,
  geoCountry?: string
): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const seo = resolveRouteSeo(rawPathname, rawSearch, presets, cleanOrigin);
  const jsonLd = buildJsonLdGraph(seo, presets, SEO_FAQ_ITEMS, cleanOrigin);
  const keywordsContent = seo.keywords.join(', ');
  const ogImage = seo.ogImage || toAbsoluteUrl(DEFAULT_OG_IMAGE, cleanOrigin);
  const logoAbs = toAbsoluteUrl('/images/ps-presets-store-logo-96w.webp', cleanOrigin);
  const normalizedCountry =
    geoCountry && /^[A-Z]{2}$/.test(geoCountry.trim().toUpperCase())
      ? geoCountry.trim().toUpperCase()
      : '';
  const geoTag = normalizedCountry
    ? `\n    <script>window.__PS_GEO__=${JSON.stringify({ country: normalizedCountry })};</script>`
    : '';
  const presetsPayload = presets.length > 0 ? escapeJsonForScript(presets) : '';
  const presetsHydrationTag = presetsPayload
    ? `\n    <script>window.__PS_PRESETS__=${presetsPayload};</script>`
    : '';

  const headTags = `    <title>${escapeHtml(seo.title)}</title>
    <meta name="description" content="${escapeHtml(seo.description)}" />
    <meta name="keywords" content="${escapeHtml(keywordsContent)}" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <link rel="canonical" href="${escapeHtml(seo.canonicalUrl)}" />
    <meta property="og:site_name" content="${escapeHtml(SITE_NAME)}" />
    <meta property="og:type" content="${escapeHtml(seo.ogType)}" />
    <meta property="og:url" content="${escapeHtml(seo.canonicalUrl)}" />
    <meta property="og:title" content="${escapeHtml(seo.title)}" />
    <meta property="og:description" content="${escapeHtml(seo.description)}" />
    <meta property="og:image" content="${escapeHtml(ogImage)}" />
    <meta property="og:image:alt" content="${escapeHtml(seo.ogImageAlt)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(seo.title)}" />
    <meta name="twitter:description" content="${escapeHtml(seo.description)}" />
    <meta name="twitter:image" content="${escapeHtml(ogImage)}" />
    <meta name="twitter:image:alt" content="${escapeHtml(seo.ogImageAlt)}" />
    <script type="application/ld+json">${escapeJsonForScript(jsonLd)}</script>${geoTag}${presetsHydrationTag}`;

  // Replace existing <title> ... <meta name="twitter:card" ... /> block cleanly
  let html = templateHtml.replace(
    /<title>[\s\S]*?<meta\s+name="twitter:card"[^>]*>/i,
    headTags
  );

  // Fallback if marker regex didn't match (inject before </head>)
  if (!html.includes('rel="canonical"')) {
    html = html.replace('</head>', `${headTags}\n  </head>`);
  }

  // Inject semantic prerendered snapshot inside #root so crawlers see real HTML immediately (React mounts over it cleanly)
  const visibleHeading = seo.matchedPreset
    ? `${seo.matchedPreset.title} — Adobe Lightroom Preset (${seo.matchedPreset.formats})`
    : seo.matchedCategory
      ? seo.matchedCategory.h1
      : seo.routeType === 'free-presets'
        ? 'Free DNG Lightroom Presets for Android & Mobile'
        : seo.routeType === 'paid-presets'
          ? 'Paid XMP & DNG Lightroom Preset Bundles'
          : seo.routeType === 'presets'
            ? 'Browse All Free & Paid Adobe Lightroom Presets (DNG & XMP)'
            : 'PS Presets Store — Free & Paid Adobe Lightroom Presets (DNG & XMP)';

  const presetLinksHtml = presets
    .slice(0, 12)
    .map((p) => {
      const slug = getPresetSlug(p);
      const alt = buildPresetAltText(p, 'split');
      const imgAbs = toAbsoluteUrl(p.afterImage, cleanOrigin);
      return `<article>
        <h3><a href="/preset/${escapeHtml(slug)}">${escapeHtml(p.title)} (${escapeHtml(p.category)} · ${escapeHtml(p.tier)} · ${escapeHtml(p.formats)})</a></h3>
        <p>${escapeHtml(p.description)}</p>
        <img src="${escapeHtml(imgAbs)}" alt="${escapeHtml(alt)}" width="1200" height="800" loading="lazy" />
      </article>`;
    })
    .join('\n      ');

  const categoryLinksHtml = SEO_CATEGORIES.map(
    (c) => `<a href="/categories/${escapeHtml(c.slug)}">${escapeHtml(c.label)} Lightroom Presets</a>`
  ).join(' · ');

  const ssrSnapshot = `<div id="root"><main style="max-width:72rem;margin:0 auto;padding:2rem;font-family:sans-serif;color:#0f172a;background:#f8fafc">
      <header>
        <img src="${escapeHtml(logoAbs)}" alt="PS Presets Store Google Play Android App Logo" width="96" height="96" loading="lazy" decoding="async" />
        <h1>${escapeHtml(visibleHeading)}</h1>
        <p>${escapeHtml(seo.description)}</p>
        <nav aria-label="Preset categories and catalog">
          <a href="/">Home</a> · <a href="/presets">Browse All Presets</a> · <a href="/free-presets">Free DNG Presets</a> · <a href="/paid-presets">Paid XMP Presets</a> · ${categoryLinksHtml}
        </nav>
        <p><a href="${escapeHtml(PLAY_STORE_URL)}">Download PS Presets Store on Google Play Store for Android</a></p>
      </header>
      <section>
        <h2>Adobe Lightroom Presets Before and After Gallery</h2>
        ${presetLinksHtml}
      </section>
      <section>
        <h2>Lightroom DNG &amp; XMP Preset FAQ</h2>
        ${SEO_FAQ_ITEMS.map((f) => `<h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p>`).join('')}
      </section>
    </main></div>`;

  html = html.replace('<div id="root"></div>', ssrSnapshot);
  return html;
}
