import fs from 'node:fs';
import path from 'node:path';
import { FALLBACK_PRESETS, fetchAirtablePresets } from '../../lib/airtablePresets.ts';
import { injectSeoIntoHtml } from '../../lib/ssrRenderer.ts';

interface NetlifyEvent {
  path?: string;
  rawUrl?: string;
  rawQuery?: string;
  headers?: Record<string, string | undefined>;
}

function resolveOrigin(event?: NetlifyEvent): string {
  const host = event?.headers?.['x-forwarded-host'] || event?.headers?.host;
  const proto = event?.headers?.['x-forwarded-proto'] || 'https';
  if (host) return `${proto}://${host}`;
  return process.env.URL || process.env.DEPLOY_PRIME_URL || process.env.APP_URL || 'https://pspresetsstore.netlify.app';
}

function readTemplateHtml(): string {
  const candidates = [
    path.resolve(process.cwd(), 'dist/index.html'),
    path.resolve(process.cwd(), 'index.html'),
  ];
  for (const filePath of candidates) {
    if (fs.existsSync(filePath)) {
      return fs.readFileSync(filePath, 'utf-8');
    }
  }
  return '<!doctype html><html lang="en"><head><title>PS Presets Store</title><meta name="twitter:card" content="summary_large_image" /></head><body><div id="root"></div></body></html>';
}

export async function handler(event?: NetlifyEvent) {
  const origin = resolveOrigin(event);
  let pathname = event?.path || '/';
  let search = event?.rawQuery ? `?${event.rawQuery}` : '';

  if (event?.rawUrl) {
    try {
      const parsed = new URL(event.rawUrl);
      pathname = parsed.pathname || pathname;
      search = parsed.search || search;
    } catch {
      // Fallback to event.path
    }
  }

  let presets = FALLBACK_PRESETS;
  try {
    const result = await fetchAirtablePresets();
    if (result.presets.length > 0) {
      presets = result.presets;
    }
  } catch {
    // Use fallback catalog presets cleanly
  }

  const template = readTemplateHtml();
  const html = injectSeoIntoHtml(template, pathname, search, presets, origin);

  return {
    statusCode: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=0, must-revalidate',
    },
    body: html,
  };
}
