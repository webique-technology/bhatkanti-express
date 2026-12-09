import { useMemo, useState } from 'react';
import { ArrowRight, Compass, Search, X } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { DistrictFilterDropdown } from '../components/DistrictFilterDropdown';
import { EditorialImage } from '../components/EditorialImage';
import { SectionWave } from '../components/SectionWaves';
import { DESTINATIONS } from '../data/destinations';
import { UI } from '../data/i18n';
import { IMAGES } from '../data/images';
import { MAHARASHTRA_DISTRICTS } from '../data/maharashtraRegions';
import { CATEGORIES, REGIONS } from '../data/regionsAndCategories';
import type { CategoryId, Destination, DistrictId, Language } from '../types/content';

interface DestinationsPageProps {
  lang: Language;
  initialNearNashik?: boolean;
  onNavigate: (subpath: string) => void;
}

interface DirectoryCardItem {
  key: string;
  targetSubpath: string;
  name: Destination['name'];
  district: Destination['district'];
  region: Destination['region'];
  categories: CategoryId[];
  coverImage: string;
  tagline: Destination['tagline'];
  introduction: Destination['introduction'];
  distanceFromNashikKm?: string;
}

const MAHARASHTRA_SUBTITLE: Record<Language, string> = {
  mr: 'सह्याद्रीचे गड-किल्ले, प्राचीन मंदिरे, कोकण किनारे, अभयारण्ये आणि संपूर्ण महाराष्ट्रातील प्रमुख पर्यटन स्थळांचे अभ्यासपूर्ण प्रवास मार्गदर्शक.',
  hi: 'सह्याद्रि के ऐतिहासिक किले, प्राचीन मंदिर, कोंकण तट, अभयारण्य और संपूर्ण महाराष्ट्र के प्रमुख पर्यटन स्थलों की विस्तृत यात्रा मार्गदर्शिकाएँ।',
  en: 'Explore curated travel guides across Maharashtra — Sahyadri forts, historic temples, Konkan beaches, caves, wildlife sanctuaries, and regional heritage.',
};

const MAHARASHTRA_CATEGORIES = CATEGORIES.filter((c) => c.id !== 'nashik-famous-spots');

export function DestinationsPage({ lang, initialNearNashik = false, onNavigate }: DestinationsPageProps) {
  const t = UI[lang];
  const [category, setCategory] = useState<CategoryId | 'all'>('all');
  const [selectedDistrict, setSelectedDistrict] = useState<'all' | DistrictId>(
    initialNearNashik ? 'nashik' : 'all',
  );
  const [searchQuery, setSearchQuery] = useState('');

  const { nashikCitySpots, nonCityDestinations, nashikCityHubCard } = useMemo(() => {
    const citySpots = DESTINATIONS.filter((d) => d.categories.includes('nashik-famous-spots'));
    const otherDests = DESTINATIONS.filter((d) => !d.categories.includes('nashik-famous-spots'));
    const count = citySpots.length;

    const cityCategories = Array.from(
      new Set<CategoryId>(
        citySpots.flatMap((d) => d.categories.filter((c) => c !== 'nashik-famous-spots')),
      ),
    );

    const hubCard: DirectoryCardItem = {
      key: 'nashik-city-hub',
      targetSubpath: '/category/nashik-famous-spots',
      name: {
        mr: `नाशिक शहर (${count} प्रसिद्ध ठिकाणे)`,
        hi: `नाशिक शहर (${count} प्रसिद्ध स्थल)`,
        en: `Nashik City (${count} Famous Spots)`,
      },
      district: { mr: 'नाशिक', hi: 'नाशिक', en: 'Nashik' },
      region: 'north-maharashtra',
      categories: cityCategories.length > 0 ? cityCategories : ['temples-heritage', 'caves-architecture'],
      coverImage: IMAGES.panchavatiGhats,
      tagline: {
        mr: 'रामकुंड, पंचवटी, तपोवन श्रीराम सृष्टी, काळाराम मंदिर, पांडवलेणी, जैन लेणी, मुक्तिधाम, बटरफ्लाय गार्डन, सुला वाईन्स व गंगापूर धरण एकाच नाशिक मार्गदर्शकात.',
        hi: 'रामकुंड, पंचवटी, तपोवन श्रीराम सृष्टि, कालाराम मंदिर, पांडवलेणी, जैन लेणी, मुक्तिधाम, बटरफ्लाई गार्डन, सुला वाइन्स व गंगापुर बांध एक ही नाशिक गाइड में।',
        en: 'Explore Ramkund, Panchavati, Tapovan Shri Ram Srushti, Kalaram Mandir, Pandavleni Caves, Jain Leni, Muktidham, Butterfly Garden, Sula Vineyards & Gangapur Dam inside our Nashik City guide.',
      },
      introduction: {
        mr: 'गोदावरीच्या तीरावरील प्राचीन पंचवटी, रामकुंड, तपोवन श्रीराम सृष्टी, पांडवलेणी व जैन लेणी, मुक्तिधाम, सोमेश्वर, बटरफ्लाय गार्डन आणि सुला वाईन्स या नाशिक शहरातील सर्व प्रमुख पर्यटन स्थळांची सविस्तर माहिती एकाच ठिकाणी पहा.',
        hi: 'गोदावरी तट की प्राचीन पंचवटी, रामकुंड, तपोवन श्रीराम सृष्टि, पांडवलेणी व जैन लेणी, मुक्तिधाम, सोमेश्वर, बटरफ्लाई गार्डन और सुला वाइन्स सहित नाशिक शहर के सभी प्रमुख स्थलों की विस्तृत जानकारी एक ही स्थान पर देखें।',
        en: 'Discover all major Nashik city landmarks in one dedicated guide — from sacred Ramkund, Panchavati, and Tapovan Shri Ram Srushti to Pandavleni & Jain Caves, Muktidham, Butterfly Garden, Gangapur Dam, and Sula Vineyards.',
      },
    };

    return {
      nashikCitySpots: citySpots,
      nonCityDestinations: otherDests,
      nashikCityHubCard: hubCard,
    };
  }, []);

  const allMaharashtraItems = useMemo<DirectoryCardItem[]>(() => {
    const mappedOther: DirectoryCardItem[] = nonCityDestinations.map((dest) => ({
      key: dest.slug,
      targetSubpath: `/destinations/${dest.slug}`,
      name: dest.name,
      district: dest.district,
      region: dest.region,
      categories: dest.categories,
      coverImage: dest.coverImage,
      tagline: dest.tagline,
      introduction: dest.introduction,
      distanceFromNashikKm: dest.distanceFromNashikKm,
    }));
    return nashikCitySpots.length > 0 ? [nashikCityHubCard, ...mappedOther] : mappedOther;
  }, [nonCityDestinations, nashikCitySpots.length, nashikCityHubCard]);

  const districtCounts = useMemo(() => {
    const counts: Partial<Record<DistrictId, number>> = {};
    for (const item of allMaharashtraItems) {
      const matched = MAHARASHTRA_DISTRICTS.find(
        (d) =>
          d.name.en.toLowerCase() === item.district.en.toLowerCase() ||
          d.name.mr === item.district.mr ||
          d.name.hi === item.district.hi,
      );
      if (matched) {
        counts[matched.id] = (counts[matched.id] || 0) + 1;
      }
    }
    return counts;
  }, [allMaharashtraItems]);

  const filtered = useMemo<DirectoryCardItem[]>(() => {
    const q = searchQuery.trim().toLowerCase();
    const selectedDistrictInfo =
      selectedDistrict === 'all' ? undefined : MAHARASHTRA_DISTRICTS.find((d) => d.id === selectedDistrict);

    // When the visitor actively searches by keyword, search across every individual guide too
    const pool: DirectoryCardItem[] = q
      ? [
          ...allMaharashtraItems,
          ...nashikCitySpots.map((dest) => ({
            key: dest.slug,
            targetSubpath: `/destinations/${dest.slug}`,
            name: dest.name,
            district: dest.district,
            region: dest.region,
            categories: dest.categories,
            coverImage: dest.coverImage,
            tagline: dest.tagline,
            introduction: dest.introduction,
            distanceFromNashikKm: dest.distanceFromNashikKm,
          })),
        ]
      : allMaharashtraItems;

    return pool.filter((item) => {
      if (category !== 'all' && !item.categories.includes(category)) return false;
      if (selectedDistrictInfo) {
        const distMatch =
          item.district.en.toLowerCase() === selectedDistrictInfo.name.en.toLowerCase() ||
          item.district.mr === selectedDistrictInfo.name.mr ||
          item.district.hi === selectedDistrictInfo.name.hi;
        if (!distMatch) return false;
      }
      if (q) {
        const haystack = [
          item.name.en,
          item.name.mr,
          item.name.hi,
          item.district.en,
          item.district.mr,
          item.district.hi,
          item.tagline.en,
          item.tagline.mr,
          item.tagline.hi,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [allMaharashtraItems, nashikCitySpots, category, selectedDistrict, searchQuery]);

  const lead = filtered[0];
  const rest = filtered.slice(1);

  const go = (subpath: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(subpath);
  };

  const breadcrumbs = [
    { label: t.nav.home, subpath: '/' },
    { label: t.nav.destinations },
  ];

  return (
    <div className="bg-white">
      {/* Sahyadri Emerald Waved Masthead */}
      <section className="bg-sahyadri-900 bg-topo-dark text-white pt-10 pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Breadcrumbs items={breadcrumbs} lang={lang} onNavigate={onNavigate} tone="dark" />
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-ochre-400">
              <Compass className="w-4 h-4" aria-hidden="true" />
              <span>{t.sections.featuredDestinationsKicker}</span>
            </div>
            <h1 className="font-editorial text-4xl sm:text-5xl font-bold leading-tight">
              {t.nav.destinations}
            </h1>
            <p className="text-base text-white/85 leading-relaxed">{MAHARASHTRA_SUBTITLE[lang]}</p>
          </div>

          <div className="pt-2">
            <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3 max-w-4xl">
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
                      ? 'पर्यटन स्थळ, किल्ला, मंदिर किंवा जिल्हा शोधा...'
                      : lang === 'hi'
                        ? 'पर्यटन स्थल, किला, मंदिर या जिला खोजें...'
                        : 'Search destination, fort, temple, or district...'
                  }
                  className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white text-sm text-ink-900 placeholder:text-ink-400 border border-white/20 focus:outline-none focus:border-ochre-400"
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

              <select
                aria-label={t.destinationDetail.categoryLabel}
                value={category}
                onChange={(e) => setCategory(e.target.value as CategoryId | 'all')}
                className="px-4 py-2.5 text-xs sm:text-sm font-medium bg-white text-ink-900 rounded-xl border border-white/20 md:w-56"
              >
                <option value="all">{t.common.all}</option>
                {MAHARASHTRA_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name[lang]}
                  </option>
                ))}
              </select>

              <DistrictFilterDropdown
                lang={lang}
                value={selectedDistrict}
                onChange={setSelectedDistrict}
                districtCounts={districtCounts}
                tone="dark"
                className="md:w-64"
              />
            </div>
          </div>
        </div>
      </section>

      <SectionWave fillClass="fill-white" bgClass="bg-sahyadri-900" variant="ridge" className="-mt-1" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-14">
        {filtered.length === 0 ? (
          <div className="bg-paper-50 border border-paper-200 rounded-2xl p-10 text-center space-y-3">
            <p className="text-sm text-ink-700">{t.common.noResults}</p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setSelectedDistrict('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 text-xs font-semibold text-sahyadri-800 border border-sahyadri-800 rounded-md cursor-pointer"
            >
              {t.common.resetFilters}
            </button>
          </div>
        ) : (
          <>
            {/* Editorial Lead Feature */}
            {lead && (
              <a
                href={`/${lang}${lead.targetSubpath}`}
                onClick={go(lead.targetSubpath)}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-12 border-b border-paper-200"
              >
                <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-paper-200 shadow-md">
                  <EditorialImage
                    src={lead.coverImage}
                    alt={lead.name[lang]}
                    aspectClass="aspect-[16/10]"
                    className="group-hover:[&_img]:scale-[1.03]"
                    priority
                  />
                </div>
                <div className="lg:col-span-5 space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-terracotta-600">
                    {lead.district[lang]} · {REGIONS.find((r) => r.id === lead.region)?.name[lang]}
                    {lead.distanceFromNashikKm ? ` · ~${lead.distanceFromNashikKm} ${t.common.km}` : ''}
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-editorial font-bold text-ink-900 group-hover:text-sahyadri-800 transition-colors">
                    {lead.name[lang]}
                  </h2>
                  <p className="text-sm sm:text-base text-ink-700 leading-relaxed">{lead.introduction[lang]}</p>
                  <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-sahyadri-800 text-white text-sm font-semibold group-hover:bg-terracotta-600 transition-colors">
                    <span>{t.hero.readGuide}</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </a>
            )}

            {/* Editorial Magazine Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {rest.map((dest) => (
                <article
                  key={dest.key}
                  className="group rounded-2xl overflow-hidden border border-paper-200 bg-white shadow-xs card-hover-lift flex flex-col justify-between"
                >
                  <div>
                    <a
                      href={`/${lang}${dest.targetSubpath}`}
                      onClick={go(dest.targetSubpath)}
                      className="block overflow-hidden"
                    >
                      <EditorialImage
                        src={dest.coverImage}
                        alt={dest.name[lang]}
                        aspectClass="aspect-[16/10]"
                        className="group-hover:[&_img]:scale-[1.04]"
                      />
                    </a>
                    <div className="p-6 space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-ink-500">
                        <span className="font-semibold text-terracotta-600">{dest.district[lang]}</span>
                        <span aria-hidden="true">·</span>
                        <span>{REGIONS.find((r) => r.id === dest.region)?.name[lang]}</span>
                        {dest.distanceFromNashikKm && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">
                              ~{dest.distanceFromNashikKm} {t.common.km}
                            </span>
                          </>
                        )}
                      </div>
                      <h2 className="text-2xl font-editorial font-bold text-ink-900 leading-snug">
                        <a
                          href={`/${lang}${dest.targetSubpath}`}
                          onClick={go(dest.targetSubpath)}
                          className="hover:text-sahyadri-800 transition-colors"
                        >
                          {dest.name[lang]}
                        </a>
                      </h2>
                      <p className="text-xs sm:text-sm text-ink-600 leading-relaxed line-clamp-3">
                        {dest.tagline[lang]}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-paper-200 bg-paper-50/50 flex items-center justify-between text-xs">
                    <span className="text-ink-500 truncate pr-2">
                      {dest.categories
                        .slice(0, 2)
                        .map((cid) => CATEGORIES.find((c) => c.id === cid)?.name[lang])
                        .filter(Boolean)
                        .join(' · ')}
                    </span>
                    <a
                      href={`/${lang}${dest.targetSubpath}`}
                      onClick={go(dest.targetSubpath)}
                      className="inline-flex items-center gap-1 font-semibold text-sahyadri-800 hover:text-terracotta-600 transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>{t.common.viewDetails}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
