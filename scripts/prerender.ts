// Build step: writes one static HTML file per route (Arabic + English), plus
// 404.html and the crawl files, so every page ships its content, title,
// description, canonical, hreflang and JSON-LD without needing JavaScript.
// Runs after `vite build` and the SSR build (see package.json "build").
import fs from 'node:fs';
import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { getRouteSeo, renderSeoHeadTags } from '../src/seo/metadata.ts';
import { BASE_ROUTES, buildLlmsTxt, buildRobotsTxt, buildSitemapXml } from '../src/seo/siteFiles.ts';
import { pageDataScript, type PageData } from '../src/lib/suppliers.ts';
import { allPublishedSuppliers, closeDatabase, hasDatabase, listSuppliers } from '../api/_lib/suppliers.ts';

dotenv.config({ path: ['.env.local', '.env'], quiet: true });

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const origin = (process.env.APP_URL || 'https://www.aroundglobal.co').replace(/\/+$/, '');

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf-8');
const { render } = await import(pathToFileURL(path.join(root, 'dist-ssr/entry-server.js')).href);

function page(routePath: string, data?: PageData): string {
  const seo = getRouteSeo(routePath, origin, data);
  return template
    .replace(/<html\s+lang="[^"]*"\s+dir="[^"]*"\s*>/i, `<html lang="${seo.lang}" dir="${seo.dir}">`)
    .replace(/<!--ssr-head-start-->[\s\S]*?<!--ssr-head-end-->/, renderSeoHeadTags(seo, origin))
    .replace('<!--ssr-outlet-->', render(routePath, data) + pageDataScript(data));
}

const both = (base: string) => [base, base === '/' ? '/en' : `/en${base}`];

function write(file: string, html: string) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}

// Supplier directory data (skipped when the build has no DATABASE_URL: the
// directory page then loads its results in the browser).
const routeData = new Map<string, PageData>();
const supplierRoutes: string[] = [];
if (hasDatabase()) {
  const firstPage = await listSuppliers({ page: 1 });
  routeData.set('/suppliers', { suppliers: firstPage });
  for (const s of await allPublishedSuppliers()) {
    const route = `/suppliers/${s.slug}`;
    supplierRoutes.push(route);
    routeData.set(route, { supplier: s });
  }
  await closeDatabase();
} else {
  console.warn('prerender: DATABASE_URL not set, supplier pages are not prerendered');
}

const notFound = page('/__not-found__');
let count = 0;
for (const base of [...BASE_ROUTES, ...supplierRoutes]) {
  for (const routePath of both(base)) {
    const data = routeData.get(base);
    const seo = getRouteSeo(routePath, origin, data);
    if (seo.isNotFound) throw new Error(`Route has no SEO entry: ${routePath}`);
    const file = routePath === '/' ? path.join(dist, 'index.html') : path.join(dist, routePath, 'index.html');
    write(file, page(routePath, data));
    count++;
  }
}
// Shell for suppliers published after this build (vercel.json rewrites unknown
// /suppliers/<slug> here; the page loads the supplier in the browser, noindex).
for (const routePath of both('/suppliers/_shell')) {
  write(path.join(dist, routePath, 'index.html'), page(routePath));
}
write(path.join(dist, '404.html'), notFound);
fs.writeFileSync(path.join(dist, 'sitemap.xml'), buildSitemapXml(origin, supplierRoutes));
fs.writeFileSync(path.join(dist, 'robots.txt'), buildRobotsTxt(origin));
fs.writeFileSync(path.join(dist, 'llms.txt'), buildLlmsTxt(origin));
console.log(`prerendered ${count} pages (${supplierRoutes.length} suppliers × 2) + 404.html for ${origin}`);
