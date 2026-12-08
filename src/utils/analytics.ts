import type { Language } from '../types/content';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export interface UtmAttribution {
  utm_source: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
}

const UTM_SESSION_KEY = 'bhatkanti_utm_attribution_v1';
const QR_VISIT_LOGGED_PREFIX = 'bhatkanti_qr_visit_';

export function buildBusinessQrUrl(origin: string, lang: Language, slug: string): string {
  const cleanOrigin = origin.replace(/\/$/, '');
  const safeSlug = encodeURIComponent(slug);
  const langParam = lang === 'mr' ? '' : `lang=${lang}&`;
  return `${cleanOrigin}/${safeSlug}?${langParam}utm_source=qr_code&utm_medium=offline_qr&utm_campaign=business_listing_qr&utm_content=${safeSlug}`;
}

export function getUtmAttribution(): UtmAttribution {
  if (typeof window === 'undefined') {
    return { utm_source: 'direct' };
  }

  const params = new URLSearchParams(window.location.search);
  const urlSource = params.get('utm_source')?.trim();
  const urlMedium = params.get('utm_medium')?.trim();
  const urlCampaign = params.get('utm_campaign')?.trim();
  const urlContent = params.get('utm_content')?.trim();

  if (urlSource || urlMedium || urlCampaign || urlContent) {
    const fresh: UtmAttribution = {
      utm_source: urlSource || 'direct',
      ...(urlMedium ? { utm_medium: urlMedium } : {}),
      ...(urlCampaign ? { utm_campaign: urlCampaign } : {}),
      ...(urlContent ? { utm_content: urlContent } : {}),
    };
    try {
      window.sessionStorage.setItem(UTM_SESSION_KEY, JSON.stringify(fresh));
    } catch {
      // Ignore storage restrictions
    }
    return fresh;
  }

  try {
    const saved = window.sessionStorage.getItem(UTM_SESSION_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as Partial<UtmAttribution>;
      if (parsed && typeof parsed.utm_source === 'string' && parsed.utm_source) {
        return {
          utm_source: parsed.utm_source,
          ...(typeof parsed.utm_medium === 'string' ? { utm_medium: parsed.utm_medium } : {}),
          ...(typeof parsed.utm_campaign === 'string' ? { utm_campaign: parsed.utm_campaign } : {}),
          ...(typeof parsed.utm_content === 'string' ? { utm_content: parsed.utm_content } : {}),
        };
      }
    }
  } catch {
    // Ignore storage errors
  }

  return {
    utm_source: document.referrer.includes('instagram') ? 'instagram' : 'direct',
  };
}

export function getUtmSource(): string {
  return getUtmAttribution().utm_source;
}

export function isCurrentUrlQrVisit(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  const src = (params.get('utm_source') || '').toLowerCase();
  const med = (params.get('utm_medium') || '').toLowerCase();
  return src === 'qr_code' || src === 'qr' || med === 'offline_qr' || med === 'qr';
}

function sendEvent(eventName: string, params: Record<string, string | number | boolean>) {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
}

export function trackPageView(path: string, lang: Language, title: string) {
  const utm = getUtmAttribution();
  sendEvent('page_view', {
    page_path: path,
    page_title: title,
    language: lang,
    utm_source: utm.utm_source,
    ...(utm.utm_medium ? { utm_medium: utm.utm_medium } : {}),
    ...(utm.utm_campaign ? { utm_campaign: utm.utm_campaign } : {}),
    ...(utm.utm_content ? { utm_content: utm.utm_content } : {}),
  });
}

export function trackQrListingVisit(businessSlug: string, businessName: string, lang: Language) {
  if (typeof window === 'undefined' || !isCurrentUrlQrVisit()) return;
  const dedupeKey = `${QR_VISIT_LOGGED_PREFIX}${businessSlug}`;
  try {
    if (window.sessionStorage.getItem(dedupeKey)) return;
    window.sessionStorage.setItem(dedupeKey, '1');
  } catch {
    // Proceed even if sessionStorage is unavailable
  }

  const utm = getUtmAttribution();
  sendEvent('qr_listing_visit', {
    business_slug: businessSlug,
    business_name: businessName,
    language: lang,
    utm_source: utm.utm_source,
    utm_medium: utm.utm_medium || 'offline_qr',
    utm_campaign: utm.utm_campaign || 'business_listing_qr',
    utm_content: utm.utm_content || businessSlug,
  });
}

export function trackQrCodeDownload(
  businessSlug: string,
  format: 'png' | 'svg',
  qrLang: Language,
) {
  sendEvent('qr_code_download', {
    business_slug: businessSlug,
    file_format: format,
    qr_language: qrLang,
  });
}

export function trackDestinationView(slug: string, region: string, lang: Language) {
  sendEvent('view_destination', {
    destination_slug: slug,
    region,
    language: lang,
    utm_source: getUtmSource(),
  });
}

export function trackBlogView(slug: string, lang: Language) {
  sendEvent('view_blog_article', {
    blog_slug: slug,
    language: lang,
    utm_source: getUtmSource(),
  });
}

export function trackLanguageSwitch(fromLang: Language, toLang: Language, path: string) {
  sendEvent('language_switch', {
    from_language: fromLang,
    to_language: toLang,
    page_path: path,
  });
}

export function trackShareClick(
  channel: 'whatsapp' | 'facebook' | 'twitter' | 'native_share' | 'copy_link',
  path: string,
) {
  sendEvent('share_content', {
    method: channel,
    page_path: path,
  });
}

export function trackWhatsAppClick(businessId: string, sourcePage: string) {
  sendEvent('whatsapp_business_click', {
    business_id: businessId,
    source_page: sourcePage,
    utm_source: getUtmSource(),
  });
}

export function trackLeadEnquiry(businessId: string, sourcePage: string, utmSource: string) {
  sendEvent('generate_business_enquiry', {
    business_id: businessId,
    source_page: sourcePage,
    utm_source: utmSource,
  });
}
