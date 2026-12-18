import type { PresetRecord } from './airtablePresets.ts';

export const SITE_NAME = 'PS Presets Store';
export const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.pspresetstore.myapp';
export const LOGO_PATH = '/images/ps-presets-store-logo-192w.webp';
export const HERO_APP_WEBP =
  '/images/presets/ps-presets-store-android-app-lightroom-presets-600w.webp';
export const HERO_APP_FALLBACK =
  '/images/presets/ps-presets-store-android-app-lightroom-presets-600w.webp';
export const DEFAULT_OG_IMAGE =
  'https://res.cloudinary.com/ub-editroom/image/upload/q_auto,f_auto/v1795942832/ps%20Preset%20image/axo3lzegqmo7wrkelc1q.webp';

export const KEYWORD_CLUSTERS = {
  coreAndFormats: [
    'lightroom presets',
    'adobe lightroom presets',
    'free lightroom presets',
    'paid lightroom presets',
    'premium lightroom presets',
    'best lightroom presets',
    'mobile lightroom presets',
    'desktop lightroom presets',
    'lightroom mobile presets',
    'lightroom cc presets',
    'lightroom classic presets',
    'dng presets',
    'xmp presets',
    'lrtemplate presets',
    'dng files for lightroom',
    'xmp files for lightroom',
    'raw presets',
    'camera raw presets',
    'color grading presets',
    'one click presets',
    'instant download presets',
    'preset packs',
    'preset bundles',
    'lightroom LUTs',
    'photo filters',
    'color profiles',
  ],
  stylesAndTones: [
    'cinematic lightroom presets',
    'moody lightroom presets',
    'dark moody presets',
    'light and airy presets',
    'bright aesthetic presets',
    'teal and orange presets',
    'orange and teal lightroom presets',
    'vintage film presets',
    'retro presets',
    'analog film presets',
    'kodak portra style presets',
    'fuji film presets',
    '35mm film presets',
    'pastel presets',
    'warm presets',
    'golden hour presets',
    'sunset presets',
    'cool tone presets',
    'matte presets',
    'faded film presets',
    'black and white presets',
    'bw monochrome presets',
    'high contrast presets',
    'HDR look presets',
    'cyberpunk presets',
    'neon presets',
    'cream tone presets',
    'earthy tone presets',
    'cocoa presets',
    'caramel presets',
    'matcha presets',
    'editorial presets',
    'luxury presets',
    'clean minimal presets',
  ],
  subjectsAndNiches: [
    'portrait lightroom presets',
    'wedding lightroom presets',
    'pre wedding presets',
    'couple presets',
    'travel lightroom presets',
    'landscape presets',
    'nature presets',
    'mountain presets',
    'beach presets',
    'desert presets',
    'city street presets',
    'urban presets',
    'night photography presets',
    'architecture presets',
    'interior presets',
    'real estate presets',
    'food presets',
    'cafe presets',
    'coffee presets',
    'fashion presets',
    'streetwear presets',
    'fitness presets',
    'gym presets',
    'product photography presets',
    'ecommerce presets',
    'flat lay presets',
    'car photography presets',
    'automotive presets',
    'festival presets',
    'concert presets',
    'baby presets',
    'newborn presets',
  ],
  creatorsAndWorkflow: [
    'instagram presets',
    'reels cover presets',
    'tiktok photo presets',
    'pinterest aesthetic presets',
    'blogger presets',
    'influencer presets',
    'creator presets',
    'photographer presets',
    'wedding photographer presets',
    'before and after lightroom presets',
    'before and after photo edits',
    'raw vs edited presets',
    'how to install dng presets',
    'how to import xmp presets',
    'lightroom mobile dng tutorial',
    'lightroom desktop xmp tutorial',
    'skin tone safe presets',
    'natural skin tones presets',
  ],
  brandAndAndroid: [
    'PS Presets Store',
    'PS Presets Store app',
    'PS Presets Store download',
    'Android lightroom preset app',
    'Google Play Store lightroom presets',
    'APK alternative check',
    'free preset app for Android',
    'best preset app Play Store',
    'offline preset pack app',
    'DNG XMP preset library',
  ],
  longTailIntent: [
    'free dng lightroom presets download',
    'paid xmp lightroom presets bundle',
    'mobile and desktop lightroom presets pack',
    'cinematic teal and orange dng preset free',
    'moody portrait lightroom preset mobile',
    'wedding photo editing presets lightroom',
    'one tap lightroom color grading presets',
    'commercial license lightroom presets',
    'no subscription lightroom presets',
  ],
};

export const ALL_SEO_KEYWORDS: string[] = [
  ...KEYWORD_CLUSTERS.coreAndFormats,
  ...KEYWORD_CLUSTERS.stylesAndTones,
  ...KEYWORD_CLUSTERS.subjectsAndNiches,
  ...KEYWORD_CLUSTERS.creatorsAndWorkflow,
  ...KEYWORD_CLUSTERS.brandAndAndroid,
  ...KEYWORD_CLUSTERS.longTailIntent,
];

export interface SeoCategoryHub {
  slug: string;
  label: string;
  h1: string;
  title: string;
  description: string;
  matchTerms: string[];
  keywords: string[];
}

export const SEO_CATEGORIES: SeoCategoryHub[] = [
  {
    slug: 'cinematic-lightroom-presets',
    label: 'Cinematic',
    h1: 'Cinematic Lightroom Presets (DNG & XMP)',
    title: 'Cinematic Lightroom Presets DNG & XMP | PS Presets Store',
    description:
      'Download cinematic Lightroom presets, film LUTs, cocoa & caramel matte looks, and moody color profiles in DNG & XMP for Android mobile and desktop RAW edits.',
    matchTerms: ['cinematic', 'mocha', 'film', 'luts', 'matte', 'cocoa', 'caramel'],
    keywords: [
      'cinematic lightroom presets',
      'lightroom LUTs',
      'matte presets',
      'cocoa presets',
      'caramel presets',
      'color grading presets',
    ],
  },
  {
    slug: 'moody-dark-presets',
    label: 'Moody',
    h1: 'Moody & Dark Aesthetic Lightroom Presets',
    title: 'Moody & Dark Lightroom Presets DNG XMP | PS Presets Store',
    description:
      'Explore dark moody Lightroom presets with deep earthy shadows, forest tones, and dramatic contrast in free DNG & pro XMP formats for mobile & desktop.',
    matchTerms: ['moody', 'dark', 'forest', 'shadow', 'earthy', 'bw', 'monochrome'],
    keywords: [
      'moody lightroom presets',
      'dark moody presets',
      'earthy tone presets',
      'moody portrait lightroom preset mobile',
      'high contrast presets',
      'black and white presets',
    ],
  },
  {
    slug: 'portrait-skin-tone-presets',
    label: 'Portrait',
    h1: 'Portrait & Natural Skin Tone Lightroom Presets',
    title: 'Portrait Skin-Tone Lightroom Presets | PS Presets Store',
    description:
      'Flattering portrait Lightroom presets with natural skin tones, soft cream pastel warmth, golden hour highlights, and clean DNG & XMP editing for creators.',
    matchTerms: ['portrait', 'peach', 'airy', 'skin', 'baby', 'newborn', 'fashion'],
    keywords: [
      'portrait lightroom presets',
      'skin tone safe presets',
      'natural skin tones presets',
      'cream tone presets',
      'pastel presets',
      'baby presets',
    ],
  },
  {
    slug: 'teal-and-orange-presets',
    label: 'Teal & Orange',
    h1: 'Teal & Orange Cinematic Lightroom Presets',
    title: 'Teal & Orange Lightroom Presets Free DNG | PS Presets Store',
    description:
      'Get cinematic teal and orange Lightroom presets in free DNG & XMP files. Warm sunset skin glow with cool cyan shadows built for travel, beach & street photos.',
    matchTerms: ['teal', 'orange', 'terracotta', 'sunset', 'golden', 'neon', 'cyberpunk'],
    keywords: [
      'teal and orange presets',
      'orange and teal lightroom presets',
      'cinematic teal and orange dng preset free',
      'sunset presets',
      'cyberpunk presets',
      'neon presets',
    ],
  },
  {
    slug: 'wedding-couple-presets',
    label: 'Wedding',
    h1: 'Wedding & Pre-Wedding Lightroom Preset Packs',
    title: 'Wedding & Couple Lightroom Presets DNG XMP | PS Presets',
    description:
      'True-to-color wedding and pre-wedding Lightroom presets with airy skin-tone balance, editorial warmth, and commercial license DNG & XMP packs for photographers.',
    matchTerms: ['wedding', 'couple', 'forest', 'golden', 'editorial', 'luxury'],
    keywords: [
      'wedding lightroom presets',
      'pre wedding presets',
      'couple presets',
      'wedding photographer presets',
      'wedding photo editing presets lightroom',
      'editorial presets',
    ],
  },
  {
    slug: 'travel-landscape-presets',
    label: 'Travel',
    h1: 'Travel, Mountain & Beach Lightroom Presets',
    title: 'Travel & Landscape Lightroom Presets DNG | PS Presets Store',
    description:
      'Vibrant travel, mountain, desert, beach, and nature Lightroom presets in mobile DNG & desktop XMP. Edit outdoor RAW adventures in one tap on Android.',
    matchTerms: ['travel', 'landscape', 'mountain', 'beach', 'desert', 'nature', 'golden'],
    keywords: [
      'travel lightroom presets',
      'landscape presets',
      'nature presets',
      'mountain presets',
      'beach presets',
      'desert presets',
    ],
  },
  {
    slug: 'vintage-35mm-film-presets',
    label: 'Vintage Film',
    h1: 'Vintage 35mm, Kodak Portra & Fuji Film Presets',
    title: 'Vintage 35mm & Analog Film Lightroom Presets | PS Presets',
    description:
      'Authentic vintage 35mm analog film presets inspired by Kodak Portra and Fuji Film stocks with soft faded grain and retro warmth for Lightroom Mobile & Classic.',
    matchTerms: ['vintage', 'film', 'vsco', 'retro', 'portra', 'fuji', '35mm', 'faded'],
    keywords: [
      'vintage film presets',
      'retro presets',
      'analog film presets',
      'kodak portra style presets',
      'fuji film presets',
      '35mm film presets',
      'faded film presets',
    ],
  },
  {
    slug: 'minimal-light-airy-presets',
    label: 'Minimal',
    h1: 'Light & Airy Minimal Aesthetic Presets',
    title: 'Light & Airy Minimal Lightroom Presets | PS Presets Store',
    description:
      'Bright minimalist Lightroom presets featuring clean whites, matcha greens, architecture neutral tones, and Pinterest aesthetic flat lay profiles in DNG & XMP.',
    matchTerms: ['minimal', 'sage', 'airy', 'bright', 'architecture', 'interior', 'matcha'],
    keywords: [
      'light and airy presets',
      'bright aesthetic presets',
      'clean minimal presets',
      'matcha presets',
      'architecture presets',
      'interior presets',
      'pinterest aesthetic presets',
    ],
  },
  {
    slug: 'urban-street-night-presets',
    label: 'Urban & Night',
    h1: 'Urban Street, Night & Automotive Lightroom Presets',
    title: 'Urban Street & Night Lightroom Presets DNG | PS Presets',
    description:
      'Crisp city street, night photography, concert, streetwear, and automotive car presets built for HDR contrast and neon highlights in Lightroom Mobile & Desktop.',
    matchTerms: ['urban', 'street', 'night', 'city', 'car', 'automotive', 'concert', 'hdr'],
    keywords: [
      'city street presets',
      'urban presets',
      'night photography presets',
      'car photography presets',
      'automotive presets',
      'streetwear presets',
      'concert presets',
      'HDR look presets',
    ],
  },
  {
    slug: 'food-cafe-product-presets',
    label: 'Food & Creator',
    h1: 'Food, Cafe, Fitness & E-Commerce Product Presets',
    title: 'Food, Cafe & Product Lightroom Presets | PS Presets Store',
    description:
      'Clean photo filters for food bloggers, coffee shops, Instagram Reels covers, TikTok feeds, fitness creators, and e-commerce flat lay product photography.',
    matchTerms: ['food', 'cafe', 'coffee', 'product', 'ecommerce', 'fitness', 'instagram'],
    keywords: [
      'food presets',
      'cafe presets',
      'coffee presets',
      'product photography presets',
      'ecommerce presets',
      'flat lay presets',
      'instagram presets',
      'reels cover presets',
      'tiktok photo presets',
    ],
  },
];

export const SEARCH_AUTOCOMPLETE_SUGGESTIONS = [
  'teal and orange dng',
  'airy peach',
  'moody portrait',
  'wedding lightroom',
  'vintage 35mm film',
  'light and airy',
  'kodak portra',
  'cinematic travel',
  'natural skin tones',
  'urban street',
];

export interface ResponsiveImageSpec {
  fallback: string;
  webp800?: string;
  webp1200?: string;
  srcSet?: string;
  avifSrcSet?: string;
  width: number;
  height: number;
}

const LOCAL_IMAGE_VARIANTS: Record<string, ResponsiveImageSpec> = {
  '/images/presets/airy-peach-portrait-lightroom-preset-1200w.webp': {
    fallback: '/src/assets/images/preset_portrait_glow_1797575660813.jpg',
    webp800: '/images/presets/airy-peach-portrait-lightroom-preset-800w.webp',
    webp1200: '/images/presets/airy-peach-portrait-lightroom-preset-1200w.webp',
    srcSet:
      '/images/presets/airy-peach-portrait-lightroom-preset-480w.webp 480w, /images/presets/airy-peach-portrait-lightroom-preset-800w.webp 800w, /images/presets/airy-peach-portrait-lightroom-preset-1200w.webp 1200w',
    avifSrcSet:
      '/images/presets/airy-peach-portrait-lightroom-preset-480w.avif 480w, /images/presets/airy-peach-portrait-lightroom-preset-800w.avif 800w, /images/presets/airy-peach-portrait-lightroom-preset-1200w.avif 1200w',
    width: 1200,
    height: 896,
  },
  '/src/assets/images/preset_portrait_glow_1797575660813.jpg': {
    fallback: '/src/assets/images/preset_portrait_glow_1797575660813.jpg',
    webp800: '/images/presets/airy-peach-portrait-lightroom-preset-800w.webp',
    webp1200: '/images/presets/airy-peach-portrait-lightroom-preset-1200w.webp',
    srcSet:
      '/images/presets/airy-peach-portrait-lightroom-preset-480w.webp 480w, /images/presets/airy-peach-portrait-lightroom-preset-800w.webp 800w, /images/presets/airy-peach-portrait-lightroom-preset-1200w.webp 1200w',
    avifSrcSet:
      '/images/presets/airy-peach-portrait-lightroom-preset-480w.avif 480w, /images/presets/airy-peach-portrait-lightroom-preset-800w.avif 800w, /images/presets/airy-peach-portrait-lightroom-preset-1200w.avif 1200w',
    width: 1200,
    height: 896,
  },
  '/images/presets/enchanted-forest-moody-wedding-lightroom-preset-1200w.webp': {
    fallback: '/src/assets/images/preset_golden_wedding_1797575659990.jpg',
    webp800: '/images/presets/enchanted-forest-moody-wedding-lightroom-preset-800w.webp',
    webp1200: '/images/presets/enchanted-forest-moody-wedding-lightroom-preset-1200w.webp',
    srcSet:
      '/images/presets/enchanted-forest-moody-wedding-lightroom-preset-480w.webp 480w, /images/presets/enchanted-forest-moody-wedding-lightroom-preset-800w.webp 800w, /images/presets/enchanted-forest-moody-wedding-lightroom-preset-1200w.webp 1200w',
    avifSrcSet:
      '/images/presets/enchanted-forest-moody-wedding-lightroom-preset-480w.avif 480w, /images/presets/enchanted-forest-moody-wedding-lightroom-preset-800w.avif 800w, /images/presets/enchanted-forest-moody-wedding-lightroom-preset-1200w.avif 1200w',
    width: 800,
    height: 1072,
  },
  '/src/assets/images/preset_golden_wedding_1797575659990.jpg': {
    fallback: '/src/assets/images/preset_golden_wedding_1797575659990.jpg',
    webp800: '/images/presets/enchanted-forest-moody-wedding-lightroom-preset-800w.webp',
    webp1200: '/images/presets/enchanted-forest-moody-wedding-lightroom-preset-1200w.webp',
    srcSet:
      '/images/presets/enchanted-forest-moody-wedding-lightroom-preset-480w.webp 480w, /images/presets/enchanted-forest-moody-wedding-lightroom-preset-800w.webp 800w, /images/presets/enchanted-forest-moody-wedding-lightroom-preset-1200w.webp 1200w',
    avifSrcSet:
      '/images/presets/enchanted-forest-moody-wedding-lightroom-preset-480w.avif 480w, /images/presets/enchanted-forest-moody-wedding-lightroom-preset-800w.avif 800w, /images/presets/enchanted-forest-moody-wedding-lightroom-preset-1200w.avif 1200w',
    width: 800,
    height: 1072,
  },
  '/images/presets/urban-terracotta-teal-and-orange-lightroom-preset-1200w.webp': {
    fallback: '/src/assets/images/preset_teal_orange_coastal_1797575662929.jpg',
    webp800: '/images/presets/urban-terracotta-teal-and-orange-lightroom-preset-800w.webp',
    webp1200: '/images/presets/urban-terracotta-teal-and-orange-lightroom-preset-1200w.webp',
    srcSet:
      '/images/presets/urban-terracotta-teal-and-orange-lightroom-preset-480w.webp 480w, /images/presets/urban-terracotta-teal-and-orange-lightroom-preset-800w.webp 800w, /images/presets/urban-terracotta-teal-and-orange-lightroom-preset-1200w.webp 1200w',
    avifSrcSet:
      '/images/presets/urban-terracotta-teal-and-orange-lightroom-preset-480w.avif 480w, /images/presets/urban-terracotta-teal-and-orange-lightroom-preset-800w.avif 800w, /images/presets/urban-terracotta-teal-and-orange-lightroom-preset-1200w.avif 1200w',
    width: 1200,
    height: 896,
  },
  '/src/assets/images/preset_teal_orange_coastal_1797575662929.jpg': {
    fallback: '/src/assets/images/preset_teal_orange_coastal_1797575662929.jpg',
    webp800: '/images/presets/urban-terracotta-teal-and-orange-lightroom-preset-800w.webp',
    webp1200: '/images/presets/urban-terracotta-teal-and-orange-lightroom-preset-1200w.webp',
    srcSet:
      '/images/presets/urban-terracotta-teal-and-orange-lightroom-preset-480w.webp 480w, /images/presets/urban-terracotta-teal-and-orange-lightroom-preset-800w.webp 800w, /images/presets/urban-terracotta-teal-and-orange-lightroom-preset-1200w.webp 1200w',
    avifSrcSet:
      '/images/presets/urban-terracotta-teal-and-orange-lightroom-preset-480w.avif 480w, /images/presets/urban-terracotta-teal-and-orange-lightroom-preset-800w.avif 800w, /images/presets/urban-terracotta-teal-and-orange-lightroom-preset-1200w.avif 1200w',
    width: 1200,
    height: 896,
  },
  '/images/presets/sage-glow-light-and-airy-minimal-lightroom-preset-1200w.webp': {
    fallback: '/src/assets/images/preset_minimal_architecture_1797575662679.jpg',
    webp800: '/images/presets/sage-glow-light-and-airy-minimal-lightroom-preset-800w.webp',
    webp1200: '/images/presets/sage-glow-light-and-airy-minimal-lightroom-preset-1200w.webp',
    srcSet:
      '/images/presets/sage-glow-light-and-airy-minimal-lightroom-preset-480w.webp 480w, /images/presets/sage-glow-light-and-airy-minimal-lightroom-preset-800w.webp 800w, /images/presets/sage-glow-light-and-airy-minimal-lightroom-preset-1200w.webp 1200w',
    avifSrcSet:
      '/images/presets/sage-glow-light-and-airy-minimal-lightroom-preset-480w.avif 480w, /images/presets/sage-glow-light-and-airy-minimal-lightroom-preset-800w.avif 800w, /images/presets/sage-glow-light-and-airy-minimal-lightroom-preset-1200w.avif 1200w',
    width: 800,
    height: 1072,
  },
  '/src/assets/images/preset_minimal_architecture_1797575662679.jpg': {
    fallback: '/src/assets/images/preset_minimal_architecture_1797575662679.jpg',
    webp800: '/images/presets/sage-glow-light-and-airy-minimal-lightroom-preset-800w.webp',
    webp1200: '/images/presets/sage-glow-light-and-airy-minimal-lightroom-preset-1200w.webp',
    srcSet:
      '/images/presets/sage-glow-light-and-airy-minimal-lightroom-preset-480w.webp 480w, /images/presets/sage-glow-light-and-airy-minimal-lightroom-preset-800w.webp 800w, /images/presets/sage-glow-light-and-airy-minimal-lightroom-preset-1200w.webp 1200w',
    avifSrcSet:
      '/images/presets/sage-glow-light-and-airy-minimal-lightroom-preset-480w.avif 480w, /images/presets/sage-glow-light-and-airy-minimal-lightroom-preset-800w.avif 800w, /images/presets/sage-glow-light-and-airy-minimal-lightroom-preset-1200w.avif 1200w',
    width: 800,
    height: 1072,
  },
  '/images/presets/soft-mocha-cinematic-travel-lightroom-preset-1200w.webp': {
    fallback: '/src/assets/images/preset_cinematic_travel_1797575659439.jpg',
    webp800: '/images/presets/soft-mocha-cinematic-travel-lightroom-preset-800w.webp',
    webp1200: '/images/presets/soft-mocha-cinematic-travel-lightroom-preset-1200w.webp',
    srcSet:
      '/images/presets/soft-mocha-cinematic-travel-lightroom-preset-480w.webp 480w, /images/presets/soft-mocha-cinematic-travel-lightroom-preset-800w.webp 800w, /images/presets/soft-mocha-cinematic-travel-lightroom-preset-1200w.webp 1200w',
    avifSrcSet:
      '/images/presets/soft-mocha-cinematic-travel-lightroom-preset-480w.avif 480w, /images/presets/soft-mocha-cinematic-travel-lightroom-preset-800w.avif 800w, /images/presets/soft-mocha-cinematic-travel-lightroom-preset-1200w.avif 1200w',
    width: 1200,
    height: 896,
  },
  '/src/assets/images/preset_cinematic_travel_1797575659439.jpg': {
    fallback: '/src/assets/images/preset_cinematic_travel_1797575659439.jpg',
    webp800: '/images/presets/soft-mocha-cinematic-travel-lightroom-preset-800w.webp',
    webp1200: '/images/presets/soft-mocha-cinematic-travel-lightroom-preset-1200w.webp',
    srcSet:
      '/images/presets/soft-mocha-cinematic-travel-lightroom-preset-480w.webp 480w, /images/presets/soft-mocha-cinematic-travel-lightroom-preset-800w.webp 800w, /images/presets/soft-mocha-cinematic-travel-lightroom-preset-1200w.webp 1200w',
    avifSrcSet:
      '/images/presets/soft-mocha-cinematic-travel-lightroom-preset-480w.avif 480w, /images/presets/soft-mocha-cinematic-travel-lightroom-preset-800w.avif 800w, /images/presets/soft-mocha-cinematic-travel-lightroom-preset-1200w.avif 1200w',
    width: 1200,
    height: 896,
  },
  '/images/presets/vsco-film-vintage-35mm-urban-lightroom-preset-1200w.webp': {
    fallback: '/src/assets/images/preset_moody_urban_1797575660457.jpg',
    webp800: '/images/presets/vsco-film-vintage-35mm-urban-lightroom-preset-800w.webp',
    webp1200: '/images/presets/vsco-film-vintage-35mm-urban-lightroom-preset-1200w.webp',
    srcSet:
      '/images/presets/vsco-film-vintage-35mm-urban-lightroom-preset-480w.webp 480w, /images/presets/vsco-film-vintage-35mm-urban-lightroom-preset-800w.webp 800w, /images/presets/vsco-film-vintage-35mm-urban-lightroom-preset-1200w.webp 1200w',
    avifSrcSet:
      '/images/presets/vsco-film-vintage-35mm-urban-lightroom-preset-480w.avif 480w, /images/presets/vsco-film-vintage-35mm-urban-lightroom-preset-800w.avif 800w, /images/presets/vsco-film-vintage-35mm-urban-lightroom-preset-1200w.avif 1200w',
    width: 1200,
    height: 896,
  },
  '/src/assets/images/preset_moody_urban_1797575660457.jpg': {
    fallback: '/src/assets/images/preset_moody_urban_1797575660457.jpg',
    webp800: '/images/presets/vsco-film-vintage-35mm-urban-lightroom-preset-800w.webp',
    webp1200: '/images/presets/vsco-film-vintage-35mm-urban-lightroom-preset-1200w.webp',
    srcSet:
      '/images/presets/vsco-film-vintage-35mm-urban-lightroom-preset-480w.webp 480w, /images/presets/vsco-film-vintage-35mm-urban-lightroom-preset-800w.webp 800w, /images/presets/vsco-film-vintage-35mm-urban-lightroom-preset-1200w.webp 1200w',
    avifSrcSet:
      '/images/presets/vsco-film-vintage-35mm-urban-lightroom-preset-480w.avif 480w, /images/presets/vsco-film-vintage-35mm-urban-lightroom-preset-800w.avif 800w, /images/presets/vsco-film-vintage-35mm-urban-lightroom-preset-1200w.avif 1200w',
    width: 1200,
    height: 896,
  },
};

function buildCloudinaryUrl(url: string, width: number, format: 'auto' | 'avif' | 'webp' = 'auto'): string {
  return url.replace(
    /(\/image\/upload\/)(?:[^/]+\/)?/,
    `$1f_${format},q_auto:good,w_${width},c_limit/`
  );
}

export function getResponsiveImageVariants(url: string): ResponsiveImageSpec {
  const local = LOCAL_IMAGE_VARIANTS[url];
  if (local) return local;

  if (url.includes('res.cloudinary.com') && url.includes('/image/upload/')) {
    return {
      fallback: buildCloudinaryUrl(url, 800, 'auto'),
      webp800: buildCloudinaryUrl(url, 800, 'webp'),
      webp1200: buildCloudinaryUrl(url, 1200, 'webp'),
      avifSrcSet: [480, 800, 1200]
        .map((w) => `${buildCloudinaryUrl(url, w, 'avif')} ${w}w`)
        .join(', '),
      srcSet: [480, 800, 1200]
        .map((w) => `${buildCloudinaryUrl(url, w, 'webp')} ${w}w`)
        .join(', '),
      width: 1200,
      height: 800,
    };
  }

  return {
    fallback: url,
    width: 1200,
    height: 800,
  };
}

export function toKebabSlug(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72);
}

export function getPresetSlug(preset: {
  title: string;
  postId: string;
  category?: string;
}): string {
  const base = toKebabSlug(preset.title) || 'lightroom-preset';
  const cat = preset.category ? toKebabSlug(preset.category) : '';
  const idPart = toKebabSlug(preset.postId);
  const parts = [base];
  if (cat && !base.includes(cat)) {
    parts.push(cat);
  }
  if (!base.includes('preset')) {
    parts.push('dng-xmp-preset');
  }
  if (idPart && !base.endsWith(idPart)) {
    parts.push(idPart);
  }
  return parts.join('-');
}

export function findPresetBySlugOrPost(
  presets: PresetRecord[],
  slugOrPost: string
): PresetRecord | undefined {
  const clean = slugOrPost.trim().toLowerCase();
  if (!clean) return undefined;

  return presets.find((p) => {
    const generated = getPresetSlug(p).toLowerCase();
    const simpleTitle = toKebabSlug(p.title);
    return (
      generated === clean ||
      p.postId.toLowerCase() === clean ||
      p.id.toLowerCase() === clean ||
      simpleTitle === clean ||
      clean.endsWith(`-${p.postId.toLowerCase()}`)
    );
  });
}

export function buildPresetAltText(
  preset: { title: string; category?: string; formats?: string },
  mode: 'before' | 'after' | 'split' = 'after'
): string {
  const category = preset.category ? `${preset.category.toLowerCase()} ` : '';
  const formats = preset.formats || 'DNG & XMP';
  if (mode === 'before') {
    return `${preset.title} raw unedited before photo prior to ${category}Adobe Lightroom ${formats} preset — PS Presets Store`;
  }
  if (mode === 'split') {
    return `${preset.title} ${category}Adobe Lightroom ${formats} preset before and after photo edit — PS Presets Store`;
  }
  return `${preset.title} ${category}Adobe Lightroom ${formats} preset edited after photo — PS Presets Store`;
}

export function fitTitleLength(rawTitle: string): string {
  const clean = rawTitle.trim();
  if (clean.length <= 60) return clean;
  return `${clean.slice(0, 57).trimEnd()}...`;
}

export function fitDescriptionLength(rawDesc: string): string {
  const clean = rawDesc.replace(/\s+/g, ' ').trim();
  if (clean.length >= 145 && clean.length <= 160) return clean;
  if (clean.length > 160) {
    return `${clean.slice(0, 157).trimEnd()}...`;
  }
  const suffix = ' Download DNG & XMP Lightroom presets free on Google Play Store for Android.';
  return `${clean}${suffix}`.slice(0, 160).trimEnd();
}

export function toAbsoluteUrl(urlOrPath: string, origin: string): string {
  if (!urlOrPath) return origin;
  if (/^https?:\/\//i.test(urlOrPath)) return urlOrPath;
  const cleanOrigin = origin.replace(/\/+$/, '');
  const cleanPath = urlOrPath.startsWith('/') ? urlOrPath : `/${urlOrPath}`;
  return `${cleanOrigin}${cleanPath}`;
}

export type SeoRouteType =
  | 'home'
  | 'presets'
  | 'free-presets'
  | 'paid-presets'
  | 'category'
  | 'preset';

export interface ResolvedSeoPage {
  routeType: SeoRouteType;
  pathname: string;
  canonicalUrl: string;
  title: string;
  description: string;
  keywords: string[];
  ogType: 'website' | 'product';
  ogImage: string;
  ogImageAlt: string;
  matchedCategory: SeoCategoryHub | null;
  matchedPreset: PresetRecord | null;
  breadcrumbs: Array<{ name: string; item: string }>;
}

export function resolveRouteSeo(
  rawPathname: string,
  rawSearch: string,
  presets: PresetRecord[],
  origin: string
): ResolvedSeoPage {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const pathname = (rawPathname || '/').replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(rawSearch || '');
  const postParam = params.get('post')?.trim();

  // Check ?post=<id> deep-link canonicalization
  if (postParam) {
    const matched = findPresetBySlugOrPost(presets, postParam);
    if (matched) {
      const slug = getPresetSlug(matched);
      const canonicalPath = `/preset/${slug}`;
      return {
        routeType: 'preset',
        pathname: canonicalPath,
        canonicalUrl: `${cleanOrigin}${canonicalPath}`,
        title: fitTitleLength(`${matched.title} Lightroom Preset DNG & XMP | PS Presets`),
        description: fitDescriptionLength(
          `${matched.title} (${matched.category}) Adobe Lightroom preset for mobile DNG & desktop XMP. ${matched.description}`
        ),
        keywords: [
          `${matched.title.toLowerCase()} lightroom preset`,
          `${matched.category.toLowerCase()} lightroom presets`,
          'dng presets',
          'xmp presets',
          'before and after lightroom presets',
          'PS Presets Store',
        ],
        ogType: 'product',
        ogImage: toAbsoluteUrl(matched.afterImage, cleanOrigin),
        ogImageAlt: buildPresetAltText(matched, 'split'),
        matchedCategory: null,
        matchedPreset: matched,
        breadcrumbs: [
          { name: 'Home', item: `${cleanOrigin}/` },
          { name: 'Presets', item: `${cleanOrigin}/presets` },
          { name: matched.title, item: `${cleanOrigin}${canonicalPath}` },
        ],
      };
    }
  }

  if (pathname.startsWith('/preset/')) {
    const slug = pathname.slice('/preset/'.length);
    const matched = findPresetBySlugOrPost(presets, slug);
    if (matched) {
      const canonicalPath = `/preset/${getPresetSlug(matched)}`;
      return {
        routeType: 'preset',
        pathname: canonicalPath,
        canonicalUrl: `${cleanOrigin}${canonicalPath}`,
        title: fitTitleLength(`${matched.title} Lightroom Preset DNG & XMP | PS Presets`),
        description: fitDescriptionLength(
          `${matched.title} (${matched.category}) Adobe Lightroom preset for mobile DNG & desktop XMP. ${matched.description}`
        ),
        keywords: [
          `${matched.title.toLowerCase()} lightroom preset`,
          `${matched.category.toLowerCase()} lightroom presets`,
          'before and after lightroom presets',
          'dng files for lightroom',
          'xmp files for lightroom',
          'PS Presets Store',
        ],
        ogType: 'product',
        ogImage: toAbsoluteUrl(matched.afterImage, cleanOrigin),
        ogImageAlt: buildPresetAltText(matched, 'split'),
        matchedCategory: null,
        matchedPreset: matched,
        breadcrumbs: [
          { name: 'Home', item: `${cleanOrigin}/` },
          { name: 'Presets', item: `${cleanOrigin}/presets` },
          { name: matched.title, item: `${cleanOrigin}${canonicalPath}` },
        ],
      };
    }
  }

  if (pathname.startsWith('/categories/')) {
    const catSlug = pathname.slice('/categories/'.length);
    const cat =
      SEO_CATEGORIES.find((c) => c.slug === catSlug) ??
      SEO_CATEGORIES.find((c) => toKebabSlug(c.label) === catSlug) ??
      SEO_CATEGORIES[0];
    const canonicalPath = `/categories/${cat.slug}`;
    return {
      routeType: 'category',
      pathname: canonicalPath,
      canonicalUrl: `${cleanOrigin}${canonicalPath}`,
      title: fitTitleLength(cat.title),
      description: fitDescriptionLength(cat.description),
      keywords: [
        ...cat.keywords,
        ...KEYWORD_CLUSTERS.coreAndFormats.slice(0, 6),
        'PS Presets Store',
      ],
      ogType: 'website',
      ogImage: toAbsoluteUrl(DEFAULT_OG_IMAGE, cleanOrigin),
      ogImageAlt: `${cat.label} Adobe Lightroom DNG and XMP preset collection — PS Presets Store`,
      matchedCategory: cat,
      matchedPreset: null,
      breadcrumbs: [
        { name: 'Home', item: `${cleanOrigin}/` },
        { name: 'Presets', item: `${cleanOrigin}/presets` },
        { name: cat.label, item: `${cleanOrigin}${canonicalPath}` },
      ],
    };
  }

  if (pathname === '/free-presets') {
    return {
      routeType: 'free-presets',
      pathname: '/free-presets',
      canonicalUrl: `${cleanOrigin}/free-presets`,
      title: 'Free DNG Lightroom Presets Download | PS Presets Store',
      description:
        'Download free watermark-free DNG Lightroom mobile presets with one-tap color grading, natural skin tones, and zero Creative Cloud subscription required.',
      keywords: [
        'free lightroom presets',
        'free dng lightroom presets download',
        'no subscription lightroom presets',
        'free preset app for Android',
        'one tap lightroom color grading presets',
        'skin tone safe presets',
      ],
      ogType: 'website',
      ogImage: toAbsoluteUrl(DEFAULT_OG_IMAGE, cleanOrigin),
      ogImageAlt: 'Free DNG Lightroom Mobile presets before and after edit — PS Presets Store',
      matchedCategory: null,
      matchedPreset: null,
      breadcrumbs: [
        { name: 'Home', item: `${cleanOrigin}/` },
        { name: 'Free Presets', item: `${cleanOrigin}/free-presets` },
      ],
    };
  }

  if (pathname === '/paid-presets') {
    return {
      routeType: 'paid-presets',
      pathname: '/paid-presets',
      canonicalUrl: `${cleanOrigin}/paid-presets`,
      title: 'Paid XMP & DNG Lightroom Preset Bundles | PS Presets',
      description:
        'Unlock pro XMP and DNG Adobe Lightroom preset packs with commercial license, Kodak Portra & Fuji film looks, wedding color grading, and Camera Raw LUTs.',
      keywords: [
        'paid lightroom presets',
        'premium lightroom presets',
        'paid xmp lightroom presets bundle',
        'commercial license lightroom presets',
        'preset bundles',
        'lightroom classic presets',
      ],
      ogType: 'website',
      ogImage: toAbsoluteUrl(DEFAULT_OG_IMAGE, cleanOrigin),
      ogImageAlt: 'Paid XMP and DNG Adobe Lightroom preset bundles — PS Presets Store',
      matchedCategory: null,
      matchedPreset: null,
      breadcrumbs: [
        { name: 'Home', item: `${cleanOrigin}/` },
        { name: 'Paid Presets', item: `${cleanOrigin}/paid-presets` },
      ],
    };
  }

  if (pathname === '/presets') {
    return {
      routeType: 'presets',
      pathname: '/presets',
      canonicalUrl: `${cleanOrigin}/presets`,
      title: 'Browse All Lightroom Presets (DNG & XMP) | PS Presets',
      description:
        'Explore free and paid Adobe Lightroom presets for mobile, CC, and Classic. Compare before and after raw edits with instant DNG and XMP preset pack downloads.',
      keywords: [
        ...KEYWORD_CLUSTERS.coreAndFormats.slice(0, 12),
        ...KEYWORD_CLUSTERS.stylesAndTones.slice(0, 10),
        'PS Presets Store',
      ],
      ogType: 'website',
      ogImage: toAbsoluteUrl(DEFAULT_OG_IMAGE, cleanOrigin),
      ogImageAlt: 'Browse All Adobe Lightroom DNG and XMP Presets — PS Presets Store',
      matchedCategory: null,
      matchedPreset: null,
      breadcrumbs: [
        { name: 'Home', item: `${cleanOrigin}/` },
        { name: 'Browse All Presets', item: `${cleanOrigin}/presets` },
      ],
    };
  }

  // Default Home route (/)
  return {
    routeType: 'home',
    pathname: '/',
    canonicalUrl: `${cleanOrigin}/`,
    title: 'PS Presets Store — Free & Paid Lightroom Presets DNG XMP',
    description:
      'Download Free & Paid Adobe Lightroom Presets in DNG & XMP formats for mobile & desktop. One-tap color grading exclusively on Google Play Store for Android.',
    keywords: ALL_SEO_KEYWORDS.slice(0, 48),
    ogType: 'website',
    ogImage: toAbsoluteUrl(DEFAULT_OG_IMAGE, cleanOrigin),
    ogImageAlt:
      'PS Presets Store Android app showcasing free and paid Adobe Lightroom DNG and XMP presets',
    matchedCategory: null,
    matchedPreset: null,
    breadcrumbs: [{ name: 'Home', item: `${cleanOrigin}/` }],
  };
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export const SEO_FAQ_ITEMS: FaqEntry[] = [
  {
    id: 'faq-1',
    question: 'Do I need a paid Adobe Creative Cloud subscription for free Lightroom presets?',
    answer:
      'No. All free DNG Lightroom presets work inside the free Adobe Lightroom Mobile app on Android with no subscription required. Paid XMP preset bundles also support Lightroom Classic, Lightroom CC, and Adobe Camera Raw on desktop.',
  },
  {
    id: 'faq-2',
    question: 'How to install DNG presets on Lightroom Mobile Android?',
    answer:
      'Download any DNG preset inside the PS Presets Store Android app, open the saved DNG image in Adobe Lightroom Mobile, tap the three-dot menu to choose Copy Settings, then Paste Settings onto your photo for instant one-tap color grading.',
  },
  {
    id: 'faq-3',
    question: 'How to import XMP presets into Lightroom Desktop, Classic, and Camera Raw?',
    answer:
      'Extract your XMP preset bundle on Windows or macOS, open Adobe Lightroom Classic or Lightroom CC, click File -> Import Profiles & Presets, select the XMP files for Lightroom, and batch-apply raw presets across full galleries.',
  },
  {
    id: 'faq-4',
    question: 'What is the difference between DNG, XMP, and lrtemplate preset files?',
    answer:
      'DNG files are universal Digital Negative raw presets ideal for free Lightroom Mobile on Android. XMP presets are modern Adobe Camera Raw color profiles used in Lightroom CC and Classic, replacing legacy lrtemplate files with faster color LUTs.',
  },
  {
    id: 'faq-5',
    question: 'Why download PS Presets Store on Google Play instead of an APK file?',
    answer:
      'PS Presets Store is verified on the official Google Play Store exclusively for Android—giving you safe offline preset packs, weekly curated drops, and direct file imports without risky third-party APK alternatives.',
  },
  {
    id: 'faq-6',
    question: 'Are these skin-tone safe Lightroom presets licensed for commercial client work?',
    answer:
      'Yes. Every portrait, wedding, travel, and cinematic color profile is non-destructive so skin tones stay natural and customizable, and both free DNG and commercial license paid preset packs cover client and creator projects.',
  },
];

export function buildJsonLdGraph(
  seo: ResolvedSeoPage,
  presets: PresetRecord[],
  faqs: FaqEntry[],
  origin: string
): Record<string, unknown> {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const logoAbs = toAbsoluteUrl(LOGO_PATH, cleanOrigin);

  const presetImages = presets.slice(0, 12).flatMap((preset) => {
    const slug = getPresetSlug(preset);
    const pageUrl = `${cleanOrigin}/preset/${slug}`;
    return [
      {
        '@type': 'ImageObject',
        url: toAbsoluteUrl(preset.afterImage, cleanOrigin),
        contentUrl: toAbsoluteUrl(preset.afterImage, cleanOrigin),
        caption: buildPresetAltText(preset, 'after'),
        name: `${preset.title} After Lightroom Preset`,
        representativeOfPage: seo.matchedPreset?.id === preset.id,
        acquireLicensePage: pageUrl,
      },
      ...(preset.beforeImage !== preset.afterImage
        ? [
            {
              '@type': 'ImageObject',
              url: toAbsoluteUrl(preset.beforeImage, cleanOrigin),
              contentUrl: toAbsoluteUrl(preset.beforeImage, cleanOrigin),
              caption: buildPresetAltText(preset, 'before'),
              name: `${preset.title} Before Raw Photo`,
              acquireLicensePage: pageUrl,
            },
          ]
        : []),
    ];
  });

  const graph: Array<Record<string, unknown>> = [
    {
      '@type': 'Organization',
      '@id': `${cleanOrigin}/#organization`,
      name: SITE_NAME,
      url: `${cleanOrigin}/`,
      logo: {
        '@type': 'ImageObject',
        url: logoAbs,
        width: 480,
        height: 480,
      },
      sameAs: [PLAY_STORE_URL],
    },
    {
      '@type': 'WebSite',
      '@id': `${cleanOrigin}/#website`,
      url: `${cleanOrigin}/`,
      name: SITE_NAME,
      description:
        'Free & Paid Adobe Lightroom Presets (DNG & XMP) library for Android Lightroom Mobile and Desktop Lightroom Classic.',
      publisher: { '@id': `${cleanOrigin}/#organization` },
      keywords: ALL_SEO_KEYWORDS.join(', '),
      potentialAction: {
        '@type': 'SearchAction',
        target: `${cleanOrigin}/presets?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@type': 'MobileApplication',
      '@id': `${cleanOrigin}/#android-app`,
      name: SITE_NAME,
      operatingSystem: 'ANDROID',
      applicationCategory: 'PhotographyApplication',
      softwareRequirements: 'Android 8.0 and up',
      downloadUrl: PLAY_STORE_URL,
      installUrl: PLAY_STORE_URL,
      url: PLAY_STORE_URL,
      image: logoAbs,
      screenshot: toAbsoluteUrl(HERO_APP_WEBP, cleanOrigin),
      keywords: [
        ...KEYWORD_CLUSTERS.brandAndAndroid,
        ...KEYWORD_CLUSTERS.coreAndFormats.slice(0, 12),
      ].join(', '),
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.8',
        ratingCount: '1420',
        bestRating: '5',
        worstRating: '1',
      },
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: seo.breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: crumb.item,
      })),
    },
  ];

  if (seo.matchedPreset) {
    const preset = seo.matchedPreset;
    const isFree = preset.tier === 'Free';
    graph.push({
      '@type': 'Product',
      name: `${preset.title} — Adobe Lightroom Preset (${preset.formats})`,
      description: preset.description,
      sku: preset.postId,
      mpn: preset.postId,
      category: `Adobe Lightroom Presets > ${preset.category}`,
      brand: { '@type': 'Brand', name: SITE_NAME },
      keywords: [
        `${preset.title.toLowerCase()} lightroom preset`,
        `${preset.category.toLowerCase()} presets`,
        'dng presets',
        'xmp presets',
        'before and after lightroom presets',
      ].join(', '),
      image: [
        toAbsoluteUrl(preset.afterImage, cleanOrigin),
        toAbsoluteUrl(preset.beforeImage, cleanOrigin),
      ],
      offers: {
        '@type': 'Offer',
        url: seo.canonicalUrl,
        priceCurrency: 'USD',
        price: isFree ? '0' : '4.99',
        availability: 'https://schema.org/InStock',
      },
    });
  } else {
    graph.push({
      '@type': 'ItemList',
      name: seo.title,
      description: seo.description,
      numberOfItems: presets.length,
      itemListElement: presets.slice(0, 12).map((preset, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Product',
          name: `${preset.title} Lightroom Preset (${preset.formats})`,
          description: preset.description,
          sku: preset.postId,
          url: `${cleanOrigin}/preset/${getPresetSlug(preset)}`,
          image: toAbsoluteUrl(preset.afterImage, cleanOrigin),
          offers: {
            '@type': 'Offer',
            price: preset.tier === 'Free' ? '0' : '4.99',
            priceCurrency: 'USD',
            availability: 'https://schema.org/InStock',
          },
        },
      })),
    });
  }

  if (presetImages.length > 0) {
    graph.push({
      '@type': 'ImageGallery',
      name: 'Adobe Lightroom Presets Before and After Gallery — PS Presets Store',
      image: presetImages,
    });
  }

  if (faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function buildSitemapXml(presets: PresetRecord[], origin: string): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const today = new Date().toISOString().split('T')[0];

  const staticUrls = [
    { loc: `${cleanOrigin}/`, priority: '1.0', changefreq: 'daily' },
    { loc: `${cleanOrigin}/presets`, priority: '0.95', changefreq: 'daily' },
    { loc: `${cleanOrigin}/free-presets`, priority: '0.9', changefreq: 'daily' },
    { loc: `${cleanOrigin}/paid-presets`, priority: '0.85', changefreq: 'weekly' },
    ...SEO_CATEGORIES.map((cat) => ({
      loc: `${cleanOrigin}/categories/${cat.slug}`,
      priority: '0.85',
      changefreq: 'weekly',
    })),
  ];

  const presetUrls = presets.map((preset) => ({
    loc: `${cleanOrigin}/preset/${getPresetSlug(preset)}`,
    priority: '0.8',
    changefreq: 'weekly',
  }));

  const entries = [...staticUrls, ...presetUrls]
    .map(
      (item) => `  <url>
    <loc>${escapeXml(item.loc)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

export function buildImageSitemapXml(presets: PresetRecord[], origin: string): string {
  const cleanOrigin = origin.replace(/\/+$/, '');

  const homeImages = [
    {
      loc: toAbsoluteUrl(HERO_APP_WEBP, cleanOrigin),
      title: 'PS Presets Store Android App — Free & Paid Adobe Lightroom Presets',
      caption:
        'Samsung Galaxy S24 Ultra preview of PS Presets Store on Google Play Store featuring DNG and XMP Lightroom presets',
    },
    {
      loc: toAbsoluteUrl(LOGO_PATH, cleanOrigin),
      title: 'PS Presets Store App Logo',
      caption: 'Official PS Presets Store Google Play Android application icon',
    },
  ];

  const homeBlock = `  <url>
    <loc>${escapeXml(`${cleanOrigin}/`)}</loc>
${homeImages
  .map(
    (img) => `    <image:image>
      <image:loc>${escapeXml(img.loc)}</image:loc>
      <image:title>${escapeXml(img.title)}</image:title>
      <image:caption>${escapeXml(img.caption)}</image:caption>
    </image:image>`
  )
  .join('\n')}
  </url>`;

  const presetBlocks = presets
    .map((preset) => {
      const pageUrl = `${cleanOrigin}/preset/${getPresetSlug(preset)}`;
      const afterLoc = toAbsoluteUrl(preset.afterImage, cleanOrigin);
      const beforeLoc = toAbsoluteUrl(preset.beforeImage, cleanOrigin);
      const images = [
        {
          loc: afterLoc,
          title: `${preset.title} — ${preset.category} Lightroom Preset (${preset.formats})`,
          caption: buildPresetAltText(preset, 'after'),
        },
        ...(beforeLoc !== afterLoc
          ? [
              {
                loc: beforeLoc,
                title: `${preset.title} Before Raw Photo — PS Presets Store`,
                caption: buildPresetAltText(preset, 'before'),
              },
            ]
          : []),
      ];

      return `  <url>
    <loc>${escapeXml(pageUrl)}</loc>
${images
  .map(
    (img) => `    <image:image>
      <image:loc>${escapeXml(img.loc)}</image:loc>
      <image:title>${escapeXml(img.title)}</image:title>
      <image:caption>${escapeXml(img.caption)}</image:caption>
    </image:image>`
  )
  .join('\n')}
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${homeBlock}
${presetBlocks}
</urlset>
`;
}

export function buildRobotsTxt(origin: string): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  return `User-agent: *
Allow: /
Disallow: /api/

User-agent: Googlebot
Allow: /

User-agent: Googlebot-Image
Allow: /

Sitemap: ${cleanOrigin}/sitemap.xml
Sitemap: ${cleanOrigin}/image-sitemap.xml
`;
}
