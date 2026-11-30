import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { CONTACT } from './src/data/assets.ts';
import { GUIDES, SERVICES_LIST } from './src/data/content.ts';
import { getRouteSeo, renderSeoHeadTags } from './src/seo/metadata.ts';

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

function buildSitemapXml(origin: string): string {
  const baseRoutes = [
    '/',
    '/services',
    ...SERVICES_LIST.map((s) => `/services/${s.slug}`),
    '/how-we-work',
    '/who-we-serve',
    '/confidentiality',
    '/case-studies',
    ...GUIDES.map((g) => `/guides/${g.slug}`),
    '/about',
    '/contact',
  ];

  const today = new Date().toISOString().split('T')[0];

  const urls = baseRoutes
    .flatMap((route) => {
      const arLoc = route === '/' ? `${origin}/` : `${origin}${route}`;
      const enLoc = route === '/' ? `${origin}/en` : `${origin}/en${route}`;
      const priority = route === '/' ? '1.0' : route.startsWith('/services') ? '0.9' : '0.8';

      return [arLoc, enLoc].map(
        (loc) => `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
    <xhtml:link rel="alternate" hreflang="ar" href="${arLoc}" />
    <xhtml:link rel="alternate" hreflang="en" href="${enLoc}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${arLoc}" />
  </url>`
      );
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>`;
}

function buildLlmsTxt(origin: string): string {
  return `# Around Global Import & Export (حول العالم للاستيراد والتصدير)

> Your private purchasing office in China (Guangzhou) since 2022 — your deal and your suppliers stay strictly between us.
> مكتب مشترياتك الخاص في الصين (قوانغجو) منذ 2022 — صفقتك ومورّدوك سرّ بيننا.

## Company Facts
- Founded: 2022 in Guangzhou, China (minutes from the Canton Fair)
- CEO: ${CONTACT.ceoEn} (${CONTACT.ceoAr})
- Track Record: 1,000+ clients & traders served · 370+ containers inspected & shipped · 100% confidentiality · trilingual team (Arabic, Chinese, English)
- Primary Markets: Saudi Arabia (Jeddah, Dammam, Riyadh), UAE (Jebel Ali, Khalifa, Dubai), Yemen (Aden, Hodeidah, Mukalla), Morocco & Algeria (Casablanca, Tangier-Med, Algiers, Oran)
- Audience: Serious commercial deals & projects — wholesale traders, contractors & villa owners, private-label (OEM) brands, government tenders
- Contact: WhatsApp/Phone/WeChat ${CONTACT.phoneDisplay} · ${CONTACT.email} · ${CONTACT.websiteDisplay}

## Core Services
${SERVICES_LIST.map((s) => `- ${s.title.en} (${s.title.ar}): ${origin}/services/${s.slug}`).join('\n')}

## Field Intelligence Guides
${GUIDES.map((g) => `- ${g.title.en} (${g.title.ar}): ${origin}/guides/${g.slug}`).join('\n')}

## Compliance & Certificates Issued Pre-Sailing
- SABER (PCoC & SCoC), SASO, G-Mark, ECAS, EQM, CE, COC, Certificate of Origin

## Confidentiality & Financial Safety
- Default NDA protection; client identities and supplier names are never published.
- Payments processed exclusively through the official corporate company bank account.
- Live video office & warehouse verification available in Guangzhou before any commitment.
`;
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');

  let viteServer: import('vite').ViteDevServer | null = null;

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

  // SEO Crawl Endpoints
  app.get('/robots.txt', (req, res) => {
    const origin = getBaseUrl(req);
    res
      .type('text/plain; charset=utf-8')
      .send(`User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);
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
      const seo = getRouteSeo(req.path, origin);
      const headTags = renderSeoHeadTags(seo, origin);

      let template: string;
      let appHtml: string;

      if (!isProduction && viteServer) {
        const indexPath = path.resolve(__dirname, 'index.html');
        template = fs.readFileSync(indexPath, 'utf-8');
        template = await viteServer.transformIndexHtml(url, template);
        const mod = await viteServer.ssrLoadModule('/src/entry-server.tsx');
        appHtml = mod.render(req.path);
      } else {
        const distIndex = path.resolve(__dirname, 'dist/index.html');
        const fallbackIndex = path.resolve(__dirname, 'index.html');
        template = fs.readFileSync(fs.existsSync(distIndex) ? distIndex : fallbackIndex, 'utf-8');
        const ssrEntryPath = path.resolve(__dirname, 'dist-ssr/entry-server.js');
        if (fs.existsSync(ssrEntryPath)) {
          const mod = await import(ssrEntryPath);
          appHtml = mod.render(req.path);
        } else {
          const mod = await import('./src/entry-server.tsx');
          appHtml = mod.render(req.path);
        }
      }

      const finalHtml = template
        .replace(/<html\s+lang="[^"]*"\s+dir="[^"]*"\s*>/i, `<html lang="${seo.lang}" dir="${seo.dir}">`)
        .replace(/<!--ssr-head-start-->[\s\S]*?<!--ssr-head-end-->/, headTags)
        .replace('<!--ssr-outlet-->', appHtml);

      res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(finalHtml);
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
