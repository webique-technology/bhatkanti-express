import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Building2,
  Calendar,
  Car,
  CheckCircle2,
  Compass,
  Landmark,
  MapPin,
  Mountain,
  Plane,
  Search,
  ShieldCheck,
  Sparkles,
  Train,
  Utensils,
  X,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { DistrictFilterDropdown } from '../components/DistrictFilterDropdown';
import { SectionWave } from '../components/SectionWaves';
import { DEMO_BUSINESSES } from '../data/businesses';
import { UI } from '../data/i18n';
import { IMAGES } from '../data/images';
import {
  MAHARASHTRA_DISTRICTS,
  MAHARASHTRA_REGIONS_GUIDE,
  MAHARASHTRA_VERIFIED_FACTS,
  getDistrictLabel,
} from '../data/maharashtraRegions';
import type { DistrictId, Language, MaharashtraDivisionId } from '../types/content';

interface MaharashtraRegionsPageProps {
  lang: Language;
  onNavigate: (subpath: string) => void;
}

const COPY = {
  mr: {
    kicker: 'अधिकृत प्रमाणित महाराष्ट्र भौगोलिक मार्गदर्शक',
    title: 'महाराष्ट्राचे ६ प्रशासकीय विभाग आणि ३६ जिल्हे',
    subtitle:
      'महाराष्ट्र राज्यातील सर्व ६ अधिकृत प्रशासकीय विभाग (कोकण, पुणे, नाशिक, छत्रपती संभाजीनगर, अमरावती व नागपूर) आणि ३६ जिल्ह्यांची अचूक भौगोलिक, ऐतिहासिक, युनेस्को वारसा, वन्यजीव आणि प्रवास कनेक्टिव्हिटी माहिती.',
    verifiedNote: 'भारत सरकार व महाराष्ट्र शासन अधिकृत प्रशासकीय विभाग रचनेवर आधारित प्रमाणित माहिती (६ विभाग · ३६ जिल्हे).',
    statDivisions: 'अधिकृत विभाग',
    statDistricts: 'एकूण जिल्हे',
    statArea: 'क्षेत्रफळ (चौ. किमी)',
    statCoast: 'कोकण किनारपट्टी (किमी)',
    statUnesco: 'युनेस्को वारसा स्थळे',
    statTigers: 'व्याघ्र प्रकल्प',
    allDivisions: 'सर्व ६ विभाग पहा',
    hqLabel: 'विभागीय मुख्यालय',
    areaLabel: 'क्षेत्रफळ',
    sqKm: 'चौ. किमी',
    districtsHeading: 'या विभागातील अधिकृत जिल्हे',
    districtHint: 'व्यवसाय पाहण्यासाठी कोणत्याही जिल्ह्यावर क्लिक करा',
    geoHeading: 'भौगोलिक रचना आणि प्रमुख नद्या',
    landmarksHeading: 'प्रमुख प्रमाणित पर्यटन व वारसा स्थळे',
    highlightsHeading: 'विशेष ओळख व जीआय वारसा',
    seasonHeading: 'भेट देण्याचा उत्तम कालावधी व हवामान',
    connectivityHeading: 'प्रवास कनेक्टिव्हिटी (रस्ते · रेल्वे · विमान)',
    roadLabel: 'रस्ते मार्ग',
    railLabel: 'रेल्वे',
    airLabel: 'विमानतळ',
    cuisineHeading: 'स्थानिक खाद्यसंस्कृती व परंपरा',
    exploreRegionGuides: 'या विभागातील स्थळे पहा',
    browseDistrictBiz: 'जिल्हावार व्यवसाय पहा',
    listingsCount: 'नोंदी',
  },
  hi: {
    kicker: 'प्रमाणित महाराष्ट्र भौगोलिक एवं क्षेत्रीय मार्गदर्शिका',
    title: 'महाराष्ट्र के ६ प्रशासनिक संभाग और ३६ जिले',
    subtitle:
      'महाराष्ट्र राज्य के सभी ६ आधिकारिक प्रशासनिक संभागों (कोंकण, पुणे, नाशिक, छत्रपति संभाजीनगर, अमरावती व नागपुर) और ३६ जिलों की प्रमाणित भौगोलिक, ऐतिहासिक, यूनेस्को विरासत, वन्यजीव और यात्रा जानकारी।',
    verifiedNote: 'महाराष्ट्र शासन की आधिकारिक प्रशासनिक संरचना पर आधारित प्रमाणित संदर्भ जानकारी (६ संभाग · ३६ जिले)।',
    statDivisions: 'आधिकारिक संभाग',
    statDistricts: 'कुल जिले',
    statArea: 'क्षेत्रफल (वर्ग किमी)',
    statCoast: 'समुद्र तट (किमी)',
    statUnesco: 'यूनेस्को धरोहर',
    statTigers: 'टाइगर रिज़र्व',
    allDivisions: 'सभी ६ संभाग देखें',
    hqLabel: 'संभागीय मुख्यालय',
    areaLabel: 'क्षेत्रफल',
    sqKm: 'वर्ग किमी',
    districtsHeading: 'इस संभाग के आधिकारिक जिले',
    districtHint: 'जिले के व्यवसाय देखने के लिए किसी भी जिले पर क्लिक करें',
    geoHeading: 'भूगोल और प्रमुख नदियाँ',
    landmarksHeading: 'प्रमुख प्रमाणित पर्यटन एवं ऐतिहासिक स्थल',
    highlightsHeading: 'विशेष पहचान और जीआई विरासत',
    seasonHeading: 'यात्रा का सर्वोत्तम समय व जलवायु',
    connectivityHeading: 'यात्रा कनेक्टिविटी (सड़क · रेल · हवाई)',
    roadLabel: 'सड़क मार्ग',
    railLabel: 'रेलवे',
    airLabel: 'हवाई अड्डा',
    cuisineHeading: 'स्थानीय व्यंजन और लोकसंस्कृति',
    exploreRegionGuides: 'इस क्षेत्र के स्थल देखें',
    browseDistrictBiz: 'जिले-वार व्यवसाय देखें',
    listingsCount: 'लिस्टिंग',
  },
  en: {
    kicker: 'Verified Maharashtra Regional Encyclopedia',
    title: '6 Official Divisions & 36 Districts of Maharashtra',
    subtitle:
      'Fact-checked geographic, administrative, UNESCO heritage, wildlife, and travel connectivity reference covering all 6 official divisions of Maharashtra — Konkan, Pune, Nashik, Chhatrapati Sambhajinagar (Marathwada), Amravati, and Nagpur.',
    verifiedNote:
      'Based on official Government of Maharashtra administrative division records (6 Revenue Divisions · 36 Districts · 3,07,713 sq km).',
    statDivisions: 'Official Divisions',
    statDistricts: 'Total Districts',
    statArea: 'Area (sq km)',
    statCoast: 'Coastline (km)',
    statUnesco: 'UNESCO Sites',
    statTigers: 'Tiger Reserves',
    allDivisions: 'Show All 6 Divisions',
    hqLabel: 'Division HQ',
    areaLabel: 'Area',
    sqKm: 'sq km',
    districtsHeading: 'Official Districts in This Division',
    districtHint: 'Click any district to browse businesses in that district',
    geoHeading: 'Geography & Major River Basins',
    landmarksHeading: 'Verified Iconic Landmarks & Heritage',
    highlightsHeading: 'Notable Recognition & GI Heritage',
    seasonHeading: 'Best Travel Season & Climate',
    connectivityHeading: 'Transport Connectivity (Road · Rail · Air)',
    roadLabel: 'Road',
    railLabel: 'Rail',
    airLabel: 'Air',
    cuisineHeading: 'Regional Cuisine & Living Culture',
    exploreRegionGuides: 'Explore Regional Guides',
    browseDistrictBiz: 'Browse District Businesses',
    listingsCount: 'listed',
  },
};

export function MaharashtraRegionsPage({ lang, onNavigate }: MaharashtraRegionsPageProps) {
  const t = UI[lang];
  const copy = COPY[lang];
  const [selectedDivision, setSelectedDivision] = useState<'all' | MaharashtraDivisionId>('all');
  const [selectedDistrict, setSelectedDistrict] = useState<'all' | DistrictId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const districtCounts = useMemo(() => {
    const counts: Partial<Record<DistrictId, number>> = {};
    for (const b of DEMO_BUSINESSES) {
      counts[b.district] = (counts[b.district] || 0) + 1;
    }
    return counts;
  }, []);

  const visibleDivisions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MAHARASHTRA_REGIONS_GUIDE.filter((div) => {
      if (selectedDivision !== 'all' && div.id !== selectedDivision) return false;
      if (selectedDistrict !== 'all' && !div.districtIds.includes(selectedDistrict)) return false;
      if (!q) return true;
      const districtNames = div.districtIds
        .map((id) => MAHARASHTRA_DISTRICTS.find((d) => d.id === id))
        .flatMap((d) => (d ? [d.name.en, d.name.mr, d.name.hi] : []));
      const haystack = [
        div.officialName.en,
        div.officialName.mr,
        div.officialName.hi,
        div.culturalSubtitle.en,
        div.culturalSubtitle.mr,
        div.culturalSubtitle.hi,
        div.headquarters.en,
        div.headquarters.mr,
        div.headquarters.hi,
        div.overview.en,
        div.overview.mr,
        div.overview.hi,
        ...districtNames,
        ...div.verifiedLandmarks.flatMap((l) => [l.en, l.mr, l.hi]),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedDivision, selectedDistrict, searchQuery]);

  const breadcrumbs = [
    { label: t.nav.home, subpath: '/' },
    { label: lang === 'mr' ? 'महाराष्ट्र' : lang === 'hi' ? 'महाराष्ट्र' : 'Maharashtra' },
  ];

  const go = (subpath: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(subpath);
  };

  return (
    <div className="bg-white overflow-x-clip">
      {/* =====================================================================
          1. MONUMENTAL VERIFIED MAHARASHTRA REFERENCE HERO
      ====================================================================== */}
      <section className="relative bg-sahyadri-950 bg-topo-dark text-white pt-10 pb-16 sm:pb-20 overflow-hidden">
        <img
          src={IMAGES.sahyadriFort}
          alt={copy.title}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-22"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-sahyadri-950/92 via-sahyadri-950/82 to-sahyadri-950" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Breadcrumbs items={breadcrumbs} lang={lang} onNavigate={onNavigate} tone="dark" />

          <div className="max-w-4xl space-y-4">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-ochre-400">
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{copy.kicker}</span>
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight">
              {copy.title}
            </h1>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-3xl">
              {copy.subtitle}
            </p>
          </div>

          {/* Verified Key Facts Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 pt-2">
            {[
              { value: String(MAHARASHTRA_VERIFIED_FACTS.totalDivisions), label: copy.statDivisions },
              { value: String(MAHARASHTRA_VERIFIED_FACTS.totalDistricts), label: copy.statDistricts },
              { value: MAHARASHTRA_VERIFIED_FACTS.totalAreaSqKm, label: copy.statArea },
              { value: `${MAHARASHTRA_VERIFIED_FACTS.coastlineKm} km`, label: copy.statCoast },
              { value: String(MAHARASHTRA_VERIFIED_FACTS.unescoCount), label: copy.statUnesco },
              { value: String(MAHARASHTRA_VERIFIED_FACTS.tigerReservesCount), label: copy.statTigers },
            ].map((stat, i) => (
              <div
                key={i}
                className="rounded-2xl bg-white/8 backdrop-blur-xs border border-white/14 p-4 space-y-1"
              >
                <p className="font-editorial text-2xl sm:text-3xl font-bold text-ochre-400 tabular-nums">
                  {stat.value}
                </p>
                <p className="text-[11px] sm:text-xs font-medium text-white/80 leading-snug">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Capital & Highest Peak Verified Bar */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-white/80 pt-1">
            <span className="inline-flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-ochre-400 shrink-0" aria-hidden="true" />
              <span>{MAHARASHTRA_VERIFIED_FACTS.capital[lang]}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Mountain className="w-4 h-4 text-ochre-400 shrink-0" aria-hidden="true" />
              <span>{MAHARASHTRA_VERIFIED_FACTS.highestPeak[lang]}</span>
            </span>
          </div>
        </div>
      </section>

      <SectionWave fillClass="fill-white" bgClass="bg-sahyadri-950" variant="ridge" className="-mt-1" />

      {/* =====================================================================
          2. DIVISION SELECTOR & VERIFIED 6-REGION DOSSIERS
      ====================================================================== */}
      <section className="py-10 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Verified Reference Notice + Quick Division Filter */}
          <div className="space-y-5 pb-6 border-b border-paper-200">
            <p className="text-xs sm:text-sm text-sahyadri-900 bg-sahyadri-50 border border-sahyadri-800/15 rounded-xl px-4 py-3 inline-flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-sahyadri-800 shrink-0" aria-hidden="true" />
              <span>{copy.verifiedNote}</span>
            </p>

            {/* Search Input + All-36-Districts Dropdown */}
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
                  placeholder={
                    lang === 'mr'
                      ? 'विभाग, जिल्हा, युनेस्को स्थळ, किल्ला किंवा नदी शोधा...'
                      : lang === 'hi'
                        ? 'संभाग, जिला, यूनेस्को स्थल, किला या नदी खोजें...'
                        : 'Search division, district, UNESCO site, fort, or river...'
                  }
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

              <DistrictFilterDropdown
                lang={lang}
                value={selectedDistrict}
                onChange={(nextDist) => {
                  setSelectedDistrict(nextDist);
                  if (nextDist !== 'all') {
                    setSelectedDivision('all');
                  }
                }}
                districtCounts={districtCounts}
                className="sm:w-64 shrink-0"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setSelectedDivision('all');
                  setSelectedDistrict('all');
                }}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  selectedDivision === 'all' && selectedDistrict === 'all'
                    ? 'bg-sahyadri-800 text-white shadow-xs'
                    : 'bg-paper-50 text-ink-700 border border-paper-200 hover:border-sahyadri-800'
                }`}
              >
                {copy.allDivisions}
              </button>
              {MAHARASHTRA_REGIONS_GUIDE.map((div) => {
                const active = selectedDivision === div.id;
                return (
                  <button
                    key={div.id}
                    type="button"
                    onClick={() => {
                      setSelectedDivision(div.id);
                      setSelectedDistrict('all');
                    }}
                    className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-terracotta-600 text-white shadow-xs'
                        : 'bg-paper-50 text-ink-700 border border-paper-200 hover:border-terracotta-600'
                    }`}
                  >
                    <span className="opacity-70 mr-1.5 tabular-nums">{div.code}</span>
                    <span>{div.officialName[lang]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Empty state if search yields no division */}
          {visibleDivisions.length === 0 && (
            <div className="p-10 rounded-2xl bg-paper-50 border border-paper-200 text-center space-y-3">
              <p className="text-ink-700">{t.common.noResults}</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedDivision('all');
                  setSelectedDistrict('all');
                  setSearchQuery('');
                }}
                className="text-sm font-semibold text-sahyadri-800 underline cursor-pointer"
              >
                {t.common.resetFilters}
              </button>
            </div>
          )}

          {/* Detailed Editorial Dossiers for Each Official Division */}
          <div className="space-y-12">
            {visibleDivisions.map((div) => {
              const divisionBusinesses = DEMO_BUSINESSES.filter((b) =>
                div.districtIds.includes(b.district),
              );

              return (
                <article
                  key={div.id}
                  id={div.id}
                  className="rounded-3xl border border-paper-200 bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                >
                  {/* Photo Header Banner */}
                  <div className="relative min-h-[240px] sm:min-h-[280px] flex items-end bg-sahyadri-950 text-white overflow-hidden">
                    <img
                      src={div.coverImage}
                      alt={div.officialName[lang]}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover opacity-55"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-sahyadri-950 via-sahyadri-950/60 to-black/25" />

                    <div className="relative z-10 w-full p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                      <div className="space-y-2 max-w-3xl">
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-ochre-400">
                          {div.code} · {div.culturalSubtitle[lang]}
                        </p>
                        <h2 className="font-editorial text-3xl sm:text-4xl font-bold leading-tight">
                          {div.officialName[lang]}
                        </h2>
                      </div>

                      <div className="flex flex-wrap gap-3 text-xs shrink-0">
                        <div className="px-4 py-2.5 rounded-xl bg-black/45 backdrop-blur-xs border border-white/15">
                          <span className="block text-[10px] uppercase tracking-wider text-ochre-400 font-semibold">
                            {copy.hqLabel}
                          </span>
                          <span className="font-bold text-white">{div.headquarters[lang]}</span>
                        </div>
                        <div className="px-4 py-2.5 rounded-xl bg-black/45 backdrop-blur-xs border border-white/15">
                          <span className="block text-[10px] uppercase tracking-wider text-ochre-400 font-semibold">
                            {copy.areaLabel}
                          </span>
                          <span className="font-bold text-white tabular-nums">
                            {div.areaSqKm} {copy.sqKm}
                          </span>
                        </div>
                        <div className="px-4 py-2.5 rounded-xl bg-black/45 backdrop-blur-xs border border-white/15">
                          <span className="block text-[10px] uppercase tracking-wider text-ochre-400 font-semibold">
                            {copy.statDistricts}
                          </span>
                          <span className="font-bold text-white tabular-nums">
                            {div.districtIds.length}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 sm:p-8 lg:p-10 space-y-8">
                    {/* Verified Overview */}
                    <p className="text-base text-ink-800 leading-[1.85] max-w-4xl">
                      {div.overview[lang]}
                    </p>

                    {/* Official Districts Grid (Interactive Links to District-Filtered Businesses) */}
                    <div className="rounded-2xl bg-paper-50 border border-paper-200 p-5 sm:p-6 space-y-3.5">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-sahyadri-900 flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-terracotta-600" aria-hidden="true" />
                          <span>
                            {copy.districtsHeading} ({div.districtIds.length})
                          </span>
                        </h3>
                        <span className="text-xs text-ink-500">{copy.districtHint}</span>
                      </div>

                      <div className="flex flex-wrap gap-2.5">
                        {div.districtIds.map((distId) => {
                          const distCount = DEMO_BUSINESSES.filter((b) => b.district === distId).length;
                          const isHighlighted = selectedDistrict === distId;
                          return (
                            <a
                              key={distId}
                              href={`/${lang}/businesses?district=${distId}`}
                              onClick={go(`/businesses?district=${distId}`)}
                              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-colors shadow-2xs ${
                                isHighlighted
                                  ? 'bg-terracotta-600 border-terracotta-600 text-white'
                                  : 'bg-white border-paper-200 hover:border-terracotta-600 hover:text-terracotta-700 text-ink-900'
                              }`}
                            >
                              <span>{getDistrictLabel(distId, lang)}</span>
                              {distCount > 0 && (
                                <span
                                  className={`text-[11px] font-bold tabular-nums ${
                                    isHighlighted ? 'text-ochre-300' : 'text-sahyadri-800'
                                  }`}
                                >
                                  ({distCount} {copy.listingsCount})
                                </span>
                              )}
                            </a>
                          );
                        })}
                      </div>
                    </div>

                    {/* Two-Column Verified Details */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                      {/* Left Column: Landmarks + Geography + Highlights */}
                      <div className="lg:col-span-7 space-y-6">
                        <div className="space-y-3">
                          <h3 className="font-editorial text-xl font-bold text-ink-900 flex items-center gap-2">
                            <Landmark className="w-5 h-5 text-terracotta-600 shrink-0" aria-hidden="true" />
                            <span>{copy.landmarksHeading}</span>
                          </h3>
                          <ul className="space-y-2.5">
                            {div.verifiedLandmarks.map((item, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2.5 text-sm text-ink-700 leading-relaxed"
                              >
                                <CheckCircle2 className="w-4 h-4 text-sahyadri-800 shrink-0 mt-1" aria-hidden="true" />
                                <span>{item[lang]}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="rounded-2xl bg-sahyadri-50/70 border border-sahyadri-800/12 p-4 space-y-1.5">
                            <p className="text-xs font-bold uppercase tracking-wider text-sahyadri-900 flex items-center gap-1.5">
                              <Mountain className="w-4 h-4 text-sahyadri-800" aria-hidden="true" />
                              <span>{copy.geoHeading}</span>
                            </p>
                            <p className="text-xs sm:text-sm text-ink-700 leading-relaxed">
                              {div.geographyAndRivers[lang]}
                            </p>
                          </div>

                          <div className="rounded-2xl bg-terracotta-50/60 border border-terracotta-600/15 p-4 space-y-1.5">
                            <p className="text-xs font-bold uppercase tracking-wider text-terracotta-700 flex items-center gap-1.5">
                              <Sparkles className="w-4 h-4 text-terracotta-600" aria-hidden="true" />
                              <span>{copy.highlightsHeading}</span>
                            </p>
                            <p className="text-xs sm:text-sm text-ink-700 leading-relaxed">
                              {div.heritageAndNatureHighlights[lang]}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Right Column: Season + Connectivity + Cuisine */}
                      <div className="lg:col-span-5 space-y-4">
                        <div className="rounded-2xl bg-paper-50 border border-paper-200 p-4 space-y-1.5">
                          <p className="text-xs font-bold uppercase tracking-wider text-sahyadri-900 flex items-center gap-1.5">
                            <Calendar className="w-4 h-4 text-terracotta-600" aria-hidden="true" />
                            <span>{copy.seasonHeading}</span>
                          </p>
                          <p className="text-xs sm:text-sm text-ink-700 leading-relaxed">
                            {div.bestSeasonAndClimate[lang]}
                          </p>
                        </div>

                        <div className="rounded-2xl bg-paper-50 border border-paper-200 p-4 space-y-2.5">
                          <p className="text-xs font-bold uppercase tracking-wider text-sahyadri-900 flex items-center gap-1.5">
                            <Compass className="w-4 h-4 text-sahyadri-800" aria-hidden="true" />
                            <span>{copy.connectivityHeading}</span>
                          </p>
                          <div className="space-y-2 text-xs sm:text-sm text-ink-700">
                            <p className="flex items-start gap-2">
                              <Car className="w-4 h-4 text-sahyadri-800 shrink-0 mt-0.5" aria-hidden="true" />
                              <span>
                                <strong className="text-ink-900">{copy.roadLabel}:</strong> {div.connectivity.road[lang]}
                              </span>
                            </p>
                            <p className="flex items-start gap-2">
                              <Train className="w-4 h-4 text-sahyadri-800 shrink-0 mt-0.5" aria-hidden="true" />
                              <span>
                                <strong className="text-ink-900">{copy.railLabel}:</strong> {div.connectivity.rail[lang]}
                              </span>
                            </p>
                            <p className="flex items-start gap-2">
                              <Plane className="w-4 h-4 text-terracotta-600 shrink-0 mt-0.5" aria-hidden="true" />
                              <span>
                                <strong className="text-ink-900">{copy.airLabel}:</strong> {div.connectivity.air[lang]}
                              </span>
                            </p>
                          </div>
                        </div>

                        <div className="rounded-2xl bg-paper-50 border border-paper-200 p-4 space-y-1.5">
                          <p className="text-xs font-bold uppercase tracking-wider text-terracotta-700 flex items-center gap-1.5">
                            <Utensils className="w-4 h-4 text-terracotta-600" aria-hidden="true" />
                            <span>{copy.cuisineHeading}</span>
                          </p>
                          <p className="text-xs sm:text-sm text-ink-700 leading-relaxed">
                            {div.cuisineAndCulture[lang]}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Footer Action Row */}
                    <div className="pt-5 border-t border-paper-200 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={`/${lang}/region/${div.linkedRegionRouteId}`}
                          onClick={go(`/region/${div.linkedRegionRouteId}`)}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sahyadri-800 text-white text-xs sm:text-sm font-bold hover:bg-terracotta-600 transition-colors"
                        >
                          <span>{copy.exploreRegionGuides}</span>
                          <ArrowRight className="w-4 h-4" />
                        </a>
                        <a
                          href={`/${lang}/businesses${divisionBusinesses[0] ? `?district=${divisionBusinesses[0].district}` : ''}`}
                          onClick={go(
                            `/businesses${divisionBusinesses[0] ? `?district=${divisionBusinesses[0].district}` : ''}`,
                          )}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-paper-200 bg-paper-50 text-ink-900 hover:border-sahyadri-800 hover:text-sahyadri-900 text-xs sm:text-sm font-bold transition-colors"
                        >
                          <span>{copy.browseDistrictBiz}</span>
                          <ArrowRight className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
