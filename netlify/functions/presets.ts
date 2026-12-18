import { FALLBACK_PRESETS, fetchAirtablePresets } from '../../lib/airtablePresets.ts';

export async function handler() {
  try {
    const result = await fetchAirtablePresets();
    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, max-age=0, must-revalidate',
        'Netlify-CDN-Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
      },
      body: JSON.stringify(result),
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to load presets';
    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store',
      },
      body: JSON.stringify({
        source: 'catalog',
        configured: true,
        error: message,
        presets: FALLBACK_PRESETS,
      }),
    };
  }
}
