import { getBusinessDiscountPercent, getDiscountScopeLabel } from '../data/businesses';
import type { BusinessListing, Language } from '../types/content';

export interface BusinessSharePayload {
  ogTitle: string;
  ogDescription: string;
  bookNowLabel: string;
  discountBadge: string;
  discountPercent: number;
  buildShareMessage: (url: string) => string;
}

/**
 * Concise Open Graph description suffix appended to website / destination / blog pages
 * so shared link previews clearly communicate what Bhatkanti Express does + the Free Pilot offer.
 */
export function buildWebsiteOgDescription(lang: Language, pageSummary?: string): string {
  const cleanSummary = (pageSummary || '').replace(/\s+/g, ' ').trim();
  const shortSummary =
    cleanSummary.length > 105 ? `${cleanSummary.slice(0, 102).trimEnd()}...` : cleanSummary;

  if (lang === 'mr') {
    const core =
      'भटकंती एक्सप्रेस: महाराष्ट्र पर्यटन, हॉटेल्स व ट्रॅव्हल्स (०% कमिशन). व्यवसाय नोंदणी: पहिल्या २० व्यवसायांसाठी ३ महिने मोफत!';
    return shortSummary ? `${shortSummary} | ${core}` : core;
  }
  if (lang === 'hi') {
    const core =
      'भटकंती एक्सप्रेस: महाराष्ट्र पर्यटन, होटल व ट्रैवल्स (०% कमीशन). व्यवसाय पंजीकरण: पहले २० व्यवसायों के लिए ३ महीने मुफ्त!';
    return shortSummary ? `${shortSummary} | ${core}` : core;
  }
  const core =
    'Bhatkanti Express: Maharashtra travel guides, hotels & travels (0% commission). List your business — First 20 Businesses FREE for 3 Months!';
  return shortSummary ? `${shortSummary} | ${core}` : core;
}

/**
 * Clean, minimal WhatsApp / social share message for general website pages
 * (website info + simple business registration offer + clean link, zero extra fluff).
 */
export function buildWebsiteShareMessage(
  title: string,
  lang: Language,
  pageUrl: string,
  registerUrl: string,
): string {
  const isRegisterPage = pageUrl.includes('/list-your-business');

  if (lang === 'mr') {
    return [
      `*${title}*`,
      'भटकंती एक्सप्रेस — महाराष्ट्रातील पर्यटन स्थळे, हॉटेल्स व ट्रॅव्हल्स (०% कमिशन).',
      '🎁 व्यवसाय नोंदणी (३ सोप्या पायऱ्या): पहिल्या २० व्यवसायांसाठी ३ महिने मोफत!',
      ...(isRegisterPage ? [] : [`📝 नोंदणी करा: ${registerUrl}`]),
      `🔗 ${pageUrl}`,
    ].join('\n');
  }

  if (lang === 'hi') {
    return [
      `*${title}*`,
      'भटकंती एक्सप्रेस — महाराष्ट्र पर्यटन गाइड, होटल व ट्रैवल्स (०% कमीशन).',
      '🎁 व्यवसाय पंजीकरण (3 आसान चरण): पहले 20 व्यवसायों के लिए 3 महीने मुफ्त!',
      ...(isRegisterPage ? [] : [`📝 पंजीकरण करें: ${registerUrl}`]),
      `🔗 ${pageUrl}`,
    ].join('\n');
  }

  return [
    `*${title}*`,
    'Bhatkanti Express — Maharashtra travel guides, hotels & travels (0% commission).',
    '🎁 List Your Business (3 simple steps): First 20 Businesses FREE for 3 Months!',
    ...(isRegisterPage ? [] : [`📝 Register: ${registerUrl}`]),
    `🔗 ${pageUrl}`,
  ].join('\n');
}

function getBusinessServiceLine(business: BusinessListing, lang: Language): string {
  const items: string[] = [];

  if (business.services && business.services.length > 0) {
    for (const svc of business.services.slice(0, 3)) {
      const txt = svc[lang]?.trim();
      if (txt) items.push(txt);
    }
  } else if (business.activityTypes && business.activityTypes.length > 0) {
    for (const act of business.activityTypes.slice(0, 3)) {
      const txt = act[lang]?.trim();
      if (txt) items.push(txt);
    }
  } else if (business.diningSpecialties && business.diningSpecialties.length > 0) {
    for (const dish of business.diningSpecialties.slice(0, 3)) {
      const txt = dish[lang]?.trim();
      if (txt) items.push(txt);
    }
  } else if (business.cuisineTypes && business.cuisineTypes.length > 0) {
    for (const cuisine of business.cuisineTypes.slice(0, 3)) {
      const txt = cuisine[lang]?.trim();
      if (txt) items.push(txt);
    }
  } else if (business.roomTypes && business.roomTypes.length > 0) {
    for (const r of business.roomTypes.slice(0, 2)) {
      const txt = r.name[lang]?.trim();
      if (txt) items.push(txt);
    }
  } else if (business.availableVehicles && business.availableVehicles.length > 0) {
    for (const v of business.availableVehicles.slice(0, 3)) {
      const txt = v.category[lang]?.trim();
      if (txt) items.push(txt);
    }
  }

  if (items.length > 0) {
    return items.join(' · ');
  }
  return business.shortSummary[lang];
}

export function buildBusinessSharePayload(
  business: BusinessListing,
  lang: Language,
): BusinessSharePayload {
  const discountPercent = getBusinessDiscountPercent(business);
  const scope = getDiscountScopeLabel(business, lang);
  const name = business.name[lang];
  const location = business.location[lang];
  const serviceLine = getBusinessServiceLine(business, lang);
  const customOffer = business.specialOffer?.[lang]?.trim() || '';

  if (lang === 'mr') {
    const bookNowLabel = 'थेट चौकशी / बुक करा';
    const discountBadge = customOffer
      ? customOffer
      : discountPercent > 0
        ? `भटकंती एक्सप्रेसवर ${discountPercent}% सूट* (${scope})`
        : '';
    const titleSuffix = customOffer
      ? `${customOffer} | भटकंती एक्सप्रेस`
      : discountPercent > 0
        ? `${discountPercent}% सूट* | भटकंती एक्सप्रेस`
        : 'भटकंती एक्सप्रेस';

    return {
      ogTitle: `${name} – ${location} | ${titleSuffix}`,
      ogDescription: discountBadge
        ? `${serviceLine} | 🎁 ${discountBadge}`
        : `${serviceLine} | ${bookNowLabel}`,
      bookNowLabel,
      discountBadge: discountBadge || 'थेट चौकशी · ०% कमिशन',
      discountPercent,
      buildShareMessage: (url: string) =>
        [
          `*${name}*`,
          `📍 ${location}`,
          `✅ ${serviceLine}`,
          ...(discountBadge ? [`🎁 ${discountBadge}`] : []),
          `🔗 ${url}`,
        ].join('\n'),
    };
  }

  if (lang === 'hi') {
    const bookNowLabel = 'सीधी पूछताछ / बुक करें';
    const discountBadge = customOffer
      ? customOffer
      : discountPercent > 0
        ? `भटकंती एक्सप्रेस पर ${discountPercent}% छूट* (${scope})`
        : '';
    const titleSuffix = customOffer
      ? `${customOffer} | भटकंती एक्सप्रेस`
      : discountPercent > 0
        ? `${discountPercent}% छूट* | भटकंती एक्सप्रेस`
        : 'भटकंती एक्सप्रेस';

    return {
      ogTitle: `${name} – ${location} | ${titleSuffix}`,
      ogDescription: discountBadge
        ? `${serviceLine} | 🎁 ${discountBadge}`
        : `${serviceLine} | ${bookNowLabel}`,
      bookNowLabel,
      discountBadge: discountBadge || 'सीधी पूछताछ · ०% कमीशन',
      discountPercent,
      buildShareMessage: (url: string) =>
        [
          `*${name}*`,
          `📍 ${location}`,
          `✅ ${serviceLine}`,
          ...(discountBadge ? [`🎁 ${discountBadge}`] : []),
          `🔗 ${url}`,
        ].join('\n'),
    };
  }

  const bookNowLabel = 'Direct Enquiry / Book Now';
  const discountBadge = customOffer
    ? customOffer
    : discountPercent > 0
      ? `${discountPercent}% Offer* on ${scope} via Bhatkanti Express`
      : '';
  const titleSuffix = customOffer
    ? `${customOffer} | Bhatkanti Express`
    : discountPercent > 0
      ? `${discountPercent}% Offer* | Bhatkanti Express`
      : 'Bhatkanti Express';

  return {
    ogTitle: `${name} – ${location} | ${titleSuffix}`,
    ogDescription: discountBadge
      ? `${serviceLine} | 🎁 ${discountBadge}`
      : `${serviceLine} | ${bookNowLabel}`,
    bookNowLabel,
    discountBadge: discountBadge || 'Direct Enquiry · 0% Commission',
    discountPercent,
    buildShareMessage: (url: string) =>
      [
        `*${name}*`,
        `📍 ${location}`,
        `✅ ${serviceLine}`,
        ...(discountBadge ? [`🎁 ${discountBadge}`] : []),
        `🔗 ${url}`,
      ].join('\n'),
  };
}
