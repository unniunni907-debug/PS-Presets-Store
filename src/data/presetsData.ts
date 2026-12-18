import { FALLBACK_PRESETS, type PresetRecord } from '../../lib/airtablePresets';
import {
  HERO_APP_WEBP,
  PLAY_STORE_URL as CONFIG_PLAY_STORE_URL,
  SEO_FAQ_ITEMS,
  getPresetSlug,
} from '../../lib/seoConfig';

export interface ShowcasePreset {
  id: string;
  tabLabel: string;
  presetName: string;
  category: string;
  tier: 'Free' | 'Pro';
  format: string;
  image: string;
  imageAlt: string;
  beforeFilter: string;
  afterFilter: string;
  description: string;
  adjustments: {
    exposure: string;
    contrast: string;
    highlights: string;
    vibrance: string;
    temp: string;
  };
}

export type PresetGridItem = PresetRecord;

export interface CreatorReview {
  id: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  quote: string;
  outcome: string;
  packUsed: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const PLAY_STORE_URL = CONFIG_PLAY_STORE_URL;
export const HERO_APP_SCREENSHOT_WEBP = HERO_APP_WEBP;

export const MARQUEE_CATEGORIES = [
  'Cinematic Presets',
  'Dark Moody',
  'Portrait Skin-Tone Safe',
  'Travel & Landscape',
  'Wedding & Pre-Wedding',
  'Teal & Orange DNG',
  'Vintage 35mm Film',
  'Light & Airy Minimal',
  'Urban Street & Night',
  'Kodak Portra & Fuji Looks',
  'Food, Cafe & Flat Lay',
  'XMP Desktop Bundles',
];

export const SHOWCASE_PRESETS: ShowcasePreset[] = [
  {
    id: 'portrait-glow',
    tabLabel: 'Portrait Glow',
    presetName: 'Airy Peach Portrait',
    category: 'Portrait',
    tier: 'Free',
    format: 'DNG & XMP',
    image: '/images/presets/airy-peach-portrait-lightroom-preset-1200w.webp',
    imageAlt:
      'Airy Peach light and airy portrait Adobe Lightroom DNG & XMP preset before and after photo edit — PS Presets Store',
    beforeFilter: 'saturate(0.62) contrast(0.84) brightness(0.95) sepia(0.04)',
    afterFilter: 'saturate(1.16) contrast(1.08) brightness(1.04) sepia(0.08)',
    description:
      'Lifts shadow detail gently while balancing natural skin tones and warm cream backdrop bokeh.',
    adjustments: {
      exposure: '+0.40',
      contrast: '+14',
      highlights: '-28',
      vibrance: '+22',
      temp: '+9',
    },
  },
  {
    id: 'cinematic-travel',
    tabLabel: 'Cinematic Travel',
    presetName: 'Soft Mocha Cinema',
    category: 'Travel',
    tier: 'Pro',
    format: 'DNG & XMP',
    image: '/images/presets/soft-mocha-cinematic-travel-lightroom-preset-1200w.webp',
    imageAlt:
      'Soft Mocha cinematic travel landscape Adobe Lightroom DNG & XMP preset before and after photo edit — PS Presets Store',
    beforeFilter: 'saturate(0.55) contrast(0.82) brightness(0.94) hue-rotate(-6deg)',
    afterFilter: 'saturate(1.22) contrast(1.14) brightness(1.02)',
    description:
      'Deepens pine emerald shadows and amplifies golden horizon highlights for sweeping mountain landscape depth.',
    adjustments: {
      exposure: '+0.25',
      contrast: '+24',
      highlights: '-42',
      vibrance: '+30',
      temp: '+12',
    },
  },
  {
    id: 'moody-urban',
    tabLabel: 'Moody Urban',
    presetName: 'VSCO Film Blue Hour',
    category: 'Moody',
    tier: 'Pro',
    format: 'DNG & XMP',
    image: '/images/presets/vsco-film-vintage-35mm-urban-lightroom-preset-1200w.webp',
    imageAlt:
      'VSCO Film moody urban street Adobe Lightroom DNG & XMP preset before and after photo edit — PS Presets Store',
    beforeFilter: 'saturate(0.64) contrast(0.82) brightness(1.02)',
    afterFilter: 'saturate(1.18) contrast(1.18) brightness(0.98)',
    description:
      'Sculpts cobalt twilight skies against glowing amber storefront reflections without crushing street textures.',
    adjustments: {
      exposure: '-0.15',
      contrast: '+28',
      highlights: '-36',
      vibrance: '+18',
      temp: '-6',
    },
  },
];

export const PRESET_GRID_ITEMS: PresetGridItem[] = FALLBACK_PRESETS;

export const CREATOR_REVIEWS: CreatorReview[] = [
  {
    id: 'rev-1',
    name: 'Aarav Nair',
    role: 'Travel Photographer',
    location: 'Bengaluru',
    rating: 5,
    quote:
      'Used to spend 25 minutes color grading each mountain gallery on laptop. Importing the Alpine Cinema XMP pack cut my batch edit time down to under 4 minutes per set.',
    outcome: '6x faster Lightroom workflow',
    packUsed: 'Soft Mocha Cinema Pack',
  },
  {
    id: 'rev-2',
    name: 'Elena Morales',
    role: 'Instagram & Portrait Creator',
    location: 'Barcelona',
    rating: 5,
    quote:
      'Most free preset apps blow out skin highlights or force watermarks. PS Presets Store gives clean DNG files that keep skin tones natural right on Lightroom Mobile Android.',
    outcome: 'Consistent 45K+ feed aesthetic',
    packUsed: 'Airy Peach Portrait',
  },
  {
    id: 'rev-3',
    name: 'Marcus Lindqvist',
    role: 'Wedding & Editorial Shooter',
    location: 'Stockholm',
    rating: 5,
    quote:
      'Having both mobile DNG and desktop XMP inside the same collection means I can preview edits on Android on-site and finish full RAW deliveries in Lightroom Classic.',
    outcome: 'Unified mobile + desktop color',
    packUsed: 'Enchanted Forest Wedding',
  },
];

export const FAQ_ITEMS: FaqItem[] = SEO_FAQ_ITEMS;

export function getPresetShareUrl(
  presetOrPostId: string | { title: string; postId: string; category?: string }
): string {
  const path =
    typeof presetOrPostId === 'string'
      ? `/?post=${encodeURIComponent(presetOrPostId)}`
      : `/preset/${getPresetSlug(presetOrPostId)}`;
  if (typeof window === 'undefined') {
    return path;
  }
  return `${window.location.origin}${path}`;
}

export async function shareOrCopyPresetLink(preset: {
  title: string;
  postId: string;
  category?: string;
}): Promise<'shared' | 'copied'> {
  const url = getPresetShareUrl(preset);

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({
        title: `${preset.title} — PS Presets Store (ID: ${preset.postId})`,
        text: `Check out the ${preset.title} Lightroom DNG & XMP preset (Post ID: ${preset.postId})`,
        url,
      });
      return 'shared';
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        return 'shared';
      }
    }
  }

  try {
    await navigator.clipboard.writeText(url);
  } catch {
    // Clipboard blocked fallback ignored safely
  }
  return 'copied';
}

export interface PresetsApiResponse {
  source?: 'airtable' | 'catalog';
  configured?: boolean;
  error?: string;
  presets?: PresetGridItem[];
}

let inflightClientPresets: Promise<PresetsApiResponse> | null = null;

export function fetchPresetsOnce(): Promise<PresetsApiResponse> {
  if (inflightClientPresets) {
    return inflightClientPresets;
  }
  inflightClientPresets = fetch('/api/presets')
    .then((res) => res.json() as Promise<PresetsApiResponse>)
    .catch(() => {
      inflightClientPresets = null;
      return { source: 'catalog', presets: PRESET_GRID_ITEMS } as PresetsApiResponse;
    });
  return inflightClientPresets;
}
