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
  const discountPercent = PACKAGE_REFERRAL_DISCOUNT[business.planTier];
  const name = business.name[lang];
  const location = business.location[lang];
  const summary = business.shortSummary[lang];

  if (lang === 'mr') {
    const bookNowLabel = 'आता बुक करा / थेट चौकशी';
    const discountBadge = `भटकंती एक्सप्रेस विशेष सूट: ${discountPercent}% OFF`;
    return {
      ogTitle: `${name} – ${location} | ${discountPercent}% सूट · भटकंती एक्सप्रेस`,
      ogDescription: `${summary} | ${bookNowLabel} — भटकंती एक्सप्रेस वेबसाइट रेफरलवर ${discountPercent}% विशेष सूट मिळवा!`,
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
          `भटकंती एक्सप्रेस वेबसाइटचा संदर्भ द्या आणि ${discountPercent}% विशेष सूट मिळवा.`,
          '',
          `📩 *${bookNowLabel}:*`,
          url,
        ].join('\n'),
    };
  }

  if (lang === 'hi') {
    const bookNowLabel = 'अभी बुक करें / सीधी पूछताछ';
    const discountBadge = `भटकंती एक्सप्रेस विशेष छूट: ${discountPercent}% OFF`;
    return {
      ogTitle: `${name} – ${location} | ${discountPercent}% छूट · भटकंती एक्सप्रेस`,
      ogDescription: `${summary} | ${bookNowLabel} — भटकंती एक्सप्रेस वेबसाइट रेफरल पर ${discountPercent}% विशेष छूट पाएं!`,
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
          `भटकंती एक्सप्रेस वेबसाइट का संदर्भ दें और ${discountPercent}% विशेष छूट का लाभ उठाएं।`,
          '',
          `📩 *${bookNowLabel}:*`,
          url,
        ].join('\n'),
    };
  }

  const bookNowLabel = 'Book Now / Direct Enquiry';
  const discountBadge = `Bhatkanti Express Discount Offer: ${discountPercent}% OFF`;
  return {
    ogTitle: `${name} – ${location} | ${discountPercent}% Off · Bhatkanti Express`,
    ogDescription: `${summary} | ${bookNowLabel} — Mention Bhatkanti Express & get ${discountPercent}% special discount offer!`,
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
        `Refer Bhatkanti Express website while booking or enquiring to get ${discountPercent}% special discount.`,
        '',
        `📩 *${bookNowLabel}:*`,
        url,
      ].join('\n'),
  };
}
