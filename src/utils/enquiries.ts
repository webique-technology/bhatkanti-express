import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  type Timestamp,
} from 'firebase/firestore';
import {
  PACKAGE_REFERRAL_DISCOUNT,
  SUBSCRIPTION_TIER_LABELS,
  WEBSITE_OWNER_EMAIL,
  getBusinessDiscountPercent,
  getDiscountScopeLabel,
} from '../data/businesses';
import { db, handleFirestoreError, OperationType } from '../firebase';
import type { BusinessListing, Language, SubscriptionTier } from '../types/content';

const VALID_ID_REGEX = /^[a-zA-Z0-9_-]+$/;

export interface BusinessEnquiryStats {
  formEnquiries: number;
  whatsappClicks: number;
  callClicks: number;
  totalLeads: number;
  loaded: boolean;
}

export interface BusinessAnalyticsRow {
  businessSlug: string;
  views: number;
  formEnquiries: number;
  whatsappClicks: number;
  callClicks: number;
  totalLeads: number;
}

export interface StoredBusinessEnquiry {
  enquiryId: string;
  businessId: string;
  businessSlug: string;
  businessName: string;
  planTier: SubscriptionTier;
  discountPercent: number;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  summaryText: string;
  sourcePage: string;
  channels: string[];
  createdAtLabel: string;
}

function isValidId(id: string, maxLen: number): boolean {
  return id.length >= 1 && id.length <= maxLen && VALID_ID_REGEX.test(id);
}

function clampString(val: string, maxLen: number): string {
  return val.trim().slice(0, maxLen);
}

function reportErrorSafely(error: unknown, operationType: OperationType, path: string): void {
  try {
    handleFirestoreError(error, operationType, path);
  } catch {
    // Already logged structurally; keep UX resilient
  }
}

async function incrementEnquiryStatCounter(
  businessSlug: string,
  field: 'formEnquiries' | 'whatsappClicks' | 'callClicks',
): Promise<void> {
  if (!isValidId(businessSlug, 128)) return;
  const path = `businessEnquiryStats/${businessSlug}`;
  const docRef = doc(db, 'businessEnquiryStats', businessSlug);

  try {
    await runTransaction(db, async (tx) => {
      const snap = await tx.get(docRef);
      if (!snap.exists()) {
        tx.set(docRef, {
          businessSlug,
          formEnquiries: field === 'formEnquiries' ? 1 : 0,
          whatsappClicks: field === 'whatsappClicks' ? 1 : 0,
          callClicks: field === 'callClicks' ? 1 : 0,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } else {
        const data = snap.data();
        const currentVal =
          typeof data?.[field] === 'number' && Number.isInteger(data[field]) && data[field] >= 0
            ? data[field]
            : 0;
        tx.update(docRef, {
          [field]: currentVal + 1,
          updatedAt: serverTimestamp(),
        });
      }
    });
  } catch (error) {
    reportErrorSafely(error, OperationType.WRITE, path);
  }
}

export async function recordDirectConnectClick(
  businessSlug: string,
  channel: 'whatsapp' | 'call',
): Promise<void> {
  await incrementEnquiryStatCounter(
    businessSlug,
    channel === 'whatsapp' ? 'whatsappClicks' : 'callClicks',
  );
}

export interface SubmitBusinessEnquiryInput {
  enquiryId: string;
  business: BusinessListing;
  lang: Language;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  summaryText: string;
  sourcePage: string;
}

/**
 * Persists a business enquiry for website owner tracking:
 * 1. Atomically increments `businessEnquiryStats/{slug}.formEnquiries` (+1)
 * 2. Stores the structured lead in PII-isolated `businessEnquiries/{enquiryId}` (admin-readable only)
 */
export async function recordBusinessEnquiryInFirestore(
  input: SubmitBusinessEnquiryInput,
): Promise<void> {
  const { enquiryId, business, lang, customerName, customerPhone, customerEmail, summaryText, sourcePage } =
    input;

  if (!isValidId(enquiryId, 64) || !isValidId(business.slug, 128)) return;

  const discountPercent = getBusinessDiscountPercent(business);

  // 1. Increment non-PII aggregate counter per business
  await incrementEnquiryStatCounter(business.slug, 'formEnquiries');

  // 2. Store detailed enquiry record strictly matching firebase-blueprint.json bounds
  const safeName = clampString(customerName, 120) || 'Visitor';
  const safePhone = clampString(customerPhone, 30);
  const normalizedPhone = safePhone.length >= 5 ? safePhone : `${safePhone}00000`.slice(0, 10);
  const safeEmail = clampString(customerEmail, 160);
  const safeSummary = clampString(summaryText, 1000);
  const safeSource = clampString(sourcePage || '/', 200);
  const safeBizName = clampString(business.name[lang] || business.name.en, 200);

  const enquiryPath = `businessEnquiries/${enquiryId}`;
  try {
    await setDoc(doc(db, 'businessEnquiries', enquiryId), {
      enquiryId,
      businessId: clampString(business.id, 64),
      businessSlug: business.slug,
      businessName: safeBizName,
      planTier: business.planTier,
      discountPercent,
      customerName: safeName,
      customerPhone: normalizedPhone,
      customerEmail: safeEmail,
      summaryText: safeSummary,
      sourcePage: safeSource,
      channels: ['email', 'whatsapp'],
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    reportErrorSafely(error, OperationType.CREATE, enquiryPath);
  }
}

export function subscribeBusinessEnquiryStats(
  businessSlug: string,
  onUpdate: (stats: BusinessEnquiryStats) => void,
): () => void {
  if (!isValidId(businessSlug, 128)) {
    onUpdate({ formEnquiries: 0, whatsappClicks: 0, callClicks: 0, totalLeads: 0, loaded: true });
    return () => {};
  }

  const path = `businessEnquiryStats/${businessSlug}`;
  return onSnapshot(
    doc(db, 'businessEnquiryStats', businessSlug),
    (snap) => {
      const data = snap.data();
      const formEnquiries = typeof data?.formEnquiries === 'number' ? data.formEnquiries : 0;
      const whatsappClicks = typeof data?.whatsappClicks === 'number' ? data.whatsappClicks : 0;
      const callClicks = typeof data?.callClicks === 'number' ? data.callClicks : 0;
      onUpdate({
        formEnquiries,
        whatsappClicks,
        callClicks,
        totalLeads: formEnquiries + whatsappClicks + callClicks,
        loaded: true,
      });
    },
    (error) => {
      reportErrorSafely(error, OperationType.GET, path);
    },
  );
}

/**
 * Fetches live non-PII aggregate views + enquiry counts for every listed business
 * using single-doc getDoc reads (honoring allow get / no collection scraping).
 */
export async function fetchAllBusinessAnalytics(
  slugs: string[],
): Promise<Record<string, BusinessAnalyticsRow>> {
  const entries = await Promise.all(
    slugs.map(async (slug) => {
      let views = 0;
      let formEnquiries = 0;
      let whatsappClicks = 0;
      let callClicks = 0;

      if (isValidId(slug, 128)) {
        try {
          const [viewSnap, enqSnap] = await Promise.all([
            getDoc(doc(db, 'businessStats', slug)),
            getDoc(doc(db, 'businessEnquiryStats', slug)),
          ]);
          const vData = viewSnap.data();
          const eData = enqSnap.data();
          views = typeof vData?.views === 'number' ? vData.views : 0;
          formEnquiries = typeof eData?.formEnquiries === 'number' ? eData.formEnquiries : 0;
          whatsappClicks = typeof eData?.whatsappClicks === 'number' ? eData.whatsappClicks : 0;
          callClicks = typeof eData?.callClicks === 'number' ? eData.callClicks : 0;
        } catch (error) {
          reportErrorSafely(error, OperationType.GET, `businessEnquiryStats/${slug}`);
        }
      }

      const row: BusinessAnalyticsRow = {
        businessSlug: slug,
        views,
        formEnquiries,
        whatsappClicks,
        callClicks,
        totalLeads: formEnquiries + whatsappClicks + callClicks,
      };
      return [slug, row] as const;
    }),
  );

  return Object.fromEntries(entries);
}

/**
 * Admin-only query fetching recent detailed customer enquiries (requires verified owner sign-in).
 */
export async function fetchRecentBusinessEnquiries(
  maxRows = 50,
): Promise<StoredBusinessEnquiry[]> {
  const path = 'businessEnquiries';
  const q = query(collection(db, 'businessEnquiries'), orderBy('createdAt', 'desc'), limit(maxRows));
  const snap = await getDocs(q);

  return snap.docs.map((docSnap) => {
    const d = docSnap.data();
    const ts = d.createdAt as Timestamp | undefined;
    let createdAtLabel = '—';
    if (ts && typeof ts.toDate === 'function') {
      createdAtLabel = ts.toDate().toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    }
    return {
      enquiryId: String(d.enquiryId || docSnap.id),
      businessId: String(d.businessId || ''),
      businessSlug: String(d.businessSlug || ''),
      businessName: String(d.businessName || ''),
      planTier: (d.planTier as SubscriptionTier) || 'basic',
      discountPercent: typeof d.discountPercent === 'number' ? d.discountPercent : 2,
      customerName: String(d.customerName || ''),
      customerPhone: String(d.customerPhone || ''),
      customerEmail: String(d.customerEmail || ''),
      summaryText: String(d.summaryText || ''),
      sourcePage: String(d.sourcePage || ''),
      channels: Array.isArray(d.channels) ? d.channels.map(String) : ['email', 'whatsapp'],
      createdAtLabel,
    };
  });
}

export interface DispatchLinksResult {
  whatsappUrl: string;
  mailtoUrl: string;
  plainTextMessage: string;
  discountPercent: number;
  ownerEmail: string;
  whatsappDisplay: string;
}

/**
 * Builds synchronized WhatsApp (`wa.me`) and Owner Email (`mailto:` with Website Owner CC)
 * payloads containing all enquiry fields + Bhatkanti Express Website Referral Discount.
 */
export function buildEnquiryDispatchLinks(params: {
  business: BusinessListing;
  lang: Language;
  leadId: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  detailsLines: string[];
  message: string;
  sourcePage: string;
}): DispatchLinksResult {
  const { business, lang, leadId, customerName, customerPhone, customerEmail, detailsLines, message, sourcePage } =
    params;

  const discountPercent = getBusinessDiscountPercent(business);
  const scopeEn = getDiscountScopeLabel(business, 'en');
  const tierLabel = SUBSCRIPTION_TIER_LABELS[business.planTier][lang];
  const bizName = business.name[lang];

  const lines = [
    `Namaste ${bizName},`,
    `New Website Enquiry via *Bhatkanti Express*`,
    `Reference ID: ${leadId}`,
    discountPercent > 0
      ? `Package Tier: ${tierLabel} (Optional ${discountPercent}% Bhatkanti Express Referral Discount — subject to business confirmation)`
      : `Package Tier: ${tierLabel}`,
    `--------------------------------`,
    `Customer Name: ${customerName}`,
    `Phone / WhatsApp: ${customerPhone}`,
    ...(customerEmail ? [`Email: ${customerEmail}`] : []),
    ...detailsLines,
    ...(message ? [`Notes: ${message}`] : []),
    `--------------------------------`,
    discountPercent > 0
      ? `Website Referral Note: Customer enquired via Bhatkanti Express (${sourcePage}) — requesting applicable ${discountPercent}% discount on ${scopeEn} (subject to business owner confirmation during booking/payment).`
      : `Website Referral Note: Customer enquired via Bhatkanti Express (${sourcePage}).`,
  ];

  const plainTextMessage = lines.join('\n');
  const encodedText = encodeURIComponent(plainTextMessage);
  const cleanWa = business.contactDisplay.whatsappNumber.replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${cleanWa}?text=${encodedText}`;

  const subject = encodeURIComponent(
    discountPercent > 0
      ? `[Bhatkanti Express Enquiry #${leadId}] ${bizName} - ${customerName} (${discountPercent}% Optional Referral)`
      : `[Bhatkanti Express Enquiry #${leadId}] ${bizName} - ${customerName}`,
  );
  const body = encodeURIComponent(plainTextMessage);
  const ownerEmail = business.contactDisplay.ownerEmail;
  const mailtoUrl = `mailto:${ownerEmail}?subject=${subject}&body=${body}`;

  return {
    whatsappUrl,
    mailtoUrl,
    plainTextMessage,
    discountPercent,
    ownerEmail,
    whatsappDisplay: business.contactDisplay.phonePlaceholder,
  };
}

export interface DirectEmailResult {
  sent: boolean;
}

/**
 * Directly submits the enquiry payload to the business owner's email address
 * without requiring the visitor to open a local mail client and without exposing
 * any website owner email or CC details.
 */
export async function sendDirectBusinessOwnerEmail(params: {
  business: BusinessListing;
  lang: Language;
  leadId: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  summaryText: string;
  plainTextMessage: string;
}): Promise<DirectEmailResult> {
  const {
    business,
    lang,
    leadId,
    customerName,
    customerPhone,
    customerEmail,
    summaryText,
    plainTextMessage,
  } = params;

  const ownerEmail = business.contactDisplay.ownerEmail?.trim();
  if (!ownerEmail) return { sent: false };

  const discountPercent = getBusinessDiscountPercent(business);
  const tierLabel = SUBSCRIPTION_TIER_LABELS[business.planTier][lang];
  const bizName = business.name[lang];

  try {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 8000);

    const response = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(ownerEmail)}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          _subject:
            discountPercent > 0
              ? `[Bhatkanti Express Enquiry #${leadId}] ${bizName} - ${customerName} (${discountPercent}% Optional Referral)`
              : `[Bhatkanti Express Enquiry #${leadId}] ${bizName} - ${customerName}`,
          _template: 'table',
          _captcha: 'false',
          ...(customerEmail ? { _replyto: customerEmail } : {}),
          'Reference ID': leadId,
          Business: bizName,
          'Package Tier':
            discountPercent > 0
              ? `${tierLabel} (Optional ${discountPercent}% Referral Discount — owner confirmed)`
              : tierLabel,
          'Customer Name': customerName,
          'Phone / WhatsApp': customerPhone,
          'Customer Email': customerEmail || 'Not provided',
          'Enquiry Summary': summaryText || 'Direct enquiry',
          'Full Message': plainTextMessage,
        }),
      },
    );

    window.clearTimeout(timeoutId);
    return { sent: response.ok };
  } catch {
    return { sent: false };
  }
}

/**
 * Builds direct WhatsApp & Tel links with optional Bhatkanti Express referral discount inquiry wording.
 */
export function buildDirectConnectLinks(business: BusinessListing, lang: Language) {
  const discountPercent = getBusinessDiscountPercent(business);
  const scope = getDiscountScopeLabel(business, lang);
  const bizName = business.name[lang];
  const cleanWa = business.contactDisplay.whatsappNumber.replace(/[^0-9]/g, '');

  const waText =
    discountPercent > 0
      ? lang === 'mr'
        ? `नमस्कार ${bizName}, मला तुमचा व्यवसाय *भटकंती एक्सप्रेस (Bhatkanti Express)* वेबसाइटवर सापडला. कृपया माहिती द्या आणि पात्र असल्यास ${scope} ${discountPercent}% ऐच्छिक रेफरल सूट लागू आहे का ते कळवा.`
        : lang === 'hi'
          ? `नमस्ते ${bizName}, मुझे आपका व्यवसाय *भटकंती एक्सप्रेस (Bhatkanti Express)* वेबसाइट पर मिला। कृपया जानकारी दें और पात्र होने पर ${scope} ${discountPercent}% वैकल्पिक रेफरल छूट की पुष्टि करें।`
          : `Hello ${bizName}, I found your listing on *Bhatkanti Express* website. Please share details and confirm if the optional ${discountPercent}% Bhatkanti Express referral discount on ${scope} is applicable.`
      : lang === 'mr'
        ? `नमस्कार ${bizName}, मला तुमचा व्यवसाय *भटकंती एक्सप्रेस (Bhatkanti Express)* वेबसाइटवर सापडला. कृपया उपलब्धता व अधिक माहिती द्या.`
        : lang === 'hi'
          ? `नमस्ते ${bizName}, मुझे आपका व्यवसाय *भटकंती एक्सप्रेस (Bhatkanti Express)* वेबसाइट पर मिला। कृपया उपलब्धता और अधिक जानकारी दें।`
          : `Hello ${bizName}, I found your listing on *Bhatkanti Express* website. Please share availability and details.`;

  return {
    discountPercent,
    whatsappUrl: `https://wa.me/${cleanWa}?text=${encodeURIComponent(waText)}`,
    telUrl: `tel:+${cleanWa}`,
    referralCodeText:
      discountPercent > 0
        ? `Bhatkanti Express (${discountPercent}% Optional Offer*)`
        : 'Bhatkanti Express Direct Enquiry',
  };
}

// =============================================================================
// BUSINESS REGISTRATION REQUESTS (LIST YOUR BUSINESS -> FIRESTORE + OWNER EMAIL)
// =============================================================================

export type RegistrationBillingCycle = 'monthly' | 'six_months' | 'yearly';

export interface SubmitBusinessRegistrationInput {
  businessName: string;
  category: string;
  district: string;
  districtLabel: string;
  city: string;
  contactName: string;
  contactPhone: string;
  planTier: SubscriptionTier;
  billingCycle: RegistrationBillingCycle;
  offerDiscount: boolean;
  notes: string;
  sourcePage: string;
  freePilotAvailableAtSubmission: boolean;
}

export interface SubmitBusinessRegistrationResult {
  registrationId: string;
  savedToFirestore: boolean;
  emailSent: boolean;
}

export interface StoredBusinessRegistration {
  registrationId: string;
  businessName: string;
  category: string;
  district: string;
  city: string;
  contactName: string;
  contactPhone: string;
  planTier: SubscriptionTier;
  billingCycle: RegistrationBillingCycle;
  offerDiscount: boolean;
  discountPercent: number;
  notes: string;
  sourcePage: string;
  status: string;
  createdAtLabel: string;
}

function generateRegistrationId(): string {
  const ts = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `REG-${ts}-${rand}`;
}

function formatBillingCycleForEmail(cycle: RegistrationBillingCycle): string {
  if (cycle === 'monthly') return 'Monthly';
  if (cycle === 'six_months') return '6 Months (Recommended)';
  return 'Yearly (Best Value)';
}

/**
 * Persists a new business registration request as strictly `pending` in Firestore
 * (`businessRegistrations/{registrationId}`, readable only by verified owner `amolkate108@gmail.com`)
 * AND dispatches an email notification directly to `amolkate108@gmail.com`.
 */
export async function submitBusinessRegistrationRequest(
  input: SubmitBusinessRegistrationInput,
): Promise<SubmitBusinessRegistrationResult> {
  const registrationId = generateRegistrationId();
  const discountPercent = input.offerDiscount ? PACKAGE_REFERRAL_DISCOUNT[input.planTier] : 0;

  const safeBusinessName = clampString(input.businessName, 160) || 'Unnamed Business';
  const safeCategory = clampString(input.category, 80) || 'Hotels & Resorts';
  const safeDistrict = clampString(input.district, 64) || 'nashik';
  const safeCity = clampString(input.city, 120) || 'Maharashtra';
  const safeContactName = clampString(input.contactName, 120) || 'Business Owner';
  const rawPhone = clampString(input.contactPhone, 30);
  const safeContactPhone = rawPhone.length >= 5 ? rawPhone : `${rawPhone}00000`.slice(0, 10);
  const safeNotes = clampString(input.notes, 1000);
  const safeSource = clampString(input.sourcePage || '/list-your-business', 200);

  let savedToFirestore = false;
  const regPath = `businessRegistrations/${registrationId}`;

  try {
    await setDoc(doc(db, 'businessRegistrations', registrationId), {
      registrationId,
      businessName: safeBusinessName,
      category: safeCategory,
      district: safeDistrict,
      city: safeCity,
      contactName: safeContactName,
      contactPhone: safeContactPhone,
      planTier: input.planTier,
      billingCycle: input.billingCycle,
      offerDiscount: Boolean(input.offerDiscount),
      discountPercent,
      notes: safeNotes,
      sourcePage: safeSource,
      status: 'pending',
      createdAt: serverTimestamp(),
    });
    savedToFirestore = true;
  } catch (error) {
    reportErrorSafely(error, OperationType.CREATE, regPath);
  }

  let emailSent = false;
  try {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 8000);

    const response = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(WEBSITE_OWNER_EMAIL)}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          _subject: `[Bhatkanti Express Business Registration #${registrationId}] ${safeBusinessName} (${input.districtLabel})`,
          _template: 'table',
          _captcha: 'false',
          'Registration ID': registrationId,
          Status: 'Pending Approval (Not yet live)',
          'Business Name': safeBusinessName,
          Category: safeCategory,
          District: input.districtLabel,
          'City / Area': safeCity,
          'Contact Person': safeContactName,
          'Phone / WhatsApp': safeContactPhone,
          'Selected Plan': SUBSCRIPTION_TIER_LABELS[input.planTier].en,
          'Billing Cycle': formatBillingCycleForEmail(input.billingCycle),
          'Free Pilot Eligibility': input.freePilotAvailableAtSubmission
            ? 'Free Pilot Open at Submission (First 20 Approved - 3 Months Free)'
            : 'Regular Paid Package',
          'Optional Customer Discount': input.offerDiscount
            ? `Opted In (${discountPercent}% optional referral discount)`
            : 'Not opted in',
          Notes: safeNotes || 'None',
          'Source Page': safeSource,
        }),
      },
    );

    window.clearTimeout(timeoutId);
    emailSent = response.ok;
  } catch {
    emailSent = false;
  }

  return { registrationId, savedToFirestore, emailSent };
}

/**
 * Admin-only query fetching recent pending business registration requests
 * (requires verified sign-in as amolkate108@gmail.com).
 */
export async function fetchRecentBusinessRegistrations(
  maxRows = 50,
): Promise<StoredBusinessRegistration[]> {
  const q = query(
    collection(db, 'businessRegistrations'),
    orderBy('createdAt', 'desc'),
    limit(maxRows),
  );
  const snap = await getDocs(q);

  return snap.docs.map((docSnap) => {
    const d = docSnap.data();
    const ts = d.createdAt as Timestamp | undefined;
    let createdAtLabel = '—';
    if (ts && typeof ts.toDate === 'function') {
      createdAtLabel = ts.toDate().toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    }
    return {
      registrationId: String(d.registrationId || docSnap.id),
      businessName: String(d.businessName || ''),
      category: String(d.category || ''),
      district: String(d.district || ''),
      city: String(d.city || ''),
      contactName: String(d.contactName || ''),
      contactPhone: String(d.contactPhone || ''),
      planTier: (d.planTier as SubscriptionTier) || 'basic',
      billingCycle: (d.billingCycle as RegistrationBillingCycle) || 'six_months',
      offerDiscount: Boolean(d.offerDiscount),
      discountPercent: typeof d.discountPercent === 'number' ? d.discountPercent : 0,
      notes: String(d.notes || ''),
      sourcePage: String(d.sourcePage || ''),
      status: String(d.status || 'pending'),
      createdAtLabel,
    };
  });
}

// =============================================================================
// CONTACT US MESSAGES (CONTACT PAGE -> FIRESTORE + OWNER EMAIL)
// =============================================================================

export interface SubmitContactMessageInput {
  name: string;
  email: string;
  topic: string;
  message: string;
  sourcePage: string;
}

export interface SubmitContactMessageResult {
  messageId: string;
  savedToFirestore: boolean;
  emailSent: boolean;
}

export interface StoredContactMessage {
  messageId: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  sourcePage: string;
  createdAtLabel: string;
}

function generateContactMessageId(): string {
  const ts = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `MSG-${ts}-${rand}`;
}

/**
 * Persists a Contact Us message in Firestore (`contactMessages/{messageId}`,
 * readable only by verified owner `amolkate108@gmail.com`) AND emails it
 * directly to `amolkate108@gmail.com`.
 */
export async function submitContactMessage(
  input: SubmitContactMessageInput,
): Promise<SubmitContactMessageResult> {
  const messageId = generateContactMessageId();
  const safeName = clampString(input.name, 120) || 'Visitor';
  const safeEmail = clampString(input.email, 160);
  const safeTopic = clampString(input.topic, 120) || 'General Enquiry';
  const safeMessage = clampString(input.message, 2000) || '—';
  const safeSource = clampString(input.sourcePage || '/contact', 200);

  let savedToFirestore = false;
  const msgPath = `contactMessages/${messageId}`;
  try {
    await setDoc(doc(db, 'contactMessages', messageId), {
      messageId,
      name: safeName,
      email: safeEmail,
      topic: safeTopic,
      message: safeMessage,
      sourcePage: safeSource,
      createdAt: serverTimestamp(),
    });
    savedToFirestore = true;
  } catch (error) {
    reportErrorSafely(error, OperationType.CREATE, msgPath);
  }

  let emailSent = false;
  try {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 8000);

    const response = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(WEBSITE_OWNER_EMAIL)}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          _subject: `[Bhatkanti Express Contact #${messageId}] ${safeTopic} - ${safeName}`,
          _template: 'table',
          _captcha: 'false',
          ...(safeEmail ? { _replyto: safeEmail } : {}),
          'Message ID': messageId,
          'Sender Name': safeName,
          'Sender Email': safeEmail || 'Not provided',
          Topic: safeTopic,
          Message: safeMessage,
          'Source Page': safeSource,
        }),
      },
    );

    window.clearTimeout(timeoutId);
    emailSent = response.ok;
  } catch {
    emailSent = false;
  }

  return { messageId, savedToFirestore, emailSent };
}

/**
 * Admin-only query fetching recent Contact Us messages
 * (requires verified sign-in as amolkate108@gmail.com).
 */
export async function fetchRecentContactMessages(
  maxRows = 50,
): Promise<StoredContactMessage[]> {
  const q = query(
    collection(db, 'contactMessages'),
    orderBy('createdAt', 'desc'),
    limit(maxRows),
  );
  const snap = await getDocs(q);

  return snap.docs.map((docSnap) => {
    const d = docSnap.data();
    const ts = d.createdAt as Timestamp | undefined;
    let createdAtLabel = '—';
    if (ts && typeof ts.toDate === 'function') {
      createdAtLabel = ts.toDate().toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    }
    return {
      messageId: String(d.messageId || docSnap.id),
      name: String(d.name || ''),
      email: String(d.email || ''),
      topic: String(d.topic || ''),
      message: String(d.message || ''),
      sourcePage: String(d.sourcePage || ''),
      createdAtLabel,
    };
  });
}
