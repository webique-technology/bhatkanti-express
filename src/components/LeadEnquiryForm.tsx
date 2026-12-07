import { useEffect, useState } from 'react';
import {
  Award,
  BedDouble,
  Calendar,
  Car,
  Check,
  CheckCircle2,
  Copy,
  Crown,
  Gift,
  Layers,
  Mail,
  MessageSquare,
  Utensils,
} from 'lucide-react';
import { PACKAGE_REFERRAL_DISCOUNT } from '../data/businesses';
import { UI } from '../data/i18n';
import type { BusinessListing, Language, LeadEnquiry, SubscriptionTier } from '../types/content';
import { getUtmSource, trackLeadEnquiry } from '../utils/analytics';
import {
  buildEnquiryDispatchLinks,
  recordBusinessEnquiryInFirestore,
  sendDirectBusinessOwnerEmail,
  type DispatchLinksResult,
} from '../utils/enquiries';

interface LeadEnquiryFormProps {
  lang: Language;
  business: BusinessListing;
  sourcePage: string;
  preselectedRoom?: string;
  preselectedVehicle?: string;
}

const LABELS = {
  mr: {
    stayDetailsTitle: 'निवास आणि खोली तपशील',
    restaurantDetailsTitle: 'भोजन व टेबल चौकशी तपशील',
    travelDetailsTitle: 'प्रवास मार्ग आणि वाहन तपशील',
    checkIn: 'चेक-इन तारीख',
    checkOut: 'चेक-आउट तारीख',
    visitDate: 'भेटीची तारीख',
    roomType: 'पसंतीची खोली',
    anyRoom: 'कोणतीही उपलब्ध खोली / सल्ला घ्या',
    adults: 'प्रौढ संख्या',
    children: 'मुले संख्या',
    guests: 'एकूण व्यक्ती',
    mealPlan: 'भोजन पर्याय',
    mealOptions: ['फक्त खोली (Room Only)', 'नाश्त्यासह (Breakfast)', 'संपूर्ण शाकाहारी भोजन (All Meals)', 'लवचिक / थेट चर्चा'],
    diningSlots: ['सकाळचा नाश्ता', 'दुपारचे जेवण (थाली)', 'रात्रीचे जेवण', 'ग्रुप / कुटुंब बुकिंग'],
    diningSlotLabel: 'वेळ व पसंती',
    pickupLabel: 'पिकअप शहर / स्थानक',
    pickupPlaceholder: 'उदा. नाशिक रोड स्टेशन / मुंबई / पुणे',
    dropLabel: 'जाण्याचे ठिकाण / मार्ग',
    dropPlaceholder: 'उदा. त्र्यंबकेश्वर–अंजनेरी–पंचवटी',
    travelDate: 'प्रवास तारीख',
    tripDays: 'प्रवास कालावधी',
    tripDaysOptions: ['१ दिवस', '२ दिवस', '३ दिवस', '४+ दिवस'],
    tripType: 'प्रवास प्रकार',
    tripTypeOptions: ['राउंड-ट्रिप (जाऊन-येऊन)', 'वन-वे ड्रॉप', 'स्थानिक दर्शन (Sightseeing)', 'बहु-दिवसीय सहल'],
    vehiclePref: 'पसंतीचे वाहन',
    anyVehicle: 'कोणतेही योग्य वाहन / सल्ला घ्या',
    passengers: 'प्रवासी संख्या',
    basicModeNote: 'बेसिक प्लॅनमध्ये साधा चौकशी फॉर्म उपलब्ध आहे. स्टँडर्ड आणि प्रीमियम लिस्टिंगमध्ये खोली/वाहन निवड आणि तपशीलवार प्रवास फॉर्म अनलॉक होतो.',
    tierTag: {
      basic: 'बेसिक चौकशी फॉर्म',
      standard: 'स्टँडर्ड (मीडियम) फॉर्म',
      premium: 'प्रीमियम प्राधान्य चौकशी फॉर्म',
    },
    recordedDetails: 'नोंदवलेले विशेष तपशील',
    dualDeliveryBadge: 'ईमेल + व्हॉट्सॲपवर थेट सबमिट',
    dualDeliveryNote:
      'सबमिट करताच तुमची चौकशी थेट या व्यवसायाच्या ईमेल आणि व्हॉट्सॲपवर पाठवली जाईल.',
    referralDiscountPrefix: 'भटकंती एक्सप्रेस वेबसाइट रेफरल सूट:',
    referralDiscountSuffix: 'विशेष सूट मिळवण्यासाठी वेबसाइटचा संदर्भ द्या.',
    submitDualBtn: 'ईमेल + व्हॉट्सॲपवर थेट पाठवा',
    submittingBtn: 'पाठवत आहे...',
    dispatchReadyTitle: 'तुमची चौकशी व्यवसायाकडे पाठवली गेली!',
    dispatchReadySubtitle:
      'तुमची चौकशी थेट व्यवसायाच्या ईमेलवर सबमिट झाली आहे आणि व्हॉट्सॲपवर पाठवण्यासाठी उघडली आहे.',
    emailSentTag: 'व्यवसायाच्या ईमेलवर थेट सबमिट झाले',
    emailFallbackTag: 'ईमेल ॲपने पाठवण्याचा पर्याय खाली उपलब्ध आहे',
    waOpenedTag: 'व्यवसायाच्या व्हॉट्सॲपवर पाठवण्यासाठी उघडले',
    sendWhatsAppBtn: 'व्हॉट्सॲप पुन्हा उघडा',
    sendEmailBtn: 'ईमेल ॲपने पुन्हा पाठवा',
    copyMessageBtn: 'संपूर्ण संदेश कॉपी करा',
    copiedBtn: 'कॉपी झाले',
    savedNotice: 'तुमची चौकशी या व्यवसायाकडे यशस्वीरित्या नोंदवली गेली आहे.',
  },
  hi: {
    stayDetailsTitle: 'निवास और कमरा विवरण',
    restaurantDetailsTitle: 'भोजन एवं टेबल पूछताछ विवरण',
    travelDetailsTitle: 'यात्रा मार्ग और वाहन विवरण',
    checkIn: 'चेक-इन तिथि',
    checkOut: 'चेक-आउट तिथि',
    visitDate: 'आगमन तिथि',
    roomType: 'पसंदीदा कमरा',
    anyRoom: 'कोई भी उपलब्ध कमरा / सलाह लें',
    adults: 'वयस्क संख्या',
    children: 'बच्चे संख्या',
    guests: 'कुल मेहमान',
    mealPlan: 'भोजन विकल्प',
    mealOptions: ['केवल कमरा (Room Only)', 'नाश्ते सहित (Breakfast)', 'पूर्ण भोजन (All Meals)', 'लचीला / सीधी चर्चा'],
    diningSlots: ['सुबह का नाश्ता', 'दोपहर का भोजन (थाली)', 'रात का भोजन', 'ग्रुप / फैमिली टेबल'],
    diningSlotLabel: 'समय व पसंद',
    pickupLabel: 'पिकअप शहर / स्टेशन',
    pickupPlaceholder: 'उदा. नाशिक रोड स्टेशन / मुंबई / पुणे',
    dropLabel: 'गंतव्य / मार्ग',
    dropPlaceholder: 'उदा. त्र्यंबकेश्वर–अंजनेरी–पंचवटी',
    travelDate: 'यात्रा तिथि',
    tripDays: 'यात्रा अवधि',
    tripDaysOptions: ['1 दिन', '2 दिन', '3 दिन', '4+ दिन'],
    tripType: 'यात्रा प्रकार',
    tripTypeOptions: ['राउंड-ट्रिप', 'वन-वे ड्रॉप', 'लोकल दर्शन (Sightseeing)', 'मल्टी-डे टूर'],
    vehiclePref: 'पसंदीदा वाहन',
    anyVehicle: 'कोई भी उपयुक्त वाहन / सलाह लें',
    passengers: 'यात्रियों की संख्या',
    basicModeNote: 'बेसिक प्लान में सामान्य पूछताछ फॉर्म मिलता है। स्टैंडर्ड और प्रीमियम लिस्टिंग में कमरा/वाहन चयन और विस्तृत फॉर्म अनलॉक होता है।',
    tierTag: {
      basic: 'बेसिक पूछताछ फॉर्म',
      standard: 'स्टैंडर्ड (मीडियम) फॉर्म',
      premium: 'प्रीमियम प्राथमिकता फॉर्म',
    },
    recordedDetails: 'दर्ज विशेष विवरण',
    dualDeliveryBadge: 'ईमेल + व्हाट्सऐप पर सीधे सबमिट',
    dualDeliveryNote:
      'सबमिट करते ही आपकी पूछताछ सीधे इस व्यवसाय के ईमेल और व्हाट्सऐप पर भेज दी जाएगी।',
    referralDiscountPrefix: 'भटकंती एक्सप्रेस वेबसाइट रेफरल छूट:',
    referralDiscountSuffix: 'विशेष छूट पाने के लिए वेबसाइट का संदर्भ दें।',
    submitDualBtn: 'ईमेल + व्हाट्सऐप पर सीधे भेजें',
    submittingBtn: 'भेजा जा रहा है...',
    dispatchReadyTitle: 'आपकी पूछताछ व्यवसाय को भेज दी गई!',
    dispatchReadySubtitle:
      'आपकी पूछताछ सीधे व्यवसाय के ईमेल पर सबमिट हो गई है और व्हाट्सऐप पर भेजने के लिए खुल गई है।',
    emailSentTag: 'व्यवसाय के ईमेल पर सीधे सबमिट हुआ',
    emailFallbackTag: 'ईमेल ऐप से भेजने का विकल्प नीचे उपलब्ध है',
    waOpenedTag: 'व्यवसाय के व्हाट्सऐप पर भेजने के लिए खुला',
    sendWhatsAppBtn: 'व्हाट्सऐप फिर से खोलें',
    sendEmailBtn: 'ईमेल ऐप से फिर भेजें',
    copyMessageBtn: 'पूरा संदेश कॉपी करें',
    copiedBtn: 'कॉपी हो गया',
    savedNotice: 'आपकी पूछताछ इस व्यवसाय के लिए सफलतापूर्वक दर्ज हो गई है।',
  },
  en: {
    stayDetailsTitle: 'Stay & Room Preferences',
    restaurantDetailsTitle: 'Dining & Table Enquiry Details',
    travelDetailsTitle: 'Trip Route & Vehicle Preferences',
    checkIn: 'Check-in Date',
    checkOut: 'Check-out Date',
    visitDate: 'Visit Date',
    roomType: 'Preferred Room Type',
    anyRoom: 'Any Available Room / Suggest Best',
    adults: 'Adults',
    children: 'Children',
    guests: 'Total Guests',
    mealPlan: 'Meal Plan Preference',
    mealOptions: ['Room Only', 'With Breakfast', 'Full Maharashtrian Meals', 'Flexible / Discuss Directly'],
    diningSlots: ['Morning Breakfast', 'Lunch (Maharashtrian Thali)', 'Dinner Service', 'Family / Group Table'],
    diningSlotLabel: 'Time Slot & Dining Style',
    pickupLabel: 'Pickup City / Station',
    pickupPlaceholder: 'e.g. Nashik Road Station / Pune / Mumbai',
    dropLabel: 'Drop / Sightseeing Route',
    dropPlaceholder: 'e.g. Trimbakeshwar–Anjaneri–Panchavati',
    travelDate: 'Travel Date',
    tripDays: 'Trip Duration',
    tripDaysOptions: ['1 Day', '2 Days', '3 Days', '4+ Days'],
    tripType: 'Trip Type',
    tripTypeOptions: ['Round-Trip', 'One-Way Drop', 'Local Sightseeing', 'Multi-Day Tour'],
    vehiclePref: 'Preferred Vehicle',
    anyVehicle: 'Any Suitable Vehicle / Suggest Best',
    passengers: 'Passengers',
    basicModeNote: 'Basic listings include a concise enquiry form. Detailed room/vehicle selection & itinerary fields unlock on Standard & Premium subscriptions.',
    tierTag: {
      basic: 'Basic Enquiry Form',
      standard: 'Standard (Medium) Form',
      premium: 'Premium Priority Enquiry',
    },
    recordedDetails: 'Structured Request Details',
    dualDeliveryBadge: 'Direct Submit: Email + WhatsApp',
    dualDeliveryNote:
      'Clicking submit sends your enquiry directly to this business via Email and WhatsApp at the same time.',
    referralDiscountPrefix: 'Bhatkanti Express Website Referral:',
    referralDiscountSuffix: 'Mention our website to claim your special discount.',
    submitDualBtn: 'Submit to Email & WhatsApp',
    submittingBtn: 'Submitting...',
    dispatchReadyTitle: 'Enquiry Submitted to Business!',
    dispatchReadySubtitle:
      'Your enquiry has been submitted directly to this business’s Email and opened for WhatsApp delivery.',
    emailSentTag: 'Submitted directly to business email',
    emailFallbackTag: 'You can also send via your email app below',
    waOpenedTag: 'WhatsApp chat opened with your enquiry details',
    sendWhatsAppBtn: 'Open WhatsApp Again',
    sendEmailBtn: 'Open in Email App',
    copyMessageBtn: 'Copy Enquiry Text',
    copiedBtn: 'Copied',
    savedNotice: 'Your enquiry has been successfully submitted for this business.',
  },
};

export function LeadEnquiryForm({
  lang,
  business,
  sourcePage,
  preselectedRoom,
  preselectedVehicle,
}: LeadEnquiryFormProps) {
  const t = UI[lang].directory;
  const L = LABELS[lang];
  const tier: SubscriptionTier = business.planTier;
  const isMediumEnabled = tier === 'standard' || tier === 'premium';
  const isAdvancedEnabled = tier === 'premium';
  const isRestaurant = business.subCategory === 'restaurant';
  const isStay = business.domain === 'stay' && !isRestaurant;
  const isTravel = business.domain === 'travel';

  // Common fields
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [preferredMonth, setPreferredMonth] = useState('');
  const [message, setMessage] = useState('');

  // Stay / Restaurant fields
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [roomPreference, setRoomPreference] = useState(preselectedRoom || '');
  const [adults, setAdults] = useState(isRestaurant ? 4 : 2);
  const [children, setChildren] = useState(0);
  const [mealPreference, setMealPreference] = useState(isRestaurant ? L.diningSlots[1] : L.mealOptions[1]);

  // Travel / Tour fields
  const [pickupLocation, setPickupLocation] = useState('');
  const [dropOrRoute, setDropOrRoute] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [tripDays, setTripDays] = useState(L.tripDaysOptions[0]);
  const [tripType, setTripType] = useState(L.tripTypeOptions[0]);
  const [vehiclePreference, setVehiclePreference] = useState(preselectedVehicle || '');
  const [passengers, setPassengers] = useState(4);

  const [submittedLead, setSubmittedLead] = useState<LeadEnquiry | null>(null);
  const [dispatchLinks, setDispatchLinks] = useState<DispatchLinksResult | null>(null);
  const [directEmailSent, setDirectEmailSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);

  const discountPercent = PACKAGE_REFERRAL_DISCOUNT[tier];

  useEffect(() => {
    if (preselectedRoom) setRoomPreference(preselectedRoom);
  }, [preselectedRoom]);

  useEffect(() => {
    if (preselectedVehicle) setVehiclePreference(preselectedVehicle);
  }, [preselectedVehicle]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim() || submitting) return;
    setSubmitting(true);

    const utmSource = getUtmSource();
    const leadId = `BE-LEAD-${Date.now().toString().slice(-6)}`;

    const detailsLines: string[] = [];
    if (isMediumEnabled && isStay) {
      if (checkInDate || checkOutDate) {
        detailsLines.push(`Check-in / Check-out: ${checkInDate || 'Flexible'} to ${checkOutDate || 'Flexible'}`);
      }
      detailsLines.push(`Room Preference: ${roomPreference || L.anyRoom}`);
      detailsLines.push(`Guests: ${adults} Adults${children > 0 ? `, ${children} Children` : ''}`);
      if (isAdvancedEnabled) {
        detailsLines.push(`Meal Plan: ${mealPreference}`);
      }
    } else if (isMediumEnabled && isRestaurant) {
      if (checkInDate) detailsLines.push(`Visit Date: ${checkInDate}`);
      detailsLines.push(`Guests: ${adults}`);
      if (isAdvancedEnabled) detailsLines.push(`Dining Slot: ${mealPreference}`);
    } else if (isMediumEnabled && isTravel) {
      if (travelDate) detailsLines.push(`Travel Date: ${travelDate}`);
      if (pickupLocation.trim() || dropOrRoute.trim()) {
        detailsLines.push(`Route: ${pickupLocation.trim() || 'TBD'} -> ${dropOrRoute.trim() || 'TBD'}`);
      }
      detailsLines.push(`Vehicle Preference: ${vehiclePreference || L.anyVehicle}`);
      detailsLines.push(`Passengers: ${passengers}`);
      if (isAdvancedEnabled) {
        detailsLines.push(`Trip Type & Duration: ${tripType} (${tripDays})`);
      }
    } else if (preferredMonth.trim()) {
      detailsLines.push(`Preferred Month/Dates: ${preferredMonth.trim()}`);
    }

    const record: LeadEnquiry = {
      leadId,
      businessId: business.id,
      businessName: business.name[lang],
      planTierViewed: tier,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      customerEmail: customerEmail.trim(),
      preferredMonth: preferredMonth.trim() || (checkInDate || travelDate || 'Flexible'),
      message: message.trim(),
      enquiryDate: new Date().toISOString().slice(0, 10),
      sourcePage,
      utmSource,
      status: 'new_demo_recorded',
      ...(isMediumEnabled && (isStay || isRestaurant)
        ? {
            stayDetails: {
              checkInDate: checkInDate || undefined,
              checkOutDate: isStay ? checkOutDate || undefined : undefined,
              roomPreference: isStay ? roomPreference || L.anyRoom : undefined,
              adults: String(adults),
              children: isStay ? String(children) : undefined,
              mealPreference: isAdvancedEnabled ? mealPreference : undefined,
            },
          }
        : {}),
      ...(isMediumEnabled && isTravel
        ? {
            travelDetails: {
              pickupLocation: pickupLocation.trim() || undefined,
              dropOrRoute: dropOrRoute.trim() || undefined,
              travelDate: travelDate || undefined,
              tripDays: isAdvancedEnabled ? tripDays : undefined,
              tripType: isAdvancedEnabled ? tripType : undefined,
              vehiclePreference: vehiclePreference || L.anyVehicle,
              passengers: String(passengers),
            },
          }
        : {}),
    };

    try {
      const existing = JSON.parse(localStorage.getItem('bhatkanti_demo_leads') || '[]') as LeadEnquiry[];
      localStorage.setItem('bhatkanti_demo_leads', JSON.stringify([record, ...existing].slice(0, 25)));
    } catch {
      // Ignore storage restrictions
    }

    const summaryText = [...detailsLines, message.trim() ? `Notes: ${message.trim()}` : '']
      .filter(Boolean)
      .join(' | ');

    const builtLinks = buildEnquiryDispatchLinks({
      business,
      lang,
      leadId,
      customerName: record.customerName,
      customerPhone: record.customerPhone,
      customerEmail: record.customerEmail,
      detailsLines,
      message: record.message,
      sourcePage,
    });

    // Launch WhatsApp synchronously inside the submit user gesture so browsers allow it
    try {
      const waAnchor = document.createElement('a');
      waAnchor.href = builtLinks.whatsappUrl;
      waAnchor.target = '_blank';
      waAnchor.rel = 'noopener noreferrer';
      waAnchor.style.display = 'none';
      document.body.appendChild(waAnchor);
      waAnchor.click();
      document.body.removeChild(waAnchor);
    } catch {
      // Fallback WhatsApp button remains available in confirmation view
    }

    // Simultaneously submit directly to business owner's email AND save business entry in Firestore
    const [emailResult] = await Promise.all([
      sendDirectBusinessOwnerEmail({
        business,
        lang,
        leadId,
        customerName: record.customerName,
        customerPhone: record.customerPhone,
        customerEmail: record.customerEmail,
        summaryText,
        plainTextMessage: builtLinks.plainTextMessage,
      }),
      recordBusinessEnquiryInFirestore({
        enquiryId: leadId,
        business,
        lang,
        customerName: record.customerName,
        customerPhone: record.customerPhone,
        customerEmail: record.customerEmail,
        summaryText,
        sourcePage,
      }),
    ]);

    trackLeadEnquiry(business.id, sourcePage, utmSource);
    setDirectEmailSent(emailResult.sent);
    setDispatchLinks(builtLinks);
    setSubmittedLead(record);
    setSubmitting(false);
  };

  if (submittedLead && dispatchLinks) {
    return (
      <div className="bg-paper-50 border border-sahyadri-800/25 rounded-2xl p-6 space-y-5 shadow-sm">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-sahyadri-800 text-white flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-bold text-sahyadri-900">{L.dispatchReadyTitle}</p>
            <p className="text-xs sm:text-sm text-ink-700 leading-relaxed">{L.dispatchReadySubtitle}</p>
          </div>
        </div>

        {/* Direct Submission Status Summary */}
        <div className="rounded-xl bg-white border border-paper-200 p-3.5 space-y-2 text-xs">
          <p className="flex items-center gap-2 font-semibold text-sahyadri-900">
            <Mail className="w-4 h-4 text-terracotta-600 shrink-0" aria-hidden="true" />
            <span>{directEmailSent ? L.emailSentTag : L.emailFallbackTag}</span>
          </p>
          <p className="flex items-center gap-2 font-semibold text-emerald-800">
            <MessageSquare className="w-4 h-4 text-[#25D366] shrink-0" aria-hidden="true" />
            <span>{L.waOpenedTag}</span>
          </p>
        </div>

        {/* Quick Action Buttons (Re-open WhatsApp / Optional Email App / Copy) */}
        <div className="space-y-2.5">
          <a
            href={dispatchLinks.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#25D366] text-white text-sm font-bold hover:brightness-95 transition-all shadow-xs"
          >
            <MessageSquare className="w-4 h-4 shrink-0" />
            <span>{L.sendWhatsAppBtn}</span>
          </a>

          <a
            href={dispatchLinks.mailtoUrl}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-sahyadri-800 text-white text-sm font-bold hover:bg-sahyadri-900 transition-colors shadow-xs"
          >
            <Mail className="w-4 h-4 shrink-0" />
            <span>{L.sendEmailBtn}</span>
          </a>

          <button
            type="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(dispatchLinks.plainTextMessage);
                setCopiedMsg(true);
                setTimeout(() => setCopiedMsg(false), 2200);
              } catch {
                // Ignore clipboard errors
              }
            }}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-paper-200 text-ink-800 text-xs font-semibold hover:border-sahyadri-800 transition-colors cursor-pointer"
          >
            {copiedMsg ? <Check className="w-3.5 h-3.5 text-sahyadri-800" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedMsg ? L.copiedBtn : L.copyMessageBtn}</span>
          </button>
        </div>

        {/* Website Referral Discount Note */}
        <div className="rounded-xl bg-terracotta-50 border border-terracotta-600/25 p-3.5 flex items-start gap-2.5 text-xs text-terracotta-900">
          <Gift className="w-4 h-4 text-terracotta-600 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong className="font-bold">
              {L.referralDiscountPrefix} {dispatchLinks.discountPercent}% OFF
            </strong>{' '}
            — {L.referralDiscountSuffix}
          </p>
        </div>

        <div className="bg-white border border-paper-200 rounded-xl p-4 space-y-3 text-xs">
          <p className="font-semibold text-ink-900 pb-2 border-b border-paper-200 flex items-center justify-between">
            <span>{t.leadRecordTitle}</span>
            <span className="uppercase tracking-wider text-[10px] font-bold text-sahyadri-800">
              {submittedLead.planTierViewed}
            </span>
          </p>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 tabular-nums">
            <div>
              <dt className="text-ink-500">Lead ID</dt>
              <dd className="font-semibold text-ink-900">{submittedLead.leadId}</dd>
            </div>
            <div>
              <dt className="text-ink-500">Business ID</dt>
              <dd className="font-semibold text-ink-900">{submittedLead.businessId}</dd>
            </div>
            <div>
              <dt className="text-ink-500">Enquiry Date</dt>
              <dd className="font-medium text-ink-900">{submittedLead.enquiryDate}</dd>
            </div>
            <div>
              <dt className="text-ink-500">UTM Source</dt>
              <dd className="font-medium text-ink-900">{submittedLead.utmSource}</dd>
            </div>

            {submittedLead.stayDetails && (
              <div className="sm:col-span-2 pt-2 mt-1 border-t border-paper-200 space-y-1.5">
                <p className="font-semibold text-terracotta-700">{L.recordedDetails}</p>
                {submittedLead.stayDetails.roomPreference && (
                  <p className="text-ink-800">
                    <span className="text-ink-500">{L.roomType}: </span>
                    {submittedLead.stayDetails.roomPreference}
                  </p>
                )}
                {(submittedLead.stayDetails.checkInDate || submittedLead.stayDetails.checkOutDate) && (
                  <p className="text-ink-800">
                    <span className="text-ink-500">{isRestaurant ? L.visitDate : `${L.checkIn} → ${L.checkOut}`}: </span>
                    {submittedLead.stayDetails.checkInDate || '—'}
                    {submittedLead.stayDetails.checkOutDate ? ` → ${submittedLead.stayDetails.checkOutDate}` : ''}
                  </p>
                )}
                <p className="text-ink-800">
                  <span className="text-ink-500">{isRestaurant ? L.guests : L.adults}: </span>
                  {submittedLead.stayDetails.adults}
                  {submittedLead.stayDetails.children ? ` + ${submittedLead.stayDetails.children} ${L.children}` : ''} ·{' '}
                  {submittedLead.stayDetails.mealPreference}
                </p>
              </div>
            )}

            {submittedLead.travelDetails && (
              <div className="sm:col-span-2 pt-2 mt-1 border-t border-paper-200 space-y-1.5">
                <p className="font-semibold text-sahyadri-800">{L.recordedDetails}</p>
                <p className="text-ink-800">
                  <span className="text-ink-500">{L.vehiclePref}: </span>
                  {submittedLead.travelDetails.vehiclePreference} ({submittedLead.travelDetails.passengers} {L.passengers})
                </p>
                {(submittedLead.travelDetails.pickupLocation || submittedLead.travelDetails.dropOrRoute) && (
                  <p className="text-ink-800">
                    <span className="text-ink-500">{L.pickupLabel}: </span>
                    {submittedLead.travelDetails.pickupLocation || '—'} → {submittedLead.travelDetails.dropOrRoute || '—'}
                  </p>
                )}
                <p className="text-ink-800">
                  {submittedLead.travelDetails.travelDate || submittedLead.preferredMonth} ·{' '}
                  {submittedLead.travelDetails.tripType} · {submittedLead.travelDetails.tripDays}
                </p>
              </div>
            )}

            <div className="sm:col-span-2 pt-1">
              <dt className="text-ink-500">Source Page</dt>
              <dd className="font-medium text-ink-900 break-all">{submittedLead.sourcePage}</dd>
            </div>
          </dl>
        </div>

        <p className="text-xs text-sahyadri-800 font-medium leading-relaxed">{L.savedNotice}</p>

        <button
          type="button"
          onClick={() => {
            setSubmittedLead(null);
            setDispatchLinks(null);
            setDirectEmailSent(false);
            setCustomerName('');
            setCustomerPhone('');
            setCustomerEmail('');
            setPreferredMonth('');
            setMessage('');
          }}
          className="px-4 py-2.5 text-xs font-semibold text-sahyadri-800 border border-sahyadri-800 rounded-lg hover:bg-sahyadri-800 hover:text-white transition-colors cursor-pointer"
        >
          {t.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <form
      id="business-enquiry-form"
      onSubmit={handleSubmit}
      className={`rounded-2xl border p-6 space-y-5 shadow-sm transition-colors ${
        tier === 'premium'
          ? 'bg-gradient-to-b from-paper-50 to-white border-ochre-400/70'
          : 'bg-paper-50 border-paper-200'
      }`}
    >
      {/* Form Header with Subscription Tier Signal */}
      <div className="space-y-2 pb-4 border-b border-paper-200">
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider ${
              tier === 'premium'
                ? 'text-terracotta-700'
                : tier === 'standard'
                  ? 'text-sahyadri-800'
                  : 'text-ink-600'
            }`}
          >
            {tier === 'premium' ? (
              <Crown className="w-3.5 h-3.5 text-ochre-500" />
            ) : tier === 'standard' ? (
              <Award className="w-3.5 h-3.5 text-sahyadri-800" />
            ) : (
              <Layers className="w-3.5 h-3.5 text-ink-500" />
            )}
            <span>{L.tierTag[tier]}</span>
          </span>
          <span className="text-[11px] font-semibold text-ink-500 tabular-nums">{business.id}</span>
        </div>
        <h3 className="text-xl font-editorial font-bold text-ink-900">{t.enquiryTitle}</h3>
        <p className="text-xs text-ink-600 leading-relaxed">{L.dualDeliveryNote}</p>

        {/* Website Referral Discount Banner inside Form */}
        <div className="rounded-xl bg-terracotta-50/90 border border-terracotta-600/20 px-3.5 py-2.5 flex items-start gap-2 text-xs text-terracotta-900">
          <Gift className="w-4 h-4 text-terracotta-600 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-snug">
            <strong className="font-bold">
              {L.referralDiscountPrefix} {discountPercent}% OFF
            </strong>{' '}
            — {L.referralDiscountSuffix}
          </p>
        </div>
      </div>

      {/* Contact Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <label className="block space-y-1.5">
          <span className="text-xs font-semibold text-ink-700">{t.nameLabel} *</span>
          <input
            type="text"
            required
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-paper-200 rounded-lg focus:border-sahyadri-800 focus:outline-none"
          />
        </label>
        <label className="block space-y-1.5">
          <span className="text-xs font-semibold text-ink-700">{t.phoneLabel} *</span>
          <input
            type="tel"
            required
            value={customerPhone}
            onChange={(e) => setCustomerPhone(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-paper-200 rounded-lg focus:border-sahyadri-800 focus:outline-none"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <label className="block space-y-1.5">
          <span className="text-xs font-semibold text-ink-700">{t.emailLabel}</span>
          <input
            type="email"
            value={customerEmail}
            onChange={(e) => setCustomerEmail(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-paper-200 rounded-lg focus:border-sahyadri-800 focus:outline-none"
          />
        </label>
        {!isMediumEnabled ? (
          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-ink-700">{t.monthLabel}</span>
            <input
              type="text"
              value={preferredMonth}
              onChange={(e) => setPreferredMonth(e.target.value)}
              placeholder="e.g. Nov / Dec"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-paper-200 rounded-lg focus:border-sahyadri-800 focus:outline-none"
            />
          </label>
        ) : isTravel ? (
          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-ink-700 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-sahyadri-800" />
              <span>{L.travelDate}</span>
            </span>
            <input
              type="date"
              value={travelDate}
              onChange={(e) => setTravelDate(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-paper-200 rounded-lg focus:border-sahyadri-800 focus:outline-none"
            />
          </label>
        ) : (
          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-ink-700 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-terracotta-600" />
              <span>{isRestaurant ? L.visitDate : L.checkIn}</span>
            </span>
            <input
              type="date"
              value={checkInDate}
              onChange={(e) => setCheckInDate(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-paper-200 rounded-lg focus:border-sahyadri-800 focus:outline-none"
            />
          </label>
        )}
      </div>

      {/* DETAILED HOTEL / RESORT / HOMESTAY FIELDS (Standard = Medium, Premium = Advanced + Meal Plan) */}
      {isMediumEnabled && isStay && (
        <div className="pt-3 border-t border-paper-200 space-y-3.5">
          <p className="text-xs font-bold uppercase tracking-wider text-terracotta-700 flex items-center gap-1.5">
            <BedDouble className="w-3.5 h-3.5" />
            <span>{L.stayDetailsTitle}</span>
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-ink-700">{L.checkOut}</span>
              <input
                type="date"
                value={checkOutDate}
                onChange={(e) => setCheckOutDate(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-paper-200 rounded-lg focus:border-sahyadri-800 focus:outline-none"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-ink-700">{L.roomType}</span>
              <select
                value={roomPreference}
                onChange={(e) => setRoomPreference(e.target.value)}
                className="w-full px-3 py-2.5 text-sm bg-white border border-paper-200 rounded-lg focus:border-sahyadri-800 focus:outline-none"
              >
                <option value="">{L.anyRoom}</option>
                {(business.roomTypes || []).map((room) => (
                  <option key={room.id} value={room.name[lang]}>
                    {room.name[lang]} ({room.maxGuests[lang]})
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className={`grid gap-3 ${isAdvancedEnabled ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-2'}`}>
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-ink-700">{L.adults}</span>
              <input
                type="number"
                min={1}
                max={20}
                value={adults}
                onChange={(e) => setAdults(Math.max(1, Number(e.target.value) || 1))}
                className="w-full px-3 py-2.5 text-sm bg-white border border-paper-200 rounded-lg focus:border-sahyadri-800 focus:outline-none tabular-nums"
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-ink-700">{L.children}</span>
              <input
                type="number"
                min={0}
                max={15}
                value={children}
                onChange={(e) => setChildren(Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-3 py-2.5 text-sm bg-white border border-paper-200 rounded-lg focus:border-sahyadri-800 focus:outline-none tabular-nums"
              />
            </label>
            {isAdvancedEnabled && (
              <label className="block space-y-1.5 col-span-2 sm:col-span-1">
                <span className="text-xs font-semibold text-ink-700">{L.mealPlan}</span>
                <select
                  value={mealPreference}
                  onChange={(e) => setMealPreference(e.target.value)}
                  className="w-full px-2.5 py-2.5 text-xs sm:text-sm bg-white border border-paper-200 rounded-lg focus:border-sahyadri-800 focus:outline-none"
                >
                  {L.mealOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>
            )}
          </div>
        </div>
      )}

      {/* DETAILED RESTAURANT FIELDS (Standard = Guests, Premium = Guests + Dining Slot) */}
      {isMediumEnabled && isRestaurant && (
        <div className="pt-3 border-t border-paper-200 space-y-3.5">
          <p className="text-xs font-bold uppercase tracking-wider text-terracotta-700 flex items-center gap-1.5">
            <Utensils className="w-3.5 h-3.5" />
            <span>{L.restaurantDetailsTitle}</span>
          </p>
          <div className={`grid gap-3.5 ${isAdvancedEnabled ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'}`}>
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-ink-700">{L.guests}</span>
              <input
                type="number"
                min={1}
                max={60}
                value={adults}
                onChange={(e) => setAdults(Math.max(1, Number(e.target.value) || 1))}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-paper-200 rounded-lg focus:border-sahyadri-800 focus:outline-none tabular-nums"
              />
            </label>
            {isAdvancedEnabled && (
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-ink-700">{L.diningSlotLabel}</span>
                <select
                  value={mealPreference}
                  onChange={(e) => setMealPreference(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-white border border-paper-200 rounded-lg focus:border-sahyadri-800 focus:outline-none"
                >
                  {L.diningSlots.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </label>
            )}
          </div>
        </div>
      )}

      {/* DETAILED TOURS & TRAVELS / TAXI FIELDS (Standard = Medium, Premium = Advanced + Trip Type & Days) */}
      {isMediumEnabled && isTravel && (
        <div className="pt-3 border-t border-paper-200 space-y-3.5">
          <p className="text-xs font-bold uppercase tracking-wider text-sahyadri-800 flex items-center gap-1.5">
            <Car className="w-3.5 h-3.5" />
            <span>{L.travelDetailsTitle}</span>
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-ink-700">{L.pickupLabel}</span>
              <input
                type="text"
                value={pickupLocation}
                onChange={(e) => setPickupLocation(e.target.value)}
                placeholder={L.pickupPlaceholder}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-paper-200 rounded-lg focus:border-sahyadri-800 focus:outline-none"
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-ink-700">{L.dropLabel}</span>
              <input
                type="text"
                value={dropOrRoute}
                onChange={(e) => setDropOrRoute(e.target.value)}
                placeholder={L.dropPlaceholder}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-paper-200 rounded-lg focus:border-sahyadri-800 focus:outline-none"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-ink-700">{L.vehiclePref}</span>
              <select
                value={vehiclePreference}
                onChange={(e) => setVehiclePreference(e.target.value)}
                className="w-full px-3 py-2.5 text-sm bg-white border border-paper-200 rounded-lg focus:border-sahyadri-800 focus:outline-none"
              >
                <option value="">{L.anyVehicle}</option>
                {(business.availableVehicles || []).map((v) => (
                  <option key={v.id} value={v.name[lang]}>
                    {v.name[lang]} · {v.seating[lang]}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-ink-700">{L.passengers}</span>
              <input
                type="number"
                min={1}
                max={45}
                value={passengers}
                onChange={(e) => setPassengers(Math.max(1, Number(e.target.value) || 1))}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-paper-200 rounded-lg focus:border-sahyadri-800 focus:outline-none tabular-nums"
              />
            </label>
          </div>

          {isAdvancedEnabled && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-ink-700">{L.tripType}</span>
                <select
                  value={tripType}
                  onChange={(e) => setTripType(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-white border border-paper-200 rounded-lg focus:border-sahyadri-800 focus:outline-none"
                >
                  {L.tripTypeOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-ink-700">{L.tripDays}</span>
                <select
                  value={tripDays}
                  onChange={(e) => setTripDays(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-white border border-paper-200 rounded-lg focus:border-sahyadri-800 focus:outline-none"
                >
                  {L.tripDaysOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          )}
        </div>
      )}

      {/* Notes / Special Requests */}
      <label className="block space-y-1.5">
        <span className="text-xs font-semibold text-ink-700">{t.messageLabel}</span>
        <textarea
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full px-3.5 py-2.5 text-sm bg-white border border-paper-200 rounded-lg focus:border-sahyadri-800 focus:outline-none"
        />
      </label>

      <button
        type="submit"
        disabled={submitting}
        className={`w-full py-3.5 px-5 text-white text-sm font-bold rounded-xl transition-all cursor-pointer shadow-sm inline-flex items-center justify-center gap-2 disabled:opacity-70 ${
          tier === 'premium'
            ? 'bg-terracotta-600 hover:bg-terracotta-700'
            : 'bg-sahyadri-800 hover:bg-sahyadri-900'
        }`}
      >
        <Mail className="w-4 h-4 shrink-0" />
        <MessageSquare className="w-4 h-4 shrink-0" />
        <span>{submitting ? L.submittingBtn : L.submitDualBtn}</span>
      </button>
    </form>
  );
}
