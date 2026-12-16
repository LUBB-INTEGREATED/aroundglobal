import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import dotenv from 'dotenv';
import { getRouteSeo, renderSeoHeadTags } from './src/seo/metadata.ts';
import { buildLlmsTxt, buildRobotsTxt, buildSitemapXml } from './src/seo/siteFiles.ts';
import submitHandler from './api/submit.ts';
import suppliersHandler from './api/suppliers.ts';
import supplierHandler from './api/supplier.ts';
import { loadPageData } from './api/_lib/pageData.ts';
import { pageDataScript } from './src/lib/suppliers.ts';

dotenv.config({ path: ['.env.local', '.env'], quiet: true });

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

function getBaseUrl(req: express.Request): string {
  if (process.env.APP_URL) {
    return process.env.APP_URL.replace(/\/+$/, '');
  }
  const proto = (req.headers['x-forwarded-proto'] as string) || req.protocol || 'https';
  const host = req.headers.host || 'www.aroundglobal.co';
  return `${proto}://${host}`;
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');

  let viteServer: import('vite').ViteDevServer | null = null;

  // Supplier directory API (Vercel runs api/suppliers.ts and api/supplier.ts in production).
  // Registered before Vite, which would otherwise serve the source file at /api/supplier.
  app.get('/api/suppliers', (req, res) => void suppliersHandler(req, res));
  app.get('/api/supplier', (req, res) => void supplierHandler(req, res));

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    viteServer = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(viteServer.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { index: false }));
  }

  // Form endpoint (Vercel runs api/submit.ts as a function in production)
  app.post('/api/submit', express.json({ limit: '6mb' }), (req, res) => {
    void submitHandler(req, res);
  });

  // The old made-up Canton Fair list moved to the real directory (same 301 as vercel.json)
  app.get(['/tools/canton-fair-directory', '/en/tools/canton-fair-directory'], (req, res) => {
    res.redirect(301, req.path.startsWith('/en/') ? '/en/suppliers' : '/suppliers');
  });

  // SEO Crawl Endpoints
  app.get('/robots.txt', (req, res) => {
    const origin = getBaseUrl(req);
    res.type('text/plain; charset=utf-8').send(buildRobotsTxt(origin));
  });

  app.get('/sitemap.xml', (req, res) => {
    const origin = getBaseUrl(req);
    res.type('application/xml; charset=utf-8').send(buildSitemapXml(origin));
  });

  app.get('/llms.txt', (req, res) => {
    const origin = getBaseUrl(req);
    res.type('text/plain; charset=utf-8').send(buildLlmsTxt(origin));
  });

  // SSR Route Handler for all Arabic & English pages
  app.use(async (req, res, next) => {
    if (req.method !== 'GET') return next();
    // Skip static asset paths with extensions
    if (/\.[a-zA-Z0-9]{2,6}$/.test(req.path)) return next();

    try {
      const url = req.originalUrl;
      const origin = getBaseUrl(req);
      const search = req.originalUrl.includes('?') ? req.originalUrl.slice(req.originalUrl.indexOf('?')) : '';
      const data = await loadPageData(req.path, search);
      const seo = getRouteSeo(req.path, origin, data);
      const headTags = renderSeoHeadTags(seo, origin);

      let template: string;
      let appHtml: string;

      if (!isProduction && viteServer) {
        const indexPath = path.resolve(__dirname, 'index.html');
        template = fs.readFileSync(indexPath, 'utf-8');
        template = await viteServer.transformIndexHtml(url, template);
        const mod = await viteServer.ssrLoadModule('/src/entry-server.tsx');
        appHtml = mod.render(req.path, data);
      } else {
        const distIndex = path.resolve(__dirname, 'dist/index.html');
        const fallbackIndex = path.resolve(__dirname, 'index.html');
        template = fs.readFileSync(fs.existsSync(distIndex) ? distIndex : fallbackIndex, 'utf-8');
        const ssrEntryPath = path.resolve(__dirname, 'dist-ssr/entry-server.js');
        if (fs.existsSync(ssrEntryPath)) {
          const mod = await import(ssrEntryPath);
          appHtml = mod.render(req.path, data);
        } else {
          const mod = await import('./src/entry-server.tsx');
          appHtml = mod.render(req.path, data);
        }
      }

      const finalHtml = template
        .replace(/<html\s+lang="[^"]*"\s+dir="[^"]*"\s*>/i, `<html lang="${seo.lang}" dir="${seo.dir}">`)
        .replace(/<!--ssr-head-start-->[\s\S]*?<!--ssr-head-end-->/, headTags)
        .replace('<!--ssr-outlet-->', appHtml + pageDataScript(data));

      const missingSupplier = data?.supplier === null;
      res.status(seo.isNotFound || missingSupplier ? 404 : 200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(finalHtml);
    } catch (err) {
      if (viteServer && err instanceof Error) {
        viteServer.ssrFixStacktrace(err);
      }
      next(err);
    }
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Around Global SSR server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
