import { DEMO_BUSINESSES } from '../data/businesses';
import type { Language } from '../types/content';

export interface ParsedRoute {
  lang: Language;
  subpath: string; // normalized without leading language, e.g. "/" or "/businesses/<slug>"
  segments: string[];
  query: URLSearchParams;
}

const VALID_LANGS: Language[] = ['mr', 'hi', 'en'];

const RESERVED_ROOT_SEGMENTS = new Set([
  'mr',
  'hi',
  'en',
  'destinations',
  'maharashtra-regions',
  'simhastha-kumbh-mela-2027',
  'blog',
  'businesses',
  'hotels-resorts',
  'restaurants-cafes',
  'adventure-experiences',
  'travel-services',
  'tour-packages',
  'list-your-business',
  'about',
  'contact',
  'faq',
  'search',
  'privacy-policy',
  'terms-disclaimer',
  'refund-cancellation-policy',
  'owner-enquiries',
  'category',
  'region',
  'api',
]);

export function buildBusinessProfilePath(
  lang: Language,
  slug: string,
  extraQuery?: string,
): string {
  const params = new URLSearchParams(extraQuery || '');
  params.delete('lang');
  if (lang !== 'mr') {
    params.set('lang', lang);
  }
  const qs = params.toString();
  return qs ? `/${slug}?${qs}` : `/${slug}`;
}

export function extractBusinessProfileSlug(subpath: string): string | null {
  const normalized = subpath.replace(/^\/+/, '').replace(/\/+$/, '');
  const parts = normalized.split('/').filter(Boolean);
  if (parts.length === 2 && parts[0] === 'businesses' && parts[1]) {
    return parts[1];
  }
  return null;
}

export function parsePathname(pathname: string, search = ''): ParsedRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  const parts = cleaned.split('/').filter(Boolean);
  const query = new URLSearchParams(search);

  let lang: Language = 'mr';
  let rest = parts;

  if (parts.length > 0 && VALID_LANGS.includes(parts[0] as Language)) {
    lang = parts[0] as Language;
    rest = parts.slice(1);
  } else if (parts.length === 1 && !RESERVED_ROOT_SEGMENTS.has(parts[0])) {
    // Support clean root-level business profile URLs: /<business-slug> (default Marathi, ?lang=hi|en)
    const matchedBiz = DEMO_BUSINESSES.find((b) => b.slug === parts[0]);
    if (matchedBiz) {
      const queryLang = query.get('lang');
      if (queryLang && VALID_LANGS.includes(queryLang as Language)) {
        lang = queryLang as Language;
      }
      return {
        lang,
        subpath: `/businesses/${matchedBiz.slug}`,
        segments: ['businesses', matchedBiz.slug],
        query,
      };
    }
  }

  const subpath = rest.length === 0 ? '/' : `/${rest.join('/')}`;
  return {
    lang,
    subpath,
    segments: rest,
    query,
  };
}

export function buildPath(lang: Language, subpath: string, queryString?: string): string {
  const normalized =
    subpath === '/' || subpath === '' ? '/' : subpath.startsWith('/') ? subpath : `/${subpath}`;

  // Route business profiles to clean root-level URLs without language or /businesses/ prefixes
  const businessSlug = extractBusinessProfileSlug(normalized);
  if (businessSlug) {
    return buildBusinessProfilePath(lang, businessSlug, queryString);
  }

  const base = normalized === '/' ? `/${lang}/` : `/${lang}${normalized}`;
  return queryString ? `${base}?${queryString}` : base;
}
