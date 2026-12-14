import { ArrowRight, BedDouble, Car, Crown, MapPin, Tent, Utensils } from 'lucide-react';
import {
  SUBSCRIPTION_TIER_LABELS,
  isAdventureBusiness,
  isDiningBusiness,
  isTravelBusiness,
} from '../data/businesses';
import { getDistrictLabel } from '../data/maharashtraRegions';
import type { BusinessListing, Language } from '../types/content';

interface RecommendedPremiumStripProps {
  lang: Language;
  placeLabel: string;
  businesses: BusinessListing[];
  onNavigate: (subpath: string) => void;
  contextType?: 'all' | 'stay' | 'restaurant' | 'travel' | 'adventure';
}

const COPY = {
  mr: {
    kicker: 'प्रीमियम शिफारस पॅकेज',
    heading: (place: string) => `${place} परिसरातील शिफारस केलेले प्रीमियम व्यवसाय`,
    subtitle: 'थेट संपर्क, ०% कमिशन आणि संपूर्ण सुविधा तपशील असलेले प्रीमियम भागीदार.',
    viewDetails: 'तपशील पहा',
  },
  hi: {
    kicker: 'प्रीमियम अनुशंसित पैकेज',
    heading: (place: string) => `${place} के नजदीक अनुशंसित प्रीमियम व्यवसाय`,
    subtitle: 'सीधे संपर्क, ०% कमीशन और संपूर्ण सुविधाओं वाले प्रीमियम पार्टनर्स।',
    viewDetails: 'विवरण देखें',
  },
  en: {
    kicker: 'Recommended Premium Package',
    heading: (place: string) => `Recommended Premium Near ${place}`,
    subtitle: 'Top-tier verified Premium partners near this location with direct enquiry & 0% commission.',
    viewDetails: 'View Details',
  },
};

export function RecommendedPremiumStrip({
  lang,
  placeLabel,
  businesses,
  onNavigate,
}: RecommendedPremiumStripProps) {
  if (!businesses || businesses.length === 0) return null;
  const copy = COPY[lang];

  return (
    <section
      aria-label={copy.heading(placeLabel)}
      className="rounded-2xl bg-gradient-to-br from-paper-50 via-white to-ochre-400/10 border border-ochre-400/50 p-4 sm:p-6 space-y-5 shadow-xs"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div className="space-y-1">
          <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-terracotta-700">
            <Crown className="w-3.5 h-3.5 text-ochre-500 shrink-0" aria-hidden="true" />
            <span>{copy.kicker}</span>
          </p>
          <h2 className="font-editorial text-xl sm:text-2xl font-bold text-ink-900 leading-snug">
            {copy.heading(placeLabel)}
          </h2>
          <p className="text-xs sm:text-sm text-ink-600">{copy.subtitle}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {businesses.map((biz) => {
          const isRest = isDiningBusiness(biz);
          const isAdv = isAdventureBusiness(biz);
          const isTravel = isTravelBusiness(biz);
          const highlightLine = isRest
            ? (biz.diningSpecialties || biz.cuisineTypes)?.slice(0, 2).map((d) => d[lang]).join(' · ')
            : isAdv
              ? biz.activityTypes?.slice(0, 2).map((a) => a[lang]).join(' · ')
              : isTravel
                ? biz.availableVehicles?.slice(0, 2).map((v) => v.category[lang]).join(' · ')
                : biz.roomTypes?.slice(0, 2).map((r) => r.name[lang]).join(' · ');

          return (
            <article
              key={biz.id}
              className="group rounded-xl overflow-hidden bg-white border border-ochre-400/45 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <a
                  href={`/${lang}/businesses/${biz.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/businesses/${biz.slug}`);
                  }}
                  className="relative aspect-[16/10] overflow-hidden bg-paper-200 block"
                >
                  <img
                    src={biz.coverImage}
                    alt={biz.name[lang]}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </a>

                <div className="p-4 space-y-2.5">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-terracotta-700">
                    <Crown className="w-3.5 h-3.5 text-ochre-500 shrink-0" aria-hidden="true" />
                    <span>{SUBSCRIPTION_TIER_LABELS.premium[lang]}</span>
                  </p>

                  <h3 className="font-editorial text-lg font-bold text-ink-900 group-hover:text-terracotta-700 transition-colors leading-[1.2]">
                    <a
                      href={`/${lang}/businesses/${biz.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/businesses/${biz.slug}`);
                      }}
                    >
                      {biz.name[lang]}
                    </a>
                  </h3>

                  {highlightLine && (
                    <p className="text-xs font-medium text-sahyadri-900 flex items-start gap-1.5 line-clamp-1">
                      {isRest ? (
                        <Utensils className="w-3.5 h-3.5 text-terracotta-600 shrink-0 mt-0.5" aria-hidden="true" />
                      ) : isAdv ? (
                        <Tent className="w-3.5 h-3.5 text-sahyadri-800 shrink-0 mt-0.5" aria-hidden="true" />
                      ) : isTravel ? (
                        <Car className="w-3.5 h-3.5 text-sahyadri-800 shrink-0 mt-0.5" aria-hidden="true" />
                      ) : (
                        <BedDouble className="w-3.5 h-3.5 text-terracotta-600 shrink-0 mt-0.5" aria-hidden="true" />
                      )}
                      <span className="truncate">{highlightLine}</span>
                    </p>
                  )}

                  <p className="text-xs text-ink-500 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-terracotta-600 shrink-0" aria-hidden="true" />
                    <span className="truncate">
                      {biz.location[lang]} ·{' '}
                      <strong className="font-semibold text-ink-700">
                        {getDistrictLabel(biz.district, lang)}
                      </strong>
                    </span>
                  </p>
                </div>
              </div>

              <div className="px-4 pb-4">
                <a
                  href={`/${lang}/businesses/${biz.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/businesses/${biz.slug}`);
                  }}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-sahyadri-800 hover:bg-terracotta-600 text-white text-xs font-bold transition-colors"
                >
                  <span>{copy.viewDetails}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
