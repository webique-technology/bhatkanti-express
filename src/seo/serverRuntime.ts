import fs from 'fs';
import path from 'path';
import type { Language } from '../types/content';
import {
  getBaselineContentDataset,
  mergeContentDataset,
  type LiveContentDataset,
} from './contentMerge';
import {
  injectInlineContentData,
  injectPrerenderedSeo,
  resolveRouteSeoMeta,
} from './routeMeta';
import {
  generateLanguageSitemapXml,
  generateRobotsTxt,
  generateSitemapIndexXml,
  generateUnifiedSitemapXml,
} from './sitemap';

const MAX_JSON_BYTES = 5 * 1024 * 1024; // 5 MB safety cap per content file

const COLLECTION_FILES = {
  destinations: 'destinations.json',
  blogs: 'blogs.json',
  businesses: 'businesses.json',
} as const;

type CollectionKey = keyof typeof COLLECTION_FILES;

interface CachedFileState {
  mtimeMs: number;
  size: number;
  items: unknown[];
}

const fileCache: Record<CollectionKey, CachedFileState> = {
  destinations: { mtimeMs: -1, size: -1, items: [] },
  blogs: { mtimeMs: -1, size: -1, items: [] },
  businesses: { mtimeMs: -1, size: -1, items: [] },
};

let cachedDatasetKey = '';
let cachedDataset: LiveContentDataset = getBaselineContentDataset();

function readSafeJsonArray(baseDir: string, key: CollectionKey): { changed: boolean; sig: string; items: unknown[] } {
  const filename = COLLECTION_FILES[key];
  const resolvedBase = path.resolve(baseDir);
  const resolvedFile = path.resolve(resolvedBase, filename);

  // Strict directory confinement check
  if (!resolvedFile.startsWith(resolvedBase + path.sep)) {
    return { changed: false, sig: 'blocked', items: [] };
  }

  let stat: fs.Stats;
  try {
    stat = fs.statSync(resolvedFile);
  } catch {
    const prev = fileCache[key];
    const changed = prev.mtimeMs !== 0 || prev.size !== 0;
    fileCache[key] = { mtimeMs: 0, size: 0, items: [] };
    return { changed, sig: 'missing', items: [] };
  }

  if (!stat.isFile() || stat.size > MAX_JSON_BYTES) {
    if (stat.size > MAX_JSON_BYTES) {
      console.warn(`[content-store] Skipping ${filename}: exceeds ${MAX_JSON_BYTES} byte safety limit.`);
    }
    const prev = fileCache[key];
    return { changed: false, sig: `${prev.mtimeMs}:${prev.size}`, items: prev.items };
  }

  const prev = fileCache[key];
  if (prev.mtimeMs === stat.mtimeMs && prev.size === stat.size) {
    return { changed: false, sig: `${stat.mtimeMs}:${stat.size}`, items: prev.items };
  }

  try {
    const rawText = fs.readFileSync(resolvedFile, 'utf-8').trim();
    if (!rawText) {
      fileCache[key] = { mtimeMs: stat.mtimeMs, size: stat.size, items: [] };
      return { changed: true, sig: `${stat.mtimeMs}:${stat.size}`, items: [] };
    }
    const parsed: unknown = JSON.parse(rawText);
    const items = Array.isArray(parsed)
      ? parsed
      : typeof parsed === 'object' && parsed !== null && Array.isArray((parsed as Record<string, unknown>)[key])
        ? ((parsed as Record<string, unknown>)[key] as unknown[])
        : null;

    if (!items) {
      console.warn(
        `[content-store] ${filename} must contain a JSON array (or { "${key}": [...] }). Keeping last valid state.`,
      );
      return { changed: false, sig: `${prev.mtimeMs}:${prev.size}`, items: prev.items };
    }

    fileCache[key] = { mtimeMs: stat.mtimeMs, size: stat.size, items };
    return { changed: true, sig: `${stat.mtimeMs}:${stat.size}`, items };
  } catch (err) {
    console.warn(
      `[content-store] Failed to parse ${filename} (${err instanceof Error ? err.message : 'invalid JSON'}). Keeping last valid state.`,
    );
    return { changed: false, sig: `${prev.mtimeMs}:${prev.size}`, items: prev.items };
  }
}

/**
 * Loads and merges live JSON files from server storage (default ./content-data)
 * with zero-cost mtime+size caching so Hostinger File Manager / FTP uploads
 * take effect immediately on the next request without rebuilding or restarting.
 */
export function loadLiveContentFromDisk(contentDir: string): LiveContentDataset {
  const dest = readSafeJsonArray(contentDir, 'destinations');
  const blog = readSafeJsonArray(contentDir, 'blogs');
  const biz = readSafeJsonArray(contentDir, 'businesses');

  const combinedKey = `${path.resolve(contentDir)}|${dest.sig}|${blog.sig}|${biz.sig}`;
  if (combinedKey === cachedDatasetKey) {
    return cachedDataset;
  }

  const version = `live-${Math.max(
    fileCache.destinations.mtimeMs,
    fileCache.blogs.mtimeMs,
    fileCache.businesses.mtimeMs,
    0,
  )}`;

  cachedDataset = mergeContentDataset(
    {
      destinations: dest.items,
      blogs: blog.items,
      businesses: biz.items,
    },
    version,
  );
  cachedDatasetKey = combinedKey;
  return cachedDataset;
}

export function renderLiveSeoHtml(
  baseHtml: string,
  reqPath: string,
  origin: string,
  contentDir: string,
): { html: string; dataset: LiveContentDataset } {
  const dataset = loadLiveContentFromDisk(contentDir);
  const meta = resolveRouteSeoMeta(reqPath, origin, dataset);
  let html = injectPrerenderedSeo(baseHtml, meta, origin);
  html = injectInlineContentData(html, dataset);
  return { html, dataset };
}

export function renderLiveUnifiedSitemap(origin: string, contentDir: string): string {
  const dataset = loadLiveContentFromDisk(contentDir);
  const today = new Date().toISOString().slice(0, 10);
  return generateUnifiedSitemapXml(origin, today, dataset);
}

export function renderLiveLanguageSitemap(origin: string, lang: Language, contentDir: string): string {
  const dataset = loadLiveContentFromDisk(contentDir);
  const today = new Date().toISOString().slice(0, 10);
  return generateLanguageSitemapXml(origin, lang, today, dataset);
}

export function renderLiveSitemapIndex(origin: string): string {
  const today = new Date().toISOString().slice(0, 10);
  return generateSitemapIndexXml(origin, today);
}

export function renderLiveRobotsTxt(origin: string): string {
  return generateRobotsTxt(origin);
}

export {
  injectInlineContentData,
  injectPrerenderedSeo,
  resolveRouteSeoMeta,
  generateUnifiedSitemapXml,
  generateLanguageSitemapXml,
  generateSitemapIndexXml,
  generateRobotsTxt,
};
