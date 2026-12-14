import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  BedDouble,
  Car,
  Compass,
  Crown,
  Home,
  Layers,
  MapPin,
  Search,
  Sparkles,
  Tent,
  Utensils,
  X,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SectionWave } from '../components/SectionWaves';
import {
  DEMO_BUSINESSES,
  FOOD_TYPE_LABELS,
  SUBSCRIPTION_TIER_LABELS,
} from '../data/businesses';
import { UI } from '../data/i18n';
import { getDistrictLabel } from '../data/maharashtraRegions';
import type { BusinessListing, Language } from '../types/content';
import {
  buildSearchableLocationOptions,
  searchAllServicesByLocation,
  type LocationServiceCategoryId,
  type SearchableLocationOption,
} from '../utils/locationServicesSearch';

interface LocationSearchPageProps {
  lang: Language;
  initialLocationQuery?: string;
  onNavigate: (subpath: string) => void;
}

const COPY = {
  mr: {
    kicker: 'प्रवाशांसाठी सर्व सेवा एकाच ठिकाणी',
    title: 'ठिकाणानुसार सर्व प्रवास सेवा शोधा',
    subtitle:
      'तुम्ही भेट देऊ इच्छित असलेले ठिकाण निवडा किंवा शोधा (उदा. इगतपुरी, त्र्यंबकेश्वर, नाशिक, तार्कर्ली) — त्या ठिकाणातील सर्व उपलब्ध हॉटेल्स, होमस्टे, रेस्टॉरंट्स, टॅक्सी, टूर्स व ॲडव्हेंचर सेवा एकाच स्क्रीनवर पहा.',
    breadcrumb: 'ठिकाणानुसार सेवा शोध',
    searchPlaceholder: 'ठिकाण किंवा जिल्हा शोधा (उदा. इगतपुरी, नाशिक, त्र्यंबकेश्वर, तार्कर्ली)...',
    searchBtn: 'शोधा',
    popularLabel: 'लोकप्रिय ठिकाणे निवडा:',
    allCategoriesTab: 'सर्व उपलब्ध सेवा',
    resultsHeading: (place: string, count: number) => `${place} मधील उपलब्ध सेवा (${count})`,
    resultsSubnote: 'फक्त निवडलेल्या ठिकाणातील सक्रिय सेवा · प्रीमियम → स्टँडर्ड → बेसिक प्राधान्यक्रमानुसार',
    viewCategoryLink: 'विभाग पहा',
    servicesAvailableSuffix: 'सेवा उपलब्ध',
    emptyPromptTitle: 'तुमचे पुढील प्रवास ठिकाण निवडा',
    emptyPromptBody:
      'वरील शोध बॉक्समध्ये कोणतेही ठिकाण टाइप करा किंवा लोकप्रिय ठिकाणांमधून निवडा आणि त्या ठिकाणातील सर्व उपलब्ध हॉटेल्स, रेस्टॉरंट्स, कॅब्स व ॲडव्हेंचर सेवा एकाच ठिकाणी पहा.',
    noServicesTitle: (place: string) => `“${place}” मध्ये सध्या कोणतीही नोंदणीकृत सेवा उपलब्ध नाही`,
    noServicesBody:
      'आम्ही फक्त निवडलेल्या ठिकाणातीलच अधिकृत सेवा दाखवतो. कृपया इतर जवळचे ठिकाण किंवा खालील उपलब्ध ठिकाणे निवडा.',
    tryAvailableLabel: 'सध्या सेवा उपलब्ध असलेली ठिकाणे:',
    clearBtn: 'शोध बदला',
    tierHint: 'प्रीमियम → स्टँडर्ड → बेसिक',
  },
  hi: {
    kicker: 'यात्रियों के लिए सभी सेवाएँ एक ही स्थान पर',
    title: 'लोकेशन के अनुसार सभी यात्रा सेवाएँ खोजें',
    subtitle:
      'अपना गंतव्य चुनें या खोजें (जैसे इगतपुरी, त्र्यंबकेश्वर, नाशिक, तार्कर्ली) — उस स्थान पर उपलब्ध सभी होटल, होमस्टे, रेस्तरां, कैब, टूर और एडवेंचर सेवाएँ एक साथ एक ही स्क्रीन पर देखें।',
    breadcrumb: 'लोकेशन सेवा खोज',
    searchPlaceholder: 'स्थान या जिला खोजें (जैसे इगतपुरी, नाशिक, त्र्यंबकेश्वर, तार्कर्ली)...',
    searchBtn: 'खोजें',
    popularLabel: 'लोकप्रिय गंतव्य चुनें:',
    allCategoriesTab: 'सभी उपलब्ध सेवाएँ',
    resultsHeading: (place: string, count: number) => `${place} में उपलब्ध सेवाएँ (${count})`,
    resultsSubnote: 'केवल चयनित स्थान की सक्रिय सेवाएँ · प्रीमियम → स्टैंडर्ड → बेसिक प्राथमिकता क्रम में',
    viewCategoryLink: 'सभी देखें',
    servicesAvailableSuffix: 'सेवाएँ उपलब्ध',
    emptyPromptTitle: 'अपना अगला यात्रा गंतव्य चुनें',
    emptyPromptBody:
      'ऊपर खोज बॉक्स में स्थान लिखें या नीचे लोकप्रिय स्थानों में से चुनें और वहाँ उपलब्ध सभी होटल, रेस्तरां, टैक्सी व एडवेंचर सेवाएँ एक साथ देखें।',
    noServicesTitle: (place: string) => `“${place}” में अभी कोई सक्रिय सेवा सूचीबद्ध नहीं है`,
    noServicesBody:
      'हम केवल चयनित स्थान के ही व्यवसाय दिखाते हैं। कृपया नीचे उपलब्ध गंतव्यों में से कोई स्थान चुनें।',
    tryAvailableLabel: 'वर्तमान में सक्रिय गंतव्य:',
    clearBtn: 'खोज बदलें',
    tierHint: 'प्रीमियम → स्टैंडर्ड → बेसिक',
  },
  en: {
    kicker: 'Traveller All-in-One Discovery',
    title: 'Search All Services by Location',
    subtitle:
      'Search or select any Maharashtra destination (e.g., Igatpuri, Trimbakeshwar, Nashik, Tarkarli) to view every available hotel, homestay, restaurant, cab, tour, and adventure listing from that exact location on one screen.',
    breadcrumb: 'Location Search',
    searchPlaceholder: 'Search destination or district (e.g. Igatpuri, Nashik, Tarkarli)...',
    searchBtn: 'Search',
    popularLabel: 'Popular destinations:',
    allCategoriesTab: 'All Services',
    resultsHeading: (place: string, count: number) => `Available Services in ${place} (${count})`,
    resultsSubnote: 'Showing only active listings in this location · Ordered Premium → Standard → Basic',
    viewCategoryLink: 'Browse category',
    servicesAvailableSuffix: 'services',
    emptyPromptTitle: 'Choose your destination to explore all local services',
    emptyPromptBody:
      'Type any Maharashtra destination above or pick a popular spot below to view all available stays, dining, transport, and adventure services from that location together.',
    noServicesTitle: (place: string) => `No active services listed in "${place}" yet`,
    noServicesBody:
      'We only display businesses available in your selected location and never mix in unrelated places. Try one of the active destinations below.',
    tryAvailableLabel: 'Destinations with active listings:',
    clearBtn: 'Change location',
    tierHint: 'Premium → Standard → Basic',
  },
};

function getCategoryIcon(id: LocationServiceCategoryId) {
  switch (id) {
    case 'hotels-resorts':
      return BedDouble;
    case 'homestays':
      return Home;
    case 'restaurants-cafes':
      return Utensils;
    case 'tours-travels':
      return Compass;
    case 'car-taxi':
      return Car;
    case 'adventure-experiences':
      return Tent;
    default:
      return Sparkles;
  }
}

export function LocationSearchPage({
  lang,
  initialLocationQuery = '',
  onNavigate,
}: LocationSearchPageProps) {
  const t = UI[lang];
  const C = COPY[lang];

  const locationOptions = useMemo(
    () => buildSearchableLocationOptions(DEMO_BUSINESSES),
    [],
  );

  // Popular quick-pick destinations that actually have active services
  const popularLocations = useMemo(() => {
    const talukasWithListings = locationOptions.filter(
      (opt) => opt.kind === 'taluka' && opt.activeCount > 0,
    );
    const districtsWithListings = locationOptions.filter(
      (opt) =>
        opt.kind === 'district' &&
        opt.activeCount > 0 &&
        !talukasWithListings.some((tOpt) => tOpt.talukaSlug === opt.districtId),
    );
    return [...talukasWithListings, ...districtsWithListings].slice(0, 6);
  }, [locationOptions]);

  const resolveInitialOption = (rawQuery: string): SearchableLocationOption | null => {
    const q = rawQuery.trim().toLowerCase();
    if (!q) return null;
    return (
      locationOptions.find(
        (opt) =>
          opt.talukaSlug === q ||
          opt.destinationSlug === q ||
          (opt.kind === 'district' && opt.districtId === q) ||
          opt.label.en.toLowerCase() === q ||
          opt.label.mr.toLowerCase() === q ||
          opt.label.hi.toLowerCase() === q,
      ) || null
    );
  };

  const [inputValue, setInputValue] = useState<string>(() => {
    const matched = resolveInitialOption(initialLocationQuery);
    return matched ? matched.label[lang] : initialLocationQuery;
  });
  const [selectedOption, setSelectedOption] = useState<SearchableLocationOption | null>(() =>
    resolveInitialOption(initialLocationQuery),
  );
  const [committedQuery, setCommittedQuery] = useState<string>(initialLocationQuery.trim());
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<
    'all' | LocationServiceCategoryId
  >('all');
  const searchBoxRef = useRef<HTMLDivElement>(null);

  // Sync if URL query parameter changes
  useEffect(() => {
    const matched = resolveInitialOption(initialLocationQuery);
    setSelectedOption(matched);
    setCommittedQuery(initialLocationQuery.trim());
    setInputValue(matched ? matched.label[lang] : initialLocationQuery);
    setActiveCategoryFilter('all');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialLocationQuery, lang]);

  // Close suggestions dropdown on outside click
  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const suggestions = useMemo(() => {
    const q = inputValue.trim().toLowerCase();
    const list = q
      ? locationOptions.filter((opt) => opt.searchKeywords.includes(q))
      : locationOptions.filter((opt) => opt.activeCount > 0 || opt.kind === 'taluka');

    // Prioritize locations with active listings first, then talukas/destinations before full districts
    const kindWeight = (k: SearchableLocationOption['kind']) =>
      k === 'taluka' ? 3 : k === 'destination' ? 2 : 1;

    return [...list]
      .sort((a, b) => {
        if ((b.activeCount > 0 ? 1 : 0) !== (a.activeCount > 0 ? 1 : 0)) {
          return (b.activeCount > 0 ? 1 : 0) - (a.activeCount > 0 ? 1 : 0);
        }
        if (b.activeCount !== a.activeCount) return b.activeCount - a.activeCount;
        return kindWeight(b.kind) - kindWeight(a.kind);
      })
      .slice(0, 8);
  }, [inputValue, locationOptions]);

  const hasSearched = Boolean(selectedOption || committedQuery);

  const searchResults = useMemo(() => {
    if (selectedOption) {
      return searchAllServicesByLocation(DEMO_BUSINESSES, selectedOption, lang);
    }
    if (committedQuery) {
      return searchAllServicesByLocation(DEMO_BUSINESSES, committedQuery, lang);
    }
    return { matchedLocationLabel: '', totalCount: 0, groups: [] };
  }, [selectedOption, committedQuery, lang]);

  const visibleGroups = useMemo(() => {
    if (activeCategoryFilter === 'all') return searchResults.groups;
    return searchResults.groups.filter((g) => g.category.id === activeCategoryFilter);
  }, [searchResults.groups, activeCategoryFilter]);

  const selectLocationOption = (option: SearchableLocationOption) => {
    setSelectedOption(option);
    setInputValue(option.label[lang]);
    setCommittedQuery(option.label[lang]);
    setActiveCategoryFilter('all');
    setDropdownOpen(false);

    const paramVal = option.talukaSlug || option.destinationSlug || option.districtId || option.label.en;
    onNavigate(`/search?location=${encodeURIComponent(paramVal)}`);
  };

  const handleSubmitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    const exactMatch = resolveInitialOption(trimmed);
    if (exactMatch) {
      selectLocationOption(exactMatch);
      return;
    }
    setSelectedOption(null);
    setCommittedQuery(trimmed);
    setActiveCategoryFilter('all');
    setDropdownOpen(false);
    onNavigate(`/search?location=${encodeURIComponent(trimmed)}`);
  };

  const handleClear = () => {
    setInputValue('');
    setSelectedOption(null);
    setCommittedQuery('');
    setActiveCategoryFilter('all');
    onNavigate('/search');
  };

  const renderBusinessCard = (biz: BusinessListing) => (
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

      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3.5">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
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

            {biz.foodType && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-paper-100 border border-paper-200 text-[10px] font-semibold text-ink-700">
                <span
                  className={`w-2 h-2 rounded-full ${
                    biz.foodType === 'veg'
                      ? 'bg-emerald-700'
                      : biz.foodType === 'non-veg'
                        ? 'bg-red-700'
                        : 'bg-amber-700'
                  }`}
                />
                <span>{FOOD_TYPE_LABELS[biz.foodType][lang]}</span>
              </span>
            )}
          </div>

          <p className="text-xs text-ink-500 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-terracotta-600 shrink-0" aria-hidden="true" />
            <span className="truncate">
              {biz.location[lang]} · <strong className="text-ink-700">{getDistrictLabel(biz.district, lang)}</strong>
            </span>
          </p>

          <h3 className="font-editorial text-lg sm:text-xl font-bold text-ink-900 group-hover:text-sahyadri-800 leading-[1.2]">
            {biz.name[lang]}
          </h3>

          <p className="text-xs sm:text-sm text-ink-600 line-clamp-2 leading-relaxed">
            {biz.shortSummary[lang]}
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-sahyadri-800 group-hover:text-terracotta-600">
          <span>{t.common.viewDetails}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </span>
      </div>
    </a>
  );

  return (
    <div className="bg-white">
      {/* Emerald Location Search Header */}
      <section className="bg-sahyadri-900 bg-topo-dark text-white pt-8 sm:pt-10 pb-12 sm:pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <Breadcrumbs
            items={[{ label: t.nav.home, subpath: '/' }, { label: C.breadcrumb }]}
            lang={lang}
            onNavigate={onNavigate}
            tone="dark"
          />

          <div className="max-w-3xl space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ochre-400">
              {C.kicker}
            </p>
            <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              {C.title}
            </h1>
            <p className="text-sm sm:text-base text-white/85 leading-relaxed">
              {C.subtitle}
            </p>
          </div>

          {/* Search Input with Instant Location Autocomplete */}
          <div ref={searchBoxRef} className="relative max-w-3xl pt-1">
            <form
              onSubmit={handleSubmitSearch}
              className="flex items-stretch gap-2 bg-white rounded-2xl p-1.5 shadow-xl border border-white/20"
            >
              <div className="relative flex-1 flex items-center min-w-0">
                <Search
                  className="w-4 h-4 sm:w-5 sm:h-5 text-sahyadri-800 absolute left-3 sm:left-4 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={inputValue}
                  onFocus={() => setDropdownOpen(true)}
                  onChange={(e) => {
                    setInputValue(e.target.value);
                    setDropdownOpen(true);
                  }}
                  placeholder={C.searchPlaceholder}
                  aria-label={C.searchPlaceholder}
                  className="w-full pl-10 sm:pl-12 pr-9 py-2.5 sm:py-3 text-sm sm:text-base text-ink-900 placeholder:text-ink-400 bg-transparent focus:outline-none"
                />
                {inputValue && (
                  <button
                    type="button"
                    onClick={handleClear}
                    aria-label={t.common.close}
                    className="absolute right-2.5 p-1 text-ink-400 hover:text-ink-800 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              <button
                type="submit"
                className="px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-terracotta-600 hover:bg-terracotta-700 text-white text-xs sm:text-sm font-bold shrink-0 transition-colors cursor-pointer"
              >
                {C.searchBtn}
              </button>
            </form>

            {/* Instant Suggestions Dropdown */}
            {dropdownOpen && suggestions.length > 0 && (
              <div
                role="listbox"
                className="absolute left-0 right-0 mt-2 rounded-2xl bg-white border border-paper-200 shadow-2xl overflow-hidden z-30 text-ink-900 max-h-80 overflow-y-auto"
              >
                {suggestions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    role="option"
                    aria-selected={selectedOption?.id === opt.id}
                    onClick={() => selectLocationOption(opt)}
                    className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 hover:bg-paper-50 border-b border-paper-100 last:border-b-0 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <MapPin className="w-4 h-4 text-terracotta-600 shrink-0" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-ink-900 truncate">{opt.label[lang]}</p>
                        {opt.subtitle && (
                          <p className="text-[11px] text-ink-500 truncate">{opt.subtitle[lang]}</p>
                        )}
                      </div>
                    </div>
                    {opt.activeCount > 0 && (
                      <span className="text-[11px] font-bold text-sahyadri-800 bg-sahyadri-50 border border-sahyadri-800/15 px-2.5 py-0.5 rounded-lg shrink-0 tabular-nums">
                        {opt.activeCount} {C.servicesAvailableSuffix}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Popular Destinations Quick Select */}
          {popularLocations.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs font-medium text-white/75 mr-1">{C.popularLabel}</span>
              {popularLocations.map((loc) => {
                const isSelected = selectedOption?.id === loc.id;
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => selectLocationOption(loc)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-ochre-400 text-sahyadri-950 shadow-xs'
                        : 'bg-white/12 text-white hover:bg-white/22 border border-white/15'
                    }`}
                  >
                    <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span>{loc.label[lang]}</span>
                    <span className="opacity-75 tabular-nums">({loc.activeCount})</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <SectionWave fillClass="fill-white" bgClass="bg-sahyadri-900" variant="double" className="-mt-1" />

      {/* Results Area */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {!hasSearched ? (
          <div className="rounded-2xl bg-paper-50 border border-paper-200 p-7 sm:p-10 text-center space-y-5 max-w-3xl mx-auto">
            <div className="w-12 h-12 rounded-2xl bg-sahyadri-900 text-ochre-400 flex items-center justify-center mx-auto">
              <MapPin className="w-6 h-6" aria-hidden="true" />
            </div>
            <div className="space-y-2">
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-ink-900">
                {C.emptyPromptTitle}
              </h2>
              <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
                {C.emptyPromptBody}
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-2.5 pt-2">
              {popularLocations.map((loc) => (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => selectLocationOption(loc)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-paper-200 hover:border-sahyadri-800 text-sm font-semibold text-ink-900 hover:text-sahyadri-800 shadow-xs transition-colors cursor-pointer"
                >
                  <MapPin className="w-4 h-4 text-terracotta-600 shrink-0" aria-hidden="true" />
                  <span>{loc.label[lang]}</span>
                  <span className="text-xs font-bold text-sahyadri-800 tabular-nums">
                    ({loc.activeCount})
                  </span>
                </button>
              ))}
            </div>
          </div>
        ) : searchResults.groups.length === 0 ? (
          <div className="rounded-2xl bg-paper-50 border border-paper-200 p-7 sm:p-10 text-center space-y-5 max-w-3xl mx-auto">
            <div className="space-y-2">
              <h2 className="font-editorial text-xl sm:text-2xl font-bold text-ink-900">
                {C.noServicesTitle(searchResults.matchedLocationLabel || committedQuery)}
              </h2>
              <p className="text-sm text-ink-600 leading-relaxed">{C.noServicesBody}</p>
            </div>
            {popularLocations.length > 0 && (
              <div className="space-y-3 pt-2">
                <p className="text-xs font-bold uppercase tracking-wider text-ink-500">
                  {C.tryAvailableLabel}
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {popularLocations.map((loc) => (
                    <button
                      key={loc.id}
                      type="button"
                      onClick={() => selectLocationOption(loc)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-paper-200 hover:border-sahyadri-800 text-xs sm:text-sm font-semibold text-ink-900 hover:text-sahyadri-800 transition-colors cursor-pointer"
                    >
                      <MapPin className="w-3.5 h-3.5 text-terracotta-600 shrink-0" aria-hidden="true" />
                      <span>{loc.label[lang]}</span>
                      <span className="text-xs font-bold text-sahyadri-800 tabular-nums">
                        ({loc.activeCount})
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-8 sm:space-y-10">
            {/* Results Summary + Active Category Filter Bar (Only non-empty categories) */}
            <div className="space-y-4 pb-5 border-b border-paper-200">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div className="space-y-1">
                  <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-ink-900">
                    {C.resultsHeading(searchResults.matchedLocationLabel, searchResults.totalCount)}
                  </h2>
                  <p className="text-xs sm:text-sm text-ink-600">{C.resultsSubnote}</p>
                </div>
                <button
                  type="button"
                  onClick={handleClear}
                  className="self-start sm:self-auto text-xs font-semibold text-terracotta-700 hover:underline cursor-pointer"
                >
                  {C.clearBtn}
                </button>
              </div>

              {/* Mobile-friendly scrollable category tabs (shows ONLY categories that have listings) */}
              {searchResults.groups.length > 1 && (
                <div className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1">
                  <button
                    type="button"
                    onClick={() => setActiveCategoryFilter('all')}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      activeCategoryFilter === 'all'
                        ? 'bg-sahyadri-900 text-white shadow-xs'
                        : 'bg-paper-100 text-ink-700 hover:bg-paper-200'
                    }`}
                  >
                    {C.allCategoriesTab} ({searchResults.totalCount})
                  </button>
                  {searchResults.groups.map(({ category, items }) => {
                    const IconComp = getCategoryIcon(category.id);
                    const isActive = activeCategoryFilter === category.id;
                    return (
                      <button
                        key={category.id}
                        type="button"
                        onClick={() => setActiveCategoryFilter(category.id)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-terracotta-600 text-white shadow-xs'
                            : 'bg-paper-100 text-ink-700 hover:bg-paper-200'
                        }`}
                      >
                        <IconComp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{category.label[lang]}</span>
                        <span className="opacity-80 tabular-nums">({items.length})</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Grouped Category Sections — Only Non-Empty Categories Shown */}
            <div className="space-y-10 sm:space-y-12">
              {visibleGroups.map(({ category, items }) => {
                const IconComp = getCategoryIcon(category.id);
                return (
                  <section key={category.id} className="space-y-5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="w-9 h-9 rounded-xl bg-sahyadri-50 border border-sahyadri-800/15 text-sahyadri-800 flex items-center justify-center shrink-0">
                          <IconComp className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                        </span>
                        <h3 className="font-editorial text-xl sm:text-2xl font-bold text-ink-900 truncate">
                          {category.label[lang]}
                        </h3>
                        <span className="text-xs font-bold text-sahyadri-800 bg-paper-100 border border-paper-200 px-2.5 py-0.5 rounded-lg tabular-nums shrink-0">
                          {items.length}
                        </span>
                      </div>

                      <a
                        href={`/${lang}${category.categorySubpath}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(category.categorySubpath);
                        }}
                        className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-sahyadri-800 hover:text-terracotta-600 shrink-0 transition-colors"
                      >
                        <span>{C.viewCategoryLink}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                      {items.map((biz) => renderBusinessCard(biz))}
                    </div>
                  </section>
                );
              })}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
