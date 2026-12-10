import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface SsgManifest {
  buildOrigin: string;
  generatedAt: string;
  routeCount: number;
  sitemaps?: string[];
  routes: string[];
}

interface LiveDatasetShape {
  version: string;
  hasLiveOverrides: boolean;
  destinations: unknown[];
  blogs: unknown[];
  businesses: unknown[];
}

interface ServerRuntimeModule {
  loadLiveContentFromDisk: (contentDir: string) => LiveDatasetShape;
  renderLiveSeoHtml: (
    baseHtml: string,
    reqPath: string,
    origin: string,
    contentDir: string,
  ) => { html: string; dataset: LiveDatasetShape };
  renderLiveUnifiedSitemap: (origin: string, contentDir: string) => string;
  renderLiveLanguageSitemap: (origin: string, lang: 'mr' | 'hi' | 'en', contentDir: string) => string;
  renderLiveSitemapIndex: (origin: string) => string;
  renderLiveRobotsTxt: (origin: string) => string;
}

const SITEMAP_LANG_ROUTES = new Set(['mr', 'hi', 'en']);

function resolveContentDir(): string {
  const configured = process.env.CONTENT_DIR?.trim();
  if (configured) {
    return path.resolve(__dirname, configured);
  }
  return path.resolve(__dirname, 'content-data');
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

function resolveSafePrerenderedFile(distDir: string, reqPath: string): string | null {
  const normalized = reqPath.replace(/^\/+/, '').replace(/\/+$/, '');
  if (!normalized) {
    const rootHtml = path.join(distDir, 'index.html');
    return fs.existsSync(rootHtml) ? rootHtml : null;
  }

  // Prevent directory traversal outside distDir
  const candidate = path.resolve(distDir, normalized, 'index.html');
  if (!candidate.startsWith(distDir + path.sep)) {
    return null;
  }
  return fs.existsSync(candidate) ? candidate : null;
}

function rewriteOrigin(content: string, buildOrigin: string, liveOrigin: string): string {
  if (!liveOrigin) return content;
  let result = content;
  const knownOrigins = Array.from(
    new Set([
      buildOrigin,
      'https://bhatkantiexpress.in',
      'https://boreal-sienna-wren-78.hostingersite.com',
    ].filter(Boolean)),
  );
  for (const originCandidate of knownOrigins) {
    if (originCandidate !== liveOrigin && result.includes(originCandidate)) {
      result = result.split(originCandidate).join(liveOrigin);
    }
  }
  return result;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);

  const PORT = Number(process.env.PORT) || 3000;
  const isProduction = process.env.NODE_ENV === 'production';
  const contentDir = resolveContentDir();

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });

    const loadDevRuntime = async (): Promise<ServerRuntimeModule> => {
      return (await vite.ssrLoadModule('/src/seo/serverRuntime.ts')) as unknown as ServerRuntimeModule;
    };

    // Read-only live merged content API for client sync
    app.get('/api/content', async (_req, res, next) => {
      try {
        const runtime = await loadDevRuntime();
        const dataset = runtime.loadLiveContentFromDisk(contentDir);
        res.status(200).set({ 'Cache-Control': 'no-cache' }).json(dataset);
      } catch (err) {
        next(err);
      }
    });

    // Dynamic XML sitemaps (unified, index, per-language) & robots.txt in development
    app.get('/sitemap.xml', async (req, res, next) => {
      try {
        const origin = resolveOrigin(req);
        const runtime = await loadDevRuntime();
        const xml = runtime.renderLiveUnifiedSitemap(origin, contentDir);
        res
          .status(200)
          .set({ 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'no-cache' })
          .end(xml);
      } catch (err) {
        next(err);
      }
    });

    app.get('/sitemap-index.xml', async (req, res, next) => {
      try {
        const origin = resolveOrigin(req);
        const runtime = await loadDevRuntime();
        const xml = runtime.renderLiveSitemapIndex(origin);
        res
          .status(200)
          .set({ 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'no-cache' })
          .end(xml);
      } catch (err) {
        next(err);
      }
    });

    app.get('/sitemap-:lang.xml', async (req, res, next) => {
      const lang = req.params.lang;
      if (!SITEMAP_LANG_ROUTES.has(lang)) return next();
      try {
        const origin = resolveOrigin(req);
        const runtime = await loadDevRuntime();
        const xml = runtime.renderLiveLanguageSitemap(origin, lang as 'mr' | 'hi' | 'en', contentDir);
        res
          .status(200)
          .set({ 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'no-cache' })
          .end(xml);
      } catch (err) {
        next(err);
      }
    });

    app.get('/robots.txt', async (req, res, next) => {
      try {
        const origin = resolveOrigin(req);
        const runtime = await loadDevRuntime();
        const txt = runtime.renderLiveRobotsTxt(origin);
        res
          .status(200)
          .set({ 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-cache' })
          .end(txt);
      } catch (err) {
        next(err);
      }
    });

    app.use(express.static(path.resolve(__dirname, 'public'), { index: false }));
    app.use(vite.middlewares);

    app.use(async (req, res, next) => {
      if (req.method !== 'GET') return next();
      try {
        const url = req.originalUrl;
        const origin = resolveOrigin(req);
        const templatePath = path.resolve(__dirname, 'index.html');
        let html = fs.readFileSync(templatePath, 'utf-8');
        html = await vite.transformIndexHtml(url, html);

        try {
          const runtime = await loadDevRuntime();
          const rendered = runtime.renderLiveSeoHtml(html, req.originalUrl, origin, contentDir);
          html = rendered.html;
        } catch (seoErr) {
          console.warn('[server] Dev SSR SEO render failed:', seoErr);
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
    const manifestPath = path.join(distDir, 'ssg-manifest.json');
    const runtimeBundlePath = path.join(distDir, 'server-runtime.mjs');

    const baseHtml = fs.existsSync(distHtmlPath) ? fs.readFileSync(distHtmlPath, 'utf-8') : '';
    let buildOrigin = 'https://bhatkantiexpress.in';

    if (fs.existsSync(manifestPath)) {
      try {
        const parsed = JSON.parse(fs.readFileSync(manifestPath, 'utf-8')) as SsgManifest;
        if (parsed.buildOrigin) buildOrigin = parsed.buildOrigin;
      } catch {
        // Keep default buildOrigin
      }
    }

    let prodRuntime: ServerRuntimeModule | null = null;
    if (fs.existsSync(runtimeBundlePath)) {
      try {
        prodRuntime = (await import(pathToFileURL(runtimeBundlePath).href)) as ServerRuntimeModule;
      } catch (err) {
        console.warn('[server] Could not load dist/server-runtime.mjs; falling back to static SSG:', err);
      }
    }

    const serveStaticXmlWithOrigin = (filename: string, req: express.Request, res: express.Response) => {
      const filePath = path.join(distDir, filename);
      if (!fs.existsSync(filePath)) {
        res.status(404).end('Not found');
        return;
      }
      const origin = resolveOrigin(req);
      const xml = fs.readFileSync(filePath, 'utf-8');
      res
        .status(200)
        .set({ 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'no-cache' })
        .end(rewriteOrigin(xml, buildOrigin, origin));
    };

    // Read-only live merged content API for Hostinger production
    app.get('/api/content', (_req, res) => {
      if (!prodRuntime) {
        res.status(503).json({ error: 'Live content runtime unavailable' });
        return;
      }
      const dataset = prodRuntime.loadLiveContentFromDisk(contentDir);
      res.status(200).set({ 'Cache-Control': 'no-cache' }).json(dataset);
    });

    // Dynamic XML sitemaps reflecting live uploaded JSON files without rebuilding
    app.get('/sitemap.xml', (req, res) => {
      if (prodRuntime) {
        const origin = resolveOrigin(req);
        const xml = prodRuntime.renderLiveUnifiedSitemap(origin, contentDir);
        res
          .status(200)
          .set({ 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'no-cache' })
          .end(xml);
        return;
      }
      serveStaticXmlWithOrigin('sitemap.xml', req, res);
    });

    app.get('/sitemap-index.xml', (req, res) => {
      if (prodRuntime) {
        const origin = resolveOrigin(req);
        const xml = prodRuntime.renderLiveSitemapIndex(origin);
        res
          .status(200)
          .set({ 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'no-cache' })
          .end(xml);
        return;
      }
      serveStaticXmlWithOrigin('sitemap-index.xml', req, res);
    });

    app.get('/sitemap-:lang.xml', (req, res, next) => {
      const lang = req.params.lang;
      if (!SITEMAP_LANG_ROUTES.has(lang)) return next();
      if (prodRuntime) {
        const origin = resolveOrigin(req);
        const xml = prodRuntime.renderLiveLanguageSitemap(
          origin,
          lang as 'mr' | 'hi' | 'en',
          contentDir,
        );
        res
          .status(200)
          .set({ 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'no-cache' })
          .end(xml);
        return;
      }
      serveStaticXmlWithOrigin(`sitemap-${lang}.xml`, req, res);
    });

    app.get('/robots.txt', (req, res) => {
      const origin = resolveOrigin(req);
      const txt = prodRuntime
        ? prodRuntime.renderLiveRobotsTxt(origin)
        : `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\nSitemap: ${origin}/sitemap-index.xml\n`;
      res
        .status(200)
        .set({ 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-cache' })
        .end(txt);
    });

    // Serve static JS/CSS/image assets directly without intercepting or redirecting directory routes
    app.use(express.static(distDir, { index: false, redirect: false }));

    // Explicitly serve prerendered HTML (including root-level /<business-slug>/index.html for default Marathi),
    // while dynamically rendering Hindi/English (?lang=hi|en), live JSON overrides, and newly uploaded JSON URLs.
    app.use((req, res, next) => {
      if (req.method !== 'GET') return next();
      const origin = resolveOrigin(req);
      const prerenderedFile = resolveSafePrerenderedFile(distDir, req.path);
      const queryLang = typeof req.query.lang === 'string' ? req.query.lang : '';
      const needsDynamicLang = queryLang === 'hi' || queryLang === 'en';

      if (prodRuntime) {
        try {
          const dataset = prodRuntime.loadLiveContentFromDisk(contentDir);
          if (dataset.hasLiveOverrides || needsDynamicLang || !prerenderedFile) {
            const { html } = prodRuntime.renderLiveSeoHtml(
              baseHtml,
              req.originalUrl,
              origin,
              contentDir,
            );
            res
              .status(200)
              .set({ 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' })
              .end(html);
            return;
          }
        } catch (seoErr) {
          console.warn('[server] Production live SEO render failed:', seoErr);
        }
      }

      const rawHtml = prerenderedFile ? fs.readFileSync(prerenderedFile, 'utf-8') : baseHtml;
      const html = rewriteOrigin(rawHtml, buildOrigin, origin);
      res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(html);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
