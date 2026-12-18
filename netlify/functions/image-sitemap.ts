import { FALLBACK_PRESETS, fetchAirtablePresets } from '../../lib/airtablePresets.ts';
import { buildImageSitemapXml } from '../../lib/seoConfig.ts';

function resolveOrigin(event?: { headers?: Record<string, string | undefined> }): string {
  const host = event?.headers?.['x-forwarded-host'] || event?.headers?.host;
  const proto = event?.headers?.['x-forwarded-proto'] || 'https';
  if (host) return `${proto}://${host}`;
  return process.env.URL || process.env.DEPLOY_PRIME_URL || process.env.APP_URL || 'https://pspresetsstore.netlify.app';
}

export async function handler(event?: { headers?: Record<string, string | undefined> }) {
  const origin = resolveOrigin(event);
  try {
    const result = await fetchAirtablePresets();
    const xml = buildImageSitemapXml(result.presets, origin);
    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': 'public, max-age=300, stale-while-revalidate=3600',
      },
      body: xml,
    };
  } catch {
    const xml = buildImageSitemapXml(FALLBACK_PRESETS, origin);
    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': 'public, max-age=300',
      },
      body: xml,
    };
  }
}
