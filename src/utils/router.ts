import type { Language } from '../types/content';

export interface ParsedRoute {
  lang: Language;
  subpath: string; // normalized without leading language, e.g. "/" or "/destinations/panchavati-nashik"
  segments: string[];
  query: URLSearchParams;
}

const VALID_LANGS: Language[] = ['mr', 'hi', 'en'];

export function parsePathname(pathname: string, search = ''): ParsedRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  const parts = cleaned.split('/').filter(Boolean);

  let lang: Language = 'mr';
  let rest = parts;

  if (parts.length > 0 && VALID_LANGS.includes(parts[0] as Language)) {
    lang = parts[0] as Language;
    rest = parts.slice(1);
  }

  const subpath = rest.length === 0 ? '/' : `/${rest.join('/')}`;
  return {
    lang,
    subpath,
    segments: rest,
    query: new URLSearchParams(search),
  };
}

export function buildPath(lang: Language, subpath: string, queryString?: string): string {
  const normalized = subpath === '/' || subpath === '' ? '/' : subpath.startsWith('/') ? subpath : `/${subpath}`;
  const base = normalized === '/' ? `/${lang}/` : `/${lang}${normalized}`;
  return queryString ? `${base}?${queryString}` : base;
}
