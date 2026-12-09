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

export function buildBusinessSharePayload(
  business: BusinessListing,
  lang: Language,
): BusinessSharePayload {
  const discountPercent = getBusinessDiscountPercent(business);
  const scope = getDiscountScopeLabel(business, lang);
  const name = business.name[lang];
  const location = business.location[lang];
  const summary = business.shortSummary[lang];
  const customOffer = business.specialOffer?.[lang]?.trim() || '';

  if (lang === 'mr') {
    const bookNowLabel = 'आता बुक करा / थेट चौकशी';
    const discountBadge = customOffer
      ? customOffer
      : discountPercent > 0
        ? `भटकंती एक्सप्रेसवर ${discountPercent}% ऐच्छिक सूट*`
        : 'थेट चौकशी व शून्य कमिशन';
    const offerDesc = customOffer
      ? `${customOffer} — ${bookNowLabel}`
      : discountPercent > 0
        ? `${bookNowLabel} — भटकंती एक्सप्रेसद्वारे चौकशीवर ${scope} ${discountPercent}% ऐच्छिक सूट (व्यवसाय पुष्टीनुसार).`
        : `${bookNowLabel} — भटकंती एक्सप्रेसवर थेट संपर्क साधा.`;
    const titleSuffix = customOffer
      ? `${customOffer} · भटकंती एक्सप्रेस`
      : discountPercent > 0
        ? `${discountPercent}% सूट* · भटकंती एक्सप्रेस`
        : 'भटकंती एक्सप्रेस';
    return {
      ogTitle: `${name} – ${location} | ${titleSuffix}`,
      ogDescription: `${summary} | ${offerDesc}`,
      bookNowLabel,
      discountBadge,
      discountPercent,
      buildShareMessage: (url: string) =>
        [
          `*${name}*`,
          `📍 ${location}`,
          '',
          summary,
          '',
          `🎁 *${discountBadge}*`,
          discountPercent > 0 && !customOffer
            ? `भटकंती एक्सप्रेस वेबसाइटद्वारे संपर्क साधा — ${scope} ${discountPercent}% ऐच्छिक सूट (व्यवसाय पुष्टीनुसार लागू).`
            : 'भटकंती एक्सप्रेस वेबसाइटचा संदर्भ देऊन थेट चौकशी करा.',
          '',
          `📩 *${bookNowLabel}:*`,
          url,
        ].join('\n'),
    };
  }

  if (lang === 'hi') {
    const bookNowLabel = 'अभी बुक करें / सीधी पूछताछ';
    const discountBadge = customOffer
      ? customOffer
      : discountPercent > 0
        ? `भटकंती एक्सप्रेस पर ${discountPercent}% वैकल्पिक छूट*`
        : 'सीधी पूछताछ व जीरो कमीशन';
    const offerDesc = customOffer
      ? `${customOffer} — ${bookNowLabel}`
      : discountPercent > 0
        ? `${bookNowLabel} — भटकंती एक्सप्रेस के माध्यम से पूछताछ पर ${scope} ${discountPercent}% वैकल्पिक छूट (व्यवसाय पुष्टि के अधीन)।`
        : `${bookNowLabel} — भटकंती एक्सप्रेस पर सीधे संपर्क करें।`;
    const titleSuffix = customOffer
      ? `${customOffer} · भटकंती एक्सप्रेस`
      : discountPercent > 0
        ? `${discountPercent}% छूट* · भटकंती एक्सप्रेस`
        : 'भटकंती एक्सप्रेस';
    return {
      ogTitle: `${name} – ${location} | ${titleSuffix}`,
      ogDescription: `${summary} | ${offerDesc}`,
      bookNowLabel,
      discountBadge,
      discountPercent,
      buildShareMessage: (url: string) =>
        [
          `*${name}*`,
          `📍 ${location}`,
          '',
          summary,
          '',
          `🎁 *${discountBadge}*`,
          discountPercent > 0 && !customOffer
            ? `भटकंती एक्सप्रेस वेबसाइट के माध्यम से संपर्क करें — ${scope} ${discountPercent}% वैकल्पिक छूट (व्यवसाय पुष्टि के अधीन)।`
            : 'भटकंती एक्सप्रेस वेबसाइट का संदर्भ देकर सीधे पूछताछ करें।',
          '',
          `📩 *${bookNowLabel}:*`,
          url,
        ].join('\n'),
    };
  }

  const bookNowLabel = 'Book Now / Direct Enquiry';
  const discountBadge = customOffer
    ? customOffer
    : discountPercent > 0
      ? `Optional ${discountPercent}% Bhatkanti Express Offer*`
      : 'Direct Enquiry · Zero Commission';
  const offerDesc = customOffer
    ? `${customOffer} — ${bookNowLabel}`
    : discountPercent > 0
      ? `${bookNowLabel} — Optional ${discountPercent}% discount on ${scope} via Bhatkanti Express (subject to business confirmation).`
      : `${bookNowLabel} — Connect directly on Bhatkanti Express.`;
  const titleSuffix = customOffer
    ? `${customOffer} · Bhatkanti Express`
    : discountPercent > 0
      ? `${discountPercent}% Offer* · Bhatkanti Express`
      : 'Bhatkanti Express';
  return {
    ogTitle: `${name} – ${location} | ${titleSuffix}`,
    ogDescription: `${summary} | ${offerDesc}`,
    bookNowLabel,
    discountBadge,
    discountPercent,
    buildShareMessage: (url: string) =>
      [
        `*${name}*`,
        `📍 ${location}`,
        '',
        summary,
        '',
        `🎁 *${discountBadge}*`,
        discountPercent > 0 && !customOffer
          ? `Contact via Bhatkanti Express for an optional ${discountPercent}% discount on your ${scope} (subject to business owner confirmation).`
          : 'Refer Bhatkanti Express website while enquiring directly.',
        '',
        `📩 *${bookNowLabel}:*`,
        url,
      ].join('\n'),
  };
}
