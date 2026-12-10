import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Building2,
  Check,
  Eye,
  Gift,
  Globe,
  Info,
  Percent,
  Users,
  X,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SectionWave } from '../components/SectionWaves';
import {
  DEMO_BUSINESSES,
  FREE_PILOT_DURATION_MONTHS,
  FREE_PILOT_MAX_SLOTS,
  INSTAGRAM_STORY_BENEFIT_BY_CYCLE,
  PACKAGE_REFERRAL_DISCOUNT,
  SUBSCRIPTION_PLANS,
  getApprovedBusinessStats,
  type ApprovedBusinessStats,
} from '../data/businesses';
import { UI } from '../data/i18n';
import { MAHARASHTRA_DISTRICTS, getDistrictLabel } from '../data/maharashtraRegions';
import { hydrateClientContentInPlace } from '../seo/contentMerge';
import type {
  BillingCycle,
  BusinessListing,
  DistrictId,
  Language,
  SubscriptionTier,
} from '../types/content';
import { submitBusinessRegistrationRequest } from '../utils/enquiries';
import { subscribeWebsiteVisits, type WebsiteVisitSnapshot } from '../utils/visitors';
import { BusinessDetailPage } from './BusinessDetailPage';

interface ListBusinessPageProps {
  lang: Language;
  onNavigate?: (subpath: string) => void;
}

export function ListBusinessPage({ lang, onNavigate }: ListBusinessPageProps) {
  const navT = UI[lang].nav;
  const t = UI[lang].listBusiness;
  const [billing, setBilling] = useState<BillingCycle>('six_months');
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionTier>('standard');
  const [previewBusiness, setPreviewBusiness] = useState<BusinessListing | null>(null);
  const [showOnboardingModal, setShowOnboardingModal] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRefId, setSubmittedRefId] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Live statistics state (real data only — loading skeletons shown until available)
  const [businessStats, setBusinessStats] = useState<ApprovedBusinessStats | null>(null);
  const [businessStatsLoaded, setBusinessStatsLoaded] = useState(false);
  const [visitStats, setVisitStats] = useState<WebsiteVisitSnapshot>({
    monthly: null,
    total: null,
    uniqueVisitors: null,
    monthlyLoaded: false,
    totalLoaded: false,
    uniqueVisitorsLoaded: false,
    loaded: false,
  });

  const [businessName, setBusinessName] = useState('');
  const [category, setCategory] = useState('Hotels & Resorts');
  const [district, setDistrict] = useState<DistrictId>('nashik');
  const [city, setCity] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [offerDiscount, setOfferDiscount] = useState(false);

  const selectedPlanDiscount = PACKAGE_REFERRAL_DISCOUNT[selectedPlan];

  // Fetch latest live merged JSON businesses so approved listings update counters automatically
  useEffect(() => {
    let active = true;

    const refreshBusinessStats = async () => {
      if (typeof fetch === 'function') {
        try {
          const res = await fetch('/api/content', { cache: 'no-cache' });
          if (res.ok) {
            const data = await res.json();
            if (
              data &&
              Array.isArray(data.destinations) &&
              Array.isArray(data.blogs) &&
              Array.isArray(data.businesses)
            ) {
              hydrateClientContentInPlace(data);
            }
          }
        } catch {
          // Fall back to already-hydrated client content dataset
        }
      }

      if (!active) return;
      setBusinessStats(getApprovedBusinessStats(DEMO_BUSINESSES));
      setBusinessStatsLoaded(true);
    };

    void refreshBusinessStats();
    return () => {
      active = false;
    };
  }, []);

  // Subscribe to real-time Firestore website traffic & lifetime unique visitor counters
  useEffect(() => {
    const unsubscribe = subscribeWebsiteVisits((snapshot) => {
      setVisitStats(snapshot);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!previewBusiness && !showOnboardingModal) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPreviewBusiness(null);
        setShowOnboardingModal(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [previewBusiness, showOnboardingModal]);

  const openPlanDemoPopup = (tier: SubscriptionTier) => {
    const match = DEMO_BUSINESSES.find((b) => b.planTier === tier) || DEMO_BUSINESSES[0];
    if (match) setPreviewBusiness(match);
  };

  const openOnboardingPopup = (tier?: SubscriptionTier) => {
    if (tier) setSelectedPlan(tier);
    setSubmitted(false);
    setSubmittedRefId(null);
    setSubmitError(null);
    setShowOnboardingModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || !businessName.trim() || !contactPhone.trim()) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      const result = await submitBusinessRegistrationRequest({
        businessName,
        category,
        district,
        districtLabel: getDistrictLabel(district, 'en'),
        city,
        contactName,
        contactPhone,
        planTier: selectedPlan,
        billingCycle: billing,
        offerDiscount,
        notes,
        sourcePage: typeof window !== 'undefined' ? window.location.pathname : `/${lang}/list-your-business`,
        freePilotAvailableAtSubmission: Boolean(businessStats?.isFreePilotOpen),
      });

      if (!result.savedToFirestore && !result.emailSent) {
        setSubmitError(
          lang === 'mr'
            ? 'विनंती पाठवताना अडचण आली. कृपया पुन्हा प्रयत्न करा.'
            : lang === 'hi'
              ? 'अनुरोध भेजने में समस्या आई। कृपया पुनः प्रयास करें।'
              : 'Could not submit your request right now. Please try again.',
        );
        return;
      }

      // Submitting an onboarding request stores a pending request only; it does NOT mark
      // the business as approved or consume a Free Pilot slot until manually approved & live.
      setSubmittedRefId(result.registrationId);
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const billingLabel = (cycle: BillingCycle): string => {
    if (cycle === 'monthly') return t.monthly;
    if (cycle === 'six_months') {
      return lang === 'mr' ? '६ महिने' : lang === 'hi' ? '६ महीने' : '6 Months';
    }
    return t.yearly;
  };

  const billingUnitLabel = (cycle: BillingCycle): string => {
    if (cycle === 'monthly') return t.perMonth;
    if (cycle === 'six_months') {
      return lang === 'mr' ? '/ ६ महिने' : lang === 'hi' ? '/ ६ महीने' : '/ 6 months';
    }
    return t.perYear;
  };

  const getPlanPrice = (plan: (typeof SUBSCRIPTION_PLANS)[number], cycle: BillingCycle): string => {
    if (cycle === 'monthly') return plan.monthlyPriceInr;
    if (cycle === 'six_months') return plan.sixMonthPriceInr;
    return plan.yearlyPriceInr;
  };

  const isFreePilotAvailable = businessStatsLoaded && Boolean(businessStats?.isFreePilotOpen);
  const showPilotSlotsStatCard = !businessStatsLoaded || Boolean(businessStats?.isFreePilotOpen);

  const breadcrumbs = [
    { label: navT.home, subpath: '/' },
    { label: navT.directory, subpath: '/businesses' },
    { label: navT.listBusiness },
  ];

  return (
    <div className="bg-white">
      <section className="bg-terracotta-700 text-white pt-10 pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          {onNavigate && (
            <Breadcrumbs items={breadcrumbs} lang={lang} onNavigate={onNavigate} tone="dark" />
          )}
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ochre-400">
              {t.kicker}
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl font-bold leading-tight">{t.title}</h1>
            <p className="text-base sm:text-lg text-white/90 leading-relaxed">{t.subtitle}</p>
          </div>
        </div>
      </section>

      <SectionWave fillClass="fill-white" bgClass="bg-terracotta-700" variant="double" className="-mt-1" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
        {/* Live Platform Statistics */}
        <section aria-label={lang === 'mr' ? 'भटकंती एक्सप्रेस लाइव्ह आकडेवारी' : lang === 'hi' ? 'भटकंती एक्सप्रेस लाइव आँकड़े' : 'Bhatkanti Express Live Statistics'} className="space-y-4">
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 ${
              showPilotSlotsStatCard ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
            } gap-4 sm:gap-5`}
          >
            {/* Total Businesses Registered */}
            <div className="rounded-2xl bg-paper-50 border border-paper-200 p-5 sm:p-6 flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-ink-600">
                  {lang === 'mr'
                    ? 'नोंदणीकृत व्यवसाय'
                    : lang === 'hi'
                      ? 'पंजीकृत व्यवसाय'
                      : 'Total Businesses Registered'}
                </span>
                <span className="w-8 h-8 rounded-lg bg-sahyadri-50 text-sahyadri-800 flex items-center justify-center shrink-0">
                  <Building2 className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
              {businessStatsLoaded && businessStats !== null ? (
                <div className="space-y-1">
                  <p className="text-3xl font-editorial font-bold text-ink-900 tabular-nums">
                    {businessStats.totalApprovedBusinesses.toLocaleString('en-IN')}
                  </p>
                  <p className="text-xs text-ink-600">
                    {lang === 'mr'
                      ? 'मंजूर आणि लाइव्ह व्यवसाय यादी'
                      : lang === 'hi'
                        ? 'स्वीकृत एवं लाइव व्यवसाय लिस्टिंग'
                        : 'Approved & live business listings'}
                  </p>
                </div>
              ) : (
                <div className="space-y-2" aria-busy="true">
                  <div className="h-8 w-20 rounded-md bg-paper-200 animate-pulse" />
                  <div className="h-3.5 w-36 rounded bg-paper-200/80 animate-pulse" />
                </div>
              )}
            </div>

            {/* Total Website Visits */}
            <div className="rounded-2xl bg-paper-50 border border-paper-200 p-5 sm:p-6 flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-ink-600">
                  {lang === 'mr'
                    ? 'एकूण वेबसाइट भेटी'
                    : lang === 'hi'
                      ? 'कुल वेबसाइट विज़िट्स'
                      : 'Total Website Visits'}
                </span>
                <span className="w-8 h-8 rounded-lg bg-terracotta-50 text-terracotta-700 flex items-center justify-center shrink-0">
                  <Globe className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
              {visitStats.totalLoaded && visitStats.total !== null ? (
                <div className="space-y-1">
                  <p className="text-3xl font-editorial font-bold text-ink-900 tabular-nums">
                    {visitStats.total.toLocaleString('en-IN')}
                  </p>
                  <p className="text-xs text-ink-600">
                    {lang === 'mr'
                      ? 'सर्व पृष्ठे व भाषांमधील एकूण भेटी'
                      : lang === 'hi'
                        ? 'सभी पेजों और भाषाओं में कुल विज़िट्स'
                        : 'All public pages across MR · HI · EN'}
                  </p>
                </div>
              ) : (
                <div className="space-y-2" aria-busy="true">
                  <div className="h-8 w-24 rounded-md bg-paper-200 animate-pulse" />
                  <div className="h-3.5 w-40 rounded bg-paper-200/80 animate-pulse" />
                </div>
              )}
            </div>

            {/* Total Unique Visitors */}
            <div className="rounded-2xl bg-paper-50 border border-paper-200 p-5 sm:p-6 flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-ink-600">
                  {lang === 'mr'
                    ? 'एकूण युनिक व्हिजिटर्स'
                    : lang === 'hi'
                      ? 'कुल यूनिक विज़िटर्स'
                      : 'Total Unique Visitors'}
                </span>
                <span className="w-8 h-8 rounded-lg bg-sahyadri-50 text-sahyadri-800 flex items-center justify-center shrink-0">
                  <Users className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
              {visitStats.uniqueVisitorsLoaded && visitStats.uniqueVisitors !== null ? (
                <div className="space-y-1">
                  <p className="text-3xl font-editorial font-bold text-ink-900 tabular-nums">
                    {visitStats.uniqueVisitors.toLocaleString('en-IN')}
                  </p>
                  <p className="text-xs text-ink-600">
                    {lang === 'mr'
                      ? 'प्रत्येक स्वतंत्र ब्राउझर/डिव्हाइसची एकदाच मोजणी'
                      : lang === 'hi'
                        ? 'प्रत्येक अलग ब्राउज़र/डिवाइस की एक बार गणना'
                        : 'Deduplicated unique browsers & devices'}
                  </p>
                </div>
              ) : (
                <div className="space-y-2" aria-busy="true">
                  <div className="h-8 w-24 rounded-md bg-paper-200 animate-pulse" />
                  <div className="h-3.5 w-40 rounded bg-paper-200/80 animate-pulse" />
                </div>
              )}
            </div>

            {/* Remaining Free Pilot Slots (shown ONLY while available) */}
            {showPilotSlotsStatCard && (
              <div className="rounded-2xl bg-terracotta-50/70 border border-terracotta-200 p-5 sm:p-6 flex flex-col justify-between gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-terracotta-800">
                    {lang === 'mr'
                      ? 'उर्वरित मोफत पायलट जागा'
                      : lang === 'hi'
                        ? 'शेष मुफ़्त पायलट स्लॉट'
                        : 'Remaining Free Pilot Slots'}
                  </span>
                  <span className="w-8 h-8 rounded-lg bg-terracotta-600 text-white flex items-center justify-center shrink-0">
                    <Gift className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
                {businessStatsLoaded && businessStats !== null ? (
                  <div className="space-y-1">
                    <p className="text-3xl font-editorial font-bold text-terracotta-800 tabular-nums">
                      {businessStats.remainingFreeSlots.toLocaleString('en-IN')}
                      <span className="text-base font-sans font-semibold text-terracotta-700/80">
                        {' '}
                        / {FREE_PILOT_MAX_SLOTS}
                      </span>
                    </p>
                    <p className="text-xs text-terracotta-900/80">
                      {lang === 'mr'
                        ? `पहिल्या ${FREE_PILOT_MAX_SLOTS} मंजूर व्यवसायांसाठी ${FREE_PILOT_DURATION_MONTHS} महिने मोफत`
                        : lang === 'hi'
                          ? `पहले ${FREE_PILOT_MAX_SLOTS} स्वीकृत व्यवसायों को ${FREE_PILOT_DURATION_MONTHS} महीने मुफ़्त`
                          : `${FREE_PILOT_DURATION_MONTHS} months free for first ${FREE_PILOT_MAX_SLOTS} approved listings`}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2" aria-busy="true">
                    <div className="h-8 w-24 rounded-md bg-terracotta-200/70 animate-pulse" />
                    <div className="h-3.5 w-36 rounded bg-terracotta-200/50 animate-pulse" />
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Transparent Model & Lead Flow */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 bg-sahyadri-50 border border-sahyadri-800/15 rounded-2xl p-7 sm:p-8 space-y-4">
            <h2 className="text-2xl font-editorial font-bold text-sahyadri-950">{t.modelTitle}</h2>
            <ul className="space-y-3 text-sm sm:text-base text-ink-800 leading-relaxed">
              {t.modelPoints.map((point, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-sahyadri-800 shrink-0 mt-1" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 bg-paper-50 border border-paper-200 rounded-2xl p-7 sm:p-8 space-y-4">
            <h2 className="text-2xl font-editorial font-bold text-ink-900">{t.leadFlowTitle}</h2>
            <ol className="space-y-3.5 text-sm sm:text-base text-ink-700 leading-relaxed">
              {t.leadFlowSteps.map((step, idx) => (
                <li key={idx} className="flex items-start gap-3.5">
                  <span className="text-xs font-bold text-terracotta-600 tabular-nums pt-1">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* First 20 Businesses – FREE for 3 Months! (Automatically hidden once all 20 slots are filled) */}
        {isFreePilotAvailable && businessStats && (
          <section className="rounded-3xl bg-gradient-to-r from-terracotta-700 via-terracotta-600 to-sahyadri-900 text-white p-6 sm:p-8 lg:p-10 shadow-xl">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-ochre-400">
                  <Gift className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {lang === 'mr'
                      ? `पायलट ऑफर · ${FREE_PILOT_MAX_SLOTS} पैकी ${businessStats.remainingFreeSlots} मोफत जागा शिल्लक`
                      : lang === 'hi'
                        ? `पायलट ऑफ़र · ${FREE_PILOT_MAX_SLOTS} में से ${businessStats.remainingFreeSlots} मुफ़्त स्लॉट शेष`
                        : `Free Pilot Offer · ${businessStats.remainingFreeSlots} of ${FREE_PILOT_MAX_SLOTS} Free Slots Remaining`}
                  </span>
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
                  {lang === 'mr'
                    ? 'पहिल्या २० व्यवसायांसाठी — ३ महिने मोफत लिस्टिंग!'
                    : lang === 'hi'
                      ? 'पहले २० व्यवसायों के लिए — ३ महीने मुफ़्त लिस्टिंग!'
                      : 'First 20 Businesses – FREE for 3 Months!'}
                </h2>
                <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                  {lang === 'mr'
                    ? 'पहिल्या २० मंजूर आणि लाइव्ह व्यवसायांना ३ महिने पूर्णपणे मोफत लिस्टिंग मिळेल. २१ व्या मंजूर व्यवसाय नोंदणीपासून नियमित सशुल्क पॅकेजेस लागू होतील. प्रलंबित, नाकारलेल्या, हटवलेल्या किंवा डुप्लिकेट नोंदी या २० जागांमध्ये मोजल्या जात नाहीत.'
                    : lang === 'hi'
                      ? 'पहले २० स्वीकृत एवं लाइव व्यवसायों को ३ महीने की मुफ़्त लिस्टिंग मिलेगी। २१वें स्वीकृत व्यवसाय पंजीकरण से नियमित सशुल्क पैकेज लागू होंगे। लंबित, अस्वीकृत, हटाई गई या डुप्लिकेट प्रविष्टियाँ इन २० स्लॉट में नहीं गिनी जातीं।'
                      : 'The first 20 approved and live business listings receive 3 months of free listing. From the 21st approved business registration onwards, regular paid packages apply. Pending, rejected, deleted, or duplicate registrations do not consume free slots.'}
                </p>
              </div>

              <div className="flex flex-col sm:items-start lg:items-end gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => openOnboardingPopup()}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white text-sahyadri-950 text-sm font-bold hover:bg-ochre-400 transition-colors cursor-pointer shadow-lg whitespace-nowrap"
                >
                  <span>
                    {lang === 'mr'
                      ? '३ महिने मोफत जागेसाठी अर्ज करा'
                      : lang === 'hi'
                        ? '३ महीने मुफ़्त स्लॉट के लिए आवेदन करें'
                        : 'Apply for 3-Month Free Pilot'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                {onNavigate ? (
                  <a
                    href={`/${lang}/terms-disclaimer`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/terms-disclaimer');
                    }}
                    className="text-xs text-white/80 hover:text-ochre-400 underline underline-offset-4"
                  >
                    {lang === 'mr'
                      ? '*पडताळणी व मंजुरीनंतरच लागू · अटी व शर्ती'
                      : lang === 'hi'
                        ? '*सत्यापन व स्वीकृति के बाद लागू · नियम एवं शर्तें'
                        : '*Applies after verification & approval · Terms Apply'}
                  </a>
                ) : (
                  <span className="text-xs text-white/80">
                    {lang === 'mr'
                      ? '*पडताळणी व मंजुरीनंतरच लागू · अटी व शर्ती'
                      : lang === 'hi'
                        ? '*सत्यापन व स्वीकृति के बाद लागू · नियम एवं शर्तें'
                        : '*Applies after verification & approval · Terms Apply'}
                  </span>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Subscription Plans with Monthly / 6 Months (Recommended) / Yearly (Best Value) Toggle */}
        <section className="space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-2xl sm:text-3xl font-editorial font-bold text-ink-900">
                {lang === 'mr'
                  ? 'सदस्यत्व पॅकेजेस (बेसिक · स्टँडर्ड · प्रीमियम)'
                  : lang === 'hi'
                    ? 'सदस्यता पैकेज (बेसिक · स्टैंडर्ड · प्रीमियम)'
                    : 'Listing Subscription Packages (Basic · Standard · Premium)'}
              </h2>
              <p className="text-xs sm:text-sm text-ink-600">
                {lang === 'mr'
                  ? 'मासिक, ६ महिने किंवा वार्षिक पर्याय निवडा आणि लाइव्ह डेमो बटणावर क्लिक करून प्रत्यक्ष प्रोफाइल पहा.'
                  : lang === 'hi'
                    ? 'मासिक, ६ महीने या वार्षिक विकल्प चुनें और लाइव डेमो बटन पर क्लिक करके प्रोफाइल देखें।'
                    : 'Choose Monthly, 6 Months, or Yearly billing and click Preview Live Demo on any plan to see how your business profile looks.'}
              </p>
            </div>
            <div className="inline-flex flex-wrap p-1 bg-paper-100 rounded-xl gap-1 self-start">
              <button
                type="button"
                onClick={() => setBilling('monthly')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  billing === 'monthly'
                    ? 'bg-white text-sahyadri-900 shadow-xs'
                    : 'text-ink-700 hover:text-ink-900'
                }`}
              >
                {billingLabel('monthly')}
              </button>
              <button
                type="button"
                onClick={() => setBilling('six_months')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  billing === 'six_months'
                    ? 'bg-sahyadri-900 text-white shadow-xs'
                    : 'text-ink-800 hover:text-ink-900'
                }`}
              >
                <span>{billingLabel('six_months')}</span>
                <span
                  className={`text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded ${
                    billing === 'six_months'
                      ? 'bg-ochre-400 text-sahyadri-950'
                      : 'bg-sahyadri-800/10 text-sahyadri-800'
                  }`}
                >
                  {t.recommended}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setBilling('yearly')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  billing === 'yearly'
                    ? 'bg-terracotta-700 text-white shadow-xs'
                    : 'text-ink-800 hover:text-ink-900'
                }`}
              >
                <span>{billingLabel('yearly')}</span>
                <span
                  className={`text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded ${
                    billing === 'yearly'
                      ? 'bg-ochre-400 text-sahyadri-950'
                      : 'bg-terracotta-600/12 text-terracotta-700'
                  }`}
                >
                  {lang === 'mr' ? 'सर्वोत्तम मूल्य' : lang === 'hi' ? 'सर्वोत्तम मूल्य' : 'Best Value'}
                </span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {SUBSCRIPTION_PLANS.map((plan) => {
              const isSelected = selectedPlan === plan.id;
              const tierDiscount = PACKAGE_REFERRAL_DISCOUNT[plan.id];
              return (
                <div
                  key={plan.id}
                  onClick={() => setSelectedPlan(plan.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedPlan(plan.id);
                    }
                  }}
                  className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between border transition-all card-hover-lift cursor-pointer ${
                    plan.recommended
                      ? 'bg-sahyadri-900 text-white border-sahyadri-900 shadow-lg'
                      : 'bg-white text-ink-900 border-paper-200'
                  } ${isSelected ? 'ring-2 ring-terracotta-500 ring-offset-2' : ''}`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-xl font-editorial font-bold">{plan.name[lang]}</h3>
                      {plan.recommended && (
                        <span className="text-xs font-semibold text-ochre-400">{t.recommended}</span>
                      )}
                    </div>

                    {/* Referral Discount Highlight */}
                    <div
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold ${
                        plan.recommended
                          ? 'bg-white/12 text-ochre-400 border border-white/15'
                          : 'bg-terracotta-50 text-terracotta-700 border border-terracotta-200'
                      }`}
                    >
                      <Percent className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>
                        {lang === 'mr'
                          ? `ऐच्छिक ग्राहक सूट: ${tierDiscount}% (सहमतीनुसार)`
                          : lang === 'hi'
                            ? `वैकल्पिक ग्राहक छूट: ${tierDiscount}% (सहमति अनुसार)`
                            : `Optional Customer Discount: ${tierDiscount}% (If Opted In)`}
                      </span>
                    </div>

                    <div className="flex items-baseline gap-1.5 tabular-nums">
                      <span className="text-3xl font-editorial font-bold">
                        {getPlanPrice(plan, billing)}
                      </span>
                      <span className={`text-xs ${plan.recommended ? 'text-white/75' : 'text-ink-500'}`}>
                        {billingUnitLabel(billing)}
                      </span>
                    </div>

                    <p className={`text-xs leading-relaxed ${plan.recommended ? 'text-white/80' : 'text-ink-700'}`}>
                      {plan.summary[lang]}
                    </p>
                    <ul className="space-y-2.5 pt-3 border-t border-current/15 text-xs sm:text-sm">
                      {plan.features.map((feat, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${plan.recommended ? 'text-ochre-400' : 'text-sahyadri-800'}`}
                            aria-hidden="true"
                          />
                          <span>{feat[lang]}</span>
                        </li>
                      ))}
                      <li className="flex items-start gap-2.5 font-semibold">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${plan.recommended ? 'text-ochre-400' : 'text-terracotta-600'}`}
                          aria-hidden="true"
                        />
                        <span>{INSTAGRAM_STORY_BENEFIT_BY_CYCLE[billing][lang]}</span>
                      </li>
                    </ul>
                  </div>

                  <div className="mt-6 space-y-2.5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedPlan(plan.id);
                        openPlanDemoPopup(plan.id);
                      }}
                      className={`w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                        plan.recommended
                          ? 'bg-white/15 text-white hover:bg-white/25'
                          : isSelected
                            ? 'bg-terracotta-50 text-terracotta-700 border border-terracotta-300'
                            : 'bg-paper-100 text-ink-800 hover:bg-paper-200'
                      }`}
                    >
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        {lang === 'mr'
                          ? 'लाइव्ह डेमो पहा'
                          : lang === 'hi'
                            ? 'लाइव डेमो देखें'
                            : 'Preview Live Demo'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openOnboardingPopup(plan.id);
                      }}
                      className={`w-full py-3 px-4 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                        plan.recommended
                          ? 'bg-terracotta-600 text-white hover:bg-terracotta-700'
                          : isSelected
                            ? 'bg-sahyadri-800 text-white'
                            : 'border border-sahyadri-800 text-sahyadri-800 hover:bg-sahyadri-800 hover:text-white'
                      }`}
                    >
                      {t.enquirePlan}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          {/* Customer Discount Offer Conditions */}
          <div className="rounded-2xl bg-paper-50 border border-paper-200 p-6 sm:p-7 space-y-4">
            <div className="flex items-start gap-3">
              <span className="w-8 h-8 rounded-lg bg-terracotta-50 border border-terracotta-200 text-terracotta-700 flex items-center justify-center shrink-0 mt-0.5">
                <Info className="w-4 h-4" aria-hidden="true" />
              </span>
              <div className="space-y-1">
                <h3 className="text-base sm:text-lg font-editorial font-bold text-ink-900">
                  {lang === 'mr'
                    ? 'ग्राहक सूट ऑफरच्या अटी व मार्गदर्शक तत्त्वे (बेसिक २% · स्टँडर्ड ३% · प्रीमियम ४%)'
                    : lang === 'hi'
                      ? 'ग्राहक छूट ऑफ़र की शर्तें एवं दिशानिर्देश (बेसिक २% · स्टैंडर्ड ३% · प्रीमियम ४%)'
                      : 'Customer Discount Offer Conditions (Basic 2% · Standard 3% · Premium 4%)'}
                </h3>
                <p className="text-xs sm:text-sm text-ink-600 leading-relaxed">
                  {lang === 'mr'
                    ? 'भटकंती एक्सप्रेसवरून अधिक ग्राहक आकर्षित करण्यासाठी व थेट चौकश्या वाढवण्यासाठी ही पॅकेज-आधारित सूट सुविधा दिली आहे.'
                    : lang === 'hi'
                      ? 'भटकंती एक्सप्रेस के माध्यम से अधिक ग्राहक आकर्षित करने और सीधी पूछताछ बढ़ाने के लिए यह पैकेज-आधारित छूट विकल्प दिया गया है।'
                      : 'Plan-linked customer discounts are designed to attract travelers and encourage direct enquiries through Bhatkanti Express.'}
                </p>
              </div>
            </div>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm text-ink-700 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-sahyadri-800 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {lang === 'mr'
                    ? 'पात्र प्रवास व्यवसाय: हॉटेल्स, रिसॉर्ट्स, होमस्टे, रेस्टॉरंट्स, कॅफे, कार/टॅक्सी रेंटल, टूर ऑपरेटर्स, ॲडव्हेंचर ॲक्टिव्हिटी आणि कॅम्पिंग सेवा.'
                    : lang === 'hi'
                      ? 'पात्र यात्रा व्यवसाय: होटल, रिसॉर्ट्स, होमस्टे, रेस्टोरेंट, कैफ़े, कार/टैक्सी रेंटल, टूर ऑपरेटर, एडवेंचर एक्टिविटी और कैंपिंग प्रदाता।'
                      : 'Eligible travel businesses: Hotels, Resorts, Homestays, Restaurants, Cafes, Car/Taxi Rentals, Tour Operators, Adventure Activities, and Camping providers.'}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-sahyadri-800 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {lang === 'mr'
                    ? 'श्रेणीनुसार लागू: ही सूट व्यवसाय श्रेणीनुसार संबंधित बुकिंग, बिल, वाहन भाडे, टूर पॅकेज किंवा ॲक्टिव्हिटी बुकिंगवर लागू होते.'
                    : lang === 'hi'
                      ? 'श्रेणी अनुसार लागू: यह छूट व्यवसाय श्रेणी के अनुसार संबंधित बुकिंग, बिल, किराए, टूर पैकेज या एक्टिविटी बुकिंग पर लागू होती है।'
                      : 'Category-based applicability: Applies to the relevant stay booking, dining bill, rental charge, tour package, or activity booking depending on the business category.'}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-sahyadri-800 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {lang === 'mr'
                    ? 'सूट सहभाग पूर्णपणे ऐच्छिक: ज्या व्यवसायांना सूट देणे शक्य नसेल त्यांच्यावर कोणतीही सक्ती नाही. सहमतीशिवाय कोणतीही सूट हमी म्हणून दाखवली जात नाही.'
                    : lang === 'hi'
                      ? 'छूट में भागीदारी पूरी तरह वैकल्पिक: यदि कोई व्यवसाय छूट नहीं दे सकता तो उस पर कोई बाध्यता नहीं है। व्यवसाय की सहमति के बिना कोई भी छूट गारंटी के रूप में नहीं दिखाई जाती।'
                      : 'Optional participation: Offering a discount is completely optional and never forced. No discount is guaranteed unless the business has agreed to provide it.'}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-sahyadri-800 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {lang === 'mr'
                    ? 'व्यवसाय मालकाची पुष्टी आवश्यक: ग्राहक भटकंती एक्सप्रेसद्वारे संपर्क किंवा चौकशी करतो आणि व्यवसाय मालक बुकिंग किंवा देयक पुष्टीवेळी पात्रता मंजूर करतो तेव्हाच सूट लागू होते.'
                    : lang === 'hi'
                      ? 'व्यवसाय स्वामी की पुष्टि आवश्यक: छूट केवल तभी लागू होती है जब ग्राहक भटकंती एक्सप्रेस के माध्यम से संपर्क/पूछताछ करे और व्यवसाय स्वामी बुकिंग या भुगतान पुष्टि के समय पात्रता की पुष्टि व स्वीकृति दे।'
                      : 'Owner approval & eligibility: Applicable only when customers contact or enquire through Bhatkanti Express and the business owner confirms eligibility and approves the discount during booking or payment confirmation.'}
                </span>
              </li>
            </ul>
          </div>
        </section>
      </div>

      {/* Onboarding Interest Form Popup */}
      {showOnboardingModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.onboardingTitle}
          onClick={() => setShowOnboardingModal(false)}
          className="fixed inset-0 z-[55] bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[92vh] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col"
          >
            <div className="flex items-start justify-between gap-4 px-6 sm:px-8 pt-6 pb-4 border-b border-paper-200 bg-paper-50">
              <div className="space-y-1">
                <h2 className="text-xl sm:text-2xl font-editorial font-bold text-ink-900">
                  {t.onboardingTitle}
                </h2>
                <p className="text-xs font-semibold text-terracotta-600">
                  {SUBSCRIPTION_PLANS.find((p) => p.id === selectedPlan)?.name[lang]} ·{' '}
                  {billingLabel(billing)} (
                  {getPlanPrice(
                    SUBSCRIPTION_PLANS.find((p) => p.id === selectedPlan) || SUBSCRIPTION_PLANS[1],
                    billing,
                  )}
                  )
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowOnboardingModal(false)}
                aria-label={lang === 'mr' ? 'बंद करा' : lang === 'hi' ? 'बंद करें' : 'Close'}
                className="w-9 h-9 rounded-full bg-white hover:bg-paper-100 text-ink-700 border border-paper-200 flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-y-auto px-6 sm:px-8 py-6">
              {submitted ? (
                <div className="bg-sahyadri-50 border border-sahyadri-800/15 rounded-xl p-6 text-sm text-sahyadri-900 space-y-4">
                  <div className="space-y-2">
                    <p className="font-semibold">{t.onboardingSuccess}</p>
                    {submittedRefId && (
                      <p className="text-xs font-mono font-semibold text-sahyadri-800">
                        {lang === 'mr'
                          ? `संदर्भ क्रमांक: ${submittedRefId}`
                          : lang === 'hi'
                            ? `संदर्भ संख्या: ${submittedRefId}`
                            : `Reference ID: ${submittedRefId}`}
                      </p>
                    )}
                    <p className="text-xs text-ink-700 leading-relaxed">
                      {lang === 'mr'
                        ? 'तुमचा अर्ज पडताळणीसाठी पाठवला गेला आहे. पडताळणी व मंजुरीनंतर तुमचा व्यवसाय लाइव्ह झाल्यावरच नोंदणीकृत व्यवसाय यादीत व (पात्र असल्यास) पहिल्या २० मोफत पायलट जागांमध्ये गणला जाईल.'
                        : lang === 'hi'
                          ? 'आपका अनुरोध सत्यापन के लिए प्राप्त हो गया है। सत्यापन और स्वीकृति के बाद आपका व्यवसाय लाइव होने पर ही पंजीकृत सूची तथा (पात्र होने पर) पहले २० मुफ़्त पायलट स्लॉट में शामिल होगा।'
                          : 'Your request has been submitted for review. Your listing is counted in the registered directory and eligible Free Pilot slots only after verification and approval.'}
                    </p>
                    <p className="text-xs text-ink-600">
                      {businessName} · {city} ({getDistrictLabel(district, lang)}) ·{' '}
                      {selectedPlan.toUpperCase()} ({billingLabel(billing)}) ·{' '}
                      {offerDiscount
                        ? lang === 'mr'
                          ? `${selectedPlanDiscount}% ऐच्छिक ग्राहक सूट सहभागी`
                          : lang === 'hi'
                            ? `${selectedPlanDiscount}% वैकल्पिक ग्राहक छूट में सहभागी`
                            : `Opted into ${selectedPlanDiscount}% optional customer discount`
                        : lang === 'mr'
                          ? 'सूट पर्याय निवडलेला नाही'
                          : lang === 'hi'
                            ? 'छूट विकल्प नहीं चुना गया'
                            : 'No customer discount opted in'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowOnboardingModal(false)}
                    className="px-5 py-2.5 bg-sahyadri-800 text-white text-xs font-semibold rounded-lg hover:bg-sahyadri-900 transition-colors cursor-pointer"
                  >
                    {lang === 'mr' ? 'बंद करा' : lang === 'hi' ? 'बंद करें' : 'Close'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block space-y-1.5">
                      <span className="text-xs font-medium text-ink-700">{t.businessNameLabel} *</span>
                      <input
                        type="text"
                        required
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-paper-200 rounded-lg focus:outline-none focus:border-sahyadri-700"
                      />
                    </label>
                    <label className="block space-y-1.5">
                      <span className="text-xs font-medium text-ink-700">{t.categoryLabel}</span>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-paper-200 rounded-lg focus:outline-none focus:border-sahyadri-700"
                      >
                        <optgroup
                          label={
                            lang === 'mr'
                              ? 'निवास (हॉटेल्स, रिसॉर्ट्स व होमस्टे)'
                              : lang === 'hi'
                                ? 'निवास (होटल, रिसॉर्ट्स और होमस्टे)'
                                : 'Stays (Hotels, Resorts & Homestays)'
                          }
                        >
                          <option value="Hotels & Resorts">
                            {lang === 'mr' ? 'हॉटेल्स व रिसॉर्ट्स' : lang === 'hi' ? 'होटल और रिसॉर्ट्स' : 'Hotels & Resorts'}
                          </option>
                          <option value="Homestay">
                            {lang === 'mr' ? 'होमस्टे' : lang === 'hi' ? 'होमस्टे' : 'Homestay'}
                          </option>
                        </optgroup>

                        <optgroup
                          label={
                            lang === 'mr'
                              ? 'रेस्टॉरंट्स व कॅफे'
                              : lang === 'hi'
                                ? 'रेस्तरां और कैफ़े'
                                : 'Restaurants & Cafes'
                          }
                        >
                          <option value="Restaurants & Cafes – Restaurant">
                            {lang === 'mr' ? 'रेस्टॉरंट' : lang === 'hi' ? 'रेस्तरां' : 'Restaurant'}
                          </option>
                          <option value="Restaurants & Cafes – Cafe">
                            {lang === 'mr' ? 'कॅफे' : lang === 'hi' ? 'कैफ़े' : 'Cafe'}
                          </option>
                          <option value="Restaurants & Cafes – Dhaba">
                            {lang === 'mr' ? 'ढाबा' : lang === 'hi' ? 'ढाबा' : 'Dhaba'}
                          </option>
                          <option value="Restaurants & Cafes – Family Restaurant">
                            {lang === 'mr' ? 'फॅमिली रेस्टॉरंट' : lang === 'hi' ? 'फैमिली रेस्तरां' : 'Family Restaurant'}
                          </option>
                          <option value="Restaurants & Cafes – Other Dining">
                            {lang === 'mr' ? 'इतर भोजन / डायनिंग व्यवसाय' : lang === 'hi' ? 'अन्य भोजन / डाइनिंग व्यवसाय' : 'Other Dining Business'}
                          </option>
                        </optgroup>

                        <optgroup
                          label={
                            lang === 'mr'
                              ? 'प्रवास व वाहन सेवा'
                              : lang === 'hi'
                                ? 'यात्रा और वाहन सेवाएं'
                                : 'Travel & Transport Services'
                          }
                        >
                          <option value="Taxi & Travel Service">
                            {lang === 'mr'
                              ? 'कार / टॅक्सी भाडे व ट्रॅव्हल सेवा'
                              : lang === 'hi'
                                ? 'कार / टैक्सी किराया और ट्रैवल सेवा'
                                : 'Car / Taxi Rental & Travel Service'}
                          </option>
                          <option value="Tour Operator">
                            {lang === 'mr' ? 'टूर ऑपरेटर / पॅकेजेस' : lang === 'hi' ? 'टूर ऑपरेटर / पैकेज' : 'Tour Operator'}
                          </option>
                        </optgroup>

                        <optgroup
                          label={
                            lang === 'mr'
                              ? 'ॲडव्हेंचर व अनुभव'
                              : lang === 'hi'
                                ? 'एडवेंचर और अनुभव'
                                : 'Adventure & Experiences'
                          }
                        >
                          <option value="Adventure & Experiences – Camping Site">
                            {lang === 'mr' ? 'कॅम्पिंग साइट' : lang === 'hi' ? 'कैंपिंग साइट' : 'Camping Site'}
                          </option>
                          <option value="Adventure & Experiences – Trekking & Hiking">
                            {lang === 'mr' ? 'ट्रेकिंग व हायकिंग' : lang === 'hi' ? 'ट्रेकिंग और हाइकिंग' : 'Trekking & Hiking'}
                          </option>
                          <option value="Adventure & Experiences – Adventure Activities">
                            {lang === 'mr' ? 'ॲडव्हेंचर ॲक्टिव्हिटीज' : lang === 'hi' ? 'एडवेंचर एक्टिविटीज़' : 'Adventure Activities'}
                          </option>
                          <option value="Adventure & Experiences – Water Activities">
                            {lang === 'mr' ? 'वॉटर ॲक्टिव्हिटीज / जलक्रीडा' : lang === 'hi' ? 'वाटर एक्टिविटीज़' : 'Water Activities'}
                          </option>
                          <option value="Adventure & Experiences – Adventure Park">
                            {lang === 'mr' ? 'ॲडव्हेंचर पार्क' : lang === 'hi' ? 'एडवेंचर पार्क' : 'Adventure Park'}
                          </option>
                          <option value="Adventure & Experiences – Glamping">
                            {lang === 'mr' ? 'ग्लॅम्पिंग' : lang === 'hi' ? 'ग्लैम्पिंग' : 'Glamping'}
                          </option>
                          <option value="Adventure & Experiences – Nature & Outdoor Experiences">
                            {lang === 'mr'
                              ? 'निसर्ग व आऊटडोअर अनुभव'
                              : lang === 'hi'
                                ? 'नेचर और आउटडोर अनुभव'
                                : 'Nature & Outdoor Experiences'}
                          </option>
                        </optgroup>
                      </select>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block space-y-1.5">
                      <span className="text-xs font-medium text-ink-700">
                        {lang === 'mr' ? 'जिल्हा' : lang === 'hi' ? 'जिला' : 'District'} *
                      </span>
                      <select
                        value={district}
                        onChange={(e) => setDistrict(e.target.value as DistrictId)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-paper-200 rounded-lg focus:outline-none focus:border-sahyadri-700"
                      >
                        {MAHARASHTRA_DISTRICTS.map((d) => (
                          <option key={d.id} value={d.id}>
                            {d.name[lang]}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="block space-y-1.5">
                      <span className="text-xs font-medium text-ink-700">{t.cityLabel} *</span>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-paper-200 rounded-lg focus:outline-none focus:border-sahyadri-700"
                      />
                    </label>
                    <label className="block space-y-1.5">
                      <span className="text-xs font-medium text-ink-700">{t.contactNameLabel} *</span>
                      <input
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-paper-200 rounded-lg focus:outline-none focus:border-sahyadri-700"
                      />
                    </label>
                    <label className="block space-y-1.5">
                      <span className="text-xs font-medium text-ink-700">{t.contactPhoneLabel} *</span>
                      <input
                        type="tel"
                        required
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-paper-200 rounded-lg focus:outline-none focus:border-sahyadri-700"
                      />
                    </label>
                  </div>

                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-ink-700">{t.notesLabel}</span>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-paper-200 rounded-lg focus:outline-none focus:border-sahyadri-700"
                    />
                  </label>

                  <label className="flex items-start gap-3 p-3.5 rounded-xl bg-paper-50 border border-paper-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={offerDiscount}
                      onChange={(e) => setOfferDiscount(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-paper-300 text-sahyadri-800 focus:ring-sahyadri-700 shrink-0"
                    />
                    <span className="text-xs text-ink-700 leading-relaxed">
                      <strong className="font-semibold text-ink-900">
                        {lang === 'mr'
                          ? `ऐच्छिक ${selectedPlanDiscount}% ग्राहक सूट ऑफरमध्ये सहभागी व्हा (ऐच्छिक)`
                          : lang === 'hi'
                            ? `वैकल्पिक ${selectedPlanDiscount}% ग्राहक छूट ऑफ़र में शामिल हों (वैकल्पिक)`
                            : `Participate in the optional ${selectedPlanDiscount}% customer discount offer (Optional)`}
                      </strong>
                      <span className="block text-[11px] text-ink-600 mt-0.5">
                        {lang === 'mr'
                          ? 'केवळ भटकंती एक्सप्रेसद्वारे आलेल्या चौकशीवर व आमच्या बुकिंग/देयक पुष्टीनुसार संबंधित बुकिंग, बिल, भाडे किंवा पॅकेजवर लागू. सहभाग ऐच्छिक आहे.'
                          : lang === 'hi'
                            ? 'केवल भटकंती एक्सप्रेस से आई पूछताछ और हमारी बुकिंग/भुगतान पुष्टि के समय संबंधित बुकिंग, बिल, किराए या पैकेज पर लागू। भागीदारी वैकल्पिक है।'
                            : 'Applies to relevant bookings, bills, rentals, tour packages, or activities only when customers enquire via Bhatkanti Express and confirmed by us during booking or payment.'}
                      </span>
                    </span>
                  </label>

                  {submitError && (
                    <p className="text-xs font-medium text-terracotta-700 bg-terracotta-50 border border-terracotta-200 rounded-lg px-3.5 py-2.5">
                      {submitError}
                    </p>
                  )}

                  <div className="pt-2 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setShowOnboardingModal(false)}
                      className="px-5 py-2.5 text-sm font-medium text-ink-700 hover:text-ink-900 transition-colors cursor-pointer"
                    >
                      {lang === 'mr' ? 'रद्द करा' : lang === 'hi' ? 'रद्द करें' : 'Cancel'}
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="px-6 py-2.5 bg-sahyadri-800 text-white text-sm font-semibold rounded-lg hover:bg-sahyadri-900 transition-colors cursor-pointer disabled:opacity-60"
                    >
                      {submitting
                        ? lang === 'mr'
                          ? 'पाठवत आहे...'
                          : lang === 'hi'
                            ? 'भेजा जा रहा है...'
                            : 'Submitting...'
                        : t.onboardingSubmit}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Live Demo Business Profile Popup (shows only the demo profile detail page) */}
      {previewBusiness && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={previewBusiness.name[lang]}
          onClick={() => setPreviewBusiness(null)}
          className="fixed inset-0 z-[55] bg-black/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 lg:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl max-h-[92vh] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col"
          >
            <button
              type="button"
              onClick={() => setPreviewBusiness(null)}
              aria-label={lang === 'mr' ? 'बंद करा' : lang === 'hi' ? 'बंद करें' : 'Close'}
              className="absolute top-3 right-3 z-30 w-10 h-10 rounded-full bg-black/65 hover:bg-black/85 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer shadow-lg"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="overflow-y-auto flex-1">
              <BusinessDetailPage
                lang={lang}
                business={previewBusiness}
                onNavigate={(subpath) => {
                  setPreviewBusiness(null);
                  onNavigate?.(subpath);
                }}
                isModalPreview
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
