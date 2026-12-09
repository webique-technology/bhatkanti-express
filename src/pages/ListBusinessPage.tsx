import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  Eye,
  Gift,
  Info,
  Percent,
  X,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SectionWave } from '../components/SectionWaves';
import {
  DEMO_BUSINESSES,
  PACKAGE_REFERRAL_DISCOUNT,
  SUBSCRIPTION_PLANS,
} from '../data/businesses';
import { UI } from '../data/i18n';
import { MAHARASHTRA_DISTRICTS, getDistrictLabel } from '../data/maharashtraRegions';
import type { BusinessListing, DistrictId, Language, SubscriptionTier } from '../types/content';
import { BusinessDetailPage } from './BusinessDetailPage';

interface ListBusinessPageProps {
  lang: Language;
  onNavigate?: (subpath: string) => void;
}

export function ListBusinessPage({ lang, onNavigate }: ListBusinessPageProps) {
  const navT = UI[lang].nav;
  const t = UI[lang].listBusiness;
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('yearly');
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionTier>('standard');
  const [previewBusiness, setPreviewBusiness] = useState<BusinessListing | null>(null);
  const [showOnboardingModal, setShowOnboardingModal] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [businessName, setBusinessName] = useState('');
  const [category, setCategory] = useState('Hotels & Resorts');
  const [district, setDistrict] = useState<DistrictId>('nashik');
  const [city, setCity] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [offerDiscount, setOfferDiscount] = useState(false);

  const selectedPlanDiscount = PACKAGE_REFERRAL_DISCOUNT[selectedPlan];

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
    setShowOnboardingModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessName.trim() || !contactPhone.trim()) return;
    setSubmitted(true);
  };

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

        {/* First 20 Businesses Free Launch Offer Banner */}
        <section className="rounded-3xl bg-gradient-to-r from-terracotta-700 via-terracotta-600 to-sahyadri-900 text-white p-6 sm:p-8 lg:p-10 shadow-xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-ochre-400">
                <Gift className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {lang === 'mr'
                    ? 'लाँच ऑफर · फक्त पहिल्या २० व्यवसायांसाठी'
                    : lang === 'hi'
                      ? 'लॉन्च ऑफ़र · केवल पहले २० व्यवसायों के लिए'
                      : 'Launch Offer · First 20 Businesses Only'}
                </span>
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
                {lang === 'mr'
                  ? 'पहिल्या २० व्यवसायांना वेबसाइटवर मोफत लिस्टिंग — घाई करा!'
                  : lang === 'hi'
                    ? 'पहले २० व्यवसायों को वेबसाइट पर मुफ़्त लिस्टिंग — जल्दी करें!'
                    : 'First 20 Businesses Get Listed FREE — Hurry Up!'}
              </h2>
              <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                {lang === 'mr'
                  ? 'सुरुवातीच्या पहिल्या २० प्रमाणित महाराष्ट्र पर्यटन व निवास व्यवसायांना मोफत लिस्टिंगची संधी. जागा मर्यादित आहेत.'
                  : lang === 'hi'
                    ? 'महाराष्ट्र के पहले २० सत्यापित यात्रा एवं निवास व्यवसायों के लिए निःशुल्क शुरुआती लिस्टिंग। स्थान सीमित हैं।'
                    : 'The first 20 verified Maharashtra travel, cab, hotel, homestay, or restaurant businesses receive a complimentary launch listing before standard plans apply.'}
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
                    ? 'मोफत जागेसाठी अर्ज करा'
                    : lang === 'hi'
                      ? 'मुफ़्त स्लॉट के लिए आवेदन करें'
                      : 'Claim Free Slot Now'}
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
                    ? '*अटी व शर्ती लागू'
                    : lang === 'hi'
                      ? '*नियम एवं शर्तें लागू'
                      : '*Terms & Conditions Apply'}
                </a>
              ) : (
                <span className="text-xs text-white/80">
                  {lang === 'mr'
                    ? '*अटी व शर्ती लागू'
                    : lang === 'hi'
                      ? '*नियम एवं शर्तें लागू'
                      : '*Terms & Conditions Apply'}
                </span>
              )}
            </div>
          </div>
        </section>

        {/* Subscription Plans with Monthly / Yearly Toggle */}
        <section className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-2xl sm:text-3xl font-editorial font-bold text-ink-900">
                {lang === 'mr'
                  ? 'सदस्यत्व पॅकेजेस (बेसिक · मीडियम · प्रीमियम)'
                  : lang === 'hi'
                    ? 'सदस्यता पैकेज (बेसिक · मीडियम · प्रीमियम)'
                    : 'Listing Subscription Packages (Basic · Medium · Premium)'}
              </h2>
              <p className="text-xs sm:text-sm text-ink-600">
                {lang === 'mr'
                  ? 'कोणतेही पॅकेज निवडा आणि लाइव्ह डेमो बटणावर क्लिक करून प्रत्यक्ष प्रोफाइल पहा.'
                  : lang === 'hi'
                    ? 'किसी भी पैकेज को चुनें और लाइव डेमो बटन पर क्लिक करके प्रोफाइल देखें।'
                    : 'Choose a package and click Preview Live Demo on any plan to see how your business profile looks.'}
              </p>
            </div>
            <div className="inline-flex p-1 bg-paper-100 rounded-lg gap-1 self-start">
              <button
                type="button"
                onClick={() => setBilling('monthly')}
                className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  billing === 'monthly' ? 'bg-white text-sahyadri-900 shadow-xs' : 'text-ink-700'
                }`}
              >
                {t.monthly}
              </button>
              <button
                type="button"
                onClick={() => setBilling('yearly')}
                className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  billing === 'yearly' ? 'bg-white text-sahyadri-900 shadow-xs' : 'text-ink-700'
                }`}
              >
                {t.yearly}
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
                        {billing === 'monthly' ? plan.monthlyPriceInr : plan.yearlyPriceInr}
                      </span>
                      <span className={`text-xs ${plan.recommended ? 'text-white/75' : 'text-ink-500'}`}>
                        {billing === 'monthly' ? t.perMonth : t.perYear}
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
                  {billing === 'monthly' ? t.monthly : t.yearly}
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
                    <p className="text-xs text-ink-600">
                      {businessName} · {city} ({getDistrictLabel(district, lang)}) ·{' '}
                      {selectedPlan.toUpperCase()} ({billing}) ·{' '}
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
                        <option value="Hotels & Resorts">Hotels & Resorts</option>
                        <option value="Homestay">Homestay</option>
                        <option value="Restaurant">Restaurant</option>
                        <option value="Cafe">Cafe</option>
                        <option value="Taxi & Travel Service">Car / Taxi Rental & Travel Service</option>
                        <option value="Tour Operator">Tour Operator</option>
                        <option value="Adventure Activities & Camping">Adventure Activities & Camping</option>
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
                      className="px-6 py-2.5 bg-sahyadri-800 text-white text-sm font-semibold rounded-lg hover:bg-sahyadri-900 transition-colors cursor-pointer"
                    >
                      {t.onboardingSubmit}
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
