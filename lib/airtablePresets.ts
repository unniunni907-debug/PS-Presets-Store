import { SYNCED_AIRTABLE_CATALOG } from './airtableCatalogData.ts';

export interface PresetRecord {
  id: string;
  postId: string;
  title: string;
  description: string;
  beforeImage: string;
  afterImage: string;
  beforeFilter?: string;
  afterFilter?: string;
  category: string;
  tier: 'Free' | 'Pro';
  formats: string;
}

export const FALLBACK_PRESETS: PresetRecord[] = SYNCED_AIRTABLE_CATALOG;

function sanitizeImageUrl(raw: unknown): string {
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (!trimmed) return '';
    if (trimmed.startsWith('/')) return trimmed;
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.toString();
      }
    } catch {
      return '';
    }
    return '';
  }

  if (Array.isArray(raw) && raw.length > 0) {
    const first = raw[0] as { url?: unknown } | undefined;
    if (first && typeof first.url === 'string') {
      return sanitizeImageUrl(first.url);
    }
  }

  return '';
}

function pickField(fields: Record<string, unknown>, keys: string[]): unknown {
  for (const key of keys) {
    if (fields[key] !== undefined && fields[key] !== null && fields[key] !== '') {
      return fields[key];
    }
  }
  const lowerMap = new Map<string, unknown>();
  for (const [k, v] of Object.entries(fields)) {
    lowerMap.set(k.toLowerCase().trim(), v);
  }
  for (const key of keys) {
    const val = lowerMap.get(key.toLowerCase().trim());
    if (val !== undefined && val !== null && val !== '') {
      return val;
    }
  }
  return undefined;
}

function normalizeAirtableRecord(
  record: { id: string; fields?: Record<string, unknown> },
  index: number
): PresetRecord | null {
  const fields = record.fields ?? {};

  const titleRaw = pickField(fields, ['Title', 'Post Name', 'PostName', 'Name', 'Preset Name']);
  const postIdRaw = pickField(fields, ['Post ID', 'PostID', 'Post_ID', 'ID', 'Code']);
  const descRaw = pickField(fields, ['Description', 'Desc', 'Details', 'Summary']);
  const beforeRaw = pickField(fields, [
    'Before Image',
    'Before',
    'Before_Image',
    'BeforeImage',
    'Before URL',
    'Before Photo',
    'Raw Image',
  ]);
  const afterRaw = pickField(fields, [
    'After Image',
    'After',
    'After_Image',
    'AfterImage',
    'After URL',
    'After Photo',
    'Edited Image',
    'Image',
    'Photo',
    'Thumbnail',
    'Cover',
  ]);
  const categoryRaw = pickField(fields, ['Category', 'Style', 'Tag']);
  const tierRaw = pickField(fields, ['Tier', 'Plan', 'Type', 'Access']);
  const formatsRaw = pickField(fields, ['Formats', 'Format']);

  const beforeImage = sanitizeImageUrl(beforeRaw);
  const afterImage = sanitizeImageUrl(afterRaw);

  if (!titleRaw && !afterImage && !beforeImage) {
    return null;
  }

  const fallback = FALLBACK_PRESETS[index % FALLBACK_PRESETS.length];
  const resolvedAfter = afterImage || beforeImage || fallback.afterImage;
  const resolvedBefore = beforeImage || afterImage || fallback.beforeImage;

  const tierString = String(tierRaw ?? '').toLowerCase();
  const tier: 'Free' | 'Pro' =
    tierString.includes('pro') || tierString.includes('paid') ? 'Pro' : 'Free';

  return {
    id: record.id,
    postId: postIdRaw ? String(postIdRaw).trim() : record.id,
    title: titleRaw ? String(titleRaw).trim() : `Preset ${index + 1}`,
    description: descRaw
      ? String(descRaw).trim()
      : 'Non-destructive Adobe Lightroom preset ready for mobile DNG and desktop XMP editing.',
    beforeImage: resolvedBefore,
    afterImage: resolvedAfter,
    category: categoryRaw ? String(categoryRaw).trim() : 'Lightroom',
    tier,
    formats: formatsRaw ? String(formatsRaw).trim() : 'DNG & XMP',
  };
}

type AirtableFetchResult = {
  source: 'airtable' | 'catalog';
  configured: boolean;
  presets: PresetRecord[];
};

const CACHE_TTL_MS = 60_000;
let cachedPresetsResult: AirtableFetchResult | null = null;
let cachedPresetsExpiresAt = 0;
let inflightPresetsPromise: Promise<AirtableFetchResult> | null = null;

export async function fetchAirtablePresets(): Promise<AirtableFetchResult> {
  const apiKey = (process.env.AIRTABLE_API_KEY ?? '').trim();
  const baseId = (process.env.AIRTABLE_BASE_ID ?? '').trim();
  const tableName = (process.env.AIRTABLE_TABLE_NAME ?? 'Presets').trim() || 'Presets';

  if (!apiKey || !baseId) {
    return {
      source: 'catalog',
      configured: false,
      presets: FALLBACK_PRESETS,
    };
  }

  if (!/^app[a-zA-Z0-9]{10,24}$/.test(baseId)) {
    throw new Error('Invalid AIRTABLE_BASE_ID format');
  }

  const now = Date.now();
  if (cachedPresetsResult && now < cachedPresetsExpiresAt) {
    return cachedPresetsResult;
  }

  if (inflightPresetsPromise) {
    return inflightPresetsPromise;
  }

  inflightPresetsPromise = (async () => {
    try {
      const allRecords: Array<{ id: string; fields?: Record<string, unknown> }> = [];
      let offset: string | undefined;
      let page = 0;

      do {
        const params = new URLSearchParams({ pageSize: '100' });
        if (offset) params.set('offset', offset);
        const endpoint = `https://api.airtable.com/v0/${baseId}/${encodeURIComponent(
          tableName
        )}?${params.toString()}`;

        const response = await fetch(endpoint, {
          headers: {
            Authorization: `Bearer ${apiKey}`,
          },
          signal: typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function'
            ? AbortSignal.timeout(10_000)
            : undefined,
        });

        if (!response.ok) {
          const text = await response.text();
          throw new Error(`Airtable responded with ${response.status}: ${text.slice(0, 180)}`);
        }

        const data = (await response.json()) as {
          records?: Array<{ id: string; fields?: Record<string, unknown> }>;
          offset?: string;
        };

        if (Array.isArray(data.records)) {
          allRecords.push(...data.records);
        }
        offset = data.offset;
        page += 1;
      } while (offset && page < 50);

      const normalized = allRecords
        .map((rec, idx) => normalizeAirtableRecord(rec, idx))
        .filter((item): item is PresetRecord => item !== null);

      const result: AirtableFetchResult = {
        source: 'airtable',
        configured: true,
        presets: normalized,
      };
      cachedPresetsResult = result;
      cachedPresetsExpiresAt = Date.now() + CACHE_TTL_MS;
      return result;
    } finally {
      inflightPresetsPromise = null;
    }
  })();

  return inflightPresetsPromise;
}
