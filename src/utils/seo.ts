import { LANGUAGE_META } from '../data/i18n';
import { IMAGES } from '../data/images';
import { inferOgImageMimeType, SUPPORTED_LANGUAGES, toAbsoluteOgImageUrl } from '../seo/routeMeta';
import type { Language } from '../types/content';

export interface SEOConfig {
  title: string;
  description: string;
  lang: Language;
  routePathWithoutLang: string; // e.g. "" or "/destinations/panchavati-nashik"
  type?: 'website' | 'article';
  image?: string;
  jsonLd?: Record<string, unknown>;
  canonicalPathOverride?: string;
  alternateUrls?: Record<Language | 'x-default', string>;
  robots?: string;
  omitHreflang?: boolean;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function removeMeta(attr: 'name' | 'property', key: string) {
  document.querySelectorAll(`meta[${attr}="${key}"]`).forEach((el) => el.remove());
}

function upsertLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) el.setAttribute('hreflang', hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function applySEO(config: SEOConfig) {
  if (typeof document === 'undefined') return;
  const origin = window.location.origin;
  const cleanSubpath = config.routePathWithoutLang.startsWith('/')
    ? config.routePathWithoutLang
    : config.routePathWithoutLang
      ? `/${config.routePathWithoutLang}`
      : '';
  const canonicalPath = config.canonicalPathOverride || `/${config.lang}${cleanSubpath || '/'}`;
  const canonicalUrl = `${origin}${canonicalPath}`;

  document.documentElement.lang = LANGUAGE_META[config.lang].htmlLang;
  document.title = config.title;

  upsertMeta('name', 'description', config.description);
  if (config.robots) {
    upsertMeta('name', 'robots', config.robots);
  } else {
    removeMeta('name', 'robots');
  }
  upsertMeta('property', 'og:site_name', 'Bhatkanti Express');
  upsertMeta('property', 'og:title', config.title);
  upsertMeta('property', 'og:description', config.description);
  upsertMeta('property', 'og:type', config.type || 'website');
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:locale', LANGUAGE_META[config.lang].locale);

  // Sync alternate Indian locales for Open Graph
  removeMeta('property', 'og:locale:alternate');
  for (const code of SUPPORTED_LANGUAGES) {
    if (code === config.lang) continue;
    const altEl = document.createElement('meta');
    altEl.setAttribute('property', 'og:locale:alternate');
    altEl.setAttribute('content', LANGUAGE_META[code].locale);
    document.head.appendChild(altEl);
  }

  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', config.title);
  upsertMeta('name', 'twitter:description', config.description);

  const absImg = toAbsoluteOgImageUrl(origin, config.image || IMAGES.sahyadriFort);
  upsertMeta('property', 'og:image', absImg);
  upsertMeta('property', 'og:image:secure_url', absImg);
  upsertMeta('property', 'og:image:type', inferOgImageMimeType(absImg));
  upsertMeta('property', 'og:image:width', '1200');
  upsertMeta('property', 'og:image:height', '630');
  upsertMeta('property', 'og:image:alt', config.title);
  upsertMeta('name', 'twitter:image', absImg);
  upsertMeta('name', 'twitter:image:alt', config.title);

  upsertLink('canonical', canonicalUrl);
  if (config.omitHreflang) {
    document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());
  } else if (config.alternateUrls) {
    (['mr', 'hi', 'en', 'x-default'] as const).forEach((code) => {
      upsertLink('alternate', config.alternateUrls![code], code);
    });
  } else {
    (['mr', 'hi', 'en'] as Language[]).forEach((code) => {
      upsertLink('alternate', `${origin}/${code}${cleanSubpath || '/'}`, code);
    });
    upsertLink('alternate', `${origin}/mr${cleanSubpath || '/'}`, 'x-default');
  }

  const ldScript = document.getElementById('bhatkanti-jsonld');
  if (ldScript && config.jsonLd) {
    ldScript.textContent = JSON.stringify(config.jsonLd);
  }
}
