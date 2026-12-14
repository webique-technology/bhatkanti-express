import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BedDouble,
  Car,
  Compass,
  Crown,
  Info,
  Layers,
  MapPin,
  Search,
  Tent,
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
  SUBSCRIPTION_TIER_LABELS,
  SUBSCRIPTION_TIER_RANK,
  isAdventureBusiness,
  isDiningBusiness,
  isStayBusiness,
  isTravelBusiness,
} from '../data/businesses';
import { getDestinationBySlug } from '../data/destinations';
import { UI } from '../data/i18n';
import { MAHARASHTRA_DISTRICTS, getDistrictLabel } from '../data/maharashtraRegions';
import type { BusinessDomain, BusinessListing, DistrictId, Language } from '../types/content';
import {
  formatContextLocationLine,
  getBusinessNearbyLocationLabel,
  partitionBusinessesByDestinationContext,
} from '../utils/localBusinessPriority';

interface DirectoryPageProps {
  lang: Language;
  initialDistrict?: string;
  initialTaluka?: string;
  initialFrom?: string;
  onNavigate: (subpath: string) => void;
}

const HUB_COPY = {
  mr: {
    staysDoorTitle: 'हॉटेल्स, रिसॉर्ट्स आणि होमस्टे',
    staysDoorDesc: 'महाराष्ट्रातील स्वतंत्र हॉटेल्स, सह्याद्री रिसॉर्ट्स आणि होमस्टे उपप्रकारांसह.',
    diningDoorTitle: 'रेस्टॉरंट्स व कॅफे',
    diningDoorDesc: 'रेस्टॉरंट्स, कॅफे, ढाबे आणि फॅमिली डायनिंग — भोजन प्रकार, मेनू व लोकेशनसह.',
    travelDoorTitle: 'टॅक्सी सेवा आणि टूर पॅकेजेस',
    travelDoorDesc: 'स्वतंत्र लोकल टॅक्सी, आंतरशहर कॅब्स, वारसा व कोकण टूर पॅकेजेस.',
    adventureDoorTitle: 'ॲडव्हेंचर व अनुभव',
    adventureDoorDesc: 'कॅम्पिंग साईट्स, ट्रेकिंग, वॉटर अ‍ॅक्टिव्हिटीज, ग्लाम्पिंग व निसर्ग अनुभव.',
    openSection: 'स्वतंत्र विभाग पहा',
    allLabel: 'सर्व व्यवसाय',
    staysOnly: 'हॉटेल्स व निवास',
    diningOnly: 'रेस्टॉरंट्स व कॅफे',
    travelOnly: 'प्रवास व कॅब सेवा',
    adventureOnly: 'ॲडव्हेंचर व अनुभव',
    districtLabel: 'जिल्हा निवडा',
    allDistricts: 'सर्व ३६ जिल्हे',
    searchPlaceholder: 'व्यवसाय, हॉटेल, रेस्टॉरंट, कॅम्पिंग, ट्रॅव्हल्स, शहर किंवा जिल्हा शोधा...',
  },
  hi: {
    staysDoorTitle: 'होटल, रिसॉर्ट्स और होमस्टे',
    staysDoorDesc: 'महाराष्ट्र के स्वतंत्र होटल, सह्याद्रि रिसॉर्ट्स और होमस्टे उप-श्रेणियों सहित।',
    diningDoorTitle: 'रेस्तरां व कैफ़े',
    diningDoorDesc: 'रेस्तरां, कैफ़े, ढाबे और फैमिली रेस्तरां — भोजन प्रकार, मेनू व लोकेशन के साथ।',
    travelDoorTitle: 'टैक्सी सेवाएं और टूर पैकेज',
    travelDoorDesc: 'स्वतंत्र लोकल टैक्सी, इंटरसिटी कैब्स, विरासत व कोंकण टूर पैकेज।',
    adventureDoorTitle: 'एडवेंचर व अनुभव',
    adventureDoorDesc: 'कैंपिंग साइट्स, ट्रेकिंग, वाटर एक्टिविटीज, ग्लैंपिंग व आउटडोर अनुभव।',
    openSection: 'समर्पित अनुभाग देखें',
    allLabel: 'सभी व्यवसाय',
    staysOnly: 'होटल व निवास',
    diningOnly: 'रेस्तरां व कैफ़े',
    travelOnly: 'यात्रा व कैब सेवाएं',
    adventureOnly: 'एडवेंचर व अनुभव',
    districtLabel: 'जिला चुनें',
    allDistricts: 'सभी ३६ जिले',
    searchPlaceholder: 'व्यवसाय, होटल, रेस्तरां, कैंपिंग, ट्रैवल्स, शहर या जिला खोजें...',
  },
  en: {
    staysDoorTitle: 'Hotels, Resorts & Homestays',
    staysDoorDesc: 'Browse independent stays by Heritage Hotels, Sahyadri Resorts, and Homestays.',
    diningDoorTitle: 'Restaurants & Cafes',
    diningDoorDesc: 'Discover Restaurants, Cafes, Dhabas & Family Dining with cuisine, food type & menus.',
    travelDoorTitle: 'Travel Services & Tour Packages',
    travelDoorDesc: 'Explore independent Local Taxis, Outstation Cabs, Heritage & Coastal Packages.',
    adventureDoorTitle: 'Adventure & Experiences',
    adventureDoorDesc: 'Camping Sites, Trekking, Water Activities, Glamping & Nature Outdoor Experiences.',
    openSection: 'Open Dedicated Section',
    allLabel: 'All Businesses',
    staysOnly: 'Hotels & Stays',
    diningOnly: 'Restaurants & Cafes',
    travelOnly: 'Travel & Cabs',
    adventureOnly: 'Adventure & Experiences',
    districtLabel: 'District',
    allDistricts: 'All 36 Districts',
    searchPlaceholder: 'Search hotel, restaurant, camping, travels, city, or district...',
  },
};

export function DirectoryPage({
  lang,
  initialDistrict,
  initialTaluka,
  initialFrom,
  onNavigate,
}: DirectoryPageProps) {
  const t = UI[lang];
  const hub = HUB_COPY[lang];
  const resolveDistrict = (): 'all' | DistrictId => {
    if (initialDistrict && MAHARASHTRA_DISTRICTS.some((d) => d.id === initialDistrict)) {
      return initialDistrict as DistrictId;
    }
    return 'all';
  };
  const hasIncomingContext = Boolean(initialTaluka || initialFrom);
  const [domainFilter, setDomainFilter] = useState<'all' | BusinessDomain>('all');
  const [selectedDistrict, setSelectedDistrict] = useState<'all' | DistrictId>(resolveDistrict);
  const [contextDismissed, setContextDismissed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setSelectedDistrict(resolveDistrict());
    setContextDismissed(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialDistrict, initialTaluka, initialFrom]);

  const isDestinationContextActive = hasIncomingContext && !contextDismissed;
  const resolvedContextDistrict = selectedDistrict !== 'all' ? selectedDistrict : undefined;

  const activeDestination = useMemo(
    () => (initialFrom && !contextDismissed ? getDestinationBySlug(initialFrom) : undefined),
    [initialFrom, contextDismissed],
  );

  const sortedBusinesses = useMemo(
    () =>
      [...DEMO_BUSINESSES].sort(
        (a, b) => SUBSCRIPTION_TIER_RANK[b.planTier] - SUBSCRIPTION_TIER_RANK[a.planTier],
      ),
    [],
  );

  const districtCounts = useMemo(() => {
    const counts: Partial<Record<DistrictId, number>> = {};
    for (const b of sortedBusinesses) {
      counts[b.district] = (counts[b.district] || 0) + 1;
    }
    return counts;
  }, [sortedBusinesses]);

  const baseFiltered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return sortedBusinesses.filter((b) => {
      const domainOk =
        domainFilter === 'all' ||
        (domainFilter === 'stay' && isStayBusiness(b)) ||
        (domainFilter === 'dining' && isDiningBusiness(b)) ||
        (domainFilter === 'travel' && isTravelBusiness(b)) ||
        (domainFilter === 'adventure' && isAdventureBusiness(b));
      const distOk =
        isDestinationContextActive ||
        selectedDistrict === 'all' ||
        b.district === selectedDistrict;
      if (!domainOk || !distOk) return false;
      if (!q) return true;
      const distInfo = MAHARASHTRA_DISTRICTS.find((d) => d.id === b.district);
      const haystack = [
        b.name.en,
        b.name.mr,
        b.name.hi,
        b.location.en,
        b.location.mr,
        b.location.hi,
        b.shortSummary.en,
        b.shortSummary.mr,
        b.shortSummary.hi,
        distInfo?.name.en || '',
        distInfo?.name.mr || '',
        distInfo?.name.hi || '',
        ...b.services.flatMap((s) => [s.en, s.mr, s.hi]),
        ...(b.cuisineTypes?.flatMap((c) => [c.en, c.mr, c.hi]) || []),
        ...(b.activityTypes?.flatMap((a) => [a.en, a.mr, a.hi]) || []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [sortedBusinesses, domainFilter, selectedDistrict, isDestinationContextActive, searchQuery]);

  const prioritized = useMemo(
    () =>
      partitionBusinessesByDestinationContext(baseFiltered, {
        active: isDestinationContextActive,
        districtId: resolvedContextDistrict,
        talukaSlug: initialTaluka,
        destinationSlug: initialFrom,
        nearbyDestinationSlugs: activeDestination?.nearbySlugs,
      }),
    [baseFiltered, isDestinationContextActive, resolvedContextDistrict, initialTaluka, initialFrom, activeDestination],
  );

  const filtered = prioritized.localItems;
  const nearbyListings = prioritized.nearbyItems;

  const activePlaceLabel = useMemo(() => {
    if (activeDestination) return activeDestination.name[lang];
    const locLine = formatContextLocationLine(resolvedContextDistrict, initialTaluka, lang);
    return locLine || (lang === 'mr' ? 'महाराष्ट्र' : lang === 'hi' ? 'महाराष्ट्र' : 'Maharashtra');
  }, [activeDestination, resolvedContextDistrict, initialTaluka, lang]);

  const handleDistrictChange = (next: 'all' | DistrictId) => {
    setContextDismissed(true);
    setSelectedDistrict(next);
  };

  const handleResetDestinationContext = () => {
    setContextDismissed(true);
    setSelectedDistrict('all');
    onNavigate('/businesses');
  };

  const breadcrumbs = [
    { label: t.nav.home, subpath: '/' },
    { label: t.nav.directory },
  ];

  return (
    <div className="bg-white">
      {/* Emerald Directory Masthead */}
      <section className="bg-sahyadri-900 bg-topo-dark text-white pt-10 pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <Breadcrumbs items={breadcrumbs} lang={lang} onNavigate={onNavigate} tone="dark" />
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ochre-400">
                {t.sections.businessPreviewKicker}
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl font-bold leading-tight">
                {t.sections.businessPreviewTitle}
              </h1>
              <p className="text-base text-white/85 leading-relaxed">
                {t.sections.businessPreviewSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/list-your-business')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-terracotta-600 hover:bg-terracotta-700 text-white text-sm font-semibold transition-colors cursor-pointer shrink-0 self-start lg:self-auto"
            >
              <span>{t.sections.listYourBusinessCta}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <SectionWave fillClass="fill-white" bgClass="bg-sahyadri-900" variant="swell" className="-mt-1" />

      <section className="py-10 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Four Dedicated Entry Doors: Stays, Restaurants & Cafes, Travel, Adventure & Experiences */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <a
              href={`/${lang}/hotels-resorts`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/hotels-resorts');
              }}
              className="group p-6 sm:p-7 rounded-2xl bg-terracotta-700 text-white card-hover-lift flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center text-ochre-400">
                  <BedDouble className="w-5 h-5" />
                </div>
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold">{hub.staysDoorTitle}</h2>
                <p className="text-sm text-white/85 leading-relaxed">{hub.staysDoorDesc}</p>
              </div>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-ochre-400 group-hover:text-white transition-colors">
                <span>{hub.openSection}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </a>

            <a
              href={`/${lang}/restaurants-cafes`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/restaurants-cafes');
              }}
              className="group p-6 sm:p-7 rounded-2xl bg-[#8C3B2B] text-white card-hover-lift flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center text-ochre-400">
                  <Utensils className="w-5 h-5" />
                </div>
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold">{hub.diningDoorTitle}</h2>
                <p className="text-sm text-white/85 leading-relaxed">{hub.diningDoorDesc}</p>
              </div>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-ochre-400 group-hover:text-white transition-colors">
                <span>{hub.openSection}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </a>

            <a
              href={`/${lang}/travel-services`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/travel-services');
              }}
              className="group p-6 sm:p-7 rounded-2xl bg-monsoon-950 text-white card-hover-lift flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center text-ochre-400">
                  <Car className="w-5 h-5" />
                </div>
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold">{hub.travelDoorTitle}</h2>
                <p className="text-sm text-white/85 leading-relaxed">{hub.travelDoorDesc}</p>
              </div>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-ochre-400 group-hover:text-white transition-colors">
                <span>{hub.openSection}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </a>

            <a
              href={`/${lang}/adventure-experiences`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/adventure-experiences');
              }}
              className="group p-6 sm:p-7 rounded-2xl bg-sahyadri-900 text-white card-hover-lift flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center text-ochre-400">
                  <Tent className="w-5 h-5" />
                </div>
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold">{hub.adventureDoorTitle}</h2>
                <p className="text-sm text-white/85 leading-relaxed">{hub.adventureDoorDesc}</p>
              </div>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-ochre-400 group-hover:text-white transition-colors">
                <span>{hub.openSection}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </a>
          </div>

          {/* Demo Notice */}
          <div className="p-5 rounded-2xl bg-paper-50 border border-paper-200 flex items-start gap-3">
            <Info className="w-5 h-5 text-terracotta-600 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <p className="text-sm font-semibold text-ink-900">{t.directory.demoBannerTitle}</p>
              <p className="text-xs sm:text-sm text-ink-600 leading-relaxed">
                {t.directory.demoBannerBody}
              </p>
            </div>
          </div>

          {/* Domain Filter Tabs, Search Input & All-36-Districts Dropdown */}
          <div className="space-y-4 border-b border-paper-200 pb-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: 'all', label: hub.allLabel },
                    { id: 'stay', label: hub.staysOnly },
                    { id: 'dining', label: hub.diningOnly },
                    { id: 'travel', label: hub.travelOnly },
                    { id: 'adventure', label: hub.adventureOnly },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setDomainFilter(tab.id)}
                    className={`px-4 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                      domainFilter === tab.id
                        ? 'bg-sahyadri-800 text-white'
                        : 'bg-paper-50 text-ink-700 border border-paper-200 hover:border-sahyadri-800'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/tour-packages')}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-sahyadri-800 hover:text-terracotta-600 cursor-pointer"
              >
                <Compass className="w-4 h-4" />
                <span>{t.nav.tourPackages}</span>
              </button>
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
                  placeholder={hub.searchPlaceholder}
                  aria-label={hub.searchPlaceholder}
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
                <label htmlFor="directory-district-filter" className="text-xs font-semibold text-ink-600 whitespace-nowrap">
                  {hub.districtLabel}:
                </label>
                <DistrictFilterDropdown
                  id="directory-district-filter"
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
                talukaSlug={initialTaluka}
                destinationSlug={initialFrom}
                localCount={filtered.length}
                onReset={handleResetDestinationContext}
              />
            )}
          </div>

          {/* Complete Grid */}
          {(() => {
            const renderBizCard = (biz: BusinessListing, isNearbyCard = false) => (
              <a
                key={biz.id}
                href={`/${lang}/businesses/${biz.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/businesses/${biz.slug}`);
                }}
                className="group rounded-2xl overflow-hidden border border-paper-200 bg-white shadow-xs card-hover-lift flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-paper-200">
                  <img
                    src={biz.coverImage}
                    alt={biz.name[lang]}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  {biz.isDemo && (
                    <p className="absolute bottom-3 inset-x-4 text-[11px] font-semibold uppercase tracking-wider text-ochre-400">
                      {t.common.demoLabel}
                    </p>
                  )}
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <p
                      className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider ${
                        biz.planTier === 'premium'
                          ? 'text-terracotta-700'
                          : biz.planTier === 'standard'
                            ? 'text-sahyadri-800'
                            : 'text-ink-500'
                      }`}
                    >
                      {biz.planTier === 'premium' ? (
                        <Crown className="w-3.5 h-3.5 text-ochre-500" aria-hidden="true" />
                      ) : biz.planTier === 'standard' ? (
                        <Award className="w-3.5 h-3.5 text-sahyadri-800" aria-hidden="true" />
                      ) : (
                        <Layers className="w-3.5 h-3.5 text-ink-500" aria-hidden="true" />
                      )}
                      <span>{SUBSCRIPTION_TIER_LABELS[biz.planTier][lang]}</span>
                    </p>

                    {isNearbyCard && (
                      <p className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-paper-100 border border-paper-200 text-[11px] font-semibold text-sahyadri-900">
                        <MapPin className="w-3 h-3 text-terracotta-600 shrink-0" aria-hidden="true" />
                        <span>
                          {getNearbyTagPrefix(lang)} {getBusinessNearbyLocationLabel(biz, lang)}
                        </span>
                      </p>
                    )}

                    <p className="text-xs text-ink-500 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-terracotta-600 shrink-0" />
                      <span className="truncate">
                        {biz.location[lang]} · <strong className="text-ink-700">{getDistrictLabel(biz.district, lang)}</strong>
                      </span>
                    </p>
                    <h3 className="font-editorial text-xl font-bold leading-[1.2] text-ink-900 group-hover:text-sahyadri-800">
                      {biz.name[lang]}
                    </h3>
                    <p className="text-sm text-ink-600 line-clamp-2">{biz.shortSummary[lang]}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-sahyadri-800 group-hover:text-terracotta-600">
                    {t.common.viewDetails}
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </a>
            );

            if (filtered.length === 0 && nearbyListings.length === 0) {
              return (
                <div className="p-10 rounded-2xl bg-paper-50 border border-paper-200 text-center space-y-3">
                  <p className="text-ink-700">{t.common.noResults}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setDomainFilter('all');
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
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {filtered.map((biz) => renderBizCard(biz, false))}
                    </div>
                  </div>
                )}

                {isDestinationContextActive && nearbyListings.length > 0 && (
                  <div className="space-y-6 pt-6 border-t border-paper-200">
                    <h2 className="font-editorial text-2xl font-bold text-ink-900">
                      {getNearbySectionHeading(lang, activePlaceLabel)}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {nearbyListings.map((biz) => renderBizCard(biz, true))}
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
