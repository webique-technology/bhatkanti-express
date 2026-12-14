import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Crown,
  IndianRupee,
  Layers,
  MapPin,
  Search,
  Utensils,
  X,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import {
  DestinationContextBar,
  getExactDestinationHeading,
  getNearbySectionHeading,
  getNearbyTagPrefix,
} from '../components/DestinationContextBar';
import { DistrictFilterDropdown } from '../components/DistrictFilterDropdown';
import { SectionWave } from '../components/SectionWaves';
import {
  DEMO_BUSINESSES,
  FOOD_TYPE_LABELS,
  SUBSCRIPTION_TIER_LABELS,
  SUBSCRIPTION_TIER_RANK,
  isDiningBusiness,
} from '../data/businesses';
import { getDestinationBySlug } from '../data/destinations';
import { UI } from '../data/i18n';
import { IMAGES } from '../data/images';
import { MAHARASHTRA_DISTRICTS, getDistrictLabel } from '../data/maharashtraRegions';
import type { BusinessListing, DiningSubCategory, DistrictId, FoodType, Language } from '../types/content';
import {
  detectPlaceContextFromSearch,
  formatContextLocationLine,
  getBusinessNearbyLocationLabel,
  partitionBusinessesByDestinationContext,
} from '../utils/localBusinessPriority';

interface RestaurantsCafesPageProps {
  lang: Language;
  initialSub?: string;
  initialDistrict?: string;
  initialTaluka?: string;
  initialFrom?: string;
  onNavigate: (subpath: string) => void;
}

type DiningFilter = 'all' | DiningSubCategory;
type FoodFilter = 'all' | FoodType;

export const RESTAURANTS_SEO_FAQS = {
  mr: [
    {
      q: 'महाराष्ट्रातील रेस्टॉरंट्स, कॅफे आणि ढाबे कसे शोधावेत?',
      a: 'तुम्ही जिल्हा, पर्यटन स्थळ, पाककृती प्रकार, शाकाहारी/मांसाहारी पसंती किंवा उप-प्रकारानुसार (रेस्टॉरंट, कॅफे, ढाबा, फॅमिली रेस्टॉरंट) स्वतंत्र खाद्य व्यवसायांची माहिती पाहू शकता.',
    },
    {
      q: 'भटकंती एक्सप्रेसवर रेस्टॉरंट किंवा कॅफेसाठी थेट संपर्क करता येतो का?',
      a: 'होय. प्रत्येक रेस्टॉरंट किंवा कॅफे प्रोफाइलवर थेट कॉल, व्हॉट्सॲप आणि टेबल/ग्रुप चौकशी फॉर्म उपलब्ध आहे, कोणतेही मध्यस्थी शुल्क नाही.',
    },
  ],
  hi: [
    {
      q: 'महाराष्ट्र में रेस्तरां, कैफ़े और ढाबे कैसे खोजें?',
      a: 'आप जिला, पर्यटन स्थल, शाकाहारी/मांसाहारी विकल्प या उप-श्रेणी (रेस्तरां, कैफ़े, ढाबा, फैमिली रेस्तरां) के अनुसार स्वतंत्र भोजन स्थलों की जानकारी देख सकते हैं।',
    },
    {
      q: 'क्या भटकंती एक्सप्रेस पर रेस्तरां या कैफ़े से सीधे संपर्क किया जा सकता है?',
      a: 'हाँ। प्रत्येक प्रोफाइल पर सीधा कॉल, व्हाट्सऐप और टेबल/ग्रुप पूछताछ फॉर्म बिना किसी कमीशन के उपलब्ध है।',
    },
  ],
  en: [
    {
      q: 'How can I discover restaurants, cafes, and dhabas across Maharashtra?',
      a: 'Filter independent dining listings by destination, district, dining category (Restaurants, Cafes, Dhabas, Family Restaurants), and Veg/Non-Veg food preferences.',
    },
    {
      q: 'Can I contact restaurants or cafes directly through Bhatkanti Express?',
      a: 'Yes. Every dining profile provides direct call, WhatsApp, Google Maps directions, and table/group enquiry options with zero commission.',
    },
  ],
};

const COPY = {
  mr: {
    kicker: 'रेस्टॉरंट्स व कॅफे',
    title: 'महाराष्ट्रातील रेस्टॉरंट्स, कॅफे, ढाबे व फॅमिली डायनिंग',
    subtitle: 'अस्सल महाराष्ट्रीयन थाळी, हायवे ढाबे, व्हॅली-व्ह्यू कॅफे आणि फॅमिली रेस्टॉरंट्स जिल्हा व स्थळानुसार शोधा.',
    tabs: {
      all: 'सर्व रेस्टॉरंट्स व कॅफे',
      restaurant: 'रेस्टॉरंट्स',
      cafe: 'कॅफे',
      dhaba: 'ढाबे',
      'family-restaurant': 'फॅमिली रेस्टॉरंट्स',
      'other-dining': 'इतर खाद्य व्यवसाय',
    } as Record<DiningFilter, string>,
    foodFilterLabel: 'भोजन प्रकार',
    allFood: 'सर्व प्रकार',
    districtFilter: 'जिल्हा निवडा',
    searchPlaceholder: 'रेस्टॉरंट, कॅफे, ढाबा, पदार्थ, शहर किंवा जिल्हा शोधा...',
    viewDetails: 'तपशील पहा',
  },
  hi: {
    kicker: 'रेस्तरां व कैफ़े',
    title: 'महाराष्ट्र के रेस्तरां, कैफ़े, ढाबे व फैमिली डाइनिंग',
    subtitle: 'प्रामाणिक महाराष्ट्रीयन थाली, हाईवे ढाबे, वैली-व्यू कैफ़े और फैमिली रेस्तरां जिले व पर्यटन स्थल के अनुसार खोजें।',
    tabs: {
      all: 'सभी रेस्तरां व कैफ़े',
      restaurant: 'रेस्तरां',
      cafe: 'कैफ़े',
      dhaba: 'ढाबे',
      'family-restaurant': 'फैमिली रेस्तरां',
      'other-dining': 'अन्य भोजन व्यवसाय',
    } as Record<DiningFilter, string>,
    foodFilterLabel: 'भोजन प्रकार',
    allFood: 'सभी प्रकार',
    districtFilter: 'जिला चुनें',
    searchPlaceholder: 'रेस्तरां, कैफ़े, ढाबा, व्यंजन, शहर या जिला खोजें...',
    viewDetails: 'विवरण देखें',
  },
  en: {
    kicker: 'Restaurants & Cafes',
    title: 'Maharashtra Restaurants, Cafes, Dhabas & Family Dining',
    subtitle: 'Discover authentic regional thali restaurants, scenic cafes, highway dhabas, and family dining spots across Maharashtra.',
    tabs: {
      all: 'All Dining',
      restaurant: 'Restaurants',
      cafe: 'Cafes',
      dhaba: 'Dhabas',
      'family-restaurant': 'Family Restaurants',
      'other-dining': 'Other Dining',
    } as Record<DiningFilter, string>,
    foodFilterLabel: 'Food Type',
    allFood: 'All Food Types',
    districtFilter: 'District',
    searchPlaceholder: 'Search restaurant, cafe, dhaba, cuisine, city, or district...',
    viewDetails: 'View Details',
  },
};

const VALID_DINING_SUBS: DiningFilter[] = [
  'all',
  'restaurant',
  'cafe',
  'dhaba',
  'family-restaurant',
  'other-dining',
];

const FOOD_FILTERS: FoodFilter[] = ['all', 'veg', 'non-veg', 'both'];

export function RestaurantsCafesPage({
  lang,
  initialSub,
  initialDistrict,
  initialTaluka,
  initialFrom,
  onNavigate,
}: RestaurantsCafesPageProps) {
  const t = UI[lang];
  const copy = COPY[lang];

  const resolveInitialSub = (): DiningFilter => {
    if (initialSub && VALID_DINING_SUBS.includes(initialSub as DiningFilter)) {
      return initialSub as DiningFilter;
    }
    return 'all';
  };

  const resolveInitialDistrict = (): 'all' | DistrictId => {
    if (initialDistrict && MAHARASHTRA_DISTRICTS.some((d) => d.id === initialDistrict)) {
      return initialDistrict as DistrictId;
    }
    return 'all';
  };

  const hasIncomingContext = Boolean(initialTaluka || initialFrom || initialDistrict);
  const [activeSub, setActiveSub] = useState<DiningFilter>(resolveInitialSub);
  const [foodFilter, setFoodFilter] = useState<FoodFilter>('all');
  const [selectedDistrict, setSelectedDistrict] = useState<'all' | DistrictId>(resolveInitialDistrict);
  const [contextDismissed, setContextDismissed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setActiveSub(resolveInitialSub());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialSub]);

  useEffect(() => {
    setSelectedDistrict(resolveInitialDistrict());
    setContextDismissed(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialDistrict, initialTaluka, initialFrom]);

  const searchPlaceContext = useMemo(
    () => detectPlaceContextFromSearch(searchQuery),
    [searchQuery],
  );

  const isDestinationContextActive =
    (hasIncomingContext && !contextDismissed) || Boolean(searchPlaceContext);

  const resolvedContextDistrict: DistrictId | undefined =
    searchPlaceContext?.districtId ||
    (selectedDistrict !== 'all' ? selectedDistrict : undefined);
  const resolvedContextTaluka: string | undefined =
    searchPlaceContext?.talukaSlug || (!contextDismissed ? initialTaluka : undefined);
  const resolvedContextFrom: string | undefined =
    !searchPlaceContext && !contextDismissed ? initialFrom : undefined;

  const activeDestination = useMemo(
    () => (resolvedContextFrom ? getDestinationBySlug(resolvedContextFrom) : undefined),
    [resolvedContextFrom],
  );

  const diningListings = useMemo(
    () =>
      DEMO_BUSINESSES.filter(isDiningBusiness).sort(
        (a, b) => SUBSCRIPTION_TIER_RANK[b.planTier] - SUBSCRIPTION_TIER_RANK[a.planTier],
      ),
    [],
  );

  const districtCounts = useMemo(() => {
    const counts: Partial<Record<DistrictId, number>> = {};
    for (const item of diningListings) {
      counts[item.district] = (counts[item.district] || 0) + 1;
    }
    return counts;
  }, [diningListings]);

  const baseFiltered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return diningListings.filter((item) => {
      const subOk = activeSub === 'all' || item.subCategory === activeSub;
      const foodOk =
        foodFilter === 'all' ||
        item.foodType === foodFilter ||
        (foodFilter !== 'both' && item.foodType === 'both');
      const distOk =
        isDestinationContextActive ||
        selectedDistrict === 'all' ||
        item.district === selectedDistrict;
      if (!subOk || !foodOk || !distOk) return false;
      if (!q || searchPlaceContext) return true;
      const distInfo = MAHARASHTRA_DISTRICTS.find((d) => d.id === item.district);
      const haystack = [
        item.name.en,
        item.name.mr,
        item.name.hi,
        item.location.en,
        item.location.mr,
        item.location.hi,
        item.shortSummary.en,
        item.shortSummary.mr,
        item.shortSummary.hi,
        distInfo?.name.en || '',
        distInfo?.name.mr || '',
        distInfo?.name.hi || '',
        ...(item.cuisineTypes?.flatMap((c) => [c.en, c.mr, c.hi]) || []),
        ...(item.diningSpecialties?.flatMap((d) => [d.en, d.mr, d.hi]) || []),
        ...(item.diningFacilities?.flatMap((f) => [f.en, f.mr, f.hi]) || []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [
    diningListings,
    activeSub,
    foodFilter,
    selectedDistrict,
    isDestinationContextActive,
    searchQuery,
    searchPlaceContext,
  ]);

  const prioritized = useMemo(
    () =>
      partitionBusinessesByDestinationContext(baseFiltered, {
        active: isDestinationContextActive,
        districtId: resolvedContextDistrict,
        talukaSlug: resolvedContextTaluka,
        destinationSlug: resolvedContextFrom,
        nearbyDestinationSlugs: activeDestination?.nearbySlugs,
      }),
    [
      baseFiltered,
      isDestinationContextActive,
      resolvedContextDistrict,
      resolvedContextTaluka,
      resolvedContextFrom,
      activeDestination,
    ],
  );

  const localListings = prioritized.localItems;
  const nearbyListings = prioritized.nearbyItems;

  const activePlaceLabel = useMemo(() => {
    if (activeDestination) return activeDestination.name[lang];
    const locLine = formatContextLocationLine(resolvedContextDistrict, resolvedContextTaluka, lang);
    return locLine || (lang === 'mr' ? 'महाराष्ट्र' : lang === 'hi' ? 'महाराष्ट्र' : 'Maharashtra');
  }, [activeDestination, resolvedContextDistrict, resolvedContextTaluka, lang]);

  const handleDistrictChange = (next: 'all' | DistrictId) => {
    setContextDismissed(true);
    setSelectedDistrict(next);
  };

  const handleResetDestinationContext = () => {
    setContextDismissed(true);
    setSelectedDistrict('all');
    onNavigate('/restaurants-cafes');
  };

  const breadcrumbs = [
    { label: t.nav.home, subpath: '/' },
    { label: copy.kicker },
  ];

  const renderDiningCard = (item: BusinessListing, isNearbyCard = false) => {
    const cuisineOrDishes =
      item.cuisineTypes && item.cuisineTypes.length > 0
        ? item.cuisineTypes.slice(0, 3).map((c) => c[lang]).join(' · ')
        : item.diningSpecialties?.slice(0, 2).map((d) => d[lang]).join(' · ');

    return (
      <article
        key={item.id}
        className="group rounded-2xl overflow-hidden border border-paper-200 bg-white shadow-xs hover:shadow-xl card-hover-lift flex flex-col justify-between"
      >
        <div>
          <a
            href={`/${lang}/businesses/${item.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/businesses/${item.slug}`);
            }}
            className="relative aspect-[16/10] overflow-hidden bg-paper-200 block"
          >
            <img
              src={item.coverImage}
              alt={item.name[lang]}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-106"
            />
          </a>

          <div className="p-6 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p
                className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider ${
                  item.planTier === 'premium'
                    ? 'text-terracotta-700'
                    : item.planTier === 'standard'
                      ? 'text-sahyadri-800'
                      : 'text-ink-500'
                }`}
              >
                {item.planTier === 'premium' ? (
                  <Crown className="w-3.5 h-3.5 text-ochre-500" aria-hidden="true" />
                ) : item.planTier === 'standard' ? (
                  <Award className="w-3.5 h-3.5 text-sahyadri-800" aria-hidden="true" />
                ) : (
                  <Layers className="w-3.5 h-3.5 text-ink-500" aria-hidden="true" />
                )}
                <span>{SUBSCRIPTION_TIER_LABELS[item.planTier][lang]}</span>
              </p>

              {item.foodType && (
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-ink-700">
                  <span
                    aria-hidden="true"
                    className={`w-3 h-3 rounded-xs border flex items-center justify-center ${
                      item.foodType === 'veg'
                        ? 'border-emerald-700'
                        : item.foodType === 'non-veg'
                          ? 'border-red-700'
                          : 'border-amber-700'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        item.foodType === 'veg'
                          ? 'bg-emerald-700'
                          : item.foodType === 'non-veg'
                            ? 'bg-red-700'
                            : 'bg-amber-700'
                      }`}
                    />
                  </span>
                  <span>{FOOD_TYPE_LABELS[item.foodType][lang]}</span>
                </span>
              )}
            </div>

            {isNearbyCard && (
              <p className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-paper-100 border border-paper-200 text-[11px] font-semibold text-sahyadri-900">
                <MapPin className="w-3 h-3 text-terracotta-600 shrink-0" aria-hidden="true" />
                <span>
                  {getNearbyTagPrefix(lang)} {getBusinessNearbyLocationLabel(item, lang)}
                </span>
              </p>
            )}

            <h2 className="font-editorial text-2xl font-bold text-ink-900 group-hover:text-terracotta-700 transition-colors leading-[1.2]">
              <a
                href={`/${lang}/businesses/${item.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/businesses/${item.slug}`);
                }}
              >
                {item.name[lang]}
              </a>
            </h2>

            {cuisineOrDishes && (
              <p className="text-xs sm:text-sm font-semibold text-sahyadri-900 flex items-start gap-2 line-clamp-2">
                <Utensils className="w-4 h-4 text-terracotta-600 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{cuisineOrDishes}</span>
              </p>
            )}

            {(item.approxCostPerPerson || item.operatingHours) && (
              <div className="space-y-1 text-xs text-ink-600">
                {item.approxCostPerPerson && (
                  <p className="flex items-center gap-1.5">
                    <IndianRupee className="w-3.5 h-3.5 text-sahyadri-800 shrink-0" aria-hidden="true" />
                    <span>{item.approxCostPerPerson[lang]}</span>
                  </p>
                )}
                {item.operatingHours && (
                  <p className="flex items-center gap-1.5 line-clamp-1">
                    <Clock className="w-3.5 h-3.5 text-sahyadri-800 shrink-0" aria-hidden="true" />
                    <span>{item.operatingHours[lang]}</span>
                  </p>
                )}
              </div>
            )}

            {item.diningFacilities && item.diningFacilities.length > 0 && (
              <p className="text-xs text-ink-600 leading-relaxed flex items-start gap-2 line-clamp-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-sahyadri-800 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item.diningFacilities.slice(0, 3).map((f) => f[lang]).join(' · ')}</span>
              </p>
            )}

            <p className="text-xs font-medium text-ink-500 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-terracotta-600 shrink-0" aria-hidden="true" />
              <span>
                {item.location[lang]} ·{' '}
                <strong className="font-semibold text-ink-700">
                  {getDistrictLabel(item.district, lang)}
                </strong>
              </span>
            </p>
          </div>
        </div>

        <div className="px-6 pb-6">
          <a
            href={`/${lang}/businesses/${item.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/businesses/${item.slug}`);
            }}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-terracotta-600 text-white text-sm font-bold hover:bg-sahyadri-800 transition-colors"
          >
            <span>{copy.viewDetails}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </article>
    );
  };

  return (
    <div className="bg-white">
      {/* Warm Dining Hero */}
      <section className="relative bg-terracotta-700 text-white overflow-hidden">
        <img
          src={IMAGES.panchavatiGhats}
          alt={copy.title}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-25 mix-blend-multiply"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-terracotta-700/95 via-terracotta-600/85 to-sahyadri-950/92" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 space-y-5">
          <Breadcrumbs items={breadcrumbs} lang={lang} onNavigate={onNavigate} tone="dark" />
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-ochre-400">
              <Utensils className="w-4 h-4" aria-hidden="true" />
              <span>{copy.kicker}</span>
            </div>
            <h1 className="font-editorial text-4xl sm:text-5xl font-bold leading-tight">{copy.title}</h1>
            <p className="text-base sm:text-lg text-white/90 leading-relaxed">{copy.subtitle}</p>
          </div>
        </div>
      </section>

      <SectionWave fillClass="fill-white" bgClass="bg-terracotta-700" variant="curve" className="-mt-1" />

      {/* Main Content */}
      <section className="py-10 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Sub-Category Tabs, Food Type Filter, Search & District Filter */}
          <div className="space-y-4 pb-6 border-b border-paper-200">
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label={copy.title}>
              {VALID_DINING_SUBS.map((sub) => {
                const active = activeSub === sub;
                return (
                  <button
                    key={sub}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveSub(sub)}
                    className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-terracotta-600 text-white shadow-xs'
                        : 'bg-paper-50 text-ink-700 border border-paper-200 hover:border-terracotta-600 hover:text-terracotta-700'
                    }`}
                  >
                    {copy.tabs[sub]}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative flex-1">
                <Search
                  className="w-4 h-4 text-ink-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={copy.searchPlaceholder}
                  aria-label={copy.searchPlaceholder}
                  className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-paper-200 bg-white text-sm text-ink-900 placeholder:text-ink-400 focus:outline-none focus:border-sahyadri-800"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-800 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
                <select
                  aria-label={copy.foodFilterLabel}
                  value={foodFilter}
                  onChange={(e) => setFoodFilter(e.target.value as FoodFilter)}
                  className="px-3 py-2.5 rounded-xl border border-paper-200 bg-white text-xs sm:text-sm font-medium text-ink-800 focus:outline-none focus:border-sahyadri-800"
                >
                  {FOOD_FILTERS.map((ft) => (
                    <option key={ft} value={ft}>
                      {ft === 'all' ? copy.allFood : FOOD_TYPE_LABELS[ft][lang]}
                    </option>
                  ))}
                </select>

                <DistrictFilterDropdown
                  id="dining-district-filter"
                  lang={lang}
                  value={selectedDistrict}
                  onChange={handleDistrictChange}
                  districtCounts={districtCounts}
                  className="flex-1 sm:w-56"
                />
              </div>
            </div>

            {isDestinationContextActive && (
              <DestinationContextBar
                lang={lang}
                districtId={resolvedContextDistrict}
                talukaSlug={resolvedContextTaluka}
                destinationSlug={resolvedContextFrom}
                localCount={localListings.length}
                onReset={() => {
                  setSearchQuery('');
                  handleResetDestinationContext();
                }}
              />
            )}
          </div>

          {/* Strict Destination Priority Output: Priority 1 (Exact Destination) -> Priority 2 (Nearby) */}
          {localListings.length === 0 && nearbyListings.length === 0 ? (
            <div className="p-10 rounded-2xl bg-paper-50 border border-paper-200 text-center space-y-3">
              <p className="text-ink-700">{t.common.noResults}</p>
              <button
                type="button"
                onClick={() => {
                  setActiveSub('all');
                  setFoodFilter('all');
                  setSelectedDistrict('all');
                  setContextDismissed(true);
                  setSearchQuery('');
                }}
                className="text-sm font-semibold text-sahyadri-800 underline cursor-pointer"
              >
                {t.common.resetFilters}
              </button>
            </div>
          ) : (
            <div className="space-y-12">
              {localListings.length > 0 && (
                <div className="space-y-6">
                  {isDestinationContextActive && (
                    <h2 className="font-editorial text-2xl font-bold text-ink-900">
                      {getExactDestinationHeading(activePlaceLabel, lang)}
                    </h2>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                    {localListings.map((item) => renderDiningCard(item, false))}
                  </div>
                </div>
              )}

              {isDestinationContextActive && nearbyListings.length > 0 && (
                <div className="space-y-6 pt-6 border-t border-paper-200">
                  <h2 className="font-editorial text-2xl font-bold text-ink-900">
                    {getNearbySectionHeading(lang, activePlaceLabel)}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                    {nearbyListings.map((item) => renderDiningCard(item, true))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
