export type Language = 'mr' | 'hi' | 'en';

export interface LocalizedText {
  mr: string;
  hi: string;
  en: string;
}

export type RegionId =
  | 'north-maharashtra'
  | 'konkan'
  | 'western-maharashtra'
  | 'pune-region'
  | 'mumbai-region'
  | 'marathwada'
  | 'vidarbha';

export type MaharashtraDivisionId =
  | 'konkan-division'
  | 'pune-division'
  | 'nashik-division'
  | 'sambhajinagar-division'
  | 'amravati-division'
  | 'nagpur-division';

export type DistrictId =
  | 'mumbai-city'
  | 'mumbai-suburban'
  | 'thane'
  | 'palghar'
  | 'raigad'
  | 'ratnagiri'
  | 'sindhudurg'
  | 'pune'
  | 'satara'
  | 'sangli'
  | 'solapur'
  | 'kolhapur'
  | 'nashik'
  | 'ahilyanagar'
  | 'dhule'
  | 'jalgaon'
  | 'nandurbar'
  | 'chhatrapati-sambhajinagar'
  | 'jalna'
  | 'beed'
  | 'latur'
  | 'dharashiv'
  | 'nanded'
  | 'parbhani'
  | 'hingoli'
  | 'amravati'
  | 'akola'
  | 'buldhana'
  | 'washim'
  | 'yavatmal'
  | 'nagpur'
  | 'wardha'
  | 'bhandara'
  | 'gondia'
  | 'chandrapur'
  | 'gadchiroli';

export interface DistrictInfo {
  id: DistrictId;
  divisionId: MaharashtraDivisionId;
  name: LocalizedText;
}

export type CategoryId =
  | 'nashik-famous-spots'
  | 'forts-history'
  | 'temples-heritage'
  | 'sahyadri-nature'
  | 'waterfalls'
  | 'konkan-beaches'
  | 'caves-architecture'
  | 'wildlife'
  | 'lakes-dams'
  | 'weekend-getaways';

export type DestinationLayoutType = 'fort' | 'temple' | 'nature' | 'coastal';

export interface RegionInfo {
  id: RegionId;
  name: LocalizedText;
  hubCities: LocalizedText;
  summary: LocalizedText;
  highlightCount: number;
}

export interface CategoryInfo {
  id: CategoryId;
  name: LocalizedText;
  shortDesc: LocalizedText;
}

export interface DistanceRoute {
  from: LocalizedText;
  distanceKm: string;
  routeSummary: LocalizedText;
}

export interface DestinationCoordinates {
  lat: string;
  lng: string;
  mapQuery: string;
}

export interface GalleryPhoto {
  src: string;
  caption: LocalizedText;
  alt?: LocalizedText;
}

export interface Destination {
  slug: string;
  layoutType: DestinationLayoutType;
  name: LocalizedText;
  district: LocalizedText;
  region: RegionId;
  categories: CategoryId[];
  nearNashik: boolean;
  weekendPick: boolean;
  featured: boolean;
  distanceFromNashikKm?: string;
  coordinates: DestinationCoordinates;
  coverImage: string;
  galleryImages: GalleryPhoto[];
  tagline: LocalizedText;
  introduction: LocalizedText;
  locationNote: LocalizedText;
  historyAndSignificance?: LocalizedText;
  kumbhMelaSignificance?: LocalizedText;
  seoTitle?: LocalizedText;
  seoDescription?: LocalizedText;
  attractionsAndArchitecture: LocalizedText[];
  howToReach: {
    road: LocalizedText;
    rail: LocalizedText;
    air: LocalizedText;
  };
  distances: DistanceRoute[];
  bestTime: LocalizedText;
  timingsAndFeesNote: LocalizedText;
  visitorInfo: LocalizedText;
  visitorTips: LocalizedText[];
  nearbySlugs: string[];
  relatedBlogSlugs: string[];
}

export interface BlogSection {
  heading: LocalizedText;
  body: LocalizedText;
  marginNote?: LocalizedText;
}

export interface BlogArticle {
  slug: string;
  title: LocalizedText;
  deck: LocalizedText;
  category: CategoryId;
  region: RegionId;
  coverImage: string;
  publishedDate: string;
  readTimeMinutes: number;
  featured: boolean;
  relatedDestinationSlug: string;
  sections: BlogSection[];
  practicalChecklist: LocalizedText[];
}

export type BusinessDomain = 'stay' | 'travel' | 'dining' | 'adventure';

export type BusinessCategory =
  | 'hotels-resorts'
  | 'homestays'
  | 'tour-packages'
  | 'taxi-travel-services'
  | 'restaurants'
  | 'restaurants-cafes'
  | 'adventure-experiences';

export type StaySubCategory =
  | 'heritage-hotel'
  | 'sahyadri-resort'
  | 'homestay'
  | 'pilgrim-stay'
  | 'restaurant';

export type DiningSubCategory =
  | 'restaurant'
  | 'cafe'
  | 'dhaba'
  | 'family-restaurant'
  | 'other-dining';

export type TravelSubCategory =
  | 'local-taxi'
  | 'outstation-cab'
  | 'heritage-package'
  | 'coastal-package';

export type AdventureSubCategory =
  | 'camping-site'
  | 'trekking-hiking'
  | 'adventure-activity'
  | 'water-activity'
  | 'adventure-park'
  | 'glamping'
  | 'nature-outdoor';

export type FoodType = 'veg' | 'non-veg' | 'both';

export type SubscriptionTier = 'basic' | 'standard' | 'premium';

export interface RoomTypeOption {
  id: string;
  name: LocalizedText;
  image?: string;
  bedType: LocalizedText;
  maxGuests: LocalizedText;
  acType: LocalizedText;
  viewOrSize: LocalizedText;
  mealPlan: LocalizedText;
  amenities: LocalizedText[];
  sampleRateNote: LocalizedText;
}

export interface VehicleOption {
  id: string;
  name: LocalizedText;
  image?: string;
  category: LocalizedText;
  seating: LocalizedText;
  acType: LocalizedText;
  luggageNote: LocalizedText;
  bestFor: LocalizedText;
  sampleRateNote: LocalizedText;
}

export interface SpecialMenuItem {
  id: string;
  name: LocalizedText;
  image: string;
  description?: LocalizedText;
  priceNote?: LocalizedText;
  foodTag?: FoodType;
}

export interface AdventureActivityItem {
  id: string;
  title: LocalizedText;
  image: string;
  safetyNote?: LocalizedText;
}

export type BusinessApprovalStatus = 'approved' | 'pending' | 'rejected' | 'deleted';

export interface BusinessListing {
  id: string;
  slug: string;
  /** True only for built-in sample/demo preview profiles; approved live listings use false. */
  isDemo?: boolean;
  /** Approval lifecycle status. Only 'approved' live non-demo listings count toward public totals & free pilot slots. */
  approvalStatus?: BusinessApprovalStatus;
  /** Optional marker indicating whether this approved business was onboarded under the First 20 Free Pilot. */
  isFreePilot?: boolean;
  /** Optional ISO timestamp of when the business registration was approved. */
  registeredAt?: string;
  domain: BusinessDomain;
  subCategory: StaySubCategory | TravelSubCategory | DiningSubCategory | AdventureSubCategory;
  name: LocalizedText;
  category: BusinessCategory;
  region: RegionId;
  district: DistrictId;
  /** Optional explicit taluka slug for exact destination-to-business priority matching */
  talukaSlug?: string;
  /** Optional explicit destination slugs directly served by this business */
  destinationSlugs?: string[];
  location: LocalizedText;
  planTier: SubscriptionTier;
  /** Optional opt-in/opt-out for the plan-linked customer referral discount (defaults to opted-in unless explicitly false). */
  offersReferralDiscount?: boolean;
  logo?: string;
  specialOffer?: LocalizedText;
  coverImage: string;
  galleryImages: GalleryPhoto[];
  shortSummary: LocalizedText;
  description: LocalizedText;
  services: LocalizedText[];
  highlights: LocalizedText[];
  /** Hotel / Resort / Homestay specific structured details (shown conditionally by subscription tier) */
  roomTypes?: RoomTypeOption[];
  checkInOut?: LocalizedText;
  propertyAmenities?: LocalizedText[];
  /** Restaurants & Cafes specific structured details */
  foodType?: FoodType;
  cuisineTypes?: LocalizedText[];
  menuPhotos?: GalleryPhoto[];
  specialMenuItems?: SpecialMenuItem[];
  tableBookingImages?: GalleryPhoto[];
  diningSpecialties?: LocalizedText[];
  approxCostPerPerson?: LocalizedText;
  operatingHours?: LocalizedText;
  weeklyOff?: LocalizedText;
  diningFacilities?: LocalizedText[];
  /** Adventure & Experiences specific structured details */
  activityTypes?: LocalizedText[];
  adventureActivities?: AdventureActivityItem[];
  activityDuration?: LocalizedText;
  approxPricing?: LocalizedText;
  availableDatesAndTimings?: LocalizedText;
  ageAndFitnessRequirements?: LocalizedText;
  adventureInclusions?: LocalizedText[];
  safetyInformation?: LocalizedText;
  /** Tours / Cabs / Packages specific structured details (shown conditionally by subscription tier) */
  availableVehicles?: VehicleOption[];
  pickupHubs?: LocalizedText;
  inclusionsAndTollNote?: LocalizedText;
  /** Shared useful policies */
  policiesNote?: LocalizedText;
  /** Optional full street address, Google Maps URL, and business video */
  address?: LocalizedText;
  googleMapsUrl?: string;
  videoUrl?: string;
  videoTitle?: LocalizedText;
  contactDisplay: {
    phonePlaceholder: string;
    whatsappNumber: string;
    ownerEmail: string;
    whatsappAvailable: boolean;
    instagramHandle: string;
  };
  sampleTariffNote: LocalizedText;
}

export interface LeadEnquiry {
  leadId: string;
  businessId: string;
  businessName: string;
  planTierViewed: SubscriptionTier;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  preferredMonth: string;
  message: string;
  /** Optional rich stay enquiry payload */
  stayDetails?: {
    checkInDate?: string;
    checkOutDate?: string;
    roomPreference?: string;
    adults?: string;
    children?: string;
    mealPreference?: string;
  };
  /** Optional rich travel / tour enquiry payload */
  travelDetails?: {
    pickupLocation?: string;
    dropOrRoute?: string;
    travelDate?: string;
    tripDays?: string;
    tripType?: string;
    vehiclePreference?: string;
    passengers?: string;
  };
  /** Optional rich adventure & experience enquiry payload */
  adventureDetails?: {
    activityPreference?: string;
    preferredDate?: string;
    participants?: string;
  };
  enquiryDate: string;
  sourcePage: string;
  utmSource: string;
  status: 'new_demo_recorded';
}

export type BillingCycle = 'monthly' | 'six_months' | 'yearly';

export interface SubscriptionPlan {
  id: SubscriptionTier;
  name: LocalizedText;
  monthlyPriceInr: string;
  sixMonthPriceInr: string;
  yearlyPriceInr: string;
  summary: LocalizedText;
  features: LocalizedText[];
  recommended?: boolean;
}

export interface InstagramReel {
  id: string;
  title: LocalizedText;
  location: LocalizedText;
  duration: string;
  thumbnail: string;
  videoPreviewUrl?: string;
  destinationSlug: string;
  instagramUrl: string;
  utmCampaign: string;
}
