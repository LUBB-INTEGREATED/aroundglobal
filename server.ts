import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { CONTACT } from './src/data/assets.ts';
import { PILLAR_GUIDES } from './src/data/guides.ts';
import { MARKETS_PAGES } from './src/data/markets.ts';
import { FULL_SERVICES } from './src/data/services.ts';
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

function buildRobotsTxt(origin: string): string {
  return `# Around Global Import & Export — Search & AI Discovery Policy
User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: *
Allow: /

Sitemap: ${origin}/sitemap.xml
`;
}

function buildSitemapXml(origin: string): string {
  // Exact 38 base routes x 2 languages (ar + en) = 76 bilingual URLs
  const baseRoutes = [
    '/',
    '/services',
    ...FULL_SERVICES.map((s) => `/services/${s.slug}`),
    ...MARKETS_PAGES.map((m) => `/markets/${m.slug}`),
    '/tools',
    '/tools/canton-fair-directory',
    '/tools/china-exhibitions',
    '/tools/china-industrial-hubs',
    '/tools/shipping-cbm-calculator',
    '/tools/import-readiness-calculator',
    '/tools/china-trip-planner',
    '/guides',
    ...PILLAR_GUIDES.map((g) => `/guides/${g.slug}`),
    '/how-we-work',
    '/who-we-serve',
    '/confidentiality',
    '/case-studies',
    '/about',
    '/contact',
    '/privacy-policy',
  ];

  const today = new Date().toISOString().split('T')[0];

  const urls = baseRoutes
    .flatMap((route) => {
      const arLoc = route === '/' ? `${origin}/` : `${origin}${route}`;
      const enLoc = route === '/' ? `${origin}/en` : `${origin}/en${route}`;
      const priority =
        route === '/'
          ? '1.0'
          : route.startsWith('/services') ||
              route.startsWith('/markets') ||
              route.startsWith('/tools')
            ? '0.9'
            : route.startsWith('/guides')
              ? '0.85'
              : '0.8';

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
- Positioning: Private on-the-ground purchasing, factory verification, pre-shipment QC, and container consolidation office for serious commercial deals & projects (no published fees, commissions, or MOQs).
- Primary Markets: Saudi Arabia (Jeddah, Dammam, Riyadh), UAE (Jebel Ali, Khalifa, Dubai), Yemen (Aden, Hodeidah, Mukalla), Morocco & Algeria (Casablanca, Tangier-Med, Algiers, Oran)
- Confidentiality & Payment Policy: Default NDA protection (client and supplier names are never disclosed); payments strictly through the official corporate company bank account; live Guangzhou video verification available before commitment.
- Contact: WhatsApp/Phone/WeChat ${CONTACT.phoneDisplay} · ${CONTACT.email} · ${CONTACT.websiteDisplay}

## Specialized Services (9 Dedicated Pages)
- [Services Hub — مركز الخدمات](${origin}/services): Filterable overview of all 9 Guangzhou purchasing, QC, logistics, OEM, villa, and B2G tender services.
${FULL_SERVICES.map((s) => `- [${s.title.en} (${s.title.ar})](${origin}/services/${s.slug}): ${s.subtitle.en}`).join('\n')}

## Dedicated Regional Markets (4 Dedicated Pages)
${MARKETS_PAGES.map((m) => `- [${m.title.en} (${m.title.ar})](${origin}/markets/${m.slug}): ${m.heroTitle.en}`).join('\n')}

## Trade Intelligence Hub & Interactive Importer Tools (7 Pages)
- [Trade Intelligence & Tools Hub (أدوات وأدلة التاجر)](${origin}/tools): Unified hub linking all 6 free bilingual China trade directories, calculators & trip planners.
- [Canton Fair Verified Factory Finder (دليل مصانع معرض كانتون)](${origin}/tools/canton-fair-directory): NDA-safe searchable Phases 1–3 factory & hall directory with shortlist builder, CSV export & USCC audit dispatch.
- [China Trade Shows Directory (دليل معارض الصين التجارية)](${origin}/tools/china-exhibitions): 14 flagship China exhibitions across 6 cities with dates, venues & 1-click copy Chinese taxi addresses (中文地址).
- [China Industrial Hubs & Sectors Map (خريطة المدن الصناعية الصينية)](${origin}/tools/china-industrial-hubs): Interactive guide to 8 manufacturing hubs (Guangzhou, Foshan, Shenzhen, Guzhen, Shuitou, Yiwu, Ningbo, Shanghai) & 6 sourcing verticals.
- [CBM Container Calculator & Freight Corridors (حاسبة CBM ومسارات الشحن)](${origin}/tools/shipping-cbm-calculator): Multi-row CBM & container load calculator (LCL / 20ft GP / 40ft GP / 40ft HQ) plus GCC & North Africa maritime lane tracker.
- [China Import Readiness Calculator (حاسبة جاهزية الاستيراد)](${origin}/tools/import-readiness-calculator): Free 4-step tool mapping mandatory certificates (SABER, ECAS, COC), recommended container mode, and lead times before ordering.
- [China Business Trip & Field Support Planner (منظّم رحلة العمل للصين)](${origin}/tools/china-trip-planner): Interactive Guangzhou & Foshan visit configurator for invitation letters, airport pickup, private driver, bilingual interpreter & sample consolidation.

## Field Intelligence Guides (8 Pillar Playbooks)
- [Field Intelligence Hub — مركز الأدلة الميدانية](${origin}/guides): Category-filterable library of all 8 bilingual China import guides.
${PILLAR_GUIDES.map((g) => `- [${g.title.en} (${g.title.ar})](${origin}/guides/${g.slug}): ${g.excerpt.en}`).join('\n')}

## Key Company & Trust Pages
- [How We Work](${origin}/how-we-work): 4-station protected deal workflow from Guangzhou to your warehouse.
- [Who We Serve](${origin}/who-we-serve): Four tracks for wholesale traders, contractors/villa owners, OEM brands, and government tenders.
- [Confidentiality Vault (NDA)](${origin}/confidentiality): Default NDA, official corporate bank channel, and live Guangzhou office verification.
- [Anonymized Case Dossiers](${origin}/case-studies): Client-anonymized multi-factory consolidation and villa container shipping dossiers.
- [About Around Global](${origin}/about): Our Guangzhou headquarters, CEO Abdullah Alsharhi, and trilingual team since 2022.
- [Contact Guangzhou Desk](${origin}/contact): Direct WhatsApp, phone, WeChat, and corporate email channels.
- [Privacy Policy & Official Bank Safety](${origin}/privacy-policy): Client & supplier NDA protection and corporate-bank-only payment policy.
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

      res.status(seo.isNotFound ? 404 : 200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(finalHtml);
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
