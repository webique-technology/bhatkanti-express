import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Award, Car, CheckCircle2, Compass, Crown, Layers, MapPin, Search, X } from 'lucide-react';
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
  isTravelBusiness,
} from '../data/businesses';
import { getDestinationBySlug } from '../data/destinations';
import { UI } from '../data/i18n';
import { IMAGES } from '../data/images';
import { MAHARASHTRA_DISTRICTS, getDistrictLabel } from '../data/maharashtraRegions';
import type { BusinessListing, DistrictId, Language, TravelSubCategory } from '../types/content';
import {
  detectPlaceContextFromSearch,
  formatContextLocationLine,
  getBusinessNearbyLocationLabel,
  partitionBusinessesByDestinationContext,
} from '../utils/localBusinessPriority';

interface TravelServicesPageProps {
  lang: Language;
  initialMode?: 'all' | 'packages';
  initialSub?: string;
  initialDistrict?: string;
  initialTaluka?: string;
  initialFrom?: string;
  onNavigate: (subpath: string) => void;
}

type TravelFilter = 'all' | 'packages-only' | TravelSubCategory;

export const TRAVEL_SEO_FAQS = {
  mr: [
    {
      q: 'भटकंती एक्सप्रेस स्वतः टूर पॅकेज किंवा टॅक्सी सेवा चालवते का?',
      a: 'नाही. भटकंती एक्सप्रेस स्वतः टूर ऑपरेटर किंवा कॅब एजन्सी नाही. आम्ही प्रवाशांना महाराष्ट्रातील स्वतंत्र नोंदणीकृत टॅक्सी सेवा व टूर ऑपरेटर्स शोधण्यासाठी माहितीपूर्ण व्यासपीठ देतो.',
    },
    {
      q: 'टूर्स आणि ट्रॅव्हल्सच्या पानावर कोणती वाहने उपलब्ध आहेत हे कसे कळेल?',
      a: 'प्रत्येक ट्रॅव्हल ऑपरेटरच्या तपशील पृष्ठावर उपलब्ध वाहनांची यादी (सेडान, एर्टिगा/इनोव्हा एसयूव्ही, टेम्पो ट्रॅव्हलर), आसन क्षमता आणि थेट चौकशी फॉर्म दिसतो.',
    },
  ],
  hi: [
    {
      q: 'क्या भटकंती एक्सप्रेस स्वयं टूर पैकेज या टैक्सी सेवा संचालित करता है?',
      a: 'नहीं। भटकंती एक्सप्रेस कोई ट्रैवल एजेंसी या टूर ऑपरेटर नहीं है। हम यात्रियों को महाराष्ट्र के स्वतंत्र कैब व टूर ऑपरेटरों से सीधे जुड़ने का मंच प्रदान करते हैं।',
    },
    {
      q: 'यात्रा के लिए कौन-कौन से वाहन उपलब्ध हैं, यह कैसे देखें?',
      a: 'प्रत्येक ट्रैवल प्रोफाइल पर उपलब्ध वाहनों की सूची (सेडान, अर्टिगा/इनोवा एसयूवी, टेम्पो ट्रैवलर), सीटिंग क्षमता और विस्तृत पूछताछ फॉर्म दिया जाता है।',
    },
  ],
  en: [
    {
      q: 'Does Bhatkanti Express operate tours, cabs, or travel packages?',
      a: 'No. Bhatkanti Express is a Maharashtra travel information and independent business discovery platform with zero booking commission.',
    },
    {
      q: 'Can I see available vehicles before sending a travel enquiry?',
      a: 'Yes. Travel listing pages display available vehicle types (AC Sedan, Innova SUV, Tempo Traveller), seating capacity, and direct route enquiry forms.',
    },
  ],
};

const COPY = {
  mr: {
    kicker: 'टूर्स आणि ट्रॅव्हल्स',
    titleAll: 'महाराष्ट्रातील टूर्स, ट्रॅव्हल्स आणि कॅब सेवा',
    titlePackages: 'महाराष्ट्र टूर पॅकेजेस',
    subtitle: 'उपलब्ध वाहने, सेवा आणि लोकेशननुसार स्वतंत्र ट्रॅव्हल व टॅक्सी सेवा शोधा.',
    tabs: {
      all: 'सर्व सेवा',
      'local-taxi': 'लोकल टॅक्सी',
      'outstation-cab': 'आंतरशहर कॅब्स',
      'packages-only': 'टूर पॅकेजेस',
      'heritage-package': 'वारसा पॅकेज',
      'coastal-package': 'कोकण पॅकेज',
    } as Record<TravelFilter, string>,
    districtFilter: 'जिल्हा निवडा',
    allDistricts: 'सर्व ३६ जिल्हे',
    searchPlaceholder: 'ट्रॅव्हल्स, कॅब, वाहन, शहर किंवा जिल्हा शोधा...',
    viewDetails: 'तपशील पहा',
  },
  hi: {
    kicker: 'टूर्स और ट्रैवल्स',
    titleAll: 'महाराष्ट्र के टूर्स, ट्रैवल्स और कैब सेवाएं',
    titlePackages: 'महाराष्ट्र टूर पैकेज',
    subtitle: 'उपलब्ध वाहन प्रकार, सेवा और जिले के अनुसार स्वतंत्र ट्रैवल सेवाएं खोजें।',
    tabs: {
      all: 'सभी सेवाएं',
      'local-taxi': 'लोकल टैक्सी',
      'outstation-cab': 'आउटस्टेशन कैब',
      'packages-only': 'टूर पैकेज',
      'heritage-package': 'विरासत पैकेज',
      'coastal-package': 'कोंकण पैकेज',
    } as Record<TravelFilter, string>,
    districtFilter: 'जिला चुनें',
    allDistricts: 'सभी ३६ जिले',
    searchPlaceholder: 'ट्रैवल्स, कैब, वाहन, शहर या जिला खोजें...',
    viewDetails: 'विवरण देखें',
  },
  en: {
    kicker: 'Tours & Travels',
    titleAll: 'Maharashtra Tours, Travels & Cab Services',
    titlePackages: 'Maharashtra Tour Packages',
    subtitle: 'Browse independent travel operators by vehicle type, service, and district.',
    tabs: {
      all: 'All Services',
      'local-taxi': 'Local Taxi',
      'outstation-cab': 'Outstation Cabs',
      'packages-only': 'Tour Packages',
      'heritage-package': 'Heritage Tours',
      'coastal-package': 'Coastal Tours',
    } as Record<TravelFilter, string>,
    districtFilter: 'District',
    allDistricts: 'All 36 Districts',
    searchPlaceholder: 'Search travels, cab, vehicle, city, or district...',
    viewDetails: 'View Details',
  },
};

const VALID_TRAVEL_SUBS: TravelFilter[] = [
  'all',
  'local-taxi',
  'outstation-cab',
  'packages-only',
  'heritage-package',
  'coastal-package',
];

export function TravelServicesPage({
  lang,
  initialMode = 'all',
  initialSub,
  initialDistrict,
  initialTaluka,
  initialFrom,
  onNavigate,
}: TravelServicesPageProps) {
  const t = UI[lang];
  const copy = COPY[lang];

  const resolveInitialFilter = (): TravelFilter => {
    if (initialSub && VALID_TRAVEL_SUBS.includes(initialSub as TravelFilter)) {
      return initialSub as TravelFilter;
    }
    return initialMode === 'packages' ? 'packages-only' : 'all';
  };

  const resolveInitialDistrict = (): 'all' | DistrictId => {
    if (initialDistrict && MAHARASHTRA_DISTRICTS.some((d) => d.id === initialDistrict)) {
      return initialDistrict as DistrictId;
    }
    return 'all';
  };

  const hasIncomingContext = Boolean(initialTaluka || initialFrom || initialDistrict);
  const [activeSub, setActiveSub] = useState<TravelFilter>(resolveInitialFilter);
  const [selectedDistrict, setSelectedDistrict] = useState<'all' | DistrictId>(resolveInitialDistrict);
  const [contextDismissed, setContextDismissed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setActiveSub(resolveInitialFilter());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialMode, initialSub]);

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

  const travelListings = useMemo(
    () =>
      DEMO_BUSINESSES.filter(isTravelBusiness).sort(
        (a, b) => SUBSCRIPTION_TIER_RANK[b.planTier] - SUBSCRIPTION_TIER_RANK[a.planTier],
      ),
    [],
  );

  const districtCounts = useMemo(() => {
    const counts: Partial<Record<DistrictId, number>> = {};
    for (const s of travelListings) {
      counts[s.district] = (counts[s.district] || 0) + 1;
    }
    return counts;
  }, [travelListings]);

  const baseFiltered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return travelListings.filter((item) => {
      const subOk =
        activeSub === 'all' ||
        (activeSub === 'packages-only' && item.category === 'tour-packages') ||
        item.subCategory === activeSub;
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
        ...item.services.flatMap((s) => [s.en, s.mr, s.hi]),
        ...(item.availableVehicles?.flatMap((v) => [
          v.name.en,
          v.name.mr,
          v.name.hi,
          v.category.en,
          v.category.mr,
          v.category.hi,
        ]) || []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [travelListings, activeSub, selectedDistrict, isDestinationContextActive, searchQuery, searchPlaceContext]);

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

  const filtered = prioritized.localItems;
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
    onNavigate(initialMode === 'packages' ? '/tour-packages' : '/travel-services');
  };

  const breadcrumbs = [
    { label: t.nav.home, subpath: '/' },
    { label: initialMode === 'packages' ? copy.titlePackages : copy.kicker },
  ];

  return (
    <div className="bg-white">
      {/* Monsoon Teal Hero */}
      <section className="relative bg-monsoon-950 bg-topo-dark text-white overflow-hidden">
        <img
          src={IMAGES.sahyadriFort}
          alt={copy.titleAll}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-24"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-monsoon-950/95 via-monsoon-950/85 to-sahyadri-950/85" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 space-y-5">
          <Breadcrumbs items={breadcrumbs} lang={lang} onNavigate={onNavigate} tone="dark" />
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-ochre-400">
              {initialMode === 'packages' ? <Compass className="w-4 h-4" /> : <Car className="w-4 h-4" />}
              <span>{copy.kicker}</span>
            </div>
            <h1 className="font-editorial text-4xl sm:text-5xl font-bold leading-tight">
              {initialMode === 'packages' ? copy.titlePackages : copy.titleAll}
            </h1>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed">{copy.subtitle}</p>
          </div>
        </div>
      </section>

      <SectionWave fillClass="fill-white" bgClass="bg-monsoon-950" variant="ridge" className="-mt-1" />

      {/* Main Content */}
      <section className="py-10 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Sub-Category Tabs, Search Filter & All-36-Districts Dropdown */}
          <div className="space-y-4 pb-6 border-b border-paper-200">
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label={copy.titleAll}>
              {VALID_TRAVEL_SUBS.map((sub) => {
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
                        ? 'bg-monsoon-900 text-white shadow-xs'
                        : 'bg-paper-50 text-ink-700 border border-paper-200 hover:border-monsoon-900 hover:text-monsoon-900'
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
                <label htmlFor="travel-district-filter" className="text-xs font-semibold text-ink-600 whitespace-nowrap">
                  {copy.districtFilter}:
                </label>
                <DistrictFilterDropdown
                  id="travel-district-filter"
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
                localCount={filtered.length}
                onReset={() => {
                  setSearchQuery('');
                  handleResetDestinationContext();
                }}
              />
            )}
          </div>

          {/* Streamlined Tour Cards: Strict Priority 1 (Exact Destination) -> Priority 2 (Nearby) */}
          {(() => {
            const renderTravelCard = (svc: BusinessListing, isNearbyCard = false) => (
              <article
                key={svc.id}
                className="group rounded-2xl overflow-hidden border border-paper-200 bg-white shadow-xs hover:shadow-xl card-hover-lift flex flex-col justify-between"
              >
                <div>
                  {/* 1. Clean Image (No overlays/badges) */}
                  <a
                    href={`/${lang}/businesses/${svc.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/businesses/${svc.slug}`);
                    }}
                    className="relative aspect-[16/10] overflow-hidden bg-paper-200 block"
                  >
                    <img
                      src={svc.coverImage}
                      alt={svc.name[lang]}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-106"
                    />
                  </a>

                  <div className="p-6 space-y-3.5">
                    {/* Chosen Subscription Package Label */}
                    <p
                      className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider ${
                        svc.planTier === 'premium'
                          ? 'text-terracotta-700'
                          : svc.planTier === 'standard'
                            ? 'text-sahyadri-800'
                            : 'text-ink-500'
                      }`}
                    >
                      {svc.planTier === 'premium' ? (
                        <Crown className="w-3.5 h-3.5 text-ochre-500" aria-hidden="true" />
                      ) : svc.planTier === 'standard' ? (
                        <Award className="w-3.5 h-3.5 text-sahyadri-800" aria-hidden="true" />
                      ) : (
                        <Layers className="w-3.5 h-3.5 text-ink-500" aria-hidden="true" />
                      )}
                      <span>{SUBSCRIPTION_TIER_LABELS[svc.planTier][lang]}</span>
                    </p>

                    {isNearbyCard && (
                      <p className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-paper-100 border border-paper-200 text-[11px] font-semibold text-sahyadri-900">
                        <MapPin className="w-3 h-3 text-terracotta-600 shrink-0" aria-hidden="true" />
                        <span>
                          {getNearbyTagPrefix(lang)} {getBusinessNearbyLocationLabel(svc, lang)}
                        </span>
                      </p>
                    )}

                    {/* 2. Title */}
                    <h2 className="font-editorial text-2xl font-bold text-ink-900 group-hover:text-sahyadri-800 transition-colors leading-[1.2]">
                      <a
                        href={`/${lang}/businesses/${svc.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/businesses/${svc.slug}`);
                        }}
                      >
                        {svc.name[lang]}
                      </a>
                    </h2>

                    {/* 3. Vehicle Type */}
                    {svc.availableVehicles && svc.availableVehicles.length > 0 && (
                      <p className="text-xs sm:text-sm font-semibold text-sahyadri-900 flex items-start gap-2">
                        <Car className="w-4 h-4 text-sahyadri-800 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{svc.availableVehicles.map((v) => v.category[lang]).join(' · ')}</span>
                      </p>
                    )}

                    {/* 4. Service */}
                    {svc.services[0] && (
                      <p className="text-xs sm:text-sm text-ink-600 leading-relaxed flex items-start gap-2 line-clamp-2">
                        <CheckCircle2 className="w-4 h-4 text-terracotta-600 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{svc.services[0][lang]}</span>
                      </p>
                    )}

                    {/* 5. District & Location */}
                    <p className="text-xs font-medium text-ink-500 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-terracotta-600 shrink-0" aria-hidden="true" />
                      <span>
                        {svc.location[lang]} ·{' '}
                        <strong className="font-semibold text-ink-700">
                          {getDistrictLabel(svc.district, lang)}
                        </strong>
                      </span>
                    </p>
                  </div>
                </div>

                {/* 6. Detail Page Button */}
                <div className="px-6 pb-6">
                  <a
                    href={`/${lang}/businesses/${svc.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/businesses/${svc.slug}`);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-sahyadri-800 text-white text-sm font-bold hover:bg-terracotta-600 transition-colors"
                  >
                    <span>{copy.viewDetails}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </article>
            );

            if (filtered.length === 0 && nearbyListings.length === 0) {
              return (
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
              );
            }

            return (
              <div className="space-y-12">
                {filtered.length > 0 && (
                  <div className="space-y-6">
                    {isDestinationContextActive && (
                      <h2 className="font-editorial text-2xl font-bold text-ink-900">
                        {getExactDestinationHeading(activePlaceLabel, lang)}
                      </h2>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                      {filtered.map((svc) => renderTravelCard(svc, false))}
                    </div>
                  </div>
                )}

                {isDestinationContextActive && nearbyListings.length > 0 && (
                  <div className="space-y-6 pt-6 border-t border-paper-200">
                    <h2 className="font-editorial text-2xl font-bold text-ink-900">
                      {getNearbySectionHeading(lang, activePlaceLabel)}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                      {nearbyListings.map((svc) => renderTravelCard(svc, true))}
                    </div>
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      </section>
    </div>
  );
}
