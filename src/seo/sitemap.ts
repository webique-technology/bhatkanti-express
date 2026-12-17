import { BLOG_ARTICLES } from '../data/blogs';
import { DEMO_BUSINESSES } from '../data/businesses';
import { DESTINATIONS } from '../data/destinations';
import type { Language } from '../types/content';
import {
  escapeHtml,
  getAllPrerenderSubpaths,
  parseLangAndSubpath,
  resolveRouteSeoMeta,
  SUPPORTED_LANGUAGES,
  type RouteContentSource,
} from './routeMeta';

export type ChangeFreq = 'daily' | 'weekly' | 'monthly' | 'yearly';

export interface SitemapImageEntry {
  loc: string;
  title: string;
}

export interface SitemapUrlEntry {
  loc: string;
  lastmod: string;
  changefreq: ChangeFreq;
  priority: string;
  alternates: { hreflang: string; href: string }[];
  images: SitemapImageEntry[];
}

function getSource(source?: RouteContentSource): RouteContentSource {
  if (source) return source;
  return {
    destinations: DESTINATIONS,
    blogs: BLOG_ARTICLES,
    businesses: DEMO_BUSINESSES,
  };
}

function toAbsImage(origin: string, src: string): string {
  const cleanOrigin = origin.replace(/\/$/, '');
  if (/^https?:\/\//i.test(src)) return src;
  return `${cleanOrigin}${src.startsWith('/') ? src : `/${src}`}`;
}

function resolveChangeFreq(subpath: string): ChangeFreq {
  if (subpath === '/') return 'daily';
  if (
    subpath === '/privacy-policy' ||
    subpath === '/terms-disclaimer' ||
    subpath === '/refund-cancellation-policy'
  ) {
    return 'yearly';
  }
  if (subpath === '/about' || subpath === '/contact' || subpath === '/faq') return 'monthly';
  return 'weekly';
}

function resolveLastMod(subpath: string, fallbackDate: string, data: RouteContentSource): string {
  const { segments } = parseLangAndSubpath(subpath);
  if (segments[0] === 'blog' && segments[1]) {
    const article = data.blogs.find((a) => a.slug === segments[1]);
    if (article?.publishedDate) return article.publishedDate;
  }
  return fallbackDate;
}

function collectImagesForRoute(
  subpath: string,
  lang: Language,
  origin: string,
  primaryImage: string,
  primaryTitle: string,
  data: RouteContentSource,
): SitemapImageEntry[] {
  const seen = new Set<string>();
  const images: SitemapImageEntry[] = [];

  const pushUnique = (loc: string, title: string) => {
    const abs = toAbsImage(origin, loc);
    if (!seen.has(abs)) {
      seen.add(abs);
      images.push({ loc: abs, title });
    }
  };

  pushUnique(primaryImage, primaryTitle);

  const { segments } = parseLangAndSubpath(subpath);

  if (segments[0] === 'destinations' && segments[1]) {
    const dest = data.destinations.find((d) => d.slug === segments[1]);
    if (dest) {
      for (const photo of dest.galleryImages || []) {
        pushUnique(photo.src, photo.caption[lang] || dest.name[lang]);
      }
    }
  } else if (segments[0] === 'businesses' && segments[1]) {
    const biz = data.businesses.find((b) => b.slug === segments[1]);
    if (biz) {
      for (const photo of biz.galleryImages || []) {
        pushUnique(photo.src, photo.caption[lang] || biz.name[lang]);
      }
    }
  }

  return images;
}

export function buildSitemapEntries(
  origin: string,
  languages: Language[] = SUPPORTED_LANGUAGES,
  buildDate: string = new Date().toISOString().slice(0, 10),
  source?: RouteContentSource,
): SitemapUrlEntry[] {
  const data = getSource(source);
  const cleanOrigin = origin.replace(/\/$/, '');
  const subpaths = getAllPrerenderSubpaths(data);
  const entries: SitemapUrlEntry[] = [];

  for (const sub of subpaths) {
    const normalizedSub = sub === '/' ? '/' : sub;
    const alternates = [
      ...SUPPORTED_LANGUAGES.map((code) => ({
        hreflang: code,
        href: `${cleanOrigin}/${code}${normalizedSub}`,
      })),
      {
        hreflang: 'x-default',
        href: `${cleanOrigin}/mr${normalizedSub}`,
      },
    ];

    const changefreq = resolveChangeFreq(normalizedSub);
    const lastmod = resolveLastMod(normalizedSub, buildDate, data);

    for (const lang of languages) {
      const meta = resolveRouteSeoMeta(`/${lang}${normalizedSub}`, cleanOrigin, data);
      const images = collectImagesForRoute(
        normalizedSub,
        lang,
        cleanOrigin,
        meta.image,
        meta.heading,
        data,
      );

      entries.push({
        loc: `${cleanOrigin}${meta.fullPath}`,
        lastmod,
        changefreq,
        priority: meta.priority,
        alternates,
        images,
      });
    }
  }

  return entries;
}

function renderUrlSetXml(entries: SitemapUrlEntry[]): string {
  const urlBlocks = entries.map((entry) => {
    const altLines = entry.alternates
      .map(
        (alt) =>
          `    <xhtml:link rel="alternate" hreflang="${escapeHtml(alt.hreflang)}" href="${escapeHtml(alt.href)}" />`,
      )
      .join('\n');

    const imgLines = entry.images
      .map(
        (img) =>
          `    <image:image>\n      <image:loc>${escapeHtml(img.loc)}</image:loc>\n      <image:title>${escapeHtml(img.title)}</image:title>\n    </image:image>`,
      )
      .join('\n');

    return [
      '  <url>',
      `    <loc>${escapeHtml(entry.loc)}</loc>`,
      `    <lastmod>${escapeHtml(entry.lastmod)}</lastmod>`,
      `    <changefreq>${entry.changefreq}</changefreq>`,
      `    <priority>${escapeHtml(entry.priority)}</priority>`,
      altLines,
      imgLines,
      '  </url>',
    ]
      .filter(Boolean)
      .join('\n');
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:xhtml="http://www.w3.org/1999/xhtml"',
    '        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...urlBlocks,
    '</urlset>',
    '',
  ].join('\n');
}

/**
 * Generates the unified XML sitemap covering all Marathi, Hindi, and English routes
 * with hreflang alternates, lastmod, changefreq, priority, and image sitemap entries.
 */
export function generateUnifiedSitemapXml(
  origin: string,
  buildDate: string = new Date().toISOString().slice(0, 10),
  source?: RouteContentSource,
): string {
  return renderUrlSetXml(buildSitemapEntries(origin, SUPPORTED_LANGUAGES, buildDate, source));
}

/**
 * Generates a language-specific XML sitemap (sitemap-mr.xml, sitemap-hi.xml, or sitemap-en.xml).
 */
export function generateLanguageSitemapXml(
  origin: string,
  lang: Language,
  buildDate: string = new Date().toISOString().slice(0, 10),
  source?: RouteContentSource,
): string {
  return renderUrlSetXml(buildSitemapEntries(origin, [lang], buildDate, source));
}

/**
 * Generates a standard XML Sitemap Index pointing to each language sitemap.
 */
export function generateSitemapIndexXml(
  origin: string,
  buildDate: string = new Date().toISOString().slice(0, 10),
): string {
  const cleanOrigin = origin.replace(/\/$/, '');
  const sitemaps = SUPPORTED_LANGUAGES.map((lang) =>
    [
      '  <sitemap>',
      `    <loc>${escapeHtml(`${cleanOrigin}/sitemap-${lang}.xml`)}</loc>`,
      `    <lastmod>${escapeHtml(buildDate)}</lastmod>`,
      '  </sitemap>',
    ].join('\n'),
  );

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemaps,
    '</sitemapindex>',
    '',
  ].join('\n');
}

export function generateRobotsTxt(origin: string): string {
  const cleanOrigin = origin.replace(/\/$/, '');
  return [
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${cleanOrigin}/sitemap.xml`,
    `Sitemap: ${cleanOrigin}/sitemap-index.xml`,
    '',
  ].join('\n');
}
