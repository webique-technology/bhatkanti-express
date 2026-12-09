import { PACKAGE_REFERRAL_DISCOUNT } from '../data/businesses';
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
  const discountPercent = PACKAGE_REFERRAL_DISCOUNT[business.planTier] ?? 0;
  const name = business.name[lang];
  const location = business.location[lang];
  const summary = business.shortSummary[lang];
  const customOffer = business.specialOffer?.[lang]?.trim() || '';

  if (lang === 'mr') {
    const bookNowLabel = 'आता बुक करा / थेट चौकशी';
    const discountBadge = customOffer
      ? customOffer
      : discountPercent > 0
        ? `भटकंती एक्सप्रेस विशेष सूट: ${discountPercent}% OFF`
        : 'थेट चौकशी व शून्य कमिशन';
    const offerDesc = customOffer
      ? `${customOffer} — ${bookNowLabel}`
      : discountPercent > 0
        ? `${bookNowLabel} — भटकंती एक्सप्रेस वेबसाइट रेफरलवर ${discountPercent}% विशेष सूट मिळवा!`
        : `${bookNowLabel} — भटकंती एक्सप्रेसवर थेट संपर्क साधा.`;
    const titleSuffix = customOffer
      ? `${customOffer} · भटकंती एक्सप्रेस`
      : discountPercent > 0
        ? `${discountPercent}% सूट · भटकंती एक्सप्रेस`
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
            ? `भटकंती एक्सप्रेस वेबसाइटचा संदर्भ द्या आणि ${discountPercent}% विशेष सूट मिळवा.`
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
        ? `भटकंती एक्सप्रेस विशेष छूट: ${discountPercent}% OFF`
        : 'सीधी पूछताछ व जीरो कमीशन';
    const offerDesc = customOffer
      ? `${customOffer} — ${bookNowLabel}`
      : discountPercent > 0
        ? `${bookNowLabel} — भटकंती एक्सप्रेस वेबसाइट रेफरल पर ${discountPercent}% विशेष छूट पाएं!`
        : `${bookNowLabel} — भटकंती एक्सप्रेस पर सीधे संपर्क करें।`;
    const titleSuffix = customOffer
      ? `${customOffer} · भटकंती एक्सप्रेस`
      : discountPercent > 0
        ? `${discountPercent}% छूट · भटकंती एक्सप्रेस`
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
            ? `भटकंती एक्सप्रेस वेबसाइट का संदर्भ दें और ${discountPercent}% विशेष छूट का लाभ उठाएं।`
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
      ? `Bhatkanti Express Discount Offer: ${discountPercent}% OFF`
      : 'Direct Enquiry · Zero Commission';
  const offerDesc = customOffer
    ? `${customOffer} — ${bookNowLabel}`
    : discountPercent > 0
      ? `${bookNowLabel} — Mention Bhatkanti Express & get ${discountPercent}% special discount offer!`
      : `${bookNowLabel} — Connect directly on Bhatkanti Express.`;
  const titleSuffix = customOffer
    ? `${customOffer} · Bhatkanti Express`
    : discountPercent > 0
      ? `${discountPercent}% Off · Bhatkanti Express`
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
          ? `Refer Bhatkanti Express website while booking or enquiring to get ${discountPercent}% special discount.`
          : 'Refer Bhatkanti Express website while enquiring directly.',
        '',
        `📩 *${bookNowLabel}:*`,
        url,
      ].join('\n'),
  };
}
