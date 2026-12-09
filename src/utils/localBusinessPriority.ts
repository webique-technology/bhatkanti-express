import { SUBSCRIPTION_TIER_RANK } from '../data/businesses';
import { MAHARASHTRA_DISTRICTS, getDistrictLabel } from '../data/maharashtraRegions';
import type { BusinessListing, Destination, DistrictId, Language, LocalizedText, RegionId } from '../types/content';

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
  sindhudurg: ['ratnagiri', 'kolhapur', 'raigad', 'satara'],
  pune: ['nashik', 'raigad', 'satara', 'ahilyanagar', 'thane', 'solapur'],
  ratnagiri: ['sindhudurg', 'raigad', 'satara', 'kolhapur', 'sangli'],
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
  targetPath: '/hotels-resorts' | '/travel-services' | '/businesses',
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

function matchesTaluka(business: BusinessListing, talukaSlug: string, districtId?: DistrictId): boolean {
  const cleanTaluka = normalizeToken(talukaSlug);
  if (!cleanTaluka) return false;
  if (districtId && business.district !== districtId) return false;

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

function getDistrictRegion(districtId?: DistrictId): RegionId | undefined {
  if (!districtId) return undefined;
  const dist = MAHARASHTRA_DISTRICTS.find((d) => d.id === districtId);
  if (!dist) return undefined;
  switch (dist.divisionId) {
    case 'konkan-division':
      return districtId === 'mumbai-city' || districtId === 'mumbai-suburban' || districtId === 'thane' || districtId === 'palghar'
        ? 'mumbai-region'
        : 'konkan';
    case 'nashik-division':
      return 'north-maharashtra';
    case 'pune-division':
      return districtId === 'pune' ? 'pune-region' : 'western-maharashtra';
    case 'sambhajinagar-division':
      return 'marathwada';
    case 'amravati-division':
    case 'nagpur-division':
      return 'vidarbha';
    default:
      return undefined;
  }
}

function getTierRank(planTier: BusinessListing['planTier']): number {
  return SUBSCRIPTION_TIER_RANK[planTier] ?? 0;
}

export function partitionBusinessesByDestinationContext(
  items: BusinessListing[],
  context: DestinationBusinessFilterContext,
): PrioritizedBusinessResult {
  if (!context.active || (!context.districtId && !context.talukaSlug)) {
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
  const targetRegion = getDistrictRegion(targetDistrict);
  const adjacentList = targetDistrict ? ADJACENT_DISTRICTS[targetDistrict] || [] : [];

  const talukaMatches: BusinessListing[] = [];
  const districtMatches: BusinessListing[] = [];
  const regionalNearby: BusinessListing[] = [];
  const otherNearby: BusinessListing[] = [];
  const talukaMatchIds = new Set<string>();

  for (const item of items) {
    const isTalukaMatch = targetTaluka ? matchesTaluka(item, targetTaluka, targetDistrict) : false;
    if (isTalukaMatch) {
      talukaMatches.push(item);
      talukaMatchIds.add(item.id);
      continue;
    }

    if (targetDistrict && item.district === targetDistrict) {
      districtMatches.push(item);
      continue;
    }

    const isNearby =
      (targetDistrict && adjacentList.includes(item.district)) ||
      (targetRegion && item.region === targetRegion);

    if (isNearby) {
      regionalNearby.push(item);
    } else {
      otherNearby.push(item);
    }
  }

  const byPackage = (a: BusinessListing, b: BusinessListing) =>
    getTierRank(b.planTier) - getTierRank(a.planTier);

  talukaMatches.sort(byPackage);
  districtMatches.sort(byPackage);
  regionalNearby.sort(byPackage);
  otherNearby.sort(byPackage);

  return {
    localItems: [...talukaMatches, ...districtMatches],
    nearbyItems: [...regionalNearby, ...otherNearby],
    talukaMatchIds,
    talukaMatchCount: talukaMatches.length,
    districtMatchCount: districtMatches.length,
  };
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
