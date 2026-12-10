import { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MessageSquare,
} from 'lucide-react';
import { isAdventureBusiness, isDiningBusiness, isStayBusiness, isTravelBusiness } from '../data/businesses';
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
  preselectedActivity?: string;
}

const LABELS = {
  mr: {
    checkIn: 'चेक-इन',
    checkOut: 'चेक-आउट',
    visitDate: 'भेटीची तारीख',
    roomType: 'पसंतीची खोली',
    anyRoom: 'कोणतीही उपलब्ध खोली',
    adults: 'प्रौढ',
    children: 'मुले',
    guests: 'एकूण व्यक्ती',
    mealPlan: 'भोजन पर्याय',
    mealOptions: ['फक्त खोली (Room Only)', 'नाश्त्यासह (Breakfast)', 'संपूर्ण शाकाहारी भोजन', 'थेट चर्चा'],
    diningSlots: ['सकाळचा नाश्ता', 'दुपारचे जेवण (थाली)', 'रात्रीचे जेवण', 'ग्रुप / कुटुंब बुकिंग'],
    diningSlotLabel: 'वेळ व पसंती',
    pickupLabel: 'पिकअप ठिकाण',
    pickupPlaceholder: 'उदा. नाशिक / पुणे / मुंबई',
    dropLabel: 'जाण्याचे ठिकाण',
    dropPlaceholder: 'उदा. त्र्यंबकेश्वर / शिर्डी',
    travelDate: 'प्रवास तारीख',
    tripDays: 'कालावधी',
    tripDaysOptions: ['१ दिवस', '२ दिवस', '३ दिवस', '४+ दिवस'],
    tripType: 'प्रवास प्रकार',
    tripTypeOptions: ['राउंड-ट्रिप', 'वन-वे ड्रॉप', 'स्थानिक दर्शन', 'बहु-दिवसीय सहल'],
    vehiclePref: 'पसंतीचे वाहन',
    anyVehicle: 'कोणतेही योग्य वाहन',
    passengers: 'प्रवासी',
    activityDate: 'पसंतीची तारीख',
    activityPref: 'पसंतीचा अनुभव / अ‍ॅक्टिव्हिटी',
    anyActivity: 'कोणतीही उपलब्ध अ‍ॅक्टिव्हिटी',
    participants: 'एकूण सहभागी',
    submitBtn: 'चौकशी पाठवा (ईमेल + व्हॉट्सॲप)',
    submittingBtn: 'पाठवत आहे...',
    dispatchReadyTitle: 'चौकशी यशस्वीरित्या पाठवली!',
    dispatchReadySubtitle: 'तुमची चौकशी व्यवसायाच्या ईमेलवर पाठवली असून व्हॉट्सॲपवर उघडली आहे.',
    emailSentTag: 'ईमेलवर थेट पाठवले',
    emailFallbackTag: 'खालील बटणावरून ईमेल पाठवता येईल',
    waOpenedTag: 'व्हॉट्सॲप संदेश तयार आहे',
    sendWhatsAppBtn: 'व्हॉट्सॲप उघडा',
    sendEmailBtn: 'ईमेलने पाठवा',
    copyMessageBtn: 'संदेश कॉपी करा',
    copiedBtn: 'कॉपी झाले',
    refLabel: 'संदर्भ क्रमांक',
  },
  hi: {
    checkIn: 'चेक-इन',
    checkOut: 'चेक-आउट',
    visitDate: 'आगमन तिथि',
    roomType: 'पसंदीदा कमरा',
    anyRoom: 'कोई भी उपलब्ध कमरा',
    adults: 'वयस्क',
    children: 'बच्चे',
    guests: 'कुल मेहमान',
    mealPlan: 'भोजन विकल्प',
    mealOptions: ['केवल कमरा (Room Only)', 'नाश्ते सहित (Breakfast)', 'पूर्ण भोजन', 'सीधी चर्चा'],
    diningSlots: ['सुबह का नाश्ता', 'दोपहर का भोजन (थाली)', 'रात का भोजन', 'ग्रुप / फैमिली टेबल'],
    diningSlotLabel: 'समय व पसंद',
    pickupLabel: 'पिकअप स्थान',
    pickupPlaceholder: 'उदा. नाशिक / पुणे / मुंबई',
    dropLabel: 'गंतव्य / मार्ग',
    dropPlaceholder: 'उदा. त्र्यंबकेश्वर / शिर्डी',
    travelDate: 'यात्रा तिथि',
    tripDays: 'अवधि',
    tripDaysOptions: ['1 दिन', '2 दिन', '3 दिन', '4+ दिन'],
    tripType: 'यात्रा प्रकार',
    tripTypeOptions: ['राउंड-ट्रिप', 'वन-वे ड्रॉप', 'लोकल दर्शन', 'मल्टी-डे टूर'],
    vehiclePref: 'पसंदीदा वाहन',
    anyVehicle: 'कोई भी उपयुक्त वाहन',
    passengers: 'यात्री',
    activityDate: 'पसंदीदा तिथि',
    activityPref: 'पसंदीदा गतिविधि / अनुभव',
    anyActivity: 'कोई भी उपलब्ध गतिविधि',
    participants: 'कुल प्रतिभागी',
    submitBtn: 'पूछताछ भेजें (ईमेल + व्हाट्सऐप)',
    submittingBtn: 'भेजा जा रहा है...',
    dispatchReadyTitle: 'पूछताछ सफलतापूर्वक भेज दी गई!',
    dispatchReadySubtitle: 'आपकी पूछताछ व्यवसाय के ईमेल पर भेज दी गई है और व्हाट्सऐप के लिए तैयार है।',
    emailSentTag: 'व्यवसाय ईमेल पर सीधे भेजा गया',
    emailFallbackTag: 'आप नीचे से ईमेल ऐप द्वारा भी भेज सकते हैं',
    waOpenedTag: 'व्हाट्सऐप संदेश तैयार है',
    sendWhatsAppBtn: 'व्हाट्सऐप खोलें',
    sendEmailBtn: 'ईमेल ऐप से भेजें',
    copyMessageBtn: 'संदेश कॉपी करें',
    copiedBtn: 'कॉपी हो गया',
    refLabel: 'संदर्भ संख्या',
  },
  en: {
    checkIn: 'Check-in',
    checkOut: 'Check-out',
    visitDate: 'Visit Date',
    roomType: 'Preferred Room',
    anyRoom: 'Any Available Room',
    adults: 'Adults',
    children: 'Children',
    guests: 'Guests',
    mealPlan: 'Meal Plan',
    mealOptions: ['Room Only', 'With Breakfast', 'All Meals', 'Discuss Directly'],
    diningSlots: ['Breakfast', 'Lunch (Thali)', 'Dinner', 'Family / Group Table'],
    diningSlotLabel: 'Dining Slot',
    pickupLabel: 'Pickup City',
    pickupPlaceholder: 'e.g. Nashik / Pune / Mumbai',
    dropLabel: 'Drop / Route',
    dropPlaceholder: 'e.g. Trimbakeshwar / Shirdi',
    travelDate: 'Travel Date',
    tripDays: 'Duration',
    tripDaysOptions: ['1 Day', '2 Days', '3 Days', '4+ Days'],
    tripType: 'Trip Type',
    tripTypeOptions: ['Round-Trip', 'One-Way Drop', 'Local Sightseeing', 'Multi-Day Tour'],
    vehiclePref: 'Preferred Vehicle',
    anyVehicle: 'Any Suitable Vehicle',
    passengers: 'Passengers',
    activityDate: 'Preferred Date',
    activityPref: 'Preferred Activity',
    anyActivity: 'Any Available Activity',
    participants: 'Participants',
    submitBtn: 'Send Enquiry',
    submittingBtn: 'Sending...',
    dispatchReadyTitle: 'Enquiry Sent',
    dispatchReadySubtitle: 'Your enquiry has been sent to the business email and prepared for WhatsApp.',
    emailSentTag: 'Sent directly to business email',
    emailFallbackTag: 'You can also send via your email app below',
    waOpenedTag: 'WhatsApp message ready',
    sendWhatsAppBtn: 'Open WhatsApp',
    sendEmailBtn: 'Open Email App',
    copyMessageBtn: 'Copy Enquiry',
    copiedBtn: 'Copied',
    refLabel: 'Reference',
  },
};

const INPUT_CLASS =
  'w-full px-3 py-2.5 sm:py-2 text-base sm:text-sm bg-white border border-paper-200 rounded-lg text-ink-900 placeholder:text-ink-500/70 focus:border-sahyadri-800 focus:outline-none transition-colors';

export function LeadEnquiryForm({
  lang,
  business,
  sourcePage,
  preselectedRoom,
  preselectedVehicle,
  preselectedActivity,
}: LeadEnquiryFormProps) {
  const t = UI[lang].directory;
  const L = LABELS[lang];
  const tier: SubscriptionTier = business.planTier;
  const isMediumEnabled = tier === 'standard' || tier === 'premium';
  const isAdvancedEnabled = tier === 'premium';
  const isDining = isDiningBusiness(business);
  const isAdventure = isAdventureBusiness(business);
  const isStay = isStayBusiness(business);
  const isTravel = isTravelBusiness(business);

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [preferredMonth, setPreferredMonth] = useState('');
  const [message, setMessage] = useState('');

  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [roomPreference, setRoomPreference] = useState(preselectedRoom || '');
  const [adults, setAdults] = useState(isDining ? 4 : 2);
  const [children, setChildren] = useState(0);
  const [mealPreference, setMealPreference] = useState(isDining ? L.diningSlots[1] : L.mealOptions[1]);

  const [pickupLocation, setPickupLocation] = useState('');
  const [dropOrRoute, setDropOrRoute] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [tripDays, setTripDays] = useState(L.tripDaysOptions[0]);
  const [tripType, setTripType] = useState(L.tripTypeOptions[0]);
  const [vehiclePreference, setVehiclePreference] = useState(preselectedVehicle || '');
  const [passengers, setPassengers] = useState(4);

  const [activityPreference, setActivityPreference] = useState(preselectedActivity || '');
  const [adventureDate, setAdventureDate] = useState('');
  const [participants, setParticipants] = useState(4);

  const [submittedLead, setSubmittedLead] = useState<LeadEnquiry | null>(null);
  const [dispatchLinks, setDispatchLinks] = useState<DispatchLinksResult | null>(null);
  const [directEmailSent, setDirectEmailSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);

  useEffect(() => {
    if (preselectedRoom) setRoomPreference(preselectedRoom);
  }, [preselectedRoom]);

  useEffect(() => {
    if (preselectedVehicle) setVehiclePreference(preselectedVehicle);
  }, [preselectedVehicle]);

  useEffect(() => {
    if (preselectedActivity) setActivityPreference(preselectedActivity);
  }, [preselectedActivity]);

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
    } else if (isMediumEnabled && isDining) {
      if (checkInDate) detailsLines.push(`Visit Date: ${checkInDate}`);
      detailsLines.push(`Guests: ${adults}`);
      if (isAdvancedEnabled) detailsLines.push(`Dining Slot: ${mealPreference}`);
    } else if (isMediumEnabled && isAdventure) {
      if (adventureDate) detailsLines.push(`Preferred Date: ${adventureDate}`);
      if (activityPreference) detailsLines.push(`Preferred Activity: ${activityPreference}`);
      detailsLines.push(`Participants: ${participants}`);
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
      preferredMonth: preferredMonth.trim() || (checkInDate || travelDate || adventureDate || 'Flexible'),
      message: message.trim(),
      enquiryDate: new Date().toISOString().slice(0, 10),
      sourcePage,
      utmSource,
      status: 'new_demo_recorded',
      ...(isMediumEnabled && (isStay || isDining)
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
      ...(isMediumEnabled && isAdventure
        ? {
            adventureDetails: {
              activityPreference: activityPreference || L.anyActivity,
              preferredDate: adventureDate || undefined,
              participants: String(participants),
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
      <div
        id="business-enquiry-form"
        className="bg-paper-50 border border-paper-200 rounded-2xl p-5 space-y-4"
      >
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-full bg-sahyadri-800 text-white flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div className="space-y-0.5">
            <h3 className="text-base font-editorial font-bold text-ink-900">{L.dispatchReadyTitle}</h3>
            <p className="text-xs text-ink-600 leading-relaxed">{L.dispatchReadySubtitle}</p>
          </div>
        </div>

        <div className="text-xs text-ink-700 space-y-1.5 pt-3 border-t border-paper-200">
          <p className="flex items-center gap-2">
            <Mail className="w-3.5 h-3.5 text-sahyadri-800 shrink-0" aria-hidden="true" />
            <span>{directEmailSent ? L.emailSentTag : L.emailFallbackTag}</span>
          </p>
          <p className="flex items-center gap-2">
            <MessageSquare className="w-3.5 h-3.5 text-[#25D366] shrink-0" aria-hidden="true" />
            <span>{L.waOpenedTag}</span>
          </p>
          <p className="text-ink-500 tabular-nums pt-1">
            {L.refLabel}: <span className="font-semibold text-ink-900">{submittedLead.leadId}</span>
          </p>
        </div>

        <div className="space-y-2">
          <a
            href={dispatchLinks.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#25D366] text-white text-sm font-semibold hover:brightness-95 transition-all"
          >
            <MessageSquare className="w-4 h-4 shrink-0" />
            <span>{L.sendWhatsAppBtn}</span>
          </a>

          <div className="grid grid-cols-2 gap-2">
            <a
              href={dispatchLinks.mailtoUrl}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-paper-200 text-ink-800 text-xs font-semibold hover:border-sahyadri-800 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" />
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
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-paper-200 text-ink-800 text-xs font-semibold hover:border-sahyadri-800 transition-colors cursor-pointer"
            >
              {copiedMsg ? <Check className="w-3.5 h-3.5 text-sahyadri-800" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedMsg ? L.copiedBtn : L.copyMessageBtn}</span>
            </button>
          </div>
        </div>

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
          className="text-xs font-semibold text-sahyadri-800 hover:underline cursor-pointer"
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
      className="rounded-2xl bg-paper-50/80 border border-paper-200 p-5 space-y-4"
    >
      <div>
        <h3 className="text-xl font-editorial font-bold text-ink-900">{t.enquiryTitle}</h3>
      </div>

      {/* Contact Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3">
        <label className="block space-y-1">
          <span className="text-xs font-medium text-ink-700">{t.nameLabel} *</span>
          <input
            type="text"
            required
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            className={INPUT_CLASS}
          />
        </label>
        <label className="block space-y-1">
          <span className="text-xs font-medium text-ink-700">{t.phoneLabel} *</span>
          <input
            type="tel"
            required
            value={customerPhone}
            onChange={(e) => setCustomerPhone(e.target.value)}
            className={INPUT_CLASS}
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3">
        <label className="block space-y-1">
          <span className="text-xs font-medium text-ink-700">{t.emailLabel}</span>
          <input
            type="email"
            value={customerEmail}
            onChange={(e) => setCustomerEmail(e.target.value)}
            className={INPUT_CLASS}
          />
        </label>
        {!isMediumEnabled ? (
          <label className="block space-y-1">
            <span className="text-xs font-medium text-ink-700">{t.monthLabel}</span>
            <input
              type="text"
              value={preferredMonth}
              onChange={(e) => setPreferredMonth(e.target.value)}
              placeholder="e.g. Nov / Dec"
              className={INPUT_CLASS}
            />
          </label>
        ) : isTravel ? (
          <label className="block space-y-1">
            <span className="text-xs font-medium text-ink-700">{L.travelDate}</span>
            <input
              type="date"
              value={travelDate}
              onChange={(e) => setTravelDate(e.target.value)}
              className={INPUT_CLASS}
            />
          </label>
        ) : isAdventure ? (
          <label className="block space-y-1">
            <span className="text-xs font-medium text-ink-700">{L.activityDate}</span>
            <input
              type="date"
              value={adventureDate}
              onChange={(e) => setAdventureDate(e.target.value)}
              className={INPUT_CLASS}
            />
          </label>
        ) : (
          <label className="block space-y-1">
            <span className="text-xs font-medium text-ink-700">
              {isDining ? L.visitDate : L.checkIn}
            </span>
            <input
              type="date"
              value={checkInDate}
              onChange={(e) => setCheckInDate(e.target.value)}
              className={INPUT_CLASS}
            />
          </label>
        )}
      </div>

      {/* Stay Fields */}
      {isMediumEnabled && isStay && (
        <div className="pt-3 border-t border-paper-200 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3">
            <label className="block space-y-1">
              <span className="text-xs font-medium text-ink-700">{L.checkOut}</span>
              <input
                type="date"
                value={checkOutDate}
                onChange={(e) => setCheckOutDate(e.target.value)}
                className={INPUT_CLASS}
              />
            </label>

            {business.roomTypes && business.roomTypes.length > 0 && (
              <label className="block space-y-1">
                <span className="text-xs font-medium text-ink-700">{L.roomType}</span>
                <select
                  value={roomPreference}
                  onChange={(e) => setRoomPreference(e.target.value)}
                  className={INPUT_CLASS}
                >
                  <option value="">{L.anyRoom}</option>
                  {business.roomTypes.map((room) => (
                    <option key={room.id} value={room.name[lang]}>
                      {room.name[lang]}
                    </option>
                  ))}
                </select>
              </label>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <label className="block space-y-1">
              <span className="text-xs font-medium text-ink-700">{L.adults}</span>
              <input
                type="number"
                min={1}
                max={20}
                value={adults}
                onChange={(e) => setAdults(Math.max(1, Number(e.target.value) || 1))}
                className={`${INPUT_CLASS} tabular-nums`}
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-medium text-ink-700">{L.children}</span>
              <input
                type="number"
                min={0}
                max={15}
                value={children}
                onChange={(e) => setChildren(Math.max(0, Number(e.target.value) || 0))}
                className={`${INPUT_CLASS} tabular-nums`}
              />
            </label>
          </div>

          {isAdvancedEnabled && (
            <label className="block space-y-1">
              <span className="text-xs font-medium text-ink-700">{L.mealPlan}</span>
              <select
                value={mealPreference}
                onChange={(e) => setMealPreference(e.target.value)}
                className={INPUT_CLASS}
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
      )}

      {/* Restaurants & Cafes Fields */}
      {isMediumEnabled && isDining && (
        <div className="pt-3 border-t border-paper-200 grid grid-cols-2 gap-3">
          <label className="block space-y-1">
            <span className="text-xs font-medium text-ink-700">{L.guests}</span>
            <input
              type="number"
              min={1}
              max={60}
              value={adults}
              onChange={(e) => setAdults(Math.max(1, Number(e.target.value) || 1))}
              className={`${INPUT_CLASS} tabular-nums`}
            />
          </label>
          {isAdvancedEnabled && (
            <label className="block space-y-1">
              <span className="text-xs font-medium text-ink-700">{L.diningSlotLabel}</span>
              <select
                value={mealPreference}
                onChange={(e) => setMealPreference(e.target.value)}
                className={INPUT_CLASS}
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
      )}

      {/* Adventure & Experiences Fields */}
      {isMediumEnabled && isAdventure && (
        <div className="pt-3 border-t border-paper-200 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3">
            <label className="block space-y-1">
              <span className="text-xs font-medium text-ink-700">{L.participants}</span>
              <input
                type="number"
                min={1}
                max={60}
                value={participants}
                onChange={(e) => setParticipants(Math.max(1, Number(e.target.value) || 1))}
                className={`${INPUT_CLASS} tabular-nums`}
              />
            </label>

            {business.activityTypes && business.activityTypes.length > 0 && (
              <label className="block space-y-1">
                <span className="text-xs font-medium text-ink-700">{L.activityPref}</span>
                <select
                  value={activityPreference}
                  onChange={(e) => setActivityPreference(e.target.value)}
                  className={INPUT_CLASS}
                >
                  <option value="">{L.anyActivity}</option>
                  {business.activityTypes.map((act, idx) => (
                    <option key={idx} value={act[lang]}>
                      {act[lang]}
                    </option>
                  ))}
                </select>
              </label>
            )}
          </div>
        </div>
      )}

      {/* Travel / Tour Fields */}
      {isMediumEnabled && isTravel && (
        <div className="pt-3 border-t border-paper-200 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3">
            <label className="block space-y-1">
              <span className="text-xs font-medium text-ink-700">{L.pickupLabel}</span>
              <input
                type="text"
                value={pickupLocation}
                onChange={(e) => setPickupLocation(e.target.value)}
                placeholder={L.pickupPlaceholder}
                className={INPUT_CLASS}
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-medium text-ink-700">{L.dropLabel}</span>
              <input
                type="text"
                value={dropOrRoute}
                onChange={(e) => setDropOrRoute(e.target.value)}
                placeholder={L.dropPlaceholder}
                className={INPUT_CLASS}
              />
            </label>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {business.availableVehicles && business.availableVehicles.length > 0 && (
              <label className="block space-y-1">
                <span className="text-xs font-medium text-ink-700">{L.vehiclePref}</span>
                <select
                  value={vehiclePreference}
                  onChange={(e) => setVehiclePreference(e.target.value)}
                  className={INPUT_CLASS}
                >
                  <option value="">{L.anyVehicle}</option>
                  {business.availableVehicles.map((v) => (
                    <option key={v.id} value={v.name[lang]}>
                      {v.name[lang]}
                    </option>
                  ))}
                </select>
              </label>
            )}

            <label className="block space-y-1">
              <span className="text-xs font-medium text-ink-700">{L.passengers}</span>
              <input
                type="number"
                min={1}
                max={45}
                value={passengers}
                onChange={(e) => setPassengers(Math.max(1, Number(e.target.value) || 1))}
                className={`${INPUT_CLASS} tabular-nums`}
              />
            </label>
          </div>

          {isAdvancedEnabled && (
            <div className="grid grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="text-xs font-medium text-ink-700">{L.tripType}</span>
                <select
                  value={tripType}
                  onChange={(e) => setTripType(e.target.value)}
                  className={INPUT_CLASS}
                >
                  {L.tripTypeOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-medium text-ink-700">{L.tripDays}</span>
                <select
                  value={tripDays}
                  onChange={(e) => setTripDays(e.target.value)}
                  className={INPUT_CLASS}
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

      {/* Notes */}
      <label className="block space-y-1">
        <span className="text-xs font-medium text-ink-700">{t.messageLabel}</span>
        <textarea
          rows={2}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={INPUT_CLASS}
        />
      </label>

      <button
        type="submit"
        disabled={submitting}
        className="w-full py-3 px-4 bg-sahyadri-800 hover:bg-sahyadri-900 text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer inline-flex items-center justify-center gap-2 disabled:opacity-70"
      >
        <span>{submitting ? L.submittingBtn : L.submitBtn}</span>
      </button>
    </form>
  );
}
