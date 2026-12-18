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

export const FALLBACK_PRESETS: PresetRecord[] = [
  {
    id: 'preset-756776',
    postId: '756776',
    title: 'Airy Peach',
    description:
      'Light and airy portrait Lightroom preset with warm peach skin-tone safe highlights, pastel cream tones, and soft lifted shadows for Instagram and lifestyle creators.',
    beforeImage: '/images/presets/airy-peach-portrait-lightroom-preset-1200w.webp',
    afterImage: '/images/presets/airy-peach-portrait-lightroom-preset-1200w.webp',
    beforeFilter: 'saturate(0.58) contrast(0.84) brightness(0.94)',
    afterFilter: 'saturate(1.16) contrast(1.06) brightness(1.06) sepia(0.08)',
    category: 'Portrait',
    tier: 'Free',
    formats: 'DNG & XMP',
  },
  {
    id: 'preset-321091',
    postId: '321091',
    title: 'Enchanted Forest',
    description:
      'Moody green and golden hour Lightroom preset crafted for wedding, pre-wedding couple, and woodland portraits with earthy tones and natural skin luminance.',
    beforeImage: '/images/presets/enchanted-forest-moody-wedding-lightroom-preset-1200w.webp',
    afterImage: '/images/presets/enchanted-forest-moody-wedding-lightroom-preset-1200w.webp',
    beforeFilter: 'saturate(0.6) contrast(0.85) brightness(0.95)',
    afterFilter: 'saturate(1.14) contrast(1.1) brightness(1.02) sepia(0.06)',
    category: 'Moody',
    tier: 'Free',
    formats: 'DNG & XMP',
  },
  {
    id: 'preset-832341',
    postId: '832341',
    title: 'Urban Terracotta',
    description:
      'Cinematic teal and orange Lightroom preset with warm sunset highlights, street-style caramel warmth, and crisp urban contrast for mobile DNG and desktop XMP.',
    beforeImage: '/images/presets/urban-terracotta-teal-and-orange-lightroom-preset-1200w.webp',
    afterImage: '/images/presets/urban-terracotta-teal-and-orange-lightroom-preset-1200w.webp',
    beforeFilter: 'saturate(0.56) contrast(0.84) brightness(0.95)',
    afterFilter: 'saturate(1.24) contrast(1.12) brightness(1.02)',
    category: 'Teal & Orange',
    tier: 'Pro',
    formats: 'DNG & XMP',
  },
  {
    id: 'preset-485372',
    postId: '485372',
    title: 'Sage Glow',
    description:
      'Clean minimal aesthetic preset with bright whites, muted matcha sage greens, and soft editorial contrast tailored for architecture, interior, and flat lay edits.',
    beforeImage: '/images/presets/sage-glow-light-and-airy-minimal-lightroom-preset-1200w.webp',
    afterImage: '/images/presets/sage-glow-light-and-airy-minimal-lightroom-preset-1200w.webp',
    beforeFilter: 'saturate(0.62) contrast(0.85) brightness(0.94)',
    afterFilter: 'saturate(1.08) contrast(1.12) brightness(1.05)',
    category: 'Minimal',
    tier: 'Free',
    formats: 'DNG & XMP',
  },
  {
    id: 'preset-273548',
    postId: '273548',
    title: 'Soft Mocha',
    description:
      'Rich cocoa and caramel matte Lightroom preset featuring velvety analog contrast and warm earthy depth for mountain travel, coffee lifestyle, and outdoor RAW photos.',
    beforeImage: '/images/presets/soft-mocha-cinematic-travel-lightroom-preset-1200w.webp',
    afterImage: '/images/presets/soft-mocha-cinematic-travel-lightroom-preset-1200w.webp',
    beforeFilter: 'saturate(0.55) contrast(0.82) brightness(0.94)',
    afterFilter: 'saturate(1.2) contrast(1.14) brightness(1.02)',
    category: 'Cinematic',
    tier: 'Pro',
    formats: 'DNG & XMP',
  },
  {
    id: 'preset-365921',
    postId: '365921',
    title: 'VSCO Film',
    description:
      'Vintage 35mm analog film preset inspired by Kodak Portra and Fuji color profiles with faded highlights, retro twilight shadows, and classic street photography warmth.',
    beforeImage: '/images/presets/vsco-film-vintage-35mm-urban-lightroom-preset-1200w.webp',
    afterImage: '/images/presets/vsco-film-vintage-35mm-urban-lightroom-preset-1200w.webp',
    beforeFilter: 'saturate(0.62) contrast(0.82) brightness(1.02)',
    afterFilter: 'saturate(1.18) contrast(1.18) brightness(0.98)',
    category: 'Vintage',
    tier: 'Pro',
    formats: 'DNG & XMP',
  },
];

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
    'Raw Image',
  ]);
  const afterRaw = pickField(fields, [
    'After Image',
    'After',
    'After_Image',
    'AfterImage',
    'After URL',
    'Edited Image',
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
    ...(resolvedBefore === resolvedAfter
      ? {
          beforeFilter: 'saturate(0.58) contrast(0.84) brightness(0.95)',
          afterFilter: 'saturate(1.16) contrast(1.1) brightness(1.03)',
        }
      : {}),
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

  const endpoint = `https://api.airtable.com/v0/${baseId}/${encodeURIComponent(
    tableName
  )}?pageSize=100`;

  inflightPresetsPromise = (async () => {
    try {
      const response = await fetch(endpoint, {
        headers: {
          Authorization: `Bearer ${apiKey}`,
        },
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(`Airtable responded with ${response.status}: ${text.slice(0, 180)}`);
      }

      const data = (await response.json()) as {
        records?: Array<{ id: string; fields?: Record<string, unknown> }>;
      };

      const normalized = (data.records ?? [])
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
