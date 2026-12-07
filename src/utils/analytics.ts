import type { Language } from '../types/content';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function getUtmSource(): string {
  if (typeof window === 'undefined') return 'direct';
  const params = new URLSearchParams(window.location.search);
  return params.get('utm_source') || (document.referrer.includes('instagram') ? 'instagram' : 'direct');
}

function sendEvent(eventName: string, params: Record<string, string | number | boolean>) {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
}

export function trackPageView(path: string, lang: Language, title: string) {
  sendEvent('page_view', {
    page_path: path,
    page_title: title,
    language: lang,
    utm_source: getUtmSource(),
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
