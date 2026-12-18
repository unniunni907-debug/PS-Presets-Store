export type SeasonalEffectTheme =
  | 'christmas-snow'
  | 'new-year-sparkles'
  | 'onam-pookkalam'
  | 'holi-powder'
  | 'diwali-sparkles'
  | 'bahrain-national-day'
  | 'india-independence-day';

export interface SeasonalCampaignDefinition {
  id: string;
  name: string;
  label: string;
  theme: SeasonalEffectTheme;
  /** Higher priority wins when campaign windows overlap */
  priority: number;
  /** Null/empty = global (all visitors). Otherwise strict ISO 3166-1 alpha-2 country list */
  countries: string[] | null;
  /** Number of days before event date when campaign automatically starts (default: 30) */
  daysBefore: number;
  /** Days after event date included before auto-hiding (0 = inclusive of event day, hides next day) */
  daysAfter: number;
  /** Fixed annual Gregorian event date */
  fixedDate?: { month: number; day: number };
  /** Variable / lunar festival calendar keyed by year (YYYY-MM-DD) */
  yearlyDates?: Record<number, string>;
}

/**
 * Editable Seasonal Calendar Config
 * Update lunar dates (Onam, Holi, Diwali) each year here without changing effect code.
 */
export const SEASONAL_CAMPAIGNS: SeasonalCampaignDefinition[] = [
  {
    id: 'bahrain-national-day',
    name: 'Bahrain National Day',
    label: 'Bahrain National Day',
    theme: 'bahrain-national-day',
    priority: 100,
    countries: ['BH'],
    daysBefore: 30,
    daysAfter: 0, // Active Nov 16 – Dec 16 inclusive; auto-hides Dec 17+
    fixedDate: { month: 12, day: 16 },
  },
  {
    id: 'india-independence-day',
    name: 'India Independence Day',
    label: 'Independence Day',
    theme: 'india-independence-day',
    priority: 100,
    countries: ['IN'],
    daysBefore: 30,
    daysAfter: 0, // Active Jul 16 – Aug 15 inclusive; auto-hides Aug 16+
    fixedDate: { month: 8, day: 15 },
  },
  {
    id: 'christmas',
    name: 'Christmas',
    label: 'Winter Snow',
    theme: 'christmas-snow',
    priority: 60,
    countries: null,
    daysBefore: 30,
    daysAfter: 0, // Active Nov 25 – Dec 25 inclusive; auto-hides Dec 26+
    fixedDate: { month: 12, day: 25 },
  },
  {
    id: 'new-year',
    name: 'New Year',
    label: 'New Year Sparkles',
    theme: 'new-year-sparkles',
    priority: 55,
    countries: null,
    daysBefore: 30,
    daysAfter: 0, // Active Dec 2/3 – Jan 1 inclusive; auto-hides Jan 2+
    fixedDate: { month: 1, day: 1 },
  },
  {
    id: 'diwali',
    name: 'Diwali',
    label: 'Diwali Lights',
    theme: 'diwali-sparkles',
    priority: 50,
    countries: null,
    daysBefore: 30,
    daysAfter: 0,
    yearlyDates: {
      2025: '2025-10-20',
      2026: '2026-11-08',
      2027: '2027-10-29',
      2028: '2028-10-17',
      2029: '2029-11-05',
      2030: '2030-10-26',
    },
  },
  {
    id: 'holi',
    name: 'Holi',
    label: 'Holi Colors',
    theme: 'holi-powder',
    priority: 45,
    countries: null,
    daysBefore: 30,
    daysAfter: 0,
    yearlyDates: {
      2025: '2025-03-14',
      2026: '2026-03-04',
      2027: '2027-03-22',
      2028: '2028-03-11',
      2029: '2029-03-01',
      2030: '2030-03-20',
    },
  },
  {
    id: 'onam',
    name: 'Onam',
    label: 'Onam Blooms',
    theme: 'onam-pookkalam',
    priority: 40,
    countries: null,
    daysBefore: 30,
    daysAfter: 0,
    yearlyDates: {
      2025: '2025-09-05',
      2026: '2026-08-26',
      2027: '2027-09-12',
      2028: '2028-09-01',
      2029: '2029-08-21',
      2030: '2030-09-09',
    },
  },
];

const MS_PER_DAY = 86_400_000;

/**
 * Parse a YYYY-MM-DD key to UTC midnight milliseconds for deterministic day arithmetic.
 */
function dateKeyToUtcMs(dateKey: string): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateKey.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const utc = Date.UTC(year, month - 1, day);
  const check = new Date(utc);
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day
  ) {
    return null;
  }
  return utc;
}

export function getLocalDateKey(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatUtcDateKey(utcMs: number): string {
  return new Date(utcMs).toISOString().slice(0, 10);
}

function resolveCampaignEventKeys(
  campaign: SeasonalCampaignDefinition,
  referenceYear: number
): number[] {
  const years = [referenceYear - 1, referenceYear, referenceYear + 1];
  const keys: number[] = [];

  for (const year of years) {
    if (campaign.fixedDate) {
      keys.push(Date.UTC(year, campaign.fixedDate.month - 1, campaign.fixedDate.day));
    } else if (campaign.yearlyDates && campaign.yearlyDates[year]) {
      const parsed = dateKeyToUtcMs(campaign.yearlyDates[year]);
      if (parsed !== null) keys.push(parsed);
    }
  }

  return keys;
}

export interface ActiveSeasonalCampaign {
  campaign: SeasonalCampaignDefinition;
  eventDateKey: string;
  startDateKey: string;
  endDateKey: string;
  isPreviewOverride: boolean;
}

export function isPreviewOverrideAllowed(hostname?: string, isDevEnv?: boolean): boolean {
  if (isDevEnv) return true;
  if (!hostname) return false;
  const lower = hostname.toLowerCase();
  return (
    lower === 'localhost' ||
    lower === '127.0.0.1' ||
    lower.endsWith('.run.app') ||
    lower.includes('deploy-preview')
  );
}

export function resolveCountryFromBrowser(geoWindowCountry?: string | null): string {
  if (geoWindowCountry && /^[A-Z]{2}$/.test(geoWindowCountry.trim().toUpperCase())) {
    return geoWindowCountry.trim().toUpperCase();
  }

  if (typeof document !== 'undefined') {
    const cookieMatch = document.cookie.match(/(?:^|;\s*)ps_country=([A-Za-z]{2})/);
    if (cookieMatch) {
      return cookieMatch[1].toUpperCase();
    }
  }

  // Fallback by visitor IANA timezone when geo cookie/header is absent (e.g. local dev)
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz === 'Asia/Bahrain') return 'BH';
    if (tz === 'Asia/Kolkata' || tz === 'Asia/Calcutta') return 'IN';
  } catch {
    // Ignore Intl errors
  }

  return 'GLOBAL';
}

export function resolveActiveSeasonalCampaign(options?: {
  dateKey?: string;
  countryCode?: string;
  isPreviewOverride?: boolean;
}): ActiveSeasonalCampaign | null {
  const effectiveDateKey = options?.dateKey || getLocalDateKey();
  const targetMs = dateKeyToUtcMs(effectiveDateKey);
  if (targetMs === null) return null;

  const targetYear = new Date(targetMs).getUTCFullYear();
  const visitorCountry = (options?.countryCode || 'GLOBAL').trim().toUpperCase();

  const eligible: ActiveSeasonalCampaign[] = [];

  for (const campaign of SEASONAL_CAMPAIGNS) {
    // Country check: strict geo-fencing when countries array is specified
    if (campaign.countries && campaign.countries.length > 0) {
      const normalizedAllowed = campaign.countries.map((c) => c.toUpperCase());
      if (!normalizedAllowed.includes(visitorCountry)) {
        continue;
      }
    }

    const eventTimestamps = resolveCampaignEventKeys(campaign, targetYear);
    for (const eventMs of eventTimestamps) {
      const startMs = eventMs - campaign.daysBefore * MS_PER_DAY;
      const endMs = eventMs + campaign.daysAfter * MS_PER_DAY;
      if (targetMs >= startMs && targetMs <= endMs) {
        eligible.push({
          campaign,
          eventDateKey: formatUtcDateKey(eventMs),
          startDateKey: formatUtcDateKey(startMs),
          endDateKey: formatUtcDateKey(endMs),
          isPreviewOverride: Boolean(options?.isPreviewOverride),
        });
        break;
      }
    }
  }

  if (eligible.length === 0) return null;

  eligible.sort((a, b) => b.campaign.priority - a.campaign.priority);
  return eligible[0];
}
