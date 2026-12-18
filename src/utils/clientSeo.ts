import type { PresetRecord } from '../../lib/airtablePresets';
import {
  SEO_FAQ_ITEMS,
  buildJsonLdGraph,
  resolveRouteSeo,
} from '../../lib/seoConfig';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.rel = 'canonical';
    document.head.appendChild(el);
  }
  el.href = href;
}

function upsertJsonLd(data: Record<string, unknown>) {
  let el = document.head.querySelector('script[type="application/ld+json"]') as HTMLScriptElement | null;
  if (!el) {
    el = document.createElement('script');
    el.type = 'application/ld+json';
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

export function syncClientSeoHead(presets: PresetRecord[]) {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const origin = window.location.origin;
  const seo = resolveRouteSeo(
    window.location.pathname,
    window.location.search,
    presets,
    origin
  );

  document.title = seo.title;
  upsertMeta('name', 'description', seo.description);
  upsertMeta('name', 'keywords', seo.keywords.join(', '));
  upsertCanonical(seo.canonicalUrl);

  upsertMeta('property', 'og:type', seo.ogType);
  upsertMeta('property', 'og:url', seo.canonicalUrl);
  upsertMeta('property', 'og:title', seo.title);
  upsertMeta('property', 'og:description', seo.description);
  upsertMeta('property', 'og:image', seo.ogImage);
  upsertMeta('property', 'og:image:alt', seo.ogImageAlt);

  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', seo.title);
  upsertMeta('name', 'twitter:description', seo.description);
  upsertMeta('name', 'twitter:image', seo.ogImage);
  upsertMeta('name', 'twitter:image:alt', seo.ogImageAlt);

  const jsonLd = buildJsonLdGraph(seo, presets, SEO_FAQ_ITEMS, origin);
  upsertJsonLd(jsonLd);
}
