// Build step: writes one static HTML file per route (Arabic + English), plus
// 404.html and the crawl files, so every page ships its content, title,
// description, canonical, hreflang and JSON-LD without needing JavaScript.
// Runs after `vite build` and the SSR build (see package.json "build").
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { getRouteSeo, renderSeoHeadTags } from '../src/seo/metadata.ts';
import { BASE_ROUTES, buildLlmsTxt, buildRobotsTxt, buildSitemapXml } from '../src/seo/siteFiles.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const origin = (process.env.APP_URL || 'https://www.aroundglobal.co').replace(/\/+$/, '');

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf-8');
const { render } = await import(pathToFileURL(path.join(root, 'dist-ssr/entry-server.js')).href);

function page(routePath: string): string {
  const seo = getRouteSeo(routePath, origin);
  return template
    .replace(/<html\s+lang="[^"]*"\s+dir="[^"]*"\s*>/i, `<html lang="${seo.lang}" dir="${seo.dir}">`)
    .replace(/<!--ssr-head-start-->[\s\S]*?<!--ssr-head-end-->/, renderSeoHeadTags(seo, origin))
    .replace('<!--ssr-outlet-->', render(routePath));
}

function write(file: string, html: string) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}

const notFound = page('/__not-found__');
let count = 0;
for (const base of BASE_ROUTES) {
  for (const routePath of [base, base === '/' ? '/en' : `/en${base}`]) {
    const seo = getRouteSeo(routePath, origin);
    if (seo.isNotFound) throw new Error(`Route has no SEO entry: ${routePath}`);
    const file = routePath === '/' ? path.join(dist, 'index.html') : path.join(dist, routePath, 'index.html');
    write(file, page(routePath));
    count++;
  }
}
write(path.join(dist, '404.html'), notFound);
fs.writeFileSync(path.join(dist, 'sitemap.xml'), buildSitemapXml(origin));
fs.writeFileSync(path.join(dist, 'robots.txt'), buildRobotsTxt(origin));
fs.writeFileSync(path.join(dist, 'llms.txt'), buildLlmsTxt(origin));
console.log(`prerendered ${count} pages + 404.html for ${origin}`);
