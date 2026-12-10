import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  GoogleAuthProvider,
  inMemoryPersistence,
  onAuthStateChanged,
  setPersistence,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  ArrowUpRight,
  BarChart3,
  Eye,
  Lock,
  LogIn,
  LogOut,
  Mail,
  MessageCircle,
  Phone,
  RefreshCw,
  Search,
  Send,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SectionWave } from '../components/SectionWaves';
import {
  DEMO_BUSINESSES,
  SUBSCRIPTION_TIER_LABELS,
  WEBSITE_OWNER_EMAIL,
  getBusinessDiscountPercent,
} from '../data/businesses';
import { UI } from '../data/i18n';
import { getDistrictLabel } from '../data/maharashtraRegions';
import { auth } from '../firebase';
import type { Language, SubscriptionTier } from '../types/content';
import {
  fetchAllBusinessAnalytics,
  fetchRecentBusinessEnquiries,
  fetchRecentBusinessRegistrations,
  fetchRecentContactMessages,
  type BusinessAnalyticsRow,
  type StoredBusinessEnquiry,
  type StoredBusinessRegistration,
  type StoredContactMessage,
} from '../utils/enquiries';

interface OwnerEnquiriesPageProps {
  lang: Language;
  onNavigate: (subpath: string) => void;
}

const COPY = {
  mr: {
    kicker: 'वेबसाइट मालक डॅशबोर्ड · थेट चौकशी आणि ट्रॅफिक अहवाल',
    title: 'व्यवसायनिहाय चौकशी व लीड ट्रॅकर',
    subtitle:
      'भटकंती एक्सप्रेस वेबसाइटवरून प्रत्येक व्यवसायाला किती प्रोफाइल भेटी, फॉर्म चौकशी (ईमेल + व्हॉट्सॲप), थेट व्हॉट्सॲप व कॉल कनेक्ट मिळाले याची थेट आकडेवारी येथे पहा.',
    refresh: 'आकडेवारी ताजी करा',
    loading: 'माहिती लोड होत आहे...',
    kpiViews: 'एकूण प्रोफाइल भेटी',
    kpiForm: 'फॉर्म चौकशी (ईमेल + WA)',
    kpiWa: 'थेट व्हॉट्सॲप क्लिक',
    kpiCall: 'थेट कॉल क्लिक',
    kpiTotal: 'एकूण व्यवसाय लीड्स',
    searchPlaceholder: 'व्यवसाय नाव किंवा जिल्हा शोधा...',
    allTiers: 'सर्व पॅकेजेस',
    sortLeads: 'एकूण लीड्सनुसार',
    sortForm: 'फॉर्म चौकशीनुसार',
    sortViews: 'भेटींनुसार',
    colBusiness: 'व्यवसाय व जिल्हा',
    colTier: 'पॅकेज व सूट',
    colViews: 'भेटी',
    colForm: 'फॉर्म चौकशी',
    colWa: 'व्हॉट्सॲप',
    colCall: 'कॉल',
    colTotal: 'एकूण लीड्स',
    openProfile: 'प्रोफाइल पहा',
    privateSectionTitle: 'ग्राहक चौकशी तपशील लॉग (फक्त वेबसाइट मालकासाठी)',
    privateSectionSub:
      'ग्राहकांची नावे, फोन नंबर, ईमेल व संदेश फक्त प्रमाणित वेबसाइट मालक खात्यासाठी सुरक्षित ठेवले आहेत.',
    signInBtn: 'वेबसाइट मालक Google साइन-इन',
    signOutBtn: 'साइन आउट',
    wrongAccountPrefix: 'तुम्ही सध्या या ईमेलने साइन इन आहात:',
    wrongAccountNote:
      'ग्राहक चौकशीचा संपूर्ण तपशील पाहण्यासाठी कृपया अधिकृत वेबसाइट मालक खात्याने साइन इन करा.',
    verifiedOwner: 'प्रमाणित वेबसाइट मालक खाते',
    noEnquiries: 'अद्याप कोणतीही फॉर्म चौकशी नोंदवली गेली नाही.',
    leadColId: 'संदर्भ क्र.',
    leadColDate: 'तारीख / वेळ',
    leadColBiz: 'व्यवसाय व सूट',
    leadColCustomer: 'ग्राहक संपर्क',
    leadColSummary: 'तपशील',
  },
  hi: {
    kicker: 'वेबसाइट मालिक डैशबोर्ड · लाइव पूछताछ और ट्रैफिक रिपोर्ट',
    title: 'व्यवसाय-वार पूछताछ व लीड ट्रैकर',
    subtitle:
      'भटकंती एक्सप्रेस वेबसाइट से हर व्यवसाय को कितने प्रोफाइल व्यू, फॉर्म पूछताछ (ईमेल + व्हाट्सएप), डायरेक्ट व्हाट्सएप व कॉल मिले, उसकी लाइव जानकारी यहाँ देखें।',
    refresh: 'डेटा रिफ्रेश करें',
    loading: 'डेटा लोड हो रहा है...',
    kpiViews: 'कुल प्रोफाइल व्यू',
    kpiForm: 'फॉर्म पूछताछ (ईमेल + WA)',
    kpiWa: 'डायरेक्ट व्हाट्सएप क्लिक',
    kpiCall: 'डायरेक्ट कॉल क्लिक',
    kpiTotal: 'कुल व्यवसाय लीड्स',
    searchPlaceholder: 'व्यवसाय का नाम या जिला खोजें...',
    allTiers: 'सभी पैकेज',
    sortLeads: 'कुल लीड्स के अनुसार',
    sortForm: 'फॉर्म पूछताछ के अनुसार',
    sortViews: 'व्यू के अनुसार',
    colBusiness: 'व्यवसाय और जिला',
    colTier: 'पैकेज व छूट',
    colViews: 'व्यू',
    colForm: 'फॉर्म पूछताछ',
    colWa: 'व्हाट्सएप',
    colCall: 'कॉल',
    colTotal: 'कुल लीड्स',
    openProfile: 'प्रोफाइल देखें',
    privateSectionTitle: 'ग्राहक पूछताछ विवरण लॉग (केवल वेबसाइट मालिक हेतु)',
    privateSectionSub:
      'ग्राहकों के नाम, फोन नंबर, ईमेल और संदेश केवल सत्यापित वेबसाइट मालिक खाते के लिए सुरक्षित हैं।',
    signInBtn: 'वेबसाइट मालिक Google साइन-इन',
    signOutBtn: 'साइन आउट',
    wrongAccountPrefix: 'आप वर्तमान में इस ईमेल से साइन इन हैं:',
    wrongAccountNote:
      'विस्तृत ग्राहक पूछताछ रिकॉर्ड देखने के लिए कृपया अधिकृत वेबसाइट मालिक खाते से साइन इन करें।',
    verifiedOwner: 'सत्यापित वेबसाइट मालिक खाता',
    noEnquiries: 'अभी तक कोई फॉर्म पूछताछ दर्ज नहीं हुई है।',
    leadColId: 'संदर्भ आईडी',
    leadColDate: 'तिथि / समय',
    leadColBiz: 'व्यवसाय व छूट',
    leadColCustomer: 'ग्राहक संपर्क',
    leadColSummary: 'विवरण',
  },
  en: {
    kicker: 'Website Owner Dashboard · Live Enquiry & Traffic Report',
    title: 'Per-Business Enquiry & Lead Tracker',
    subtitle:
      'Track exactly how many profile views, dual Email + WhatsApp form enquiries, direct WhatsApp connects, and call clicks every listed business receives from Bhatkanti Express.',
    refresh: 'Refresh Stats',
    loading: 'Loading live counts...',
    kpiViews: 'Total Profile Views',
    kpiForm: 'Form Enquiries (Email + WA)',
    kpiWa: 'Direct WhatsApp Clicks',
    kpiCall: 'Direct Call Clicks',
    kpiTotal: 'Total Combined Leads',
    searchPlaceholder: 'Search by business name or district...',
    allTiers: 'All Packages',
    sortLeads: 'Sort by Total Leads',
    sortForm: 'Sort by Form Enquiries',
    sortViews: 'Sort by Profile Views',
    colBusiness: 'Business & District',
    colTier: 'Package & Discount',
    colViews: 'Views',
    colForm: 'Form Leads',
    colWa: 'WhatsApp',
    colCall: 'Call',
    colTotal: 'Total Leads',
    openProfile: 'Open',
    privateSectionTitle: 'Detailed Customer Enquiry Log (Website Owner Only)',
    privateSectionSub:
      'Customer names, phone numbers, emails, and enquiry details are protected by Firestore rules and visible exclusively to the verified website owner.',
    signInBtn: 'Owner Sign In with Google',
    signOutBtn: 'Sign Out',
    wrongAccountPrefix: 'Currently signed in as:',
    wrongAccountNote:
      'Detailed customer enquiry records are restricted to the verified website owner account.',
    verifiedOwner: 'Verified Website Owner Account',
    noEnquiries: 'No form enquiries have been recorded yet.',
    leadColId: 'Lead ID',
    leadColDate: 'Date / Time',
    leadColBiz: 'Business & Discount',
    leadColCustomer: 'Customer Contact',
    leadColSummary: 'Enquiry Summary',
  },
};

export function OwnerEnquiriesPage({ lang, onNavigate }: OwnerEnquiriesPageProps) {
  const c = COPY[lang];
  const navT = UI[lang].nav;

  const [analyticsMap, setAnalyticsMap] = useState<Record<string, BusinessAnalyticsRow>>({});
  const [loadingStats, setLoadingStats] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [tierFilter, setTierFilter] = useState<'all' | SubscriptionTier>('all');
  const [sortBy, setSortBy] = useState<'leads' | 'form' | 'views'>('leads');

  const [user, setUser] = useState<User | null>(auth.currentUser);
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authErrorCode, setAuthErrorCode] = useState<string | null>(null);
  const [enquiries, setEnquiries] = useState<StoredBusinessEnquiry[]>([]);
  const [registrations, setRegistrations] = useState<StoredBusinessRegistration[]>([]);
  const [contactMessages, setContactMessages] = useState<StoredContactMessage[]>([]);
  const [loadingEnquiries, setLoadingEnquiries] = useState(false);

  const isVerifiedOwner = Boolean(
    user && user.email === WEBSITE_OWNER_EMAIL && user.emailVerified,
  );

  const loadAnalytics = useCallback(async () => {
    setLoadingStats(true);
    const slugs = DEMO_BUSINESSES.map((b) => b.slug);
    const data = await fetchAllBusinessAnalytics(slugs);
    setAnalyticsMap(data);
    setLoadingStats(false);
  }, []);

  const loadPrivateEnquiries = useCallback(async () => {
    setLoadingEnquiries(true);
    setAuthError(null);
    try {
      const [enquiryRows, registrationRows, contactRows] = await Promise.all([
        fetchRecentBusinessEnquiries(50),
        fetchRecentBusinessRegistrations(50),
        fetchRecentContactMessages(50),
      ]);
      setEnquiries(enquiryRows);
      setRegistrations(registrationRows);
      setContactMessages(contactRows);
    } catch {
      setAuthError(
        lang === 'mr'
          ? 'सविस्तर चौकशी व नोंदणी यादी लोड करताना त्रुटी आली. कृपया अधिकृत मालक खात्याने पुन्हा प्रयत्न करा.'
          : lang === 'hi'
            ? 'विस्तृत पूछताछ व पंजीकरण सूची लोड करने में त्रुटि आई। कृपया अधिकृत मालिक खाते से पुनः प्रयास करें।'
            : 'Unable to load detailed enquiries and registration requests. Please confirm you are signed in with the verified owner account.',
      );
    } finally {
      setLoadingEnquiries(false);
    }
  }, [lang]);

  useEffect(() => {
    void loadAnalytics();
  }, [loadAnalytics]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
    });
    return unsub;
  }, []);

  useEffect(() => {
    if (isVerifiedOwner) {
      void loadPrivateEnquiries();
    } else {
      setEnquiries([]);
      setRegistrations([]);
      setContactMessages([]);
    }
  }, [isVerifiedOwner, loadPrivateEnquiries]);

  const handleGoogleSignIn = async () => {
    if (signingIn) return;
    setSigningIn(true);
    setAuthError(null);
    setAuthErrorCode(null);

    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({
      prompt: 'select_account',
      login_hint: WEBSITE_OWNER_EMAIL,
    });

    const formatAuthError = (code: string, rawMessage?: string): string => {
      const host = typeof window !== 'undefined' ? window.location.hostname : '';
      if (code === 'auth/popup-blocked') {
        return lang === 'mr'
          ? 'ब्राउझरने Google साइन-इन पॉपअप ब्लॉक केले आहे. कृपया या साइटसाठी पॉपअप सुरू करा किंवा खालील "नवीन टॅबमध्ये उघडा" बटणावर क्लिक करून साइन इन करा.'
          : lang === 'hi'
            ? 'ब्राउज़र ने Google साइन-इन पॉपअप ब्लॉक कर दिया है। कृपया पॉपअप अनुमति दें या नीचे "नए टैब में खोलें" बटन से खोलकर साइन इन करें।'
            : 'Your browser blocked the Google sign-in popup. Allow popups for this site or click "Open in New Tab" below to sign in.';
      }
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        return lang === 'mr'
          ? 'Google साइन-इन विंडो पूर्ण होण्यापूर्वी बंद झाली. कृपया पुन्हा प्रयत्न करा आणि साइन-इन पूर्ण होईपर्यंत थांबा (किंवा नवीन टॅबमध्ये उघडा).'
          : lang === 'hi'
            ? 'Google साइन-इन विंडो पूरी होने से पहले बंद हो गई। कृपया पुनः प्रयास करें (या नए टैब में खोलकर साइन इन करें)।'
            : 'The Google sign-in popup closed before completing. Please try again or open this page in a new tab to sign in.';
      }
      if (code === 'auth/unauthorized-domain') {
        return lang === 'mr'
          ? `हा डोमेन (${host}) Firebase Authentication मध्ये अधिकृत डोमेन म्हणून जोडलेला नाही. Firebase Console → Authentication → Settings → Authorized domains मध्ये "${host}" जोडा.`
          : lang === 'hi'
            ? `यह डोमेन (${host}) Firebase Authentication में अधिकृत नहीं है। Firebase Console → Authentication → Settings → Authorized domains में "${host}" जोड़ें।`
            : `This domain (${host}) is not authorized in Firebase Authentication yet. Add "${host}" under Firebase Console → Authentication → Settings → Authorized domains.`;
      }
      if (code === 'auth/operation-not-allowed') {
        return lang === 'mr'
          ? 'Firebase Authentication मध्ये Google साइन-इन अद्याप सुरू केलेले नाही. Firebase Console → Authentication → Sign-in method मध्ये Google सुरू करा.'
          : lang === 'hi'
            ? 'Firebase Authentication में Google साइन-इन सक्षम नहीं है। Firebase Console → Authentication → Sign-in method में Google चालू करें।'
            : 'Google Sign-In is not enabled in Firebase Authentication. Enable Google under Firebase Console → Authentication → Sign-in method.';
      }
      if (code === 'auth/network-request-failed') {
        return lang === 'mr'
          ? 'नेटवर्क त्रुटीमुळे Google साइन-इन होऊ शकले नाही. इंटरनेट तपासा आणि पुन्हा प्रयत्न करा.'
          : lang === 'hi'
            ? 'नेटवर्क त्रुटि के कारण Google साइन-इन नहीं हो सका। इंटरनेट जांचें और पुनः प्रयास करें।'
            : 'Network error during Google sign-in. Please check your connection and try again.';
      }
      return lang === 'mr'
        ? `Google साइन-इन पूर्ण होऊ शकले नाही (${code || rawMessage || 'unknown'}). कृपया नवीन टॅबमध्ये उघडून पुन्हा प्रयत्न करा.`
        : lang === 'hi'
          ? `Google साइन-इन पूरा नहीं हो सका (${code || rawMessage || 'unknown'})। कृपया नए टैब में खोलकर पुनः प्रयास करें।`
          : `Google sign-in could not complete (${code || rawMessage || 'unknown'}). Try opening this page in a new tab and signing in again.`;
    };

    try {
      await signInWithPopup(auth, provider);
    } catch (err) {
      const firebaseErr = err as { code?: string; message?: string };
      const code = firebaseErr?.code || '';

      // Retry with in-memory persistence if embedded iframe restricts web storage/cookies
      if (
        code === 'auth/web-storage-unsupported' ||
        code === 'auth/operation-not-supported-in-this-environment'
      ) {
        try {
          await setPersistence(auth, inMemoryPersistence);
          await signInWithPopup(auth, provider);
          return;
        } catch (retryErr) {
          const retryCode = (retryErr as { code?: string; message?: string })?.code || code;
          setAuthErrorCode(retryCode);
          setAuthError(formatAuthError(retryCode, (retryErr as Error)?.message));
          return;
        }
      }

      console.error('[OwnerEnquiriesPage] Google sign-in error:', code, firebaseErr?.message);
      setAuthErrorCode(code || 'auth/unknown');
      setAuthError(formatAuthError(code, firebaseErr?.message));
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setEnquiries([]);
    setRegistrations([]);
    setContactMessages([]);
  };

  const totals = useMemo(() => {
    return Object.values(analyticsMap).reduce(
      (acc, row) => ({
        views: acc.views + row.views,
        formEnquiries: acc.formEnquiries + row.formEnquiries,
        whatsappClicks: acc.whatsappClicks + row.whatsappClicks,
        callClicks: acc.callClicks + row.callClicks,
        totalLeads: acc.totalLeads + row.totalLeads,
      }),
      { views: 0, formEnquiries: 0, whatsappClicks: 0, callClicks: 0, totalLeads: 0 },
    );
  }, [analyticsMap]);

  const filteredBusinesses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DEMO_BUSINESSES.filter((biz) => {
      if (tierFilter !== 'all' && biz.planTier !== tierFilter) return false;
      if (!q) return true;
      const distName = getDistrictLabel(biz.district, lang).toLowerCase();
      return (
        biz.name[lang].toLowerCase().includes(q) ||
        biz.name.en.toLowerCase().includes(q) ||
        biz.location[lang].toLowerCase().includes(q) ||
        distName.includes(q)
      );
    }).sort((a, b) => {
      const sa = analyticsMap[a.slug] || { views: 0, formEnquiries: 0, totalLeads: 0 };
      const sb = analyticsMap[b.slug] || { views: 0, formEnquiries: 0, totalLeads: 0 };
      if (sortBy === 'form') return sb.formEnquiries - sa.formEnquiries || sb.totalLeads - sa.totalLeads;
      if (sortBy === 'views') return sb.views - sa.views || sb.totalLeads - sa.totalLeads;
      return sb.totalLeads - sa.totalLeads || sb.views - sa.views;
    });
  }, [analyticsMap, lang, searchQuery, sortBy, tierFilter]);

  const breadcrumbs = [
    { label: navT.home, subpath: '/' },
    { label: c.title },
  ];

  return (
    <div className="bg-white">
      {/* Header Band */}
      <section className="bg-sahyadri-950 text-white pt-10 pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <Breadcrumbs items={breadcrumbs} lang={lang} onNavigate={onNavigate} tone="dark" />
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-ochre-400">
                <BarChart3 className="w-4 h-4" aria-hidden="true" />
                <span>{c.kicker}</span>
              </p>
              <h1 className="font-editorial text-3xl sm:text-5xl font-bold leading-tight">{c.title}</h1>
              <p className="text-sm sm:text-base text-white/85 leading-relaxed">{c.subtitle}</p>
            </div>

            <button
              type="button"
              onClick={() => {
                void loadAnalytics();
                if (isVerifiedOwner) void loadPrivateEnquiries();
              }}
              disabled={loadingStats}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white text-sahyadri-950 text-xs sm:text-sm font-bold hover:bg-ochre-400 transition-colors cursor-pointer shrink-0 disabled:opacity-60"
            >
              <RefreshCw className={`w-4 h-4 ${loadingStats ? 'animate-spin' : ''}`} aria-hidden="true" />
              <span>{loadingStats ? c.loading : c.refresh}</span>
            </button>
          </div>
        </div>
      </section>

      <SectionWave fillClass="fill-white" bgClass="bg-sahyadri-950" variant="curve" className="-mt-1" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
        {/* Top KPI Cards */}
        <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          <div className="rounded-2xl bg-paper-50 border border-paper-200 p-5 space-y-1.5">
            <p className="text-xs font-semibold text-ink-600 flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5 text-sahyadri-800" aria-hidden="true" />
              <span>{c.kpiViews}</span>
            </p>
            <p className="font-editorial text-3xl font-bold text-ink-900 tabular-nums">
              {totals.views.toLocaleString('en-IN')}
            </p>
          </div>

          <div className="rounded-2xl bg-paper-50 border border-paper-200 p-5 space-y-1.5">
            <p className="text-xs font-semibold text-ink-600 flex items-center gap-1.5">
              <Send className="w-3.5 h-3.5 text-terracotta-600" aria-hidden="true" />
              <span>{c.kpiForm}</span>
            </p>
            <p className="font-editorial text-3xl font-bold text-terracotta-700 tabular-nums">
              {totals.formEnquiries.toLocaleString('en-IN')}
            </p>
          </div>

          <div className="rounded-2xl bg-paper-50 border border-paper-200 p-5 space-y-1.5">
            <p className="text-xs font-semibold text-ink-600 flex items-center gap-1.5">
              <MessageCircle className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
              <span>{c.kpiWa}</span>
            </p>
            <p className="font-editorial text-3xl font-bold text-emerald-800 tabular-nums">
              {totals.whatsappClicks.toLocaleString('en-IN')}
            </p>
          </div>

          <div className="rounded-2xl bg-paper-50 border border-paper-200 p-5 space-y-1.5">
            <p className="text-xs font-semibold text-ink-600 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-sahyadri-800" aria-hidden="true" />
              <span>{c.kpiCall}</span>
            </p>
            <p className="font-editorial text-3xl font-bold text-sahyadri-900 tabular-nums">
              {totals.callClicks.toLocaleString('en-IN')}
            </p>
          </div>

          <div className="col-span-2 sm:col-span-1 rounded-2xl bg-sahyadri-900 text-white p-5 space-y-1.5">
            <p className="text-xs font-semibold text-ochre-400 flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{c.kpiTotal}</span>
            </p>
            <p className="font-editorial text-3xl font-bold text-white tabular-nums">
              {totals.totalLeads.toLocaleString('en-IN')}
            </p>
          </div>
        </section>

        {/* Per-Business Enquiry Breakdown Table */}
        <section className="space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-ink-500 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={c.searchPlaceholder}
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-paper-50 border border-paper-200 rounded-xl focus:outline-none focus:border-sahyadri-800"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <select
                value={tierFilter}
                onChange={(e) => setTierFilter(e.target.value as 'all' | SubscriptionTier)}
                className="px-3.5 py-2.5 text-xs font-semibold bg-paper-50 border border-paper-200 rounded-xl"
              >
                <option value="all">{c.allTiers}</option>
                <option value="basic">{SUBSCRIPTION_TIER_LABELS.basic[lang]} (2%)</option>
                <option value="standard">{SUBSCRIPTION_TIER_LABELS.standard[lang]} (3%)</option>
                <option value="premium">{SUBSCRIPTION_TIER_LABELS.premium[lang]} (4%)</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'leads' | 'form' | 'views')}
                className="px-3.5 py-2.5 text-xs font-semibold bg-paper-50 border border-paper-200 rounded-xl"
              >
                <option value="leads">{c.sortLeads}</option>
                <option value="form">{c.sortForm}</option>
                <option value="views">{c.sortViews}</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto border border-paper-200 rounded-2xl bg-white">
            <table className="w-full text-left border-collapse min-w-[760px]">
              <thead>
                <tr className="bg-paper-50 border-b border-paper-200 text-xs font-bold uppercase tracking-wider text-ink-600">
                  <th className="py-3.5 px-4">{c.colBusiness}</th>
                  <th className="py-3.5 px-4">{c.colTier}</th>
                  <th className="py-3.5 px-4 text-right">{c.colViews}</th>
                  <th className="py-3.5 px-4 text-right">{c.colForm}</th>
                  <th className="py-3.5 px-4 text-right">{c.colWa}</th>
                  <th className="py-3.5 px-4 text-right">{c.colCall}</th>
                  <th className="py-3.5 px-4 text-right">{c.colTotal}</th>
                  <th className="py-3.5 px-4 text-right" />
                </tr>
              </thead>
              <tbody className="divide-y divide-paper-200 text-sm">
                {filteredBusinesses.map((biz) => {
                  const stats = analyticsMap[biz.slug] || {
                    views: 0,
                    formEnquiries: 0,
                    whatsappClicks: 0,
                    callClicks: 0,
                    totalLeads: 0,
                  };
                  const disc = getBusinessDiscountPercent(biz);
                  return (
                    <tr key={biz.id} className="hover:bg-paper-50/70 transition-colors">
                      <td className="py-3.5 px-4">
                        <p className="font-semibold text-ink-900">{biz.name[lang]}</p>
                        <p className="text-xs text-ink-500">
                          {biz.location[lang]} · {getDistrictLabel(biz.district, lang)}
                        </p>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sahyadri-900">
                          <span>{SUBSCRIPTION_TIER_LABELS[biz.planTier][lang]}</span>
                          {disc > 0 && (
                            <span className="px-1.5 py-0.5 rounded bg-terracotta-50 text-terracotta-700 font-bold tabular-nums">
                              {disc}%*
                            </span>
                          )}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right tabular-nums text-ink-700">
                        {stats.views.toLocaleString('en-IN')}
                      </td>
                      <td className="py-3.5 px-4 text-right tabular-nums font-semibold text-terracotta-700">
                        {stats.formEnquiries.toLocaleString('en-IN')}
                      </td>
                      <td className="py-3.5 px-4 text-right tabular-nums font-semibold text-emerald-700">
                        {stats.whatsappClicks.toLocaleString('en-IN')}
                      </td>
                      <td className="py-3.5 px-4 text-right tabular-nums text-sahyadri-900">
                        {stats.callClicks.toLocaleString('en-IN')}
                      </td>
                      <td className="py-3.5 px-4 text-right tabular-nums font-bold text-ink-900">
                        {stats.totalLeads.toLocaleString('en-IN')}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <a
                          href={`/${lang}/businesses/${biz.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(`/businesses/${biz.slug}`);
                          }}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-sahyadri-800 hover:text-terracotta-600"
                        >
                          <span>{c.openProfile}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Private Detailed Customer Enquiry Log (Verified Owner Only) */}
        <section className="rounded-3xl bg-paper-50 border border-paper-200 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="font-editorial text-2xl font-bold text-ink-900 flex items-center gap-2">
                {isVerifiedOwner ? (
                  <ShieldCheck className="w-6 h-6 text-emerald-700 shrink-0" aria-hidden="true" />
                ) : (
                  <Lock className="w-5 h-5 text-terracotta-600 shrink-0" aria-hidden="true" />
                )}
                <span>{c.privateSectionTitle}</span>
              </h2>
              <p className="text-xs sm:text-sm text-ink-600">{c.privateSectionSub}</p>
            </div>

            {user ? (
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xs font-medium text-ink-700 hidden sm:inline">
                  {user.email}
                </span>
                <button
                  type="button"
                  onClick={() => void handleSignOut()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-paper-300 bg-white text-xs font-semibold text-ink-800 hover:bg-paper-100 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{c.signOutBtn}</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                disabled={signingIn}
                onClick={() => void handleGoogleSignIn()}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-sahyadri-900 text-white text-xs sm:text-sm font-semibold hover:bg-sahyadri-800 transition-colors cursor-pointer shrink-0 disabled:opacity-60"
              >
                <LogIn className="w-4 h-4" aria-hidden="true" />
                <span>
                  {signingIn
                    ? lang === 'mr'
                      ? 'साइन-इन सुरू आहे...'
                      : lang === 'hi'
                        ? 'साइन-इन जारी है...'
                        : 'Signing in...'
                    : c.signInBtn}
                </span>
              </button>
            )}
          </div>

          {authError && (
            <div className="text-xs font-medium text-terracotta-700 bg-terracotta-50 border border-terracotta-200 rounded-xl px-4 py-3 space-y-2">
              <p>{authError}</p>
              <div className="flex flex-wrap items-center gap-3">
                {authErrorCode && (
                  <span className="font-mono text-[11px] bg-white/80 px-2 py-0.5 rounded border border-terracotta-200">
                    {authErrorCode}
                  </span>
                )}
                {typeof window !== 'undefined' && (
                  <a
                    href={window.location.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-sahyadri-900 underline underline-offset-4 hover:text-terracotta-800"
                  >
                    <span>
                      {lang === 'mr'
                        ? 'नवीन टॅबमध्ये उघडा'
                        : lang === 'hi'
                          ? 'नए टैब में खोलें'
                          : 'Open in New Tab'}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          )}

          {!user ? (
            <div className="bg-white border border-paper-200 rounded-2xl p-6 text-sm text-ink-600">
              {c.privateSectionSub}
            </div>
          ) : !isVerifiedOwner ? (
            <div className="bg-white border border-paper-200 rounded-2xl p-6 space-y-1.5 text-sm text-ink-700">
              <p>
                {c.wrongAccountPrefix} <span className="font-semibold text-ink-900">{user.email}</span>
              </p>
              <p className="text-xs text-ink-600">{c.wrongAccountNote}</p>
            </div>
          ) : loadingEnquiries ? (
            <div className="bg-white border border-paper-200 rounded-2xl p-6 text-sm text-ink-600">
              {c.loading}
            </div>
          ) : (
            <div className="space-y-8">
              {/* New Business Registration Requests */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-editorial text-lg sm:text-xl font-bold text-ink-900">
                    {lang === 'mr'
                      ? `नवीन व्यवसाय नोंदणी विनंत्या (${registrations.length})`
                      : lang === 'hi'
                        ? `नए व्यवसाय पंजीकरण अनुरोध (${registrations.length})`
                        : `New Business Registration Requests (${registrations.length})`}
                  </h3>
                  <span className="text-xs font-medium text-ink-600">
                    {WEBSITE_OWNER_EMAIL}
                  </span>
                </div>

                {registrations.length === 0 ? (
                  <div className="bg-white border border-paper-200 rounded-2xl p-6 text-sm text-ink-600">
                    {lang === 'mr'
                      ? 'अद्याप कोणतीही नवीन व्यवसाय नोंदणी विनंती आलेली नाही.'
                      : lang === 'hi'
                        ? 'अभी तक कोई नया व्यवसाय पंजीकरण अनुरोध प्राप्त नहीं हुआ है।'
                        : 'No business registration requests have been submitted yet.'}
                  </div>
                ) : (
                  <div className="overflow-x-auto bg-white border border-paper-200 rounded-2xl">
                    <table className="w-full text-left border-collapse min-w-[820px]">
                      <thead>
                        <tr className="bg-paper-50 border-b border-paper-200 text-xs font-bold uppercase tracking-wider text-ink-600">
                          <th className="py-3 px-4">{c.leadColId}</th>
                          <th className="py-3 px-4">{c.leadColDate}</th>
                          <th className="py-3 px-4">
                            {lang === 'mr' ? 'व्यवसाय व ठिकाण' : lang === 'hi' ? 'व्यवसाय व स्थान' : 'Business & Location'}
                          </th>
                          <th className="py-3 px-4">
                            {lang === 'mr' ? 'संपर्क व्यक्ती' : lang === 'hi' ? 'संपर्क व्यक्ति' : 'Applicant Contact'}
                          </th>
                          <th className="py-3 px-4">
                            {lang === 'mr' ? 'पॅकेज व टीप' : lang === 'hi' ? 'पैकेज व नोट्स' : 'Package & Notes'}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-paper-200 text-xs sm:text-sm">
                        {registrations.map((reg) => (
                          <tr key={reg.registrationId} className="align-top hover:bg-paper-50/70">
                            <td className="py-3.5 px-4 whitespace-nowrap space-y-1">
                              <p className="font-mono text-xs font-semibold text-sahyadri-900">
                                {reg.registrationId}
                              </p>
                              <span className="inline-block px-2 py-0.5 rounded bg-ochre-400/25 text-ink-900 text-[10px] font-bold uppercase">
                                {reg.status}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 text-xs text-ink-600 whitespace-nowrap">
                              {reg.createdAtLabel}
                            </td>
                            <td className="py-3.5 px-4">
                              <p className="font-semibold text-ink-900">{reg.businessName}</p>
                              <p className="text-xs text-ink-600">
                                {reg.category} · {reg.city} ({reg.district})
                              </p>
                            </td>
                            <td className="py-3.5 px-4 space-y-0.5">
                              <p className="font-semibold text-ink-900">{reg.contactName}</p>
                              <a
                                href={`tel:${reg.contactPhone}`}
                                className="text-xs text-sahyadri-800 hover:text-terracotta-600 font-medium inline-flex items-center gap-1"
                              >
                                <Phone className="w-3 h-3" aria-hidden="true" />
                                <span>{reg.contactPhone}</span>
                              </a>
                            </td>
                            <td className="py-3.5 px-4 text-xs text-ink-700 max-w-xs space-y-1">
                              <p className="font-semibold text-terracotta-700">
                                {SUBSCRIPTION_TIER_LABELS[reg.planTier][lang]} ·{' '}
                                {reg.billingCycle === 'six_months'
                                  ? '6 Months'
                                  : reg.billingCycle === 'yearly'
                                    ? 'Yearly'
                                    : 'Monthly'}
                              </p>
                              <p className="text-[11px] text-ink-600">
                                {reg.offerDiscount
                                  ? `Optional ${reg.discountPercent}% customer discount opted in`
                                  : 'No optional customer discount'}
                              </p>
                              {reg.notes && (
                                <p className="whitespace-pre-line leading-relaxed pt-0.5">
                                  {reg.notes}
                                </p>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Customer Enquiries to Listed Businesses */}
              <div className="space-y-3">
                <h3 className="font-editorial text-lg sm:text-xl font-bold text-ink-900">
                  {lang === 'mr'
                    ? `ग्राहक चौकशी नोंदी (${enquiries.length})`
                    : lang === 'hi'
                      ? `ग्राहक पूछताछ रिकॉर्ड (${enquiries.length})`
                      : `Customer Business Enquiries (${enquiries.length})`}
                </h3>

                {enquiries.length === 0 ? (
                  <div className="bg-white border border-paper-200 rounded-2xl p-6 text-sm text-ink-600">
                    {c.noEnquiries}
                  </div>
                ) : (
                  <div className="overflow-x-auto bg-white border border-paper-200 rounded-2xl">
                    <table className="w-full text-left border-collapse min-w-[820px]">
                      <thead>
                        <tr className="bg-paper-50 border-b border-paper-200 text-xs font-bold uppercase tracking-wider text-ink-600">
                          <th className="py-3 px-4">{c.leadColId}</th>
                          <th className="py-3 px-4">{c.leadColDate}</th>
                          <th className="py-3 px-4">{c.leadColBiz}</th>
                          <th className="py-3 px-4">{c.leadColCustomer}</th>
                          <th className="py-3 px-4">{c.leadColSummary}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-paper-200 text-xs sm:text-sm">
                        {enquiries.map((lead) => (
                          <tr key={lead.enquiryId} className="align-top hover:bg-paper-50/70">
                            <td className="py-3.5 px-4 font-mono text-xs font-semibold text-sahyadri-900 whitespace-nowrap">
                              {lead.enquiryId}
                            </td>
                            <td className="py-3.5 px-4 text-xs text-ink-600 whitespace-nowrap">
                              {lead.createdAtLabel}
                            </td>
                            <td className="py-3.5 px-4">
                              <p className="font-semibold text-ink-900">{lead.businessName}</p>
                              <p className="text-xs text-terracotta-700 font-semibold">
                                {SUBSCRIPTION_TIER_LABELS[lead.planTier][lang]}
                                {lead.discountPercent > 0 ? ` · ${lead.discountPercent}% Optional*` : ''}
                              </p>
                            </td>
                            <td className="py-3.5 px-4 space-y-0.5">
                              <p className="font-semibold text-ink-900">{lead.customerName}</p>
                              <p className="text-xs text-ink-700 flex items-center gap-1">
                                <Phone className="w-3 h-3 text-sahyadri-800" aria-hidden="true" />
                                <span>{lead.customerPhone}</span>
                              </p>
                              {lead.customerEmail && (
                                <p className="text-xs text-ink-600 flex items-center gap-1">
                                  <Mail className="w-3 h-3 text-terracotta-600" aria-hidden="true" />
                                  <span>{lead.customerEmail}</span>
                                </p>
                              )}
                            </td>
                            <td className="py-3.5 px-4 text-xs text-ink-700 max-w-xs">
                              <p className="whitespace-pre-line leading-relaxed">{lead.summaryText || '—'}</p>
                              <div className="flex items-center gap-2 mt-1.5 text-[11px] font-semibold text-emerald-700">
                                <span>{lead.channels.join(' + ').toUpperCase()}</span>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Contact Us Form Messages */}
              <div className="space-y-3">
                <h3 className="font-editorial text-lg sm:text-xl font-bold text-ink-900">
                  {lang === 'mr'
                    ? `संपर्क (Contact Us) संदेश (${contactMessages.length})`
                    : lang === 'hi'
                      ? `संपर्क (Contact Us) संदेश (${contactMessages.length})`
                      : `Contact Us Messages (${contactMessages.length})`}
                </h3>

                {contactMessages.length === 0 ? (
                  <div className="bg-white border border-paper-200 rounded-2xl p-6 text-sm text-ink-600">
                    {lang === 'mr'
                      ? 'अद्याप कोणताही Contact Us संदेश आलेला नाही.'
                      : lang === 'hi'
                        ? 'अभी तक कोई Contact Us संदेश प्राप्त नहीं हुआ है।'
                        : 'No Contact Us messages have been submitted yet.'}
                  </div>
                ) : (
                  <div className="overflow-x-auto bg-white border border-paper-200 rounded-2xl">
                    <table className="w-full text-left border-collapse min-w-[780px]">
                      <thead>
                        <tr className="bg-paper-50 border-b border-paper-200 text-xs font-bold uppercase tracking-wider text-ink-600">
                          <th className="py-3 px-4">{c.leadColId}</th>
                          <th className="py-3 px-4">{c.leadColDate}</th>
                          <th className="py-3 px-4">
                            {lang === 'mr' ? 'पाठवणारा' : lang === 'hi' ? 'प्रेषक' : 'Sender'}
                          </th>
                          <th className="py-3 px-4">
                            {lang === 'mr' ? 'विषय' : lang === 'hi' ? 'विषय' : 'Topic'}
                          </th>
                          <th className="py-3 px-4">
                            {lang === 'mr' ? 'संदेश' : lang === 'hi' ? 'संदेश' : 'Message'}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-paper-200 text-xs sm:text-sm">
                        {contactMessages.map((msg) => (
                          <tr key={msg.messageId} className="align-top hover:bg-paper-50/70">
                            <td className="py-3.5 px-4 font-mono text-xs font-semibold text-sahyadri-900 whitespace-nowrap">
                              {msg.messageId}
                            </td>
                            <td className="py-3.5 px-4 text-xs text-ink-600 whitespace-nowrap">
                              {msg.createdAtLabel}
                            </td>
                            <td className="py-3.5 px-4 space-y-0.5">
                              <p className="font-semibold text-ink-900">{msg.name}</p>
                              {msg.email && (
                                <a
                                  href={`mailto:${msg.email}`}
                                  className="text-xs text-sahyadri-800 hover:text-terracotta-600 inline-flex items-center gap-1"
                                >
                                  <Mail className="w-3 h-3" aria-hidden="true" />
                                  <span>{msg.email}</span>
                                </a>
                              )}
                            </td>
                            <td className="py-3.5 px-4 text-xs font-semibold text-terracotta-700">
                              {msg.topic}
                            </td>
                            <td className="py-3.5 px-4 text-xs text-ink-700 max-w-md whitespace-pre-line leading-relaxed">
                              {msg.message}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
