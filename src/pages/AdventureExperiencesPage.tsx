import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Compass,
  Crown,
  IndianRupee,
  Layers,
  MapPin,
  Search,
  Tent,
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
  SUBSCRIPTION_TIER_LABELS,
  SUBSCRIPTION_TIER_RANK,
  isAdventureBusiness,
} from '../data/businesses';
import { getDestinationBySlug } from '../data/destinations';
import { UI } from '../data/i18n';
import { IMAGES } from '../data/images';
import { MAHARASHTRA_DISTRICTS, getDistrictLabel } from '../data/maharashtraRegions';
import type { AdventureSubCategory, BusinessListing, DistrictId, Language } from '../types/content';
import {
  detectPlaceContextFromSearch,
  formatContextLocationLine,
  getBusinessNearbyLocationLabel,
  partitionBusinessesByDestinationContext,
} from '../utils/localBusinessPriority';

interface AdventureExperiencesPageProps {
  lang: Language;
  initialSub?: string;
  initialDistrict?: string;
  initialTaluka?: string;
  initialFrom?: string;
  onNavigate: (subpath: string) => void;
}

type AdventureFilter = 'all' | AdventureSubCategory;

export const ADVENTURE_SEO_FAQS = {
  mr: [
    {
      q: 'महाराष्ट्रात कॅम्पिंग, ट्रेकिंग आणि वॉटर स्पोर्ट्स कसे शोधावेत?',
      a: 'भटकंती एक्सप्रेसवर तुम्ही जिल्हा, पर्यटन स्थळ आणि अ‍ॅक्टिव्हिटी प्रकारानुसार (कॅम्पिंग, ट्रेकिंग, वॉटर अ‍ॅक्टिव्हिटीज, ग्लाम्पिंग, ॲडव्हेंचर पार्क्स) स्वतंत्र आयोजक शोधू शकता.',
    },
    {
      q: 'ॲडव्हेंचर व अनुभवासाठी सुरक्षा आणि वयाची माहिती कुठे पाहता येते?',
      a: 'प्रत्येक ॲडव्हेंचर प्रोफाइलवर कालावधी, अंदाजे दर, उपलब्ध तारखा, वय व फिटनेस आवश्यकता आणि सुरक्षा मार्गदर्शक तत्त्वे स्पष्टपणे दिली जातात.',
    },
  ],
  hi: [
    {
      q: 'महाराष्ट्र में कैंपिंग, ट्रेकिंग और वाटर स्पोर्ट्स कैसे खोजें?',
      a: 'भटकंती एक्सप्रेस पर आप जिले, पर्यटन स्थल और गतिविधि प्रकार (कैंपिंग, ट्रेकिंग, वाटर एक्टिविटीज, ग्लैंपिंग, एडवेंचर पार्क) के अनुसार स्वतंत्र आयोजकों की जानकारी देख सकते हैं।',
    },
    {
      q: 'एडवेंचर गतिविधियों के लिए सुरक्षा और आयु की जानकारी कहाँ मिलती है?',
      a: 'प्रत्येक एडवेंचर प्रोफाइल पर अवधि, अनुमानित शुल्क, उपलब्ध तिथियाँ, आयु व फिटनेस आवश्यकता और सुरक्षा निर्देश स्पष्ट रूप से दिखाए जाते हैं।',
    },
  ],
  en: [
    {
      q: 'How can I find camping, trekking, and water sports experiences in Maharashtra?',
      a: 'Browse independent outdoor operators on Bhatkanti Express filtered by destination, district, and experience type including camping sites, trekking, water activities, glamping, and adventure parks.',
    },
    {
      q: 'Are safety details and age requirements shown on Adventure & Experiences profiles?',
      a: 'Yes. Whenever provided by the operator, each profile displays duration, approximate pricing, schedules, age & fitness requirements, inclusions, and safety guidelines.',
    },
  ],
};

const COPY = {
  mr: {
    kicker: 'ॲडव्हेंचर व अनुभव',
    title: 'महाराष्ट्रातील कॅम्पिंग, ट्रेकिंग, वॉटर स्पोर्ट्स व ॲडव्हेंचर अनुभव',
    subtitle: 'सह्याद्रीतील कॅम्पिंग साईट्स, गाईडेड ट्रेक्स, कोकणातील वॉटर स्पोर्ट्स, ग्लाम्पिंग व निसर्ग अनुभव थेट आयोजकांकडून शोधा.',
    tabs: {
      all: 'सर्व अनुभव',
      'camping-site': 'कॅम्पिंग साईट्स',
      'trekking-hiking': 'ट्रेकिंग व हायकिंग',
      'adventure-activity': 'ॲडव्हेंचर अ‍ॅक्टिव्हिटीज',
      'water-activity': 'वॉटर अ‍ॅक्टिव्हिटीज',
      'adventure-park': 'ॲडव्हेंचर पार्क्स',
      glamping: 'ग्लाम्पिंग',
      'nature-outdoor': 'निसर्ग व आउटडोअर',
    } as Record<AdventureFilter, string>,
    districtFilter: 'जिल्हा निवडा',
    searchPlaceholder: 'कॅम्पिंग, ट्रेकिंग, स्कूबा, ग्लाम्पिंग, शहर किंवा जिल्हा शोधा...',
    viewDetails: 'तपशील पहा',
  },
  hi: {
    kicker: 'एडवेंचर व अनुभव',
    title: 'महाराष्ट्र में कैंपिंग, ट्रेकिंग, वाटर स्पोर्ट्स व एडवेंचर अनुभव',
    subtitle: 'सह्याद्रि कैंपिंग साइट्स, गाइडेड ट्रेक्स, कोंकण वाटर स्पोर्ट्स, ग्लैंपिंग और प्रकृति अनुभव सीधे आयोजकों से खोजें।',
    tabs: {
      all: 'सभी अनुभव',
      'camping-site': 'कैंपिंग साइट्स',
      'trekking-hiking': 'ट्रेकिंग व हाइकिंग',
      'adventure-activity': 'एडवेंचर गतिविधियाँ',
      'water-activity': 'वाटर एक्टिविटीज',
      'adventure-park': 'एडवेंचर पार्क',
      glamping: 'ग्लैंपिंग',
      'nature-outdoor': 'प्रकृति व आउटडोर',
    } as Record<AdventureFilter, string>,
    districtFilter: 'जिला चुनें',
    searchPlaceholder: 'कैंपिंग, ट्रेकिंग, स्कूबा, ग्लैंपिंग, शहर या जिला खोजें...',
    viewDetails: 'विवरण देखें',
  },
  en: {
    kicker: 'Adventure & Experiences',
    title: 'Maharashtra Camping, Trekking, Water Sports & Outdoor Experiences',
    subtitle: 'Discover independent camping sites, guided Sahyadri treks, Konkan water activities, glamping, and adventure parks across Maharashtra.',
    tabs: {
      all: 'All Experiences',
      'camping-site': 'Camping Sites',
      'trekking-hiking': 'Trekking & Hiking',
      'adventure-activity': 'Adventure Activities',
      'water-activity': 'Water Activities',
      'adventure-park': 'Adventure Parks',
      glamping: 'Glamping',
      'nature-outdoor': 'Nature & Outdoor',
    } as Record<AdventureFilter, string>,
    districtFilter: 'District',
    searchPlaceholder: 'Search camping, trekking, scuba, glamping, city, or district...',
    viewDetails: 'View Details',
  },
};

const VALID_ADVENTURE_SUBS: AdventureFilter[] = [
  'all',
  'camping-site',
  'trekking-hiking',
  'adventure-activity',
  'water-activity',
  'adventure-park',
  'glamping',
  'nature-outdoor',
];

export function AdventureExperiencesPage({
  lang,
  initialSub,
  initialDistrict,
  initialTaluka,
  initialFrom,
  onNavigate,
}: AdventureExperiencesPageProps) {
  const t = UI[lang];
  const copy = COPY[lang];

  const resolveInitialSub = (): AdventureFilter => {
    if (initialSub && VALID_ADVENTURE_SUBS.includes(initialSub as AdventureFilter)) {
      return initialSub as AdventureFilter;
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
  const [activeSub, setActiveSub] = useState<AdventureFilter>(resolveInitialSub);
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

  const adventureListings = useMemo(
    () =>
      DEMO_BUSINESSES.filter(isAdventureBusiness).sort(
        (a, b) => SUBSCRIPTION_TIER_RANK[b.planTier] - SUBSCRIPTION_TIER_RANK[a.planTier],
      ),
    [],
  );

  const districtCounts = useMemo(() => {
    const counts: Partial<Record<DistrictId, number>> = {};
    for (const item of adventureListings) {
      counts[item.district] = (counts[item.district] || 0) + 1;
    }
    return counts;
  }, [adventureListings]);

  const baseFiltered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return adventureListings.filter((item) => {
      const subOk = activeSub === 'all' || item.subCategory === activeSub;
      const distOk =
        isDestinationContextActive ||
        selectedDistrict === 'all' ||
        item.district === selectedDistrict;
      if (!subOk || !distOk) return false;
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
        ...(item.activityTypes?.flatMap((a) => [a.en, a.mr, a.hi]) || []),
        ...(item.adventureInclusions?.flatMap((i) => [i.en, i.mr, i.hi]) || []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [adventureListings, activeSub, selectedDistrict, isDestinationContextActive, searchQuery, searchPlaceContext]);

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
    onNavigate('/adventure-experiences');
  };

  const breadcrumbs = [
    { label: t.nav.home, subpath: '/' },
    { label: copy.kicker },
  ];

  const renderAdventureCard = (item: BusinessListing, isNearbyCard = false) => (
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

          {isNearbyCard && (
            <p className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-paper-100 border border-paper-200 text-[11px] font-semibold text-sahyadri-900">
              <MapPin className="w-3 h-3 text-terracotta-600 shrink-0" aria-hidden="true" />
              <span>
                {getNearbyTagPrefix(lang)} {getBusinessNearbyLocationLabel(item, lang)}
              </span>
            </p>
          )}

          <h2 className="font-editorial text-2xl font-bold text-ink-900 group-hover:text-sahyadri-800 transition-colors leading-[1.2]">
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

          {item.activityTypes && item.activityTypes.length > 0 && (
            <p className="text-xs sm:text-sm font-semibold text-sahyadri-900 flex items-start gap-2 line-clamp-2">
              <Compass className="w-4 h-4 text-sahyadri-800 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{item.activityTypes.slice(0, 3).map((a) => a[lang]).join(' · ')}</span>
            </p>
          )}

          {(item.activityDuration || item.approxPricing) && (
            <div className="space-y-1 text-xs text-ink-600">
              {item.activityDuration && (
                <p className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-sahyadri-800 shrink-0" aria-hidden="true" />
                  <span>{item.activityDuration[lang]}</span>
                </p>
              )}
              {item.approxPricing && (
                <p className="flex items-center gap-1.5">
                  <IndianRupee className="w-3.5 h-3.5 text-terracotta-600 shrink-0" aria-hidden="true" />
                  <span>{item.approxPricing[lang]}</span>
                </p>
              )}
            </div>
          )}

          {item.adventureInclusions && item.adventureInclusions.length > 0 && (
            <p className="text-xs text-ink-600 leading-relaxed flex items-start gap-2 line-clamp-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-sahyadri-800 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{item.adventureInclusions.slice(0, 3).map((inc) => inc[lang]).join(' · ')}</span>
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
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-sahyadri-800 text-white text-sm font-bold hover:bg-terracotta-600 transition-colors"
        >
          <span>{copy.viewDetails}</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </article>
  );

  return (
    <div className="bg-white">
      {/* Sahyadri Forest Adventure Hero */}
      <section className="relative bg-sahyadri-950 bg-topo-dark text-white overflow-hidden">
        <img
          src={IMAGES.sahyadriWaterfall}
          alt={copy.title}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-26"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-sahyadri-950/95 via-sahyadri-900/85 to-monsoon-950/88" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 space-y-5">
          <Breadcrumbs items={breadcrumbs} lang={lang} onNavigate={onNavigate} tone="dark" />
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-ochre-400">
              <Tent className="w-4 h-4" aria-hidden="true" />
              <span>{copy.kicker}</span>
            </div>
            <h1 className="font-editorial text-4xl sm:text-5xl font-bold leading-tight">{copy.title}</h1>
            <p className="text-base sm:text-lg text-white/88 leading-relaxed">{copy.subtitle}</p>
          </div>
        </div>
      </section>

      <SectionWave fillClass="fill-white" bgClass="bg-sahyadri-950" variant="ridge" className="-mt-1" />

      {/* Main Content */}
      <section className="py-10 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Sub-Category Tabs, Search & District Filter */}
          <div className="space-y-4 pb-6 border-b border-paper-200">
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label={copy.title}>
              {VALID_ADVENTURE_SUBS.map((sub) => {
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
                        ? 'bg-sahyadri-800 text-white shadow-xs'
                        : 'bg-paper-50 text-ink-700 border border-paper-200 hover:border-sahyadri-800 hover:text-sahyadri-900'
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

              <div className="flex items-center gap-2 shrink-0">
                <label htmlFor="adventure-district-filter" className="text-xs font-semibold text-ink-600 whitespace-nowrap">
                  {copy.districtFilter}:
                </label>
                <DistrictFilterDropdown
                  id="adventure-district-filter"
                  lang={lang}
                  value={selectedDistrict}
                  onChange={handleDistrictChange}
                  districtCounts={districtCounts}
                  className="flex-1 sm:w-60"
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
                    {localListings.map((item) => renderAdventureCard(item, false))}
                  </div>
                </div>
              )}

              {isDestinationContextActive && nearbyListings.length > 0 && (
                <div className="space-y-6 pt-6 border-t border-paper-200">
                  <h2 className="font-editorial text-2xl font-bold text-ink-900">
                    {getNearbySectionHeading(lang, activePlaceLabel)}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                    {nearbyListings.map((item) => renderAdventureCard(item, true))}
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
