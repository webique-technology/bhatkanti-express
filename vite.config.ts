import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import {buildSync as esbuildSync} from 'esbuild';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {DEMO_BUSINESSES} from './src/data/businesses';
import {
  getAllPrerenderSubpaths,
  injectPrerenderedSeo,
  resolveRouteSeoMeta,
  SUPPORTED_LANGUAGES,
} from './src/seo/routeMeta';
import {
  generateLanguageSitemapXml,
  generateRobotsTxt,
  generateSitemapIndexXml,
  generateUnifiedSitemapXml,
} from './src/seo/sitemap';

const DEFAULT_SSG_ORIGIN = 'https://boreal-sienna-wren-78.hostingersite.com';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Build-time SSG Prerenderer, Automatic XML Sitemap Generator & Production Live-JSON Runtime:
      // 1. Copies src/assets into dist/src/assets
      // 2. Generates individual prerendered HTML files with full SEO metadata,
      //    OpenGraph/Twitter cards, canonical/hreflang links, and JSON-LD for
      //    every important route across Marathi (mr), Hindi (hi), and English (en)
      // 3. Automatically generates dist/sitemap.xml, dist/sitemap-index.xml,
      //    dist/sitemap-{mr,hi,en}.xml (with hreflang + image tags) & dist/robots.txt
      // 4. Bundles dist/server-runtime.mjs so Hostinger Node.js production can read
      //    live JSON files and render dynamic SEO HTML & sitemaps without rebuilding
      {
        name: 'ssg-prerender-and-sitemap',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          if (!fs.existsSync(distDir)) {
            return;
          }

          // 1. Copy unbundled image assets
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          // 2. Prerender every important route across all 3 languages
          const templatePath = path.join(distDir, 'index.html');
          if (!fs.existsSync(templatePath)) {
            return;
          }
          const baseTemplate = fs.readFileSync(templatePath, 'utf-8');
          const envAppUrl = (process.env.APP_URL || '').trim();
          const isInternalPreviewUrl =
            /https?:\/\/ais-(dev|pre)-[a-z0-9-]+\.[a-z0-9.-]+\.run\.app/i.test(envAppUrl);
          const buildOrigin = (
            process.env.VITE_SITE_URL ||
            (!isInternalPreviewUrl && envAppUrl ? envAppUrl : '') ||
            DEFAULT_SSG_ORIGIN
          ).replace(/\/$/, '');
          const buildDate = new Date().toISOString().slice(0, 10);

          const subpaths = getAllPrerenderSubpaths();
          const generatedRoutes: string[] = [];

          for (const lang of SUPPORTED_LANGUAGES) {
            for (const sub of subpaths) {
              const routePath = sub === '/' ? `/${lang}/` : `/${lang}${sub}`;
              const meta = resolveRouteSeoMeta(routePath, buildOrigin);
              const prerenderedHtml = injectPrerenderedSeo(baseTemplate, meta, buildOrigin);

              const relDir = routePath.replace(/^\/+/, '').replace(/\/+$/, '');
              const outDir = path.join(distDir, relDir);
              fs.mkdirSync(outDir, {recursive: true});
              fs.writeFileSync(path.join(outDir, 'index.html'), prerenderedHtml, 'utf-8');
              generatedRoutes.push(meta.fullPath);
            }
          }

          // Prerender direct root-level Business Profile HTML files (/<business-slug>/index.html)
          // in default Marathi so View Source and static hosts serve business-specific SEO & JSON-LD before JS loads.
          for (const biz of DEMO_BUSINESSES) {
            const rootBizPath = `/${biz.slug}`;
            const meta = resolveRouteSeoMeta(rootBizPath, buildOrigin);
            const prerenderedHtml = injectPrerenderedSeo(baseTemplate, meta, buildOrigin);
            const outDir = path.join(distDir, biz.slug);
            fs.mkdirSync(outDir, {recursive: true});
            fs.writeFileSync(path.join(outDir, 'index.html'), prerenderedHtml, 'utf-8');
          }

          // Prerender root dist/index.html with default Marathi Home SEO metadata
          const rootHomeMeta = resolveRouteSeoMeta('/mr/', buildOrigin);
          fs.writeFileSync(
            templatePath,
            injectPrerenderedSeo(baseTemplate, rootHomeMeta, buildOrigin),
            'utf-8',
          );

          // 3. Automatically generate unified sitemap, sitemap index, language sitemaps & robots.txt
          const sitemapFiles = ['sitemap.xml', 'sitemap-index.xml'];
          fs.writeFileSync(
            path.join(distDir, 'sitemap.xml'),
            generateUnifiedSitemapXml(buildOrigin, buildDate),
            'utf-8',
          );
          fs.writeFileSync(
            path.join(distDir, 'sitemap-index.xml'),
            generateSitemapIndexXml(buildOrigin, buildDate),
            'utf-8',
          );
          for (const lang of SUPPORTED_LANGUAGES) {
            const filename = `sitemap-${lang}.xml`;
            fs.writeFileSync(
              path.join(distDir, filename),
              generateLanguageSitemapXml(buildOrigin, lang, buildDate),
              'utf-8',
            );
            sitemapFiles.push(filename);
          }

          fs.writeFileSync(
            path.join(distDir, 'robots.txt'),
            generateRobotsTxt(buildOrigin),
            'utf-8',
          );

          // 4. Bundle standalone Node.js runtime for live Hostinger JSON content & dynamic SEO/sitemaps
          esbuildSync({
            entryPoints: [path.resolve(__dirname, 'src/seo/serverRuntime.ts')],
            outfile: path.join(distDir, 'server-runtime.mjs'),
            bundle: true,
            format: 'esm',
            platform: 'node',
            target: 'node20',
            logLevel: 'silent',
          });

          fs.writeFileSync(
            path.join(distDir, 'ssg-manifest.json'),
            JSON.stringify({
              buildOrigin,
              generatedAt: new Date().toISOString(),
              routeCount: generatedRoutes.length,
              sitemaps: sitemapFiles,
              routes: generatedRoutes,
            }),
            'utf-8',
          );
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
