import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface SsgManifest {
  buildOrigin: string;
  generatedAt: string;
  routeCount: number;
  sitemaps?: string[];
  routes: string[];
}

const SITEMAP_LANG_ROUTES = new Set(['mr', 'hi', 'en']);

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
  if (!buildOrigin || buildOrigin === liveOrigin) return content;
  return content.split(buildOrigin).join(liveOrigin);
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

    // Dynamic XML sitemaps (unified, index, per-language) & robots.txt in development
    app.get('/sitemap.xml', async (req, res, next) => {
      try {
        const origin = resolveOrigin(req);
        const mod = await vite.ssrLoadModule('/src/seo/sitemap.ts');
        const xml = (mod.generateUnifiedSitemapXml as (origin: string) => string)(origin);
        res.status(200).set({ 'Content-Type': 'application/xml; charset=utf-8' }).end(xml);
      } catch (err) {
        next(err);
      }
    });

    app.get('/sitemap-index.xml', async (req, res, next) => {
      try {
        const origin = resolveOrigin(req);
        const mod = await vite.ssrLoadModule('/src/seo/sitemap.ts');
        const xml = (mod.generateSitemapIndexXml as (origin: string) => string)(origin);
        res.status(200).set({ 'Content-Type': 'application/xml; charset=utf-8' }).end(xml);
      } catch (err) {
        next(err);
      }
    });

    app.get('/sitemap-:lang.xml', async (req, res, next) => {
      const lang = req.params.lang;
      if (!SITEMAP_LANG_ROUTES.has(lang)) return next();
      try {
        const origin = resolveOrigin(req);
        const mod = await vite.ssrLoadModule('/src/seo/sitemap.ts');
        const xml = (mod.generateLanguageSitemapXml as (origin: string, l: string) => string)(
          origin,
          lang,
        );
        res.status(200).set({ 'Content-Type': 'application/xml; charset=utf-8' }).end(xml);
      } catch (err) {
        next(err);
      }
    });

    app.get('/robots.txt', async (req, res, next) => {
      try {
        const origin = resolveOrigin(req);
        const mod = await vite.ssrLoadModule('/src/seo/sitemap.ts');
        const txt = (mod.generateRobotsTxt as (origin: string) => string)(origin);
        res.status(200).set({ 'Content-Type': 'text/plain; charset=utf-8' }).end(txt);
      } catch (err) {
        next(err);
      }
    });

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
          const routeMetaMod = await vite.ssrLoadModule('/src/seo/routeMeta.ts');
          const meta = (routeMetaMod.resolveRouteSeoMeta as (p: string, o: string) => unknown)(
            req.path,
            origin,
          );
          html = (
            routeMetaMod.injectPrerenderedSeo as (h: string, m: unknown, o: string) => string
          )(html, meta, origin);
        } catch {
          // Serve base transformed HTML if SSR module load fails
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
        .set({ 'Content-Type': 'application/xml; charset=utf-8' })
        .end(rewriteOrigin(xml, buildOrigin, origin));
    };

    app.get('/sitemap.xml', (req, res) => serveStaticXmlWithOrigin('sitemap.xml', req, res));
    app.get('/sitemap-index.xml', (req, res) =>
      serveStaticXmlWithOrigin('sitemap-index.xml', req, res),
    );
    app.get('/sitemap-:lang.xml', (req, res, next) => {
      if (!SITEMAP_LANG_ROUTES.has(req.params.lang)) return next();
      serveStaticXmlWithOrigin(`sitemap-${req.params.lang}.xml`, req, res);
    });

    app.get('/robots.txt', (req, res) => {
      const origin = resolveOrigin(req);
      res
        .status(200)
        .set({ 'Content-Type': 'text/plain; charset=utf-8' })
        .end(
          `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\nSitemap: ${origin}/sitemap-index.xml\n`,
        );
    });

    // Serve static JS/CSS/image assets directly without intercepting directory index.html
    app.use(express.static(distDir, { index: false }));

    // Serve exact prerendered SSG HTML file per route, rewriting build origin to live request origin
    app.use((req, res, next) => {
      if (req.method !== 'GET') return next();
      const origin = resolveOrigin(req);
      const prerenderedFile = resolveSafePrerenderedFile(distDir, req.path);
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
