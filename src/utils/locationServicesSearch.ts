import {
  SUBSCRIPTION_TIER_RANK,
  isAdventureBusiness,
  isDiningBusiness,
  isStayBusiness,
  isTravelBusiness,
} from '../data/businesses';
import { DESTINATIONS } from '../data/destinations';
import { MAHARASHTRA_DISTRICTS } from '../data/maharashtraRegions';
import type { BusinessListing, DistrictId, Language, LocalizedText } from '../types/content';
import {
  detectPlaceContextFromSearch,
  getTalukaDisplayLabel,
  partitionBusinessesByDestinationContext,
  resolveDestinationLocationContext,
} from './localBusinessPriority';

export type LocationServiceCategoryId =
  | 'hotels-resorts'
  | 'homestays'
  | 'restaurants-cafes'
  | 'tours-travels'
  | 'car-taxi'
  | 'adventure-experiences'
  | 'other-services';

export interface LocationServiceCategoryMeta {
  id: LocationServiceCategoryId;
  label: LocalizedText;
  categorySubpath: string;
}

export const LOCATION_SERVICE_CATEGORIES: LocationServiceCategoryMeta[] = [
  {
    id: 'hotels-resorts',
    label: {
      mr: 'हॉटेल्स व रिसॉर्ट्स',
      hi: 'होटल और रिसॉर्ट्स',
      en: 'Hotels & Resorts',
    },
    categorySubpath: '/hotels-resorts',
  },
  {
    id: 'homestays',
    label: {
      mr: 'होमस्टे',
      hi: 'होमस्टे',
      en: 'Homestays',
    },
    categorySubpath: '/hotels-resorts?sub=homestay',
  },
  {
    id: 'restaurants-cafes',
    label: {
      mr: 'रेस्टॉरंट्स व कॅफे',
      hi: 'रेस्तरां और कैफ़े',
      en: 'Restaurants & Cafes',
    },
    categorySubpath: '/restaurants-cafes',
  },
  {
    id: 'tours-travels',
    label: {
      mr: 'टूर्स व ट्रॅव्हल्स',
      hi: 'टूर्स और ट्रैवल्स',
      en: 'Tours & Travels',
    },
    categorySubpath: '/tour-packages',
  },
  {
    id: 'car-taxi',
    label: {
      mr: 'कार व टॅक्सी सेवा',
      hi: 'कार और टैक्सी सेवा',
      en: 'Car & Taxi Services',
    },
    categorySubpath: '/travel-services',
  },
  {
    id: 'adventure-experiences',
    label: {
      mr: 'ॲडव्हेंचर व अनुभव',
      hi: 'एडवेंचर और अनुभव',
      en: 'Adventure & Experiences',
    },
    categorySubpath: '/adventure-experiences',
  },
  {
    id: 'other-services',
    label: {
      mr: 'इतर पर्यटन सेवा',
      hi: 'अन्य पर्यटन सेवाएँ',
      en: 'Other Tourism Services',
    },
    categorySubpath: '/businesses',
  },
];

export interface SearchableLocationOption {
  id: string;
  kind: 'taluka' | 'destination' | 'district';
  label: LocalizedText;
  subtitle?: LocalizedText;
  districtId?: DistrictId;
  talukaSlug?: string;
  destinationSlug?: string;
  searchKeywords: string;
  activeCount: number;
}

export interface LocationServiceGroup {
  category: LocationServiceCategoryMeta;
  items: BusinessListing[];
}

export interface LocationAllServicesResult {
  matchedLocationLabel: string;
  totalCount: number;
  groups: LocationServiceGroup[];
}

/**
 * Keeps only approved and active business listings (strictly excludes pending, rejected, deleted).
 */
export function isActiveApprovedBusiness(business: BusinessListing): boolean {
  const status = business.approvalStatus;
  if (status && status !== 'approved') return false;
  return true;
}

/**
 * Classifies a business into one of the traveller all-services categories.
 */
export function classifyBusinessServiceCategory(
  business: BusinessListing,
): LocationServiceCategoryId {
  if (isDiningBusiness(business)) {
    return 'restaurants-cafes';
  }
  if (isAdventureBusiness(business)) {
    return 'adventure-experiences';
  }
  if (isStayBusiness(business)) {
    if (business.subCategory === 'homestay' || business.category === 'homestays') {
      return 'homestays';
    }
    return 'hotels-resorts';
  }
  if (isTravelBusiness(business)) {
    if (
      business.category === 'tour-packages' ||
      business.subCategory === 'heritage-package' ||
      business.subCategory === 'coastal-package'
    ) {
      return 'tours-travels';
    }
    return 'car-taxi';
  }
  return 'other-services';
}

function getTierRank(planTier: BusinessListing['planTier']): number {
  return SUBSCRIPTION_TIER_RANK[planTier] ?? 0;
}

/**
 * Strictly matches ONLY businesses belonging to the chosen location option (never mixes in
 * unrelated businesses from nearby or distant locations).
 */
export function filterBusinessesForSelectedLocation(
  allBusinesses: BusinessListing[],
  option: Pick<SearchableLocationOption, 'kind' | 'districtId' | 'talukaSlug' | 'destinationSlug'>,
): BusinessListing[] {
  const activeOnly = allBusinesses.filter(isActiveApprovedBusiness);

  if (option.kind === 'district' && option.districtId) {
    return activeOnly
      .filter((b) => b.district === option.districtId)
      .sort((a, b) => getTierRank(b.planTier) - getTierRank(a.planTier));
  }

  const partitioned = partitionBusinessesByDestinationContext(activeOnly, {
    active: true,
    districtId: option.districtId,
    talukaSlug: option.talukaSlug,
    destinationSlug: option.destinationSlug,
  });

  // Strictly return ONLY localItems from the selected destination/location
  return partitioned.localItems;
}

/**
 * Resolves a free-text traveller location query (e.g. "Igatpuri", "इगतपुरी", "Nashik", "Tarkarli")
 * into ONLY active businesses available in that exact location, grouped by non-empty categories
 * and sorted Premium -> Standard -> Basic within each category.
 */
export function searchAllServicesByLocation(
  allBusinesses: BusinessListing[],
  queryOrOption: string | SearchableLocationOption,
  lang: Language,
): LocationAllServicesResult {
  const activeOnly = allBusinesses.filter(isActiveApprovedBusiness);
  let matchedBusinesses: BusinessListing[] = [];
  let matchedLocationLabel = '';

  if (typeof queryOrOption !== 'string') {
    matchedLocationLabel = queryOrOption.label[lang];
    matchedBusinesses = filterBusinessesForSelectedLocation(activeOnly, queryOrOption);
  } else {
    const trimmed = queryOrOption.trim();
    if (!trimmed) {
      return { matchedLocationLabel: '', totalCount: 0, groups: [] };
    }
    matchedLocationLabel = trimmed;
    const lower = trimmed.toLowerCase();

    // 1. Check if the query directly matches a known Destination name/slug
    const matchedDest = DESTINATIONS.find(
      (d) =>
        d.slug.toLowerCase() === lower ||
        d.name.en.toLowerCase() === lower ||
        d.name.mr.toLowerCase() === lower ||
        d.name.hi.toLowerCase() === lower ||
        d.name.en.toLowerCase().includes(lower) ||
        d.name.mr.toLowerCase().includes(lower) ||
        d.name.hi.toLowerCase().includes(lower),
    );

    // 2. Check known taluka / district place context (e.g. "Igatpuri", "Trimbakeshwar", "Sinnar", "Malvan", "Nashik")
    const placeCtx = detectPlaceContextFromSearch(trimmed);

    if (placeCtx && (placeCtx.talukaSlug || placeCtx.districtId)) {
      if (placeCtx.talukaSlug) {
        matchedLocationLabel = getTalukaDisplayLabel(placeCtx.talukaSlug, lang) || trimmed;
      } else if (placeCtx.districtId) {
        const dist = MAHARASHTRA_DISTRICTS.find((d) => d.id === placeCtx.districtId);
        if (dist) matchedLocationLabel = dist.name[lang];
      }

      const partitioned = partitionBusinessesByDestinationContext(activeOnly, {
        active: true,
        districtId: placeCtx.districtId,
        talukaSlug: placeCtx.talukaSlug,
        destinationSlug: matchedDest?.slug,
      });
      matchedBusinesses = partitioned.localItems;
    } else if (matchedDest) {
      const destCtx = resolveDestinationLocationContext(matchedDest);
      matchedLocationLabel = matchedDest.name[lang];
      const partitioned = partitionBusinessesByDestinationContext(activeOnly, {
        active: true,
        districtId: destCtx.districtId,
        talukaSlug: destCtx.talukaSlug,
        destinationSlug: matchedDest.slug,
      });
      matchedBusinesses = partitioned.localItems;
    } else {
      // 3. Fallback: strict location-field-only text match (never matches unrelated business names/descriptions)
      matchedBusinesses = activeOnly
        .filter((b) => {
          const dist = MAHARASHTRA_DISTRICTS.find((d) => d.id === b.district);
          const locationHaystack = [
            b.location.en,
            b.location.mr,
            b.location.hi,
            b.address?.en || '',
            b.address?.mr || '',
            b.address?.hi || '',
            b.talukaSlug || '',
            ...(b.destinationSlugs || []),
            dist?.name.en || '',
            dist?.name.mr || '',
            dist?.name.hi || '',
          ]
            .join(' ')
            .toLowerCase();
          return locationHaystack.includes(lower);
        })
        .sort((a, b) => getTierRank(b.planTier) - getTierRank(a.planTier));
    }
  }

  // Group into the 7 categories, strictly maintaining Premium -> Standard -> Basic inside each
  const buckets = new Map<LocationServiceCategoryId, BusinessListing[]>();
  for (const biz of matchedBusinesses) {
    const catId = classifyBusinessServiceCategory(biz);
    const list = buckets.get(catId) || [];
    list.push(biz);
    buckets.set(catId, list);
  }

  const groups: LocationServiceGroup[] = [];
  for (const catMeta of LOCATION_SERVICE_CATEGORIES) {
    const items = buckets.get(catMeta.id);
    // Requirement 2: Display ONLY categories with active/approved listings. Hide empty categories.
    if (!items || items.length === 0) continue;
    items.sort((a, b) => getTierRank(b.planTier) - getTierRank(a.planTier));
    groups.push({ category: catMeta, items });
  }

  return {
    matchedLocationLabel,
    totalCount: matchedBusinesses.length,
    groups,
  };
}

const FEATURED_TALUKAS: Array<{
  talukaSlug: string;
  districtId: DistrictId;
  label: LocalizedText;
  extraKeywords: string;
}> = [
  {
    talukaSlug: 'igatpuri',
    districtId: 'nashik',
    label: { mr: 'इगतपुरी', hi: 'इगतपुरी', en: 'Igatpuri' },
    extraKeywords: 'igatpuri kasara dhammagiri myanmar gate bhavali इगतपुरी कसारा',
  },
  {
    talukaSlug: 'trimbakeshwar',
    districtId: 'nashik',
    label: { mr: 'त्र्यंबकेश्वर व अंजनेरी', hi: 'त्र्यंबकेश्वर व अंजनेरी', en: 'Trimbakeshwar & Anjaneri' },
    extraKeywords: 'trimbakeshwar trimbak brahmagiri anjaneri त्र्यंबकेश्वर अंजनेरी ब्रह्मगिरी',
  },
  {
    talukaSlug: 'nashik',
    districtId: 'nashik',
    label: { mr: 'नाशिक शहर (पंचवटी)', hi: 'नाशिक शहर (पंचवटी)', en: 'Nashik City (Panchavati)' },
    extraKeywords: 'nashik panchavati ramkund gangapur pandavleni someshwar नाशिक पंचवटी गंगापूर',
  },
  {
    talukaSlug: 'malvan',
    districtId: 'sindhudurg',
    label: { mr: 'तार्कर्ली व मालवण', hi: 'तार्कर्ली व मालवण', en: 'Tarkarli & Malvan' },
    extraKeywords: 'tarkarli malvan sindhudurg devbag konkan तार्कर्ली मालवण सिंधुदुर्ग कोकण',
  },
  {
    talukaSlug: 'sinnar',
    districtId: 'nashik',
    label: { mr: 'सिन्नर (गोंदेश्वर)', hi: 'सिन्नर (गोंदेश्वर)', en: 'Sinnar (Gondeshwar)' },
    extraKeywords: 'sinnar gondeshwar सिन्नर गोंदेश्वर',
  },
  {
    talukaSlug: 'mahad',
    districtId: 'raigad',
    label: { mr: 'किल्ले रायगड (महाड)', hi: 'रायगढ़ किला (महाड)', en: 'Raigad Fort (Mahad)' },
    extraKeywords: 'raigad mahad pachad रायगड रायगढ़ महाड',
  },
  {
    talukaSlug: 'niphad',
    districtId: 'nashik',
    label: { mr: 'निफाड (नांदूर मधमेश्वर)', hi: 'निफाड (नांदूर मधमेश्वर)', en: 'Niphad (Nandur Madhmeshwar)' },
    extraKeywords: 'niphad nandur madhmeshwar निफाड नांदूर मधमेश्वर',
  },
];

/**
 * Builds the searchable destination/location directory for the traveller search bar,
 * computing live active listing counts per location without changing any underlying data model.
 */
export function buildSearchableLocationOptions(
  allBusinesses: BusinessListing[],
): SearchableLocationOption[] {
  const activeOnly = allBusinesses.filter(isActiveApprovedBusiness);
  const options: SearchableLocationOption[] = [];
  const seenKeys = new Set<string>();

  // 1. Primary Tourist Towns / Talukas
  for (const item of FEATURED_TALUKAS) {
    const dist = MAHARASHTRA_DISTRICTS.find((d) => d.id === item.districtId);
    const matches = filterBusinessesForSelectedLocation(activeOnly, {
      kind: 'taluka',
      districtId: item.districtId,
      talukaSlug: item.talukaSlug,
    });
    const key = `taluka:${item.talukaSlug}`;
    seenKeys.add(key);
    options.push({
      id: key,
      kind: 'taluka',
      label: item.label,
      subtitle: dist
        ? {
            mr: `जिल्हा ${dist.name.mr}`,
            hi: `जिला ${dist.name.hi}`,
            en: `${dist.name.en} District`,
          }
        : undefined,
      districtId: item.districtId,
      talukaSlug: item.talukaSlug,
      searchKeywords: `${item.label.en} ${item.label.mr} ${item.label.hi} ${item.extraKeywords} ${dist?.name.en || ''} ${dist?.name.mr || ''}`.toLowerCase(),
      activeCount: matches.length,
    });
  }

  // 2. Destinations from DESTINATIONS dataset
  for (const dest of DESTINATIONS) {
    const ctx = resolveDestinationLocationContext(dest);
    const key = `dest:${dest.slug}`;
    if (seenKeys.has(key)) continue;
    seenKeys.add(key);
    const matches = filterBusinessesForSelectedLocation(activeOnly, {
      kind: 'destination',
      districtId: ctx.districtId,
      talukaSlug: ctx.talukaSlug,
      destinationSlug: dest.slug,
    });
    options.push({
      id: key,
      kind: 'destination',
      label: dest.name,
      subtitle: dest.district,
      districtId: ctx.districtId,
      talukaSlug: ctx.talukaSlug,
      destinationSlug: dest.slug,
      searchKeywords: `${dest.slug} ${dest.name.en} ${dest.name.mr} ${dest.name.hi} ${dest.district.en} ${dest.district.mr} ${dest.district.hi}`.toLowerCase(),
      activeCount: matches.length,
    });
  }

  // 3. All 36 Maharashtra Districts
  for (const dist of MAHARASHTRA_DISTRICTS) {
    const key = `district:${dist.id}`;
    if (seenKeys.has(key)) continue;
    seenKeys.add(key);
    const matches = filterBusinessesForSelectedLocation(activeOnly, {
      kind: 'district',
      districtId: dist.id,
    });
    options.push({
      id: key,
      kind: 'district',
      label: dist.name,
      subtitle: {
        mr: 'संपूर्ण जिल्हा',
        hi: 'संपूर्ण जिला',
        en: 'Full District',
      },
      districtId: dist.id,
      searchKeywords: `${dist.id} ${dist.name.en} ${dist.name.mr} ${dist.name.hi}`.toLowerCase(),
      activeCount: matches.length,
    });
  }

  return options;
}
