import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

type Lang = 'mr' | 'hi' | 'en';
type Localized = Record<Lang, string>;

interface OgBusinessEntry {
  slug: string;
  name: Localized;
  location: Localized;
  shortSummary: Localized;
  coverImage: string;
  discountPercent: number;
}

interface OgDestinationEntry {
  slug: string;
  name: Localized;
  tagline: Localized;
  coverImage: string;
}

interface OgBlogEntry {
  slug: string;
  title: Localized;
  deck: Localized;
  coverImage: string;
}

interface OgManifest {
  businesses: OgBusinessEntry[];
  destinations: OgDestinationEntry[];
  blogs: OgBlogEntry[];
}

interface PageMeta {
  title: string;
  description: string;
  image: string;
  url: string;
  type: 'website' | 'article';
  lang: Lang;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function resolveOrigin(req: express.Request): string {
  const forwardedProto = (req.headers['x-forwarded-proto'] as string | undefined)?.split(',')[0]?.trim();
  const forwardedHost = (req.headers['x-forwarded-host'] as string | undefined)?.split(',')[0]?.trim();
  const host = forwardedHost || req.get('host');
  if (host) {
    const proto = forwardedProto || req.protocol || 'https';
    return `${proto}://${host}`;
  }
  return (process.env.APP_URL || 'http://localhost:3000').replace(/\/$/, '');
}

function toAbsoluteUrl(origin: string, assetPath: string): string {
  if (!assetPath) return `${origin}/src/assets/images/hero_sahyadri_fort_1796370539919.jpg`;
  if (/^https?:\/\//i.test(assetPath)) return assetPath;
  return `${origin}${assetPath.startsWith('/') ? assetPath : `/${assetPath}`}`;
}

function resolvePageMeta(pathname: string, origin: string, manifest: OgManifest | null): PageMeta | null {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  const rawParts = cleanPath.split('/').filter(Boolean);

  let lang: Lang = 'mr';
  let segments = rawParts;
  if (rawParts[0] === 'mr' || rawParts[0] === 'hi' || rawParts[0] === 'en') {
    lang = rawParts[0];
    segments = rawParts.slice(1);
  }

  const canonicalUrl = `${origin}/${lang}${segments.length ? `/${segments.join('/')}` : '/'}`;
  if (!manifest) return null;

  // 1. Business Profile Pages — rich Cover Image + Title + Description + Book Now/Enquiry + Bhatkanti Express Discount Offer
  if (segments[0] === 'businesses' && segments[1]) {
    const biz = manifest.businesses.find((b) => b.slug === segments[1]);
    if (biz) {
      const name = biz.name[lang] || biz.name.en;
      const location = biz.location[lang] || biz.location.en;
      const summary = biz.shortSummary[lang] || biz.shortSummary.en;
      const disc = biz.discountPercent;

      const title =
        lang === 'mr'
          ? `${name} – ${location} | ${disc}% सूट · भटकंती एक्सप्रेस`
          : lang === 'hi'
            ? `${name} – ${location} | ${disc}% छूट · भटकंती एक्सप्रेस`
            : `${name} – ${location} | ${disc}% Off · Bhatkanti Express`;

      const description =
        lang === 'mr'
          ? `${summary} | आता बुक करा / थेट चौकशी करा — भटकंती एक्सप्रेस वेबसाइट रेफरलवर ${disc}% विशेष सूट मिळवा!`
          : lang === 'hi'
            ? `${summary} | अभी बुक करें / सीधी पूछताछ करें — भटकंती एक्सप्रेस वेबसाइट रेफरल पर ${disc}% विशेष छूट पाएं!`
            : `${summary} | Book Now / Direct Enquiry — Mention Bhatkanti Express & get ${disc}% special discount offer!`;

      return {
        title,
        description,
        image: toAbsoluteUrl(origin, biz.coverImage),
        url: canonicalUrl,
        type: 'website',
        lang,
      };
    }
  }

  // 2. Destination Detail Pages
  if (segments[0] === 'destinations' && segments[1]) {
    const dest = manifest.destinations.find((d) => d.slug === segments[1]);
    if (dest) {
      const name = dest.name[lang] || dest.name.en;
      const tagline = dest.tagline[lang] || dest.tagline.en;
      return {
        title: `${name} | Bhatkanti Express`,
        description: tagline,
        image: toAbsoluteUrl(origin, dest.coverImage),
        url: canonicalUrl,
        type: 'article',
        lang,
      };
    }
  }

  // 3. Blog Detail Pages
  if (segments[0] === 'blog' && segments[1]) {
    const post = manifest.blogs.find((a) => a.slug === segments[1]);
    if (post) {
      const titleText = post.title[lang] || post.title.en;
      const deckText = post.deck[lang] || post.deck.en;
      return {
        title: `${titleText} | Bhatkanti Express`,
        description: deckText,
        image: toAbsoluteUrl(origin, post.coverImage),
        url: canonicalUrl,
        type: 'article',
        lang,
      };
    }
  }

  return null;
}

function injectOpenGraphMeta(html: string, meta: PageMeta): string {
  const safeTitle = escapeHtml(meta.title);
  const safeDesc = escapeHtml(meta.description);
  const safeImg = escapeHtml(meta.image);
  const safeUrl = escapeHtml(meta.url);
  const safeType = escapeHtml(meta.type);

  const localeMap: Record<Lang, string> = {
    mr: 'mr_IN',
    hi: 'hi_IN',
    en: 'en_IN',
  };

  // Strip default title + description + OG/Twitter meta tags and replace with exact page-specific tags
  let output = html
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
    .replace(/<meta\s+name="description"[\s\S]*?\/>/i, '')
    .replace(/<meta\s+property="og:[^"]+"[\s\S]*?\/>/gi, '')
    .replace(/<meta\s+name="twitter:[^"]+"[\s\S]*?\/>/gi, '');

  const injectedTags = [
    `    <meta name="description" content="${safeDesc}" />`,
    `    <meta property="og:type" content="${safeType}" />`,
    `    <meta property="og:site_name" content="Bhatkanti Express" />`,
    `    <meta property="og:locale" content="${localeMap[meta.lang]}" />`,
    `    <meta property="og:url" content="${safeUrl}" />`,
    `    <meta property="og:title" content="${safeTitle}" />`,
    `    <meta property="og:description" content="${safeDesc}" />`,
    `    <meta property="og:image" content="${safeImg}" />`,
    `    <meta property="og:image:secure_url" content="${safeImg}" />`,
    `    <meta property="og:image:alt" content="${safeTitle}" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${safeTitle}" />`,
    `    <meta name="twitter:description" content="${safeDesc}" />`,
    `    <meta name="twitter:image" content="${safeImg}" />`,
    `    <meta name="twitter:image:alt" content="${safeTitle}" />`,
  ].join('\n');

  output = output.replace('</head>', `${injectedTags}\n  </head>`);
  return output;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);

  const PORT = Number(process.env.PORT) || 3000;
  const isProduction = process.env.NODE_ENV === 'production';

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });

    app.use(vite.middlewares);

    app.use(async (req, res, next) => {
      if (req.method !== 'GET') return next();
      try {
        const url = req.originalUrl;
        const origin = resolveOrigin(req);

        let manifest: OgManifest | null = null;
        try {
          const [bizMod, destMod, blogMod] = await Promise.all([
            vite.ssrLoadModule('/src/data/businesses.ts'),
            vite.ssrLoadModule('/src/data/destinations.ts'),
            vite.ssrLoadModule('/src/data/blogs.ts'),
          ]);
          const discounts = bizMod.PACKAGE_REFERRAL_DISCOUNT as Record<string, number>;
          manifest = {
            businesses: (bizMod.DEMO_BUSINESSES as Array<Record<string, unknown>>).map((b) => ({
              slug: String(b.slug),
              name: b.name as Localized,
              location: b.location as Localized,
              shortSummary: b.shortSummary as Localized,
              coverImage: String(b.coverImage),
              discountPercent: discounts[String(b.planTier)] ?? 2,
            })),
            destinations: (destMod.DESTINATIONS as Array<Record<string, unknown>>).map((d) => ({
              slug: String(d.slug),
              name: d.name as Localized,
              tagline: d.tagline as Localized,
              coverImage: String(d.coverImage),
            })),
            blogs: (blogMod.BLOG_ARTICLES as Array<Record<string, unknown>>).map((a) => ({
              slug: String(a.slug),
              title: a.title as Localized,
              deck: a.deck as Localized,
              coverImage: String(a.coverImage),
            })),
          };
        } catch {
          manifest = null;
        }

        const templatePath = path.resolve(__dirname, 'index.html');
        let html = fs.readFileSync(templatePath, 'utf-8');
        html = await vite.transformIndexHtml(url, html);

        const meta = resolvePageMeta(req.path, origin, manifest);
        if (meta) {
          html = injectOpenGraphMeta(html, meta);
        }

        res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(html);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const distHtmlPath = path.join(distDir, 'index.html');
    const manifestPath = path.join(distDir, 'og-manifest.json');

    const baseHtml = fs.existsSync(distHtmlPath) ? fs.readFileSync(distHtmlPath, 'utf-8') : '';
    let manifest: OgManifest | null = null;
    if (fs.existsSync(manifestPath)) {
      try {
        manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8')) as OgManifest;
      } catch {
        manifest = null;
      }
    }

    app.use(express.static(distDir, { index: false }));

    app.use((req, res, next) => {
      if (req.method !== 'GET') return next();
      const origin = resolveOrigin(req);
      const meta = resolvePageMeta(req.path, origin, manifest);
      const html = meta ? injectOpenGraphMeta(baseHtml, meta) : baseHtml;
      res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(html);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
