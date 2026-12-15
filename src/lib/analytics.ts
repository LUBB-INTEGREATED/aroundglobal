// Conversion events + UTM capture (owner checklist items 9–11).
//
// Provider-agnostic: events go to Plausible and/or Umami when their script is
// loaded (see loadAnalyticsScript), and are always pushed to window.agEvents so
// they can be inspected before a provider is chosen. Nothing here talks to Google.
//
// Every event carries the page path, the page language and the visitor's UTM
// values (captured once per browser session from the landing URL).

type Props = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: Props }) => void;
    umami?: { track: (event: string, data?: Props) => void };
    agEvents?: Array<{ event: string; props: Props; at: string }>;
  }
}

export type AnalyticsEvent =
  | 'whatsapp_click'
  | 'quote_form_submit'
  | 'tender_upload'
  | 'wechat_qr_view'
  | 'calculator_complete'
  | 'file_view'
  | 'file_download';

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign'] as const;
const UTM_STORE = 'ag_utm';

export type Utm = Partial<Record<(typeof UTM_KEYS)[number], string>>;

/** Read utm_* from the landing URL and keep them for the rest of the session. */
export function captureUtm(): void {
  if (typeof window === 'undefined') return;
  const params = new URLSearchParams(window.location.search);
  const found: Utm = {};
  for (const key of UTM_KEYS) {
    const value = params.get(key);
    if (value) found[key] = value.slice(0, 100);
  }
  if (Object.keys(found).length === 0) return;
  try {
    sessionStorage.setItem(UTM_STORE, JSON.stringify(found));
  } catch {
    /* storage blocked (private mode / in-app browser): events just lack UTM */
  }
}

export function getUtm(): Utm {
  if (typeof window === 'undefined') return {};
  try {
    return JSON.parse(sessionStorage.getItem(UTM_STORE) || '{}') as Utm;
  } catch {
    return {};
  }
}

export function currentLang(): 'ar' | 'en' {
  if (typeof window === 'undefined') return 'ar';
  return window.location.pathname === '/en' || window.location.pathname.startsWith('/en/') ? 'en' : 'ar';
}

export function track(event: AnalyticsEvent, props: Props = {}): void {
  if (typeof window === 'undefined') return;
  const full: Props = { page: window.location.pathname, lang: currentLang(), ...getUtm(), ...props };
  try {
    window.plausible?.(event, { props: full });
    window.umami?.track(event, full);
  } catch {
    /* analytics must never break the page */
  }
  (window.agEvents ||= []).push({ event, props: full, at: new Date().toISOString() });
}

/** Where on the page a WhatsApp link sits, for the whatsapp_click "location" prop. */
function linkLocation(el: Element): string {
  const tagged = el.closest('[data-wa-location]');
  if (tagged) return tagged.getAttribute('data-wa-location') || 'page';
  if (el.closest('header')) return 'top';
  if (el.closest('footer')) return 'footer';
  return 'page';
}

/** Append page + UTM to the "المصدر / Source" line of a wa.me message, at click time. */
export function withSourceLine(href: string): string {
  try {
    const url = new URL(href);
    const text = url.searchParams.get('text') || '';
    const lang = currentLang();
    const utm = getUtm();
    const utmPart = UTM_KEYS.map((k) => utm[k]).filter(Boolean).join(' / ');
    const extra = [window.location.pathname, utmPart].filter(Boolean).join(' · ');
    if (text.includes(extra)) return href;
    const label = lang === 'ar' ? 'المصدر:' : 'Source:';
    const lines = text.split('\n');
    const idx = lines.findIndex((l) => l.includes(label));
    if (idx >= 0) lines[idx] = `${lines[idx]} · ${extra}`;
    else lines.push(`${lang === 'ar' ? '• المصدر:' : '• Source:'} ${extra}`);
    // encodeURIComponent (not searchParams.set) keeps spaces as %20: WhatsApp can show "+" literally
    return `${url.origin}${url.pathname}?text=${encodeURIComponent(lines.join('\n'))}`;
  } catch {
    return href;
  }
}

/**
 * One listener for the whole site:
 * - any wa.me link: adds page + UTM to the message, fires whatsapp_click
 * - any element with data-track="<event>": fires that event on click
 * - any element with data-track-view="<event>": fires once when first seen
 */
export function installTracking(): void {
  if (typeof window === 'undefined') return;
  captureUtm();

  document.addEventListener(
    'click',
    (e) => {
      const target = e.target as Element | null;
      if (!target) return;
      const tracked = target.closest('[data-track]');
      if (tracked) track(tracked.getAttribute('data-track') as AnalyticsEvent);
      const link = target.closest('a[href^="https://wa.me/"]') as HTMLAnchorElement | null;
      if (link) {
        link.href = withSourceLine(link.href);
        track('whatsapp_click', { location: linkLocation(link) });
      }
    },
    true,
  );

  const seen = new WeakSet<Element>();
  const io =
    'IntersectionObserver' in window
      ? new IntersectionObserver((entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting || seen.has(entry.target)) continue;
            seen.add(entry.target);
            track(entry.target.getAttribute('data-track-view') as AnalyticsEvent);
          }
        }, { threshold: 0.5 })
      : null;
  const observeAll = () => document.querySelectorAll('[data-track-view]').forEach((el) => io?.observe(el));
  observeAll();
  // client-side navigation swaps pages without reload: re-scan when the DOM changes
  new MutationObserver(observeAll).observe(document.body, { childList: true, subtree: true });
}

/**
 * Loads the chosen analytics script once the owner picks a provider (item 9:
 * cost to be approved first). Configure at build time, e.g. in Vercel env:
 *   VITE_ANALYTICS=plausible  VITE_ANALYTICS_SRC=/stats/js/script.js  VITE_ANALYTICS_DOMAIN=aroundglobal.co
 *   VITE_ANALYTICS=umami      VITE_ANALYTICS_SRC=/stats/script.js     VITE_ANALYTICS_ID=<website id>
 * Serve the script from our own domain (Vercel rewrite) so it loads in China.
 */
export function loadAnalyticsScript(): void {
  const env = import.meta.env;
  const provider = env.VITE_ANALYTICS as string | undefined;
  const src = env.VITE_ANALYTICS_SRC as string | undefined;
  if (!provider || !src || typeof document === 'undefined') return;
  const s = document.createElement('script');
  s.defer = true;
  s.src = src;
  if (provider === 'plausible' && env.VITE_ANALYTICS_DOMAIN) s.dataset.domain = env.VITE_ANALYTICS_DOMAIN as string;
  if (provider === 'umami' && env.VITE_ANALYTICS_ID) s.dataset.websiteId = env.VITE_ANALYTICS_ID as string;
  document.head.appendChild(s);
}
