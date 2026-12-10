import { SUBSCRIPTION_TIER_RANK } from '../data/businesses';
import { MAHARASHTRA_DISTRICTS, getDistrictLabel } from '../data/maharashtraRegions';
import type { BusinessListing, Destination, DistrictId, Language, LocalizedText } from '../types/content';

export interface DestinationLocationContext {
  districtId?: DistrictId;
  talukaSlug?: string;
  talukaLabel?: LocalizedText;
  destinationSlug?: string;
}

export interface DestinationBusinessFilterContext {
  active: boolean;
  districtId?: DistrictId;
  talukaSlug?: string;
  destinationSlug?: string;
}

export interface PrioritizedBusinessResult {
  localItems: BusinessListing[];
  nearbyItems: BusinessListing[];
  talukaMatchIds: Set<string>;
  talukaMatchCount: number;
  districtMatchCount: number;
}

interface TalukaInfo {
  label: LocalizedText;
  aliases: string[];
}

const TALUKA_DIRECTORY: Record<string, TalukaInfo> = {
  sinnar: {
    label: { mr: 'सिन्नर', hi: 'सिन्नर', en: 'Sinnar' },
    aliases: ['sinnar', 'gondeshwar', 'सिन्नर', 'गोंदेश्वर'],
  },
  trimbakeshwar: {
    label: { mr: 'त्र्यंबकेश्वर', hi: 'त्र्यंबकेश्वर', en: 'Trimbakeshwar' },
    aliases: ['trimbakeshwar', 'trimbak', 'brahmagiri', 'anjaneri', 'त्र्यंबकेश्वर', 'त्र्यंबक', 'अंजनेरी', 'ब्रह्मगिरी'],
  },
  igatpuri: {
    label: { mr: 'इगतपुरी', hi: 'इगतपुरी', en: 'Igatpuri' },
    aliases: ['igatpuri', 'kasara', 'dhammagiri', 'ghoti', 'इगतपुरी', 'कसारा', 'घोटी'],
  },
  niphad: {
    label: { mr: 'निफाड', hi: 'निफाड', en: 'Niphad' },
    aliases: ['niphad', 'nandur', 'madhmeshwar', 'निफाड', 'नांदूर', 'मधमेश्वर'],
  },
  nashik: {
    label: { mr: 'नाशिक', hi: 'नाशिक', en: 'Nashik' },
    aliases: [
      'panchavati',
      'gangapur',
      'nashik city',
      'nashik road',
      'pandavleni',
      'ramkund',
      'kalaram',
      'someshwar',
      'muktidham',
      'godavari',
      'tapovan',
      'sula',
      'govardhan',
      'mhasrul',
      'pathardi',
      'पंचवटी',
      'गंगापूर',
      'पांडवलेणी',
      'रामकुंड',
      'सोमेश्वर',
      'मुक्तिधाम',
      'तपोवन',
      'सुला',
      'म्हसरूळ',
    ],
  },
  mahad: {
    label: { mr: 'महाड', hi: 'महाड', en: 'Mahad' },
    aliases: ['mahad', 'raigad', 'pachad', 'महाड', 'रायगड', 'रायगढ़', 'पाचाड'],
  },
  malvan: {
    label: { mr: 'मालवण', hi: 'मालवण', en: 'Malvan' },
    aliases: ['malvan', 'tarkarli', 'devbag', 'sindhudurg', 'मालवण', 'तार्कर्ली', 'देवबाग', 'सिंधुदुर्ग'],
  },
};

const DESTINATION_LOCATION_MAP: Record<string, { districtId: DistrictId; talukaSlug: string }> = {
  'panchavati-nashik': { districtId: 'nashik', talukaSlug: 'nashik' },
  'ramkund-nashik': { districtId: 'nashik', talukaSlug: 'nashik' },
  'kalaram-mandir-nashik': { districtId: 'nashik', talukaSlug: 'nashik' },
  'sita-gufa-nashik': { districtId: 'nashik', talukaSlug: 'nashik' },
  'kapaleshwar-temple-nashik': { districtId: 'nashik', talukaSlug: 'nashik' },
  'naroshankar-temple-nashik': { districtId: 'nashik', talukaSlug: 'nashik' },
  'sundarnarayan-temple-nashik': { districtId: 'nashik', talukaSlug: 'nashik' },
  'godavari-ghats-nashik': { districtId: 'nashik', talukaSlug: 'nashik' },
  'tapovan-shri-ram-srushti-nashik': { districtId: 'nashik', talukaSlug: 'nashik' },
  'pandavleni-caves-nashik': { districtId: 'nashik', talukaSlug: 'nashik' },
  'chambhar-leni-jain-caves-nashik': { districtId: 'nashik', talukaSlug: 'nashik' },
  'muktidham-temple-nashik': { districtId: 'nashik', talukaSlug: 'nashik' },
  'someshwar-temple-nashik': { districtId: 'nashik', talukaSlug: 'nashik' },
  'dudhsagar-waterfall-nashik': { districtId: 'nashik', talukaSlug: 'nashik' },
  'someshwar-area-nashik': { districtId: 'nashik', talukaSlug: 'nashik' },
  'gangapur-dam-nashik': { districtId: 'nashik', talukaSlug: 'nashik' },
  'butterfly-garden-nashik': { districtId: 'nashik', talukaSlug: 'nashik' },
  'sula-vineyards-nashik': { districtId: 'nashik', talukaSlug: 'nashik' },
  'trimbakeshwar-jyotirlinga': { districtId: 'nashik', talukaSlug: 'trimbakeshwar' },
  'anjaneri-hills-nashik': { districtId: 'nashik', talukaSlug: 'trimbakeshwar' },
  'gondeshwar-temple-sinnar': { districtId: 'nashik', talukaSlug: 'sinnar' },
  'nandur-madhmeshwar-bird-sanctuary': { districtId: 'nashik', talukaSlug: 'niphad' },
  'dadasaheb-phalke-smarak': { districtId: 'nashik', talukaSlug: 'nashik' },
  'myanmar-gate-igatpuri': { districtId: 'nashik', talukaSlug: 'igatpuri' },
  'kamakhya-devi-temple-nashik': { districtId: 'nashik', talukaSlug: 'nashik' },
  'raigad-fort-maharashtra': { districtId: 'raigad', talukaSlug: 'mahad' },
  'tarkarli-sindhudurg-konkan': { districtId: 'sindhudurg', talukaSlug: 'malvan' },
};

const ADJACENT_DISTRICTS: Partial<Record<DistrictId, DistrictId[]>> = {
  nashik: ['ahilyanagar', 'pune', 'thane', 'palghar', 'dhule', 'jalgaon', 'chhatrapati-sambhajinagar'],
  raigad: ['pune', 'thane', 'mumbai-suburban', 'mumbai-city', 'ratnagiri', 'satara'],
  sindhudurg: ['ratnagiri', 'kolhapur'],
  pune: ['nashik', 'raigad', 'satara', 'ahilyanagar', 'thane', 'solapur'],
  ratnagiri: ['sindhudurg', 'raigad', 'satara', 'kolhapur', 'sangli'],
  satara: ['pune', 'raigad', 'ratnagiri', 'sangli', 'solapur'],
  kolhapur: ['sindhudurg', 'ratnagiri', 'sangli'],
  sangli: ['satara', 'kolhapur', 'solapur', 'ratnagiri'],
  thane: ['mumbai-suburban', 'mumbai-city', 'palghar', 'nashik', 'pune', 'raigad', 'ahilyanagar'],
  palghar: ['thane', 'nashik'],
  'mumbai-city': ['mumbai-suburban', 'thane', 'raigad'],
  'mumbai-suburban': ['mumbai-city', 'thane', 'raigad', 'palghar'],
  ahilyanagar: ['nashik', 'pune', 'solapur', 'beed', 'chhatrapati-sambhajinagar', 'thane'],
  'chhatrapati-sambhajinagar': ['nashik', 'jalgaon', 'jalna', 'beed', 'ahilyanagar'],
  dhule: ['nashik', 'nandurbar', 'jalgaon'],
  jalgaon: ['nashik', 'dhule', 'chhatrapati-sambhajinagar', 'jalna', 'buldhana'],
  nandurbar: ['dhule'],
  nagpur: ['wardha', 'amravati', 'bhandara', 'chandrapur'],
  amravati: ['akola', 'washim', 'yavatmal', 'wardha', 'nagpur'],
};

const LEGACY_DISTRICT_ALIASES: Record<string, DistrictId> = {
  ahmednagar: 'ahilyanagar',
  ahmadnagar: 'ahilyanagar',
  aurangabad: 'chhatrapati-sambhajinagar',
  osmanabad: 'dharashiv',
  nasik: 'nashik',
};

function normalizeToken(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\u0900-\u097f]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function resolveDistrictIdFromText(text: string): DistrictId | undefined {
  const cleaned = text.trim().toLowerCase();
  if (!cleaned) return undefined;

  if (LEGACY_DISTRICT_ALIASES[cleaned]) {
    return LEGACY_DISTRICT_ALIASES[cleaned];
  }

  const normalizedSlug = normalizeToken(cleaned);
  const direct = MAHARASHTRA_DISTRICTS.find(
    (d) =>
      d.id === normalizedSlug ||
      d.name.en.toLowerCase() === cleaned ||
      d.name.mr.toLowerCase() === cleaned ||
      d.name.hi.toLowerCase() === cleaned,
  );
  if (direct) return direct.id;

  const partial = MAHARASHTRA_DISTRICTS.find(
    (d) =>
      cleaned.includes(d.name.en.toLowerCase()) ||
      cleaned.includes(d.name.mr.toLowerCase()) ||
      cleaned.includes(d.name.hi.toLowerCase()),
  );
  return partial?.id;
}

export function resolveDestinationLocationContext(destination: Destination): DestinationLocationContext {
  const mapped = DESTINATION_LOCATION_MAP[destination.slug];
  if (mapped) {
    return {
      districtId: mapped.districtId,
      talukaSlug: mapped.talukaSlug,
      talukaLabel: TALUKA_DIRECTORY[mapped.talukaSlug]?.label,
      destinationSlug: destination.slug,
    };
  }

  const districtId =
    resolveDistrictIdFromText(destination.district.en) ||
    resolveDistrictIdFromText(destination.district.mr) ||
    resolveDistrictIdFromText(destination.district.hi);

  // Check if any known Taluka alias appears in slug, name, or locationNote (supports live JSON destinations)
  const searchBlob = [
    destination.slug,
    destination.name.en,
    destination.name.mr,
    destination.name.hi,
    destination.locationNote.en,
    destination.locationNote.mr,
    destination.locationNote.hi,
  ]
    .join(' ')
    .toLowerCase();

  let matchedTaluka: string | undefined;
  for (const [slug, info] of Object.entries(TALUKA_DIRECTORY)) {
    if (info.aliases.some((alias) => searchBlob.includes(alias.toLowerCase()))) {
      matchedTaluka = slug;
      break;
    }
  }

  // Fallback: extract town/taluka after comma in English name (e.g. "Fort, Igatpuri" -> "igatpuri")
  if (!matchedTaluka && destination.name.en.includes(',')) {
    const parts = destination.name.en.split(',').map((p) => p.trim()).filter(Boolean);
    const candidate = normalizeToken(parts[parts.length - 1] || '');
    if (candidate && candidate !== districtId && candidate !== 'maharashtra' && candidate !== 'konkan') {
      matchedTaluka = candidate;
    }
  }

  return {
    districtId,
    talukaSlug: matchedTaluka,
    talukaLabel: matchedTaluka ? TALUKA_DIRECTORY[matchedTaluka]?.label : undefined,
    destinationSlug: destination.slug,
  };
}

export function buildDestinationBusinessUrl(
  targetPath:
    | '/hotels-resorts'
    | '/restaurants-cafes'
    | '/travel-services'
    | '/adventure-experiences'
    | '/businesses',
  destination: Destination,
  extraParams?: Record<string, string | undefined>,
): string {
  const ctx = resolveDestinationLocationContext(destination);
  const params = new URLSearchParams();
  if (ctx.districtId) params.set('district', ctx.districtId);
  if (ctx.talukaSlug) params.set('taluka', ctx.talukaSlug);
  if (ctx.destinationSlug) params.set('from', ctx.destinationSlug);
  if (extraParams) {
    for (const [k, v] of Object.entries(extraParams)) {
      if (v) params.set(k, v);
    }
  }
  const qs = params.toString();
  return qs ? `${targetPath}?${qs}` : targetPath;
}

export function getTalukaDisplayLabel(talukaSlug: string | undefined, lang: Language): string {
  if (!talukaSlug) return '';
  const clean = normalizeToken(talukaSlug);
  const known = TALUKA_DIRECTORY[clean];
  if (known) return known.label[lang];
  return talukaSlug
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function matchesExactDestination(business: BusinessListing, destinationSlug?: string): boolean {
  if (!destinationSlug) return false;
  if (business.destinationSlugs && business.destinationSlugs.includes(destinationSlug)) {
    return true;
  }
  return false;
}

function matchesTaluka(business: BusinessListing, talukaSlug: string, districtId?: DistrictId): boolean {
  const cleanTaluka = normalizeToken(talukaSlug);
  if (!cleanTaluka) return false;
  if (districtId && business.district !== districtId) return false;

  if (business.talukaSlug) {
    return normalizeToken(business.talukaSlug) === cleanTaluka;
  }

  const known = TALUKA_DIRECTORY[cleanTaluka];
  const tokens = known
    ? [cleanTaluka, ...known.aliases]
    : [cleanTaluka, talukaSlug.trim().toLowerCase()];

  const haystack = [
    business.slug,
    business.name.en,
    business.name.mr,
    business.name.hi,
    business.location.en,
    business.location.mr,
    business.location.hi,
    business.address?.en || '',
    business.address?.mr || '',
    business.address?.hi || '',
    business.pickupHubs?.en || '',
    business.pickupHubs?.mr || '',
    business.pickupHubs?.hi || '',
  ]
    .join(' ')
    .toLowerCase();

  return tokens.some((tok) => tok && haystack.includes(tok.toLowerCase()));
}

function getTierRank(planTier: BusinessListing['planTier']): number {
  return SUBSCRIPTION_TIER_RANK[planTier] ?? 0;
}

/**
 * Destination-Based Business Listing Priority:
 * - Priority 1 (localItems): Businesses directly associated with the selected destination or its
 *   relevant taluka (or exact district when no taluka is specified).
 *   Sorted strictly: Premium -> Standard -> Basic (with exact destinationSlug match as tiebreaker).
 * - Priority 2 (nearbyItems): Businesses from genuinely nearby locations (other talukas in the same
 *   district, businesses serving explicit nearby destination slugs, or geographically adjacent districts).
 *   Sorted strictly: Premium -> Standard -> Basic (with closer same-district match as tiebreaker).
 * - Unrelated distant businesses are strictly excluded when destination context is active.
 */
export function partitionBusinessesByDestinationContext(
  items: BusinessListing[],
  context: DestinationBusinessFilterContext & { nearbyDestinationSlugs?: string[] },
): PrioritizedBusinessResult {
  if (!context.active || (!context.districtId && !context.talukaSlug && !context.destinationSlug)) {
    const sorted = [...items].sort((a, b) => getTierRank(b.planTier) - getTierRank(a.planTier));
    return {
      localItems: sorted,
      nearbyItems: [],
      talukaMatchIds: new Set<string>(),
      talukaMatchCount: 0,
      districtMatchCount: 0,
    };
  }

  const targetDistrict = context.districtId;
  const targetTaluka = context.talukaSlug ? normalizeToken(context.talukaSlug) : undefined;
  const targetDestSlug = context.destinationSlug;
  const adjacentList = targetDistrict ? ADJACENT_DISTRICTS[targetDistrict] || [] : [];
  const nearbySlugSet = new Set<string>(context.nearbyDestinationSlugs || []);

  const exactDestinationMatches: BusinessListing[] = [];
  const nearbyMatches: Array<{ item: BusinessListing; closeness: number }> = [];
  const talukaMatchIds = new Set<string>();
  let districtMatchCount = 0;

  for (const item of items) {
    const isDirectDestination = matchesExactDestination(item, targetDestSlug);
    const isTalukaMatch = targetTaluka ? matchesTaluka(item, targetTaluka, targetDistrict) : false;

    if (isDirectDestination || isTalukaMatch) {
      exactDestinationMatches.push(item);
      talukaMatchIds.add(item.id);
      if (targetDistrict && item.district === targetDistrict) {
        districtMatchCount += 1;
      }
      continue;
    }

    // When only a district context is active (no specific taluka), same-district items are Priority 1
    if (!targetTaluka && targetDistrict && item.district === targetDistrict) {
      exactDestinationMatches.push(item);
      districtMatchCount += 1;
      continue;
    }

    // Priority 2: Nearby Destination Businesses (strictly exclude unrelated distant locations)
    const matchesExplicitNearbySlug =
      nearbySlugSet.size > 0 &&
      Boolean(item.destinationSlugs?.some((slug) => nearbySlugSet.has(slug)));

    if (targetDistrict && item.district === targetDistrict) {
      // Same district, nearby taluka/corridor
      districtMatchCount += 1;
      nearbyMatches.push({ item, closeness: matchesExplicitNearbySlug ? 3 : 2 });
      continue;
    }

    if (matchesExplicitNearbySlug) {
      nearbyMatches.push({ item, closeness: 2 });
      continue;
    }

    if (targetDistrict && adjacentList.includes(item.district)) {
      nearbyMatches.push({ item, closeness: 1 });
      continue;
    }

    // Unrelated distant district -> intentionally excluded from destination results
  }

  // Priority 1 sort: Premium -> Standard -> Basic (exact destinationSlug tiebreaker within same tier)
  exactDestinationMatches.sort((a, b) => {
    const tierDiff = getTierRank(b.planTier) - getTierRank(a.planTier);
    if (tierDiff !== 0) return tierDiff;
    const aDirect = matchesExactDestination(a, targetDestSlug) ? 1 : 0;
    const bDirect = matchesExactDestination(b, targetDestSlug) ? 1 : 0;
    return bDirect - aDirect;
  });

  // Priority 2 sort: Premium -> Standard -> Basic (closer nearby location tiebreaker within same tier)
  nearbyMatches.sort((a, b) => {
    const tierDiff = getTierRank(b.item.planTier) - getTierRank(a.item.planTier);
    if (tierDiff !== 0) return tierDiff;
    return b.closeness - a.closeness;
  });

  return {
    localItems: exactDestinationMatches,
    nearbyItems: nearbyMatches.map((entry) => entry.item),
    talukaMatchIds,
    talukaMatchCount: talukaMatchIds.size,
    districtMatchCount,
  };
}

export function getBusinessNearbyLocationLabel(business: BusinessListing, lang: Language): string {
  const taluka = getTalukaDisplayLabel(business.talukaSlug, lang);
  const district = getDistrictLabel(business.district, lang);
  if (taluka && district && taluka.toLowerCase() !== district.toLowerCase()) {
    return `${taluka}, ${district}`;
  }
  return business.location[lang] || district;
}

export function formatContextLocationLine(
  districtId: DistrictId | undefined,
  talukaSlug: string | undefined,
  lang: Language,
): string {
  const taluka = getTalukaDisplayLabel(talukaSlug, lang);
  const district = districtId ? getDistrictLabel(districtId, lang) : '';
  if (taluka && district && taluka.toLowerCase() !== district.toLowerCase()) {
    return `${taluka}, ${district}`;
  }
  return taluka || district;
}

const TALUKA_TO_DISTRICT: Record<string, DistrictId> = {
  sinnar: 'nashik',
  trimbakeshwar: 'nashik',
  igatpuri: 'nashik',
  niphad: 'nashik',
  nashik: 'nashik',
  mahad: 'raigad',
  malvan: 'sindhudurg',
};

/**
 * Detects whether a user's free-text search query refers to a Maharashtra destination,
 * taluka, or district so category pages can automatically surface exact & nearby businesses.
 */
export function detectPlaceContextFromSearch(query: string): DestinationLocationContext | null {
  const q = query.trim().toLowerCase();
  if (q.length < 3) return null;

  for (const [talukaSlug, info] of Object.entries(TALUKA_DIRECTORY)) {
    const matched =
      talukaSlug === q ||
      info.label.en.toLowerCase().includes(q) ||
      info.label.mr.toLowerCase().includes(q) ||
      info.label.hi.toLowerCase().includes(q) ||
      info.aliases.some((alias) => {
        const a = alias.toLowerCase();
        return a.length >= 3 && (q.includes(a) || a.includes(q));
      });
    if (matched) {
      return {
        districtId: TALUKA_TO_DISTRICT[talukaSlug],
        talukaSlug,
        talukaLabel: info.label,
      };
    }
  }

  const districtId = resolveDistrictIdFromText(q);
  if (districtId) {
    return { districtId };
  }

  return null;
}

export interface RecommendedPremiumOptions {
  preferredDomain?: 'stay' | 'travel' | 'dining' | 'adventure';
  preferredSubCategory?: string;
  limit?: number;
}

/**
 * Returns the nearest Premium-tier package businesses for a destination/place context,
 * strictly respecting Priority 1 (exact destination/taluka) before Priority 2 (nearby locations)
 * and excluding unrelated distant districts.
 */
export function getRecommendedPremiumNearPlace(
  allBusinesses: BusinessListing[],
  context: DestinationBusinessFilterContext & { nearbyDestinationSlugs?: string[] },
  options: RecommendedPremiumOptions = {},
): BusinessListing[] {
  const { preferredDomain, preferredSubCategory, limit = 3 } = options;
  const premiumOnly = allBusinesses.filter((b) => b.planTier === 'premium');
  if (premiumOnly.length === 0) return [];

  const partitioned = partitionBusinessesByDestinationContext(premiumOnly, {
    ...context,
    active: Boolean(context.districtId || context.talukaSlug || context.destinationSlug),
  });

  const scorePreference = (b: BusinessListing): number => {
    let score = 0;
    if (preferredSubCategory && b.subCategory === preferredSubCategory) score += 4;
    if (preferredDomain && b.domain === preferredDomain) score += 2;
    return score;
  };

  const localSorted = [...partitioned.localItems].sort(
    (a, b) => scorePreference(b) - scorePreference(a),
  );
  const nearbySorted = [...partitioned.nearbyItems].sort(
    (a, b) => scorePreference(b) - scorePreference(a),
  );

  const combined: BusinessListing[] = [];
  const seen = new Set<string>();
  for (const item of [...localSorted, ...nearbySorted]) {
    if (seen.has(item.id)) continue;
    seen.add(item.id);
    combined.push(item);
    if (combined.length >= limit) break;
  }

  return combined;
}

