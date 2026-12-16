// Crawl files and the full route list, shared by the dev server (server.ts)
// and the build-time prerender (scripts/prerender.ts).
import { CONTACT } from '../data/assets.ts';
import { PILLAR_GUIDES } from '../data/guides.ts';
import { MARKETS_PAGES } from '../data/markets.ts';
import { FULL_SERVICES } from '../data/services.ts';

export const BASE_ROUTES: string[] = [
  '/',
  '/services',
  ...FULL_SERVICES.map((s) => `/services/${s.slug}`),
  ...MARKETS_PAGES.map((m) => `/markets/${m.slug}`),
  '/tools',
  '/suppliers',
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


export function buildRobotsTxt(origin: string): string {
  return `# Around Global Trading Co. — Search & AI Discovery Policy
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

/**
 * extraRoutes: database pages known at build time (e.g. /suppliers/<slug>).
 * One sitemap holds at most 50,000 URLs (two per route here); past ~24,000
 * suppliers this must become a sitemap index.
 */
export function buildSitemapXml(origin: string, extraRoutes: string[] = []): string {
  const baseRoutes = [...BASE_ROUTES, ...extraRoutes];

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
              route.startsWith('/tools') ||
              route === '/suppliers'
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

export function buildLlmsTxt(origin: string): string {
  return `# Around Global Trading Co. (حول العالم للاستيراد والتصدير)

> Your private purchasing office in China (Guangzhou) since 2022 — your deal and your suppliers stay strictly between us.
> مكتب مشترياتك الخاص في الصين (جوانزو) منذ 2022 — صفقتك ومورّدوك سرّ بيننا.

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
- [Supplier directory (دليل الموردين والمصانع)](${origin}/suppliers): search Chinese suppliers and factories by product, city and company type; each supplier has its own page.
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

