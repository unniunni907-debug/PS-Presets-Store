import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { FALLBACK_PRESETS, fetchAirtablePresets } from '../lib/airtablePresets.ts';
import {
  SEO_CATEGORIES,
  buildImageSitemapXml,
  buildRobotsTxt,
  buildSitemapXml,
  getPresetSlug,
} from '../lib/seoConfig.ts';
import { injectSeoIntoHtml } from '../lib/ssrRenderer.ts';

async function main() {
  const distDir = path.resolve(process.cwd(), 'dist');
  const indexPath = path.join(distDir, 'index.html');

  if (!fs.existsSync(indexPath)) {
    console.warn('[generate-seo] dist/index.html not found; skipping prerender.');
    return;
  }

  const origin =
    (process.env.URL ||
      process.env.DEPLOY_PRIME_URL ||
      process.env.APP_URL ||
      'https://pspresetsstore.netlify.app').replace(/\/+$/, '');

  let presets = FALLBACK_PRESETS;
  try {
    const result = await fetchAirtablePresets();
    if (result.presets.length > 0) {
      presets = result.presets;
    }
  } catch (err) {
    console.warn('[generate-seo] Using fallback presets during build:', err instanceof Error ? err.message : err);
  }

  let baseTemplate = fs.readFileSync(indexPath, 'utf-8');

  // Inline critical above-the-fold shell styles & font faces + preload stylesheet
  const criticalCss = `<style data-critical>@font-face{font-family:"Plus Jakarta Sans";font-style:normal;font-weight:500 800;font-display:swap;src:url("/fonts/plus-jakarta-sans-latin.woff2") format("woff2")}@font-face{font-family:"DM Sans";font-style:normal;font-weight:400 700;font-display:swap;src:url("/fonts/dm-sans-latin.woff2") format("woff2")}html{background-color:#f8fafc;color:#0f172a;font-family:"DM Sans",ui-sans-serif,system-ui,sans-serif}body{margin:0}</style>`;
  const cssLinkMatch = baseTemplate.match(/<link\s+rel="stylesheet"[^>]*href="([^"]+\.css)"[^>]*>/i);
  if (!baseTemplate.includes('data-critical')) {
    if (cssLinkMatch) {
      const preloadCssHint = `<link rel="preload" as="style" href="${cssLinkMatch[1]}" />\n    `;
      baseTemplate = baseTemplate.replace(
        cssLinkMatch[0],
        `${criticalCss}\n    ${preloadCssHint}${cssLinkMatch[0]}`
      );
    } else {
      baseTemplate = baseTemplate.replace('</head>', `    ${criticalCss}\n  </head>`);
    }
  }

  // 1. Write /dist/robots.txt, /dist/sitemap.xml, and /dist/image-sitemap.xml
  fs.writeFileSync(path.join(distDir, 'robots.txt'), buildRobotsTxt(origin), 'utf-8');
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), buildSitemapXml(presets, origin), 'utf-8');
  fs.writeFileSync(path.join(distDir, 'image-sitemap.xml'), buildImageSitemapXml(presets, origin), 'utf-8');

  // 2. Enrich root /dist/index.html with full SEO head, JSON-LD, and crawlable semantic HTML
  fs.writeFileSync(indexPath, injectSeoIntoHtml(baseTemplate, '/', '', presets, origin), 'utf-8');

  // 3. Prerender static SEO routes into dist/<route>/index.html
  const routesToPrerender = [
    '/presets',
    '/free-presets',
    '/paid-presets',
    ...SEO_CATEGORIES.map((c) => `/categories/${c.slug}`),
    ...presets.map((p) => `/preset/${getPresetSlug(p)}`),
  ];

  for (const route of routesToPrerender) {
    const relDir = route.replace(/^\/+/, '');
    const outDir = path.join(distDir, relDir);
    fs.mkdirSync(outDir, { recursive: true });
    const renderedHtml = injectSeoIntoHtml(baseTemplate, route, '', presets, origin);
    fs.writeFileSync(path.join(outDir, 'index.html'), renderedHtml, 'utf-8');
  }

  console.log(
    `[generate-seo] Generated sitemaps, robots.txt, and ${routesToPrerender.length + 1} prerendered SEO routes for ${origin}.`
  );
}

main();
