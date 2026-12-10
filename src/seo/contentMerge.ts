import { BLOG_ARTICLES } from '../data/blogs';
import { DEMO_BUSINESSES } from '../data/businesses';
import { DESTINATIONS } from '../data/destinations';
import { IMAGES } from '../data/images';
import type {
  AdventureActivityItem,
  BlogArticle,
  BusinessListing,
  Destination,
  GalleryPhoto,
  LocalizedText,
  SpecialMenuItem,
} from '../types/content';

export interface LiveContentOverrides {
  destinations?: unknown[];
  blogs?: unknown[];
  businesses?: unknown[];
}

export interface LiveContentDataset {
  destinations: Destination[];
  blogs: BlogArticle[];
  businesses: BusinessListing[];
  version: string;
  hasLiveOverrides: boolean;
}

// Keep immutable baseline snapshots so repeated server-side merges always start cleanly
const BUILTIN_DESTINATIONS: Destination[] = [...DESTINATIONS];
const BUILTIN_BLOGS: BlogArticle[] = [...BLOG_ARTICLES];
const BUILTIN_BUSINESSES: BusinessListing[] = [...DEMO_BUSINESSES];

const SAFE_SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/i;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function sanitizeAssetUrl(value: unknown, fallback: string = IMAGES.sahyadriFort): string {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim();
  if (!trimmed) return fallback;
  // Block unsafe URL schemes while permitting relative site paths and http(s) URLs
  if (/^(javascript|vbscript|data):/i.test(trimmed)) return fallback;
  if (trimmed.startsWith('/') || /^https?:\/\//i.test(trimmed)) return trimmed;
  return fallback;
}

function normalizeLocalized(value: unknown, fallback?: LocalizedText): LocalizedText {
  const base: LocalizedText = fallback || { mr: '', hi: '', en: '' };
  if (typeof value === 'string') {
    const trimmed = value.trim();
    return { mr: trimmed, hi: trimmed, en: trimmed };
  }
  if (!isRecord(value)) return base;

  const en = typeof value.en === 'string' && value.en.trim() ? value.en.trim() : base.en;
  const mr = typeof value.mr === 'string' && value.mr.trim() ? value.mr.trim() : base.mr || en;
  const hi = typeof value.hi === 'string' && value.hi.trim() ? value.hi.trim() : base.hi || mr || en;
  return {
    mr: mr || en || hi,
    hi: hi || mr || en,
    en: en || mr || hi,
  };
}

function normalizeLocalizedArray(value: unknown, fallback: LocalizedText[] = []): LocalizedText[] {
  if (!Array.isArray(value)) return fallback;
  return value
    .map((entry) => normalizeLocalized(entry))
    .filter((item) => Boolean(item.en || item.mr || item.hi));
}

function normalizeGallery(value: unknown, fallback: GalleryPhoto[] = []): GalleryPhoto[] {
  if (!Array.isArray(value)) return fallback;
  const result: GalleryPhoto[] = [];
  for (const item of value) {
    if (!isRecord(item)) continue;
    const src = sanitizeAssetUrl(item.src, '');
    if (!src) continue;
    result.push({
      src,
      caption: normalizeLocalized(item.caption),
      ...(item.alt ? { alt: normalizeLocalized(item.alt) } : {}),
    });
  }
  return result;
}

function normalizeSpecialMenuItems(
  value: unknown,
  fallback: SpecialMenuItem[] = [],
): SpecialMenuItem[] {
  if (!Array.isArray(value)) return fallback;
  const result: SpecialMenuItem[] = [];
  for (let i = 0; i < value.length; i += 1) {
    const item = value[i];
    if (!isRecord(item)) continue;
    const image = sanitizeAssetUrl(item.image, '');
    const name = normalizeLocalized(item.name);
    if (!image || (!name.en && !name.mr && !name.hi)) continue;
    const id =
      typeof item.id === 'string' && item.id.trim()
        ? item.id.trim()
        : `menu-item-${i + 1}`;
    const foodTag =
      item.foodTag === 'veg' || item.foodTag === 'non-veg' || item.foodTag === 'both'
        ? item.foodTag
        : undefined;
    result.push({
      id,
      name,
      image,
      ...(item.description !== undefined ? { description: normalizeLocalized(item.description) } : {}),
      ...(item.priceNote !== undefined ? { priceNote: normalizeLocalized(item.priceNote) } : {}),
      ...(foodTag ? { foodTag } : {}),
    });
  }
  return result;
}

function normalizeAdventureActivities(
  value: unknown,
  fallback: AdventureActivityItem[] = [],
): AdventureActivityItem[] {
  if (!Array.isArray(value)) return fallback;
  const result: AdventureActivityItem[] = [];
  for (let i = 0; i < value.length; i += 1) {
    const item = value[i];
    if (!isRecord(item)) continue;
    const image = sanitizeAssetUrl(item.image, '');
    const title = normalizeLocalized(item.title ?? item.name);
    if (!image || (!title.en && !title.mr && !title.hi)) continue;
    const id =
      typeof item.id === 'string' && item.id.trim()
        ? item.id.trim()
        : `activity-item-${i + 1}`;
    result.push({
      id,
      title,
      image,
      ...(item.safetyNote !== undefined
        ? { safetyNote: normalizeLocalized(item.safetyNote) }
        : {}),
    });
  }
  return result;
}

function normalizeDestination(raw: Record<string, unknown>, existing?: Destination): Destination | null {
  const slug = typeof raw.slug === 'string' ? raw.slug.trim() : '';
  if (!SAFE_SLUG_RE.test(slug)) return null;

  const name = normalizeLocalized(raw.name, existing?.name);
  if (!name.en && !name.mr && !name.hi) return null;

  const coverImage = sanitizeAssetUrl(raw.coverImage, existing?.coverImage || IMAGES.sahyadriFort);
  const rawHowToReach = isRecord(raw.howToReach) ? raw.howToReach : {};
  const rawCoords = isRecord(raw.coordinates) ? raw.coordinates : {};

  const merged: Destination = {
    ...(existing || {}),
    slug,
    layoutType:
      raw.layoutType === 'fort' ||
      raw.layoutType === 'temple' ||
      raw.layoutType === 'nature' ||
      raw.layoutType === 'coastal'
        ? raw.layoutType
        : existing?.layoutType || 'nature',
    name,
    district: normalizeLocalized(raw.district, existing?.district || { mr: 'महाराष्ट्र', hi: 'महाराष्ट्र', en: 'Maharashtra' }),
    region: (typeof raw.region === 'string' ? raw.region : existing?.region || 'pune-region') as Destination['region'],
    categories: Array.isArray(raw.categories)
      ? (raw.categories.filter((c): c is string => typeof c === 'string') as Destination['categories'])
      : existing?.categories || ['sahyadri-nature'],
    nearNashik: typeof raw.nearNashik === 'boolean' ? raw.nearNashik : existing?.nearNashik ?? false,
    weekendPick: typeof raw.weekendPick === 'boolean' ? raw.weekendPick : existing?.weekendPick ?? false,
    featured: typeof raw.featured === 'boolean' ? raw.featured : existing?.featured ?? false,
    ...(typeof raw.distanceFromNashikKm === 'string'
      ? { distanceFromNashikKm: raw.distanceFromNashikKm }
      : existing?.distanceFromNashikKm
        ? { distanceFromNashikKm: existing.distanceFromNashikKm }
        : {}),
    coordinates: {
      lat: typeof rawCoords.lat === 'string' ? rawCoords.lat : existing?.coordinates?.lat || '19.7515',
      lng: typeof rawCoords.lng === 'string' ? rawCoords.lng : existing?.coordinates?.lng || '75.7139',
      mapQuery:
        typeof rawCoords.mapQuery === 'string'
          ? rawCoords.mapQuery
          : existing?.coordinates?.mapQuery || `${name.en}, Maharashtra`,
    },
    coverImage,
    galleryImages:
      raw.galleryImages !== undefined
        ? normalizeGallery(raw.galleryImages, existing?.galleryImages || [])
        : existing?.galleryImages || [],
    tagline: normalizeLocalized(raw.tagline, existing?.tagline || name),
    introduction: normalizeLocalized(raw.introduction, existing?.introduction || normalizeLocalized(raw.tagline, name)),
    locationNote: normalizeLocalized(raw.locationNote, existing?.locationNote || normalizeLocalized(raw.district, { mr: 'महाराष्ट्र', hi: 'महाराष्ट्र', en: 'Maharashtra' })),
    ...(raw.historyAndSignificance !== undefined
      ? { historyAndSignificance: normalizeLocalized(raw.historyAndSignificance, existing?.historyAndSignificance) }
      : existing?.historyAndSignificance
        ? { historyAndSignificance: existing.historyAndSignificance }
        : {}),
    ...(raw.kumbhMelaSignificance !== undefined
      ? { kumbhMelaSignificance: normalizeLocalized(raw.kumbhMelaSignificance, existing?.kumbhMelaSignificance) }
      : existing?.kumbhMelaSignificance
        ? { kumbhMelaSignificance: existing.kumbhMelaSignificance }
        : {}),
    ...(raw.seoTitle !== undefined
      ? { seoTitle: normalizeLocalized(raw.seoTitle, existing?.seoTitle) }
      : existing?.seoTitle
        ? { seoTitle: existing.seoTitle }
        : {}),
    ...(raw.seoDescription !== undefined
      ? { seoDescription: normalizeLocalized(raw.seoDescription, existing?.seoDescription) }
      : existing?.seoDescription
        ? { seoDescription: existing.seoDescription }
        : {}),
    attractionsAndArchitecture:
      raw.attractionsAndArchitecture !== undefined
        ? normalizeLocalizedArray(raw.attractionsAndArchitecture, existing?.attractionsAndArchitecture || [])
        : existing?.attractionsAndArchitecture || [],
    howToReach: {
      road: normalizeLocalized(rawHowToReach.road, existing?.howToReach?.road),
      rail: normalizeLocalized(rawHowToReach.rail, existing?.howToReach?.rail),
      air: normalizeLocalized(rawHowToReach.air, existing?.howToReach?.air),
    },
    distances: Array.isArray(raw.distances)
      ? (raw.distances as Destination['distances'])
      : existing?.distances || [],
    bestTime: normalizeLocalized(raw.bestTime, existing?.bestTime || { mr: 'ऑक्टोबर ते मार्च', hi: 'अक्टूबर से मार्च', en: 'October to March' }),
    timingsAndFeesNote: normalizeLocalized(raw.timingsAndFeesNote, existing?.timingsAndFeesNote),
    visitorInfo: normalizeLocalized(raw.visitorInfo, existing?.visitorInfo),
    visitorTips:
      raw.visitorTips !== undefined
        ? normalizeLocalizedArray(raw.visitorTips, existing?.visitorTips || [])
        : existing?.visitorTips || [],
    nearbySlugs: Array.isArray(raw.nearbySlugs)
      ? raw.nearbySlugs.filter((s): s is string => typeof s === 'string')
      : existing?.nearbySlugs || [],
    relatedBlogSlugs: Array.isArray(raw.relatedBlogSlugs)
      ? raw.relatedBlogSlugs.filter((s): s is string => typeof s === 'string')
      : existing?.relatedBlogSlugs || [],
  };

  return merged;
}

function normalizeBlog(raw: Record<string, unknown>, existing?: BlogArticle): BlogArticle | null {
  const slug = typeof raw.slug === 'string' ? raw.slug.trim() : '';
  if (!SAFE_SLUG_RE.test(slug)) return null;

  const title = normalizeLocalized(raw.title, existing?.title);
  if (!title.en && !title.mr && !title.hi) return null;

  const rawSections = Array.isArray(raw.sections)
    ? raw.sections
        .filter(isRecord)
        .map((sec) => ({
          heading: normalizeLocalized(sec.heading),
          body: normalizeLocalized(sec.body),
          ...(sec.marginNote ? { marginNote: normalizeLocalized(sec.marginNote) } : {}),
        }))
    : existing?.sections || [];

  return {
    ...(existing || {}),
    slug,
    title,
    deck: normalizeLocalized(raw.deck, existing?.deck || title),
    category: (typeof raw.category === 'string' ? raw.category : existing?.category || 'sahyadri-nature') as BlogArticle['category'],
    region: (typeof raw.region === 'string' ? raw.region : existing?.region || 'pune-region') as BlogArticle['region'],
    coverImage: sanitizeAssetUrl(raw.coverImage, existing?.coverImage || IMAGES.sahyadriFort),
    publishedDate:
      typeof raw.publishedDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.publishedDate)
        ? raw.publishedDate
        : existing?.publishedDate || new Date().toISOString().slice(0, 10),
    readTimeMinutes:
      typeof raw.readTimeMinutes === 'number' && Number.isFinite(raw.readTimeMinutes) && raw.readTimeMinutes > 0
        ? Math.round(raw.readTimeMinutes)
        : existing?.readTimeMinutes || 5,
    featured: typeof raw.featured === 'boolean' ? raw.featured : existing?.featured ?? false,
    relatedDestinationSlug:
      typeof raw.relatedDestinationSlug === 'string'
        ? raw.relatedDestinationSlug
        : existing?.relatedDestinationSlug || '',
    sections: rawSections,
    practicalChecklist:
      raw.practicalChecklist !== undefined
        ? normalizeLocalizedArray(raw.practicalChecklist, existing?.practicalChecklist || [])
        : existing?.practicalChecklist || [],
  };
}

function resolveBusinessApprovalStatus(
  raw: Record<string, unknown>,
  existing?: BusinessListing,
): BusinessListing['approvalStatus'] {
  const candidate = raw.approvalStatus ?? raw.status;
  if (
    candidate === 'approved' ||
    candidate === 'pending' ||
    candidate === 'rejected' ||
    candidate === 'deleted'
  ) {
    return candidate;
  }
  return existing?.approvalStatus ?? 'approved';
}

function normalizeBusiness(raw: Record<string, unknown>, existing?: BusinessListing): BusinessListing | null {
  const slug = typeof raw.slug === 'string' ? raw.slug.trim() : '';
  if (!SAFE_SLUG_RE.test(slug)) return null;

  const approvalStatus = resolveBusinessApprovalStatus(raw, existing);
  if (approvalStatus !== 'approved') return null;

  const name = normalizeLocalized(raw.name, existing?.name);
  if (!name.en && !name.mr && !name.hi) return null;

  const domain: BusinessListing['domain'] =
    raw.domain === 'stay' ||
    raw.domain === 'travel' ||
    raw.domain === 'dining' ||
    raw.domain === 'adventure'
      ? raw.domain
      : raw.category === 'restaurants-cafes' || raw.category === 'restaurants'
        ? 'dining'
        : raw.category === 'adventure-experiences'
          ? 'adventure'
          : existing?.domain || 'stay';
  const rawContact = isRecord(raw.contactDisplay) ? raw.contactDisplay : {};

  const defaultSubByDomain: Record<BusinessListing['domain'], BusinessListing['subCategory']> = {
    stay: 'sahyadri-resort',
    travel: 'outstation-cab',
    dining: 'restaurant',
    adventure: 'camping-site',
  };
  const defaultCategoryByDomain: Record<BusinessListing['domain'], BusinessListing['category']> = {
    stay: 'hotels-resorts',
    travel: 'taxi-travel-services',
    dining: 'restaurants-cafes',
    adventure: 'adventure-experiences',
  };

  const merged: BusinessListing = {
    ...(existing || {}),
    id: typeof raw.id === 'string' && raw.id.trim() ? raw.id.trim() : existing?.id || `biz-${slug}`,
    slug,
    isDemo: typeof raw.isDemo === 'boolean' ? raw.isDemo : existing?.isDemo ?? false,
    approvalStatus: 'approved',
    ...(typeof raw.isFreePilot === 'boolean'
      ? { isFreePilot: raw.isFreePilot }
      : existing?.isFreePilot !== undefined
        ? { isFreePilot: existing.isFreePilot }
        : {}),
    ...(typeof raw.registeredAt === 'string' && raw.registeredAt.trim()
      ? { registeredAt: raw.registeredAt.trim() }
      : existing?.registeredAt
        ? { registeredAt: existing.registeredAt }
        : {}),
    domain,
    subCategory: (typeof raw.subCategory === 'string'
      ? raw.subCategory
      : existing?.subCategory || defaultSubByDomain[domain]) as BusinessListing['subCategory'],
    name,
    category: (typeof raw.category === 'string'
      ? raw.category
      : existing?.category || defaultCategoryByDomain[domain]) as BusinessListing['category'],
    region: (typeof raw.region === 'string' ? raw.region : existing?.region || 'pune-region') as BusinessListing['region'],
    district: (typeof raw.district === 'string' ? raw.district : existing?.district || 'pune') as BusinessListing['district'],
    ...(typeof raw.talukaSlug === 'string' && raw.talukaSlug.trim()
      ? { talukaSlug: raw.talukaSlug.trim().toLowerCase() }
      : existing?.talukaSlug
        ? { talukaSlug: existing.talukaSlug }
        : {}),
    ...(Array.isArray(raw.destinationSlugs)
      ? {
          destinationSlugs: raw.destinationSlugs
            .filter((s): s is string => typeof s === 'string' && s.trim().length > 0)
            .map((s) => s.trim()),
        }
      : existing?.destinationSlugs
        ? { destinationSlugs: existing.destinationSlugs }
        : {}),
    location: normalizeLocalized(raw.location, existing?.location || { mr: 'महाराष्ट्र', hi: 'महाराष्ट्र', en: 'Maharashtra' }),
    planTier:
      raw.planTier === 'basic' || raw.planTier === 'standard' || raw.planTier === 'premium'
        ? raw.planTier
        : existing?.planTier || 'standard',
    ...(typeof raw.offersReferralDiscount === 'boolean'
      ? { offersReferralDiscount: raw.offersReferralDiscount }
      : existing?.offersReferralDiscount !== undefined
        ? { offersReferralDiscount: existing.offersReferralDiscount }
        : {}),
    ...(typeof raw.logo === 'string' && sanitizeAssetUrl(raw.logo, '')
      ? { logo: sanitizeAssetUrl(raw.logo, '') }
      : existing?.logo
        ? { logo: existing.logo }
        : {}),
    ...(raw.specialOffer !== undefined
      ? { specialOffer: normalizeLocalized(raw.specialOffer, existing?.specialOffer) }
      : existing?.specialOffer
        ? { specialOffer: existing.specialOffer }
        : {}),
    coverImage: sanitizeAssetUrl(raw.coverImage, existing?.coverImage || IMAGES.sahyadriFort),
    galleryImages:
      raw.galleryImages !== undefined
        ? normalizeGallery(raw.galleryImages, existing?.galleryImages || [])
        : existing?.galleryImages || [],
    shortSummary: normalizeLocalized(raw.shortSummary, existing?.shortSummary || name),
    description: normalizeLocalized(raw.description, existing?.description || normalizeLocalized(raw.shortSummary, name)),
    services:
      raw.services !== undefined
        ? normalizeLocalizedArray(raw.services, existing?.services || [])
        : existing?.services || [],
    highlights:
      raw.highlights !== undefined
        ? normalizeLocalizedArray(raw.highlights, existing?.highlights || [])
        : existing?.highlights || [],
    ...(Array.isArray(raw.roomTypes)
      ? { roomTypes: raw.roomTypes as BusinessListing['roomTypes'] }
      : existing?.roomTypes
        ? { roomTypes: existing.roomTypes }
        : {}),
    ...(raw.checkInOut !== undefined
      ? { checkInOut: normalizeLocalized(raw.checkInOut, existing?.checkInOut) }
      : existing?.checkInOut
        ? { checkInOut: existing.checkInOut }
        : {}),
    ...(raw.propertyAmenities !== undefined
      ? { propertyAmenities: normalizeLocalizedArray(raw.propertyAmenities, existing?.propertyAmenities || []) }
      : existing?.propertyAmenities
        ? { propertyAmenities: existing.propertyAmenities }
        : {}),
    ...(raw.foodType === 'veg' || raw.foodType === 'non-veg' || raw.foodType === 'both'
      ? { foodType: raw.foodType }
      : existing?.foodType
        ? { foodType: existing.foodType }
        : {}),
    ...(raw.cuisineTypes !== undefined
      ? { cuisineTypes: normalizeLocalizedArray(raw.cuisineTypes, existing?.cuisineTypes || []) }
      : existing?.cuisineTypes
        ? { cuisineTypes: existing.cuisineTypes }
        : {}),
    ...(raw.menuPhotos !== undefined
      ? { menuPhotos: normalizeGallery(raw.menuPhotos, existing?.menuPhotos || []) }
      : existing?.menuPhotos
        ? { menuPhotos: existing.menuPhotos }
        : {}),
    ...(raw.specialMenuItems !== undefined
      ? {
          specialMenuItems: normalizeSpecialMenuItems(
            raw.specialMenuItems,
            existing?.specialMenuItems || [],
          ),
        }
      : existing?.specialMenuItems
        ? { specialMenuItems: existing.specialMenuItems }
        : {}),
    ...(raw.tableBookingImages !== undefined
      ? {
          tableBookingImages: normalizeGallery(
            raw.tableBookingImages,
            existing?.tableBookingImages || [],
          ),
        }
      : existing?.tableBookingImages
        ? { tableBookingImages: existing.tableBookingImages }
        : {}),
    ...(raw.diningSpecialties !== undefined
      ? { diningSpecialties: normalizeLocalizedArray(raw.diningSpecialties, existing?.diningSpecialties || []) }
      : existing?.diningSpecialties
        ? { diningSpecialties: existing.diningSpecialties }
        : {}),
    ...(raw.approxCostPerPerson !== undefined
      ? { approxCostPerPerson: normalizeLocalized(raw.approxCostPerPerson, existing?.approxCostPerPerson) }
      : existing?.approxCostPerPerson
        ? { approxCostPerPerson: existing.approxCostPerPerson }
        : {}),
    ...(raw.operatingHours !== undefined
      ? { operatingHours: normalizeLocalized(raw.operatingHours, existing?.operatingHours) }
      : existing?.operatingHours
        ? { operatingHours: existing.operatingHours }
        : {}),
    ...(raw.weeklyOff !== undefined
      ? { weeklyOff: normalizeLocalized(raw.weeklyOff, existing?.weeklyOff) }
      : existing?.weeklyOff
        ? { weeklyOff: existing.weeklyOff }
        : {}),
    ...(raw.diningFacilities !== undefined
      ? { diningFacilities: normalizeLocalizedArray(raw.diningFacilities, existing?.diningFacilities || []) }
      : existing?.diningFacilities
        ? { diningFacilities: existing.diningFacilities }
        : {}),
    ...(raw.activityTypes !== undefined
      ? { activityTypes: normalizeLocalizedArray(raw.activityTypes, existing?.activityTypes || []) }
      : existing?.activityTypes
        ? { activityTypes: existing.activityTypes }
        : {}),
    ...(raw.adventureActivities !== undefined
      ? {
          adventureActivities: normalizeAdventureActivities(
            raw.adventureActivities,
            existing?.adventureActivities || [],
          ),
        }
      : existing?.adventureActivities
        ? { adventureActivities: existing.adventureActivities }
        : {}),
    ...(raw.activityDuration !== undefined
      ? { activityDuration: normalizeLocalized(raw.activityDuration, existing?.activityDuration) }
      : existing?.activityDuration
        ? { activityDuration: existing.activityDuration }
        : {}),
    ...(raw.approxPricing !== undefined
      ? { approxPricing: normalizeLocalized(raw.approxPricing, existing?.approxPricing) }
      : existing?.approxPricing
        ? { approxPricing: existing.approxPricing }
        : {}),
    ...(raw.availableDatesAndTimings !== undefined
      ? { availableDatesAndTimings: normalizeLocalized(raw.availableDatesAndTimings, existing?.availableDatesAndTimings) }
      : existing?.availableDatesAndTimings
        ? { availableDatesAndTimings: existing.availableDatesAndTimings }
        : {}),
    ...(raw.ageAndFitnessRequirements !== undefined
      ? { ageAndFitnessRequirements: normalizeLocalized(raw.ageAndFitnessRequirements, existing?.ageAndFitnessRequirements) }
      : existing?.ageAndFitnessRequirements
        ? { ageAndFitnessRequirements: existing.ageAndFitnessRequirements }
        : {}),
    ...(raw.adventureInclusions !== undefined
      ? { adventureInclusions: normalizeLocalizedArray(raw.adventureInclusions, existing?.adventureInclusions || []) }
      : existing?.adventureInclusions
        ? { adventureInclusions: existing.adventureInclusions }
        : {}),
    ...(raw.safetyInformation !== undefined
      ? { safetyInformation: normalizeLocalized(raw.safetyInformation, existing?.safetyInformation) }
      : existing?.safetyInformation
        ? { safetyInformation: existing.safetyInformation }
        : {}),
    ...(Array.isArray(raw.availableVehicles)
      ? { availableVehicles: raw.availableVehicles as BusinessListing['availableVehicles'] }
      : existing?.availableVehicles
        ? { availableVehicles: existing.availableVehicles }
        : {}),
    ...(raw.pickupHubs !== undefined
      ? { pickupHubs: normalizeLocalized(raw.pickupHubs, existing?.pickupHubs) }
      : existing?.pickupHubs
        ? { pickupHubs: existing.pickupHubs }
        : {}),
    ...(raw.inclusionsAndTollNote !== undefined
      ? { inclusionsAndTollNote: normalizeLocalized(raw.inclusionsAndTollNote, existing?.inclusionsAndTollNote) }
      : existing?.inclusionsAndTollNote
        ? { inclusionsAndTollNote: existing.inclusionsAndTollNote }
        : {}),
    ...(raw.policiesNote !== undefined
      ? { policiesNote: normalizeLocalized(raw.policiesNote, existing?.policiesNote) }
      : existing?.policiesNote
        ? { policiesNote: existing.policiesNote }
        : {}),
    ...(raw.address !== undefined
      ? { address: normalizeLocalized(raw.address, existing?.address) }
      : existing?.address
        ? { address: existing.address }
        : {}),
    ...(typeof raw.googleMapsUrl === 'string' && sanitizeAssetUrl(raw.googleMapsUrl, '')
      ? { googleMapsUrl: sanitizeAssetUrl(raw.googleMapsUrl, '') }
      : existing?.googleMapsUrl
        ? { googleMapsUrl: existing.googleMapsUrl }
        : {}),
    ...(typeof raw.videoUrl === 'string' && sanitizeAssetUrl(raw.videoUrl, '')
      ? { videoUrl: sanitizeAssetUrl(raw.videoUrl, '') }
      : existing?.videoUrl
        ? { videoUrl: existing.videoUrl }
        : {}),
    ...(raw.videoTitle !== undefined
      ? { videoTitle: normalizeLocalized(raw.videoTitle, existing?.videoTitle) }
      : existing?.videoTitle
        ? { videoTitle: existing.videoTitle }
        : {}),
    contactDisplay: {
      phonePlaceholder:
        typeof rawContact.phonePlaceholder === 'string'
          ? rawContact.phonePlaceholder
          : existing?.contactDisplay?.phonePlaceholder || '+91 98000 00000',
      whatsappNumber:
        typeof rawContact.whatsappNumber === 'string'
          ? rawContact.whatsappNumber
          : existing?.contactDisplay?.whatsappNumber || '919800000000',
      ownerEmail:
        typeof rawContact.ownerEmail === 'string'
          ? rawContact.ownerEmail
          : existing?.contactDisplay?.ownerEmail || 'bookings@bhatkantiexpress.in',
      whatsappAvailable:
        typeof rawContact.whatsappAvailable === 'boolean'
          ? rawContact.whatsappAvailable
          : existing?.contactDisplay?.whatsappAvailable ?? true,
      instagramHandle:
        typeof rawContact.instagramHandle === 'string'
          ? rawContact.instagramHandle
          : existing?.contactDisplay?.instagramHandle || '',
    },
    sampleTariffNote: normalizeLocalized(raw.sampleTariffNote, existing?.sampleTariffNote),
  };

  return merged;
}

function mergeCollectionBySlug<T extends { slug: string }>(
  baseline: T[],
  overrides: unknown[] | undefined,
  normalizer: (raw: Record<string, unknown>, existing?: T) => T | null,
): { items: T[]; changed: boolean } {
  if (!Array.isArray(overrides) || overrides.length === 0) {
    return { items: [...baseline], changed: false };
  }

  const order: string[] = [];
  const bySlug = new Map<string, T>();

  for (const item of baseline) {
    order.push(item.slug);
    bySlug.set(item.slug, item);
  }

  let changed = false;

  for (const rawEntry of overrides) {
    if (!isRecord(rawEntry)) continue;
    const rawSlug = typeof rawEntry.slug === 'string' ? rawEntry.slug.trim() : '';
    if (!rawSlug || !SAFE_SLUG_RE.test(rawSlug)) continue;

    const rawStatus = rawEntry.approvalStatus ?? rawEntry.status;
    if (
      rawEntry.deleted === true ||
      rawStatus === 'deleted' ||
      rawStatus === 'pending' ||
      rawStatus === 'rejected'
    ) {
      if (bySlug.delete(rawSlug)) {
        changed = true;
      }
      continue;
    }

    const existing = bySlug.get(rawSlug);
    const normalized = normalizer(rawEntry, existing);
    if (!normalized) continue;

    if (!existing) {
      order.push(normalized.slug);
    }
    bySlug.set(normalized.slug, normalized);
    changed = true;
  }

  const items: T[] = [];
  for (const slug of order) {
    const entry = bySlug.get(slug);
    if (entry) items.push(entry);
  }

  return { items, changed };
}

export function getBaselineContentDataset(): LiveContentDataset {
  return {
    destinations: [...BUILTIN_DESTINATIONS],
    blogs: [...BUILTIN_BLOGS],
    businesses: [...BUILTIN_BUSINESSES],
    version: 'builtin',
    hasLiveOverrides: false,
  };
}

export function mergeContentDataset(
  overrides: LiveContentOverrides,
  version: string = 'live',
): LiveContentDataset {
  const destResult = mergeCollectionBySlug(
    BUILTIN_DESTINATIONS,
    overrides.destinations,
    normalizeDestination,
  );
  const blogResult = mergeCollectionBySlug(BUILTIN_BLOGS, overrides.blogs, normalizeBlog);
  const bizResult = mergeCollectionBySlug(
    BUILTIN_BUSINESSES,
    overrides.businesses,
    normalizeBusiness,
  );

  const hasLiveOverrides = destResult.changed || blogResult.changed || bizResult.changed;

  return {
    destinations: destResult.items,
    blogs: blogResult.items,
    businesses: bizResult.items,
    version: hasLiveOverrides ? version : 'builtin',
    hasLiveOverrides,
  };
}

/**
 * Hydrates the shared DESTINATIONS, BLOG_ARTICLES, and DEMO_BUSINESSES arrays
 * in place on the client so every existing page component immediately renders
 * live JSON content from Hostinger without modifying individual page files.
 */
export function hydrateClientContentInPlace(dataset: Pick<LiveContentDataset, 'destinations' | 'blogs' | 'businesses'>): void {
  if (Array.isArray(dataset.destinations)) {
    DESTINATIONS.splice(0, DESTINATIONS.length, ...dataset.destinations);
  }
  if (Array.isArray(dataset.blogs)) {
    BLOG_ARTICLES.splice(0, BLOG_ARTICLES.length, ...dataset.blogs);
  }
  if (Array.isArray(dataset.businesses)) {
    DEMO_BUSINESSES.splice(0, DEMO_BUSINESSES.length, ...dataset.businesses);
  }
}
