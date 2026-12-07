import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Car,
  Check,
  Eye,
  Gift,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Percent,
  Phone,
  Sparkles,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SectionWave } from '../components/SectionWaves';
import {
  DEMO_BUSINESSES,
  PACKAGE_REFERRAL_DISCOUNT,
  SUBSCRIPTION_PLANS,
  SUBSCRIPTION_TIER_LABELS,
} from '../data/businesses';
import { UI } from '../data/i18n';
import { MAHARASHTRA_DISTRICTS, getDistrictLabel } from '../data/maharashtraRegions';
import type { DistrictId, Language, SubscriptionTier } from '../types/content';

interface ListBusinessPageProps {
  lang: Language;
  onNavigate?: (subpath: string) => void;
}

interface PackageFeatureMatrixRow {
  label: Record<Language, string>;
  basic: { included: boolean; detail: Record<Language, string> };
  standard: { included: boolean; detail: Record<Language, string> };
  premium: { included: boolean; detail: Record<Language, string> };
}

const PACKAGE_SHOWCASE_FEATURES: PackageFeatureMatrixRow[] = [
  {
    label: {
      mr: 'भटकंती एक्सप्रेस वेबसाइट रेफरल सूट',
      hi: 'भटकंती एक्सप्रेस वेबसाइट रेफरल छूट',
      en: 'Website Referral Discount for Customers',
    },
    basic: {
      included: true,
      detail: { mr: '२% वेबसाइट रेफरल सूट', hi: '२% वेबसाइट रेफरल छूट', en: '2% Referral Discount' },
    },
    standard: {
      included: true,
      detail: { mr: '३% वेबसाइट रेफरल सूट', hi: '३% वेबसाइट रेफरल छूट', en: '3% Referral Discount' },
    },
    premium: {
      included: true,
      detail: { mr: '४% वेबसाइट रेफरल सूट', hi: '४% वेबसाइट रेफरल छूट', en: '4% Referral Discount' },
    },
  },
  {
    label: {
      mr: 'दुहेरी चौकशी (ईमेल + व्हॉट्सॲप एकाच वेळी)',
      hi: 'दोहरी पूछताछ (ईमेल + व्हाट्सएप एक साथ)',
      en: 'Dual Enquiry Delivery (Email + WhatsApp)',
    },
    basic: {
      included: true,
      detail: { mr: 'मालकाच्या ईमेल व व्हॉट्सॲपवर थेट', hi: 'मालिक के ईमेल व व्हाट्सएप पर सीधे', en: 'Direct to Owner Email & WhatsApp' },
    },
    standard: {
      included: true,
      detail: { mr: 'पूर्ण चौकशी फॉर्म + ईमेल व व्हॉट्सॲप', hi: 'पूर्ण फॉर्म + ईमेल व व्हाट्सएप', en: 'Full Form + Email & WhatsApp' },
    },
    premium: {
      included: true,
      detail: { mr: 'प्राधान्य लीड + ईमेल व व्हॉट्सॲप', hi: 'प्राथमिकता लीड + ईमेल व व्हाट्सएप', en: 'Priority Lead + Email & WhatsApp' },
    },
  },
  {
    label: {
      mr: 'खोल्या / वाहने व सेवा प्रदर्शन',
      hi: 'कमरे / वाहन और सेवा शोकेस',
      en: 'Rooms / Vehicles & Service Display',
    },
    basic: {
      included: true,
      detail: { mr: 'संक्षिप्त दर व सुविधा तक्ता', hi: 'संक्षिप्त दर व सुविधा तालिका', en: 'Compact rate & overview table' },
    },
    standard: {
      included: true,
      detail: { mr: 'फोटोंसह सविस्तर रूम / वाहन कार्ड्स', hi: 'फोटो के साथ विस्तृत रूम / वाहन कार्ड्स', en: 'Rich visual room / vehicle cards' },
    },
    premium: {
      included: true,
      detail: { mr: 'रिच कार्ड्स + खास हायलाइट बॅज', hi: 'रिच कार्ड्स + विशेष हाइलाइट बैज', en: 'Rich cards + Featured priority placement' },
    },
  },
  {
    label: {
      mr: 'फोटो गॅलरी (एका ओळीत ४ फोटो)',
      hi: 'फोटो गैलरी (एक पंक्ति में ४ फोटो)',
      en: 'Multi-Photo Gallery (4-in-a-Row)',
    },
    basic: {
      included: false,
      detail: { mr: 'फक्त मुख्य कव्हर फोटो', hi: 'केवल मुख्य कवर फोटो', en: 'Cover photo only' },
    },
    standard: {
      included: true,
      detail: { mr: 'लवचिक ४-इन-अ-रो फोटो गॅलरी', hi: 'लचीली ४-इन-अ-रो फोटो गैलरी', en: 'Flexible 4-in-a-row photo gallery' },
    },
    premium: {
      included: true,
      detail: { mr: 'पूर्ण गॅलरी + इन्स्टाग्राम रील हायलाइट', hi: 'पूर्ण गैलरी + इंस्टाग्राम रील हाइलाइट', en: 'Full gallery + Instagram Reel spotlight' },
    },
  },
  {
    label: {
      mr: 'थेट कॉल व व्हॉट्सॲप कनेक्ट',
      hi: 'डायरेक्ट कॉल और व्हाट्सएप कनेक्ट',
      en: 'Direct Call & WhatsApp Connect',
    },
    basic: {
      included: true,
      detail: { mr: 'थेट कॉल + रेफरल सूट सूचना', hi: 'डायरेक्ट कॉल + रेफरल छूट नोट', en: 'Direct Call + Referral Note' },
    },
    standard: {
      included: true,
      detail: { mr: 'थेट व्हॉट्सॲप + कॉल + रेफरल सूट', hi: 'डायरेक्ट व्हाट्सएप + कॉल + रेफरल छूट', en: 'Direct WhatsApp + Call + Referral Note' },
    },
    premium: {
      included: true,
      detail: { mr: 'व्हॉट्सॲप + कॉल + सोशल लिंक्स + ट्रॅकिंग', hi: 'व्हाट्सएप + कॉल + सोशल लिंक्स + ट्रैकिंग', en: 'WhatsApp + Call + Social Links + Tracking' },
    },
  },
  {
    label: {
      mr: 'लाइव्ह भेटी व चौकशी संख्या ट्रॅकिंग',
      hi: 'लाइव विज़िट और पूछताछ संख्या ट्रैकिंग',
      en: 'Live Visitor & Enquiry Counter Tracking',
    },
    basic: {
      included: true,
      detail: { mr: 'थेट प्रोफाइल भेटी व चौकशी मोजणी', hi: 'लाइव प्रोफाइल व्यू और पूछताछ गिनती', en: 'Live views & enquiry counts' },
    },
    standard: {
      included: true,
      detail: { mr: 'भेटी + फॉर्म + व्हॉट्सॲप + कॉल ट्रॅकिंग', hi: 'व्यू + फॉर्म + व्हाट्सएप + कॉल ट्रैकिंग', en: 'Views + Form + WhatsApp + Call tracking' },
    },
    premium: {
      included: true,
      detail: { mr: 'पूर्ण ट्रॅफिक व लीड ॲनालिटिक्स + होमपेज प्राधान्य', hi: 'पूर्ण ट्रैफिक व लीड एनालिटिक्स + होमपेज प्राथमिकता', en: 'Full traffic & lead analytics + Homepage spotlight' },
    },
  },
];

export function ListBusinessPage({ lang, onNavigate }: ListBusinessPageProps) {
  const navT = UI[lang].nav;
  const t = UI[lang].listBusiness;
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('yearly');
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionTier>('standard');
  const [submitted, setSubmitted] = useState(false);

  const [businessName, setBusinessName] = useState('');
  const [category, setCategory] = useState('Hotels & Resorts');
  const [district, setDistrict] = useState<DistrictId>('nashik');
  const [city, setCity] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [notes, setNotes] = useState('');

  const selectedPlanObj = useMemo(
    () => SUBSCRIPTION_PLANS.find((p) => p.id === selectedPlan) || SUBSCRIPTION_PLANS[1],
    [selectedPlan],
  );

  const showcaseDemos = useMemo(
    () => DEMO_BUSINESSES.filter((b) => b.planTier === selectedPlan),
    [selectedPlan],
  );

  const selectedDiscount = PACKAGE_REFERRAL_DISCOUNT[selectedPlan];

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
                onClick={() =>
                  document.getElementById('business-onboarding-form')?.scrollIntoView({ behavior: 'smooth' })
                }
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
                  ? 'कोणतेही पॅकेज निवडा आणि खाली त्या पॅकेजचा संपूर्ण लाइव्ह डेमो व वैशिष्ट्ये पहा.'
                  : lang === 'hi'
                    ? 'किसी भी पैकेज को चुनें और नीचे उसका लाइव डेमो व फीचर शोकेस देखें।'
                    : 'Select any package below to preview its exact live demo profiles, enquiry flow, and website referral discount tier.'}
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
                          ? `ग्राहक वेबसाइट रेफरल सूट: ${tierDiscount}%`
                          : lang === 'hi'
                            ? `ग्राहक वेबसाइट रेफरल छूट: ${tierDiscount}%`
                            : `Customer Website Referral Discount: ${tierDiscount}%`}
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
                        document.getElementById('package-demo-showcase')?.scrollIntoView({ behavior: 'smooth' });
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
                          ? 'या पॅकेजचा लाइव्ह डेमो पहा'
                          : lang === 'hi'
                            ? 'इस पैकेज का लाइव डेमो देखें'
                            : 'Preview Live Demo Showcase'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedPlan(plan.id);
                        document.getElementById('business-onboarding-form')?.scrollIntoView({ behavior: 'smooth' });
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
        </section>

        {/* Interactive Package-Wise Demo Showcase for Business Owners */}
        <section
          id="package-demo-showcase"
          className="rounded-3xl bg-paper-50 border border-paper-200 p-6 sm:p-8 lg:p-10 space-y-8 scroll-mt-24"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="space-y-2 max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-terracotta-600">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>
                  {lang === 'mr'
                    ? 'व्यवसाय मालकांसाठी पॅकेजनिहाय लाइव्ह डेमो शोकेस'
                    : lang === 'hi'
                      ? 'व्यवसाय मालिकों के लिए पैकेज-वार लाइव डेमो शोकेस'
                      : 'Interactive Package-Wise Live Demo Showcase'}
                </span>
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-ink-900">
                {lang === 'mr'
                  ? `${selectedPlanObj.name.mr} मध्ये तुमचे प्रोफाइल कसे दिसेल?`
                  : lang === 'hi'
                    ? `${selectedPlanObj.name.hi} में आपका प्रोफाइल कैसा दिखेगा?`
                    : `What Your Listing Looks Like in ${selectedPlanObj.name.en}`}
              </h2>
              <p className="text-sm text-ink-600 leading-relaxed">
                {lang === 'mr'
                  ? 'खालील टॅब बदलून बेसिक (२% सूट), मीडियम (३% सूट) आणि प्रीमियम (४% सूट) पॅकेजेसमधील फरक आणि प्रत्यक्ष चालणारे डेमो प्रोफाइल्स तपासा.'
                  : lang === 'hi'
                    ? 'नीचे टैब बदलकर बेसिक (२% छूट), मीडियम (३% छूट) और प्रीमियम (४% छूट) पैकेज का अंतर और लाइव डेमो प्रोफाइल देखें।'
                    : 'Switch packages below to compare exact profile layouts, dual Email + WhatsApp enquiries, website referral discounts, and open live demo profiles.'}
              </p>
            </div>

            {/* Package Switcher Tabs */}
            <div className="flex flex-wrap gap-2">
              {(['basic', 'standard', 'premium'] as SubscriptionTier[]).map((tier) => {
                const active = selectedPlan === tier;
                const disc = PACKAGE_REFERRAL_DISCOUNT[tier];
                return (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setSelectedPlan(tier)}
                    className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                      active
                        ? 'bg-sahyadri-900 text-white border-sahyadri-900 shadow-sm'
                        : 'bg-white text-ink-800 border-paper-200 hover:border-sahyadri-700'
                    }`}
                  >
                    <span>{SUBSCRIPTION_TIER_LABELS[tier][lang]}</span>
                    <span
                      className={`ml-2 px-1.5 py-0.5 rounded text-[11px] tabular-nums ${
                        active ? 'bg-ochre-400 text-sahyadri-950' : 'bg-terracotta-50 text-terracotta-700'
                      }`}
                    >
                      {disc}% {lang === 'mr' ? 'सूट' : lang === 'hi' ? 'छूट' : 'Off'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Selected Package Blueprint Card */}
            <div className="lg:col-span-5 bg-white border border-paper-200 rounded-2xl p-6 space-y-5 shadow-xs">
              <div className="flex items-start justify-between gap-3 pb-4 border-b border-paper-200">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-terracotta-600">
                    {lang === 'mr' ? 'निवडलेले पॅकेज' : lang === 'hi' ? 'चयनित पैकेज' : 'Selected Package'}
                  </p>
                  <h3 className="font-editorial text-xl font-bold text-ink-900 mt-0.5">
                    {selectedPlanObj.name[lang]}
                  </h3>
                </div>
                <div className="text-right tabular-nums">
                  <p className="font-editorial text-2xl font-bold text-sahyadri-900">
                    {billing === 'monthly'
                      ? selectedPlanObj.monthlyPriceInr
                      : selectedPlanObj.yearlyPriceInr}
                  </p>
                  <p className="text-[11px] text-ink-500">
                    {billing === 'monthly' ? t.perMonth : t.perYear}
                  </p>
                </div>
              </div>

              {/* Referral & Dual Channel Summary Strip */}
              <div className="rounded-xl bg-sahyadri-50 border border-sahyadri-800/15 p-4 space-y-2">
                <p className="text-xs font-bold text-sahyadri-950 flex items-center gap-2">
                  <Percent className="w-4 h-4 text-terracotta-600 shrink-0" aria-hidden="true" />
                  <span>
                    {lang === 'mr'
                      ? `भटकंती एक्सप्रेस रेफरल सूट: ${selectedDiscount}%`
                      : lang === 'hi'
                        ? `भटकंती एक्सप्रेस रेफरल छूट: ${selectedDiscount}%`
                        : `Bhatkanti Express Referral Discount: ${selectedDiscount}%`}
                  </span>
                </p>
                <p className="text-xs text-ink-700 leading-relaxed">
                  {lang === 'mr'
                    ? `जेव्हा ग्राहक थेट व्हॉट्सॲप किंवा कॉल करतो, तेव्हा त्यांना वेबसाइटचा संदर्भ देऊन ${selectedDiscount}% सूट मिळवण्याची सूचना दिसते. प्रत्येक चौकशी ईमेल व व्हॉट्सॲप दोन्हीकडे जाते.`
                    : lang === 'hi'
                      ? `जब ग्राहक सीधे व्हाट्सएप या कॉल करता है, तो उसे वेबसाइट का संदर्भ देकर ${selectedDiscount}% छूट पाने का नोट दिखता है। हर पूछताछ ईमेल और व्हाट्सएप दोनों पर जाती है।`
                      : `Travelers connecting via direct WhatsApp or Call see a clear note to refer Bhatkanti Express for ${selectedDiscount}% off. Form enquiries deliver simultaneously to your Email & WhatsApp.`}
                </p>
                <div className="flex flex-wrap gap-3 pt-1 text-[11px] font-semibold text-sahyadri-900">
                  <span className="inline-flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-terracotta-600" aria-hidden="true" />
                    Email
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MessageCircle className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                    WhatsApp
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-sahyadri-800" aria-hidden="true" />
                    Direct Call
                  </span>
                </div>
              </div>

              {/* Feature Checklist for Chosen Tier */}
              <ul className="space-y-3">
                {PACKAGE_SHOWCASE_FEATURES.map((row, idx) => {
                  const cell = row[selectedPlan];
                  return (
                    <li
                      key={idx}
                      className={`flex items-start gap-3 text-xs sm:text-sm ${
                        cell.included ? 'text-ink-900' : 'text-ink-500'
                      }`}
                    >
                      {cell.included ? (
                        <Check
                          className="w-4 h-4 text-sahyadri-800 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      ) : (
                        <Lock className="w-4 h-4 text-ink-400 shrink-0 mt-0.5" aria-hidden="true" />
                      )}
                      <div>
                        <p className="font-semibold">{row.label[lang]}</p>
                        <p className="text-xs text-ink-600">{cell.detail[lang]}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <button
                type="button"
                onClick={() =>
                  document.getElementById('business-onboarding-form')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-terracotta-600 text-white text-xs sm:text-sm font-semibold hover:bg-terracotta-700 transition-colors cursor-pointer"
              >
                <span>
                  {lang === 'mr'
                    ? `${selectedPlanObj.name.mr} सह पुढे जा`
                    : lang === 'hi'
                      ? `${selectedPlanObj.name.hi} के साथ आगे बढ़ें`
                      : `Proceed with ${selectedPlanObj.name.en}`}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Live Clickable Demo Cards Matching Selected Package */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-base sm:text-lg font-editorial font-bold text-ink-900">
                  {lang === 'mr'
                    ? `${selectedPlanObj.name.mr} मधील थेट नमुना प्रोफाइल्स (${showcaseDemos.length})`
                    : lang === 'hi'
                      ? `${selectedPlanObj.name.hi} के लाइव डेमो प्रोफाइल (${showcaseDemos.length})`
                      : `Live Demo Profiles for ${selectedPlanObj.name.en} (${showcaseDemos.length})`}
                </h3>
                <span className="text-xs font-semibold text-terracotta-600">
                  {lang === 'mr'
                    ? 'क्लिक करून प्रत्यक्ष प्रोफाइल पहा'
                    : lang === 'hi'
                      ? 'क्लिक कर लाइव प्रोफाइल देखें'
                      : 'Click any card to open full demo'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {showcaseDemos.map((demo) => {
                  const isStay = demo.domain === 'stay';
                  return (
                    <article
                      key={demo.id}
                      className="bg-white border border-paper-200 rounded-2xl overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-md hover:border-sahyadri-700/40 transition-all"
                    >
                      <div>
                        <div className="relative h-44 overflow-hidden bg-paper-100">
                          <img
                            src={demo.coverImage}
                            alt={demo.name[lang]}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 to-transparent" />
                          <div className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-sahyadri-950/85 text-white text-[11px] font-semibold">
                            {isStay ? (
                              <Building2 className="w-3 h-3 text-ochre-400" aria-hidden="true" />
                            ) : (
                              <Car className="w-3 h-3 text-ochre-400" aria-hidden="true" />
                            )}
                            <span>
                              {isStay
                                ? lang === 'mr'
                                  ? 'निवास / रेस्टॉरंट डेमो'
                                  : lang === 'hi'
                                    ? 'निवास / रेस्तरां डेमो'
                                    : 'Stay / Dining Demo'
                                : lang === 'mr'
                                  ? 'ट्रॅव्हल / टॅक्सी डेमो'
                                  : lang === 'hi'
                                    ? 'ट्रैवल / टैक्सी डेमो'
                                    : 'Travel / Cab Demo'}
                            </span>
                          </div>
                          <div className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-terracotta-600 text-white text-[11px] font-bold tabular-nums">
                            {selectedDiscount}% {lang === 'mr' ? 'रेफरल सूट' : lang === 'hi' ? 'रेफरल छूट' : 'Referral Off'}
                          </div>
                          <p className="absolute bottom-2.5 left-3 right-3 text-xs text-white/95 font-medium flex items-center gap-1 truncate">
                            <MapPin className="w-3.5 h-3.5 text-ochre-400 shrink-0" aria-hidden="true" />
                            <span className="truncate">
                              {demo.location[lang]} · {getDistrictLabel(demo.district, lang)}
                            </span>
                          </p>
                        </div>

                        <div className="p-4 space-y-2">
                          <h4 className="font-editorial text-base font-bold text-ink-900 leading-snug">
                            {demo.name[lang]}
                          </h4>
                          <p className="text-xs text-ink-600 leading-relaxed line-clamp-2">
                            {demo.shortSummary[lang]}
                          </p>
                          <div className="flex flex-wrap gap-2 pt-1 text-[11px] text-ink-600">
                            {demo.galleryImages && demo.galleryImages.length > 0 && (
                              <span className="px-2 py-0.5 rounded bg-paper-100 font-medium">
                                {demo.galleryImages.length}{' '}
                                {lang === 'mr' ? 'फोटो गॅलरी' : lang === 'hi' ? 'फोटो गैलरी' : 'Gallery Photos'}
                              </span>
                            )}
                            {demo.roomTypes && demo.roomTypes.length > 0 && (
                              <span className="px-2 py-0.5 rounded bg-paper-100 font-medium">
                                {demo.roomTypes.length}{' '}
                                {lang === 'mr' ? 'रूम प्रकार' : lang === 'hi' ? 'रूम प्रकार' : 'Room Types'}
                              </span>
                            )}
                            {demo.availableVehicles && demo.availableVehicles.length > 0 && (
                              <span className="px-2 py-0.5 rounded bg-paper-100 font-medium">
                                {demo.availableVehicles.length}{' '}
                                {lang === 'mr' ? 'वाहने' : lang === 'hi' ? 'वाहन' : 'Vehicles'}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="px-4 pb-4">
                        {onNavigate && (
                          <a
                            href={`/${lang}/businesses/${demo.slug}`}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(`/businesses/${demo.slug}`);
                            }}
                            className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-sahyadri-800 text-white text-xs font-semibold hover:bg-sahyadri-900 transition-colors"
                          >
                            <span>
                              {lang === 'mr'
                                ? 'थेट डेमो प्रोफाइल उघडा'
                                : lang === 'hi'
                                  ? 'लाइव डेमो प्रोफाइल खोलें'
                                  : 'Open Live Demo Profile'}
                            </span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Onboarding Interest Form */}
        <section
          id="business-onboarding-form"
          className="max-w-3xl bg-paper-50 border border-paper-200 rounded-2xl p-7 sm:p-9 space-y-6"
        >
          <div className="space-y-1.5">
            <h2 className="text-2xl font-editorial font-bold text-ink-900">{t.onboardingTitle}</h2>
            <p className="text-xs font-semibold text-terracotta-600">
              {SUBSCRIPTION_PLANS.find((p) => p.id === selectedPlan)?.name[lang]} ·{' '}
              {billing === 'monthly' ? t.monthly : t.yearly}
            </p>
          </div>

          {submitted ? (
            <div className="bg-white border border-paper-200 rounded-xl p-6 text-sm text-sahyadri-900 space-y-2">
              <p className="font-semibold">{t.onboardingSuccess}</p>
              <p className="text-xs text-ink-500">
                {businessName} · {city} ({getDistrictLabel(district, lang)}) · {selectedPlan.toUpperCase()} ({billing})
              </p>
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
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-paper-200 rounded-lg"
                  />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-ink-700">{t.categoryLabel}</span>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-paper-200 rounded-lg"
                  >
                    <option value="Hotels & Resorts">Hotels & Resorts</option>
                    <option value="Homestay">Homestay</option>
                    <option value="Taxi & Travel Service">Taxi & Travel Service</option>
                    <option value="Tour Operator">Tour Operator</option>
                    <option value="Restaurant">Restaurant</option>
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-ink-700">
                    {lang === 'mr' ? 'जिल्हा' : lang === 'hi' ? 'जिला' : 'District'} *
                  </span>
                  <select
                    value={district}
                    onChange={(e) => setDistrict(e.target.value as DistrictId)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-paper-200 rounded-lg"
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
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-paper-200 rounded-lg"
                  />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-ink-700">{t.contactNameLabel} *</span>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-paper-200 rounded-lg"
                  />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-ink-700">{t.contactPhoneLabel} *</span>
                  <input
                    type="tel"
                    required
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-paper-200 rounded-lg"
                  />
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-ink-700">{t.notesLabel}</span>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-paper-200 rounded-lg"
                />
              </label>

              <button
                type="submit"
                className="px-6 py-3 bg-sahyadri-800 text-white text-sm font-semibold rounded-lg hover:bg-sahyadri-900 transition-colors cursor-pointer"
              >
                {t.onboardingSubmit}
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
