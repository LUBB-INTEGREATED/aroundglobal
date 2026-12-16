// Supplier directory: shared types, labels and client helpers.
// Safe to import from the browser: no database code lives here.

export type CompanyType = 'manufacturer' | 'trading' | 'manufacturer_trading' | 'other';
export type CompanySize = 'small' | 'medium' | 'large';

export interface Named {
  slug: string;
  ar: string;
  en: string;
}

export interface SupplierCard {
  slug: string;
  nameEn: string;
  nameAr: string | null;
  nameZh: string | null;
  city: Named | null;
  category: Named | null;
  companyType: CompanyType | null;
  size: CompanySize | null;
  foundedYear: number | null;
  cantonBooth: string | null;
  cantonPhase: number | null;
  productsAr: string | null;
  productsEn: string | null;
  verified: boolean;
  photo: string | null;
}

export interface SupplierDetail extends SupplierCard {
  aboutAr: string | null;
  aboutEn: string | null;
  photos: string[];
  verifiedOn: string | null;
  related: SupplierCard[];
}

export interface Facet extends Named {
  count: number;
}

export interface SupplierFilters {
  q?: string;
  category?: string;
  city?: string;
  type?: CompanyType;
  size?: CompanySize;
  verified?: boolean;
  page?: number;
}

export interface SupplierListResult {
  items: SupplierCard[];
  total: number;
  page: number;
  pageSize: number;
  facets: { categories: Facet[]; cities: Facet[] };
}

export const PAGE_SIZE = 24;

export const COMPANY_TYPES: CompanyType[] = ['manufacturer', 'manufacturer_trading', 'trading', 'other'];
export const COMPANY_SIZES: CompanySize[] = ['small', 'medium', 'large'];

export const COMPANY_TYPE_LABEL: Record<CompanyType, { ar: string; en: string }> = {
  manufacturer: { ar: 'مصنع', en: 'Manufacturer' },
  manufacturer_trading: { ar: 'مصنع وتجارة', en: 'Manufacturer & trader' },
  trading: { ar: 'شركة تجارية', en: 'Trading company' },
  other: { ar: 'أخرى', en: 'Other' },
};

export const COMPANY_SIZE_LABEL: Record<CompanySize, { ar: string; en: string }> = {
  small: { ar: 'صغيرة (أقل من 50)', en: 'Small (under 50)' },
  medium: { ar: 'متوسطة (50–500)', en: 'Medium (50–500)' },
  large: { ar: 'كبيرة (أكثر من 500)', en: 'Large (500+)' },
};

/** Reads filters from a query string; ignores anything unknown or malformed. */
export function parseFilters(search: string | URLSearchParams): SupplierFilters {
  const p = typeof search === 'string' ? new URLSearchParams(search) : search;
  const slug = (v: string | null) => (v && /^[a-z0-9-]{1,60}$/.test(v) ? v : undefined);
  const type = p.get('type') as CompanyType | null;
  const size = p.get('size') as CompanySize | null;
  const page = Number.parseInt(p.get('page') || '1', 10);
  const q = (p.get('q') || '').trim().slice(0, 80);
  return {
    q: q || undefined,
    category: slug(p.get('category')),
    city: slug(p.get('city')),
    type: type && COMPANY_TYPES.includes(type) ? type : undefined,
    size: size && COMPANY_SIZES.includes(size) ? size : undefined,
    verified: p.get('verified') === '1' || undefined,
    page: Number.isFinite(page) && page > 1 ? Math.min(page, 500) : 1,
  };
}

export function filtersToQuery(f: SupplierFilters): string {
  const p = new URLSearchParams();
  if (f.q) p.set('q', f.q);
  if (f.category) p.set('category', f.category);
  if (f.city) p.set('city', f.city);
  if (f.type) p.set('type', f.type);
  if (f.size) p.set('size', f.size);
  if (f.verified) p.set('verified', '1');
  if (f.page && f.page > 1) p.set('page', String(f.page));
  const s = p.toString();
  return s ? `?${s}` : '';
}

export function supplierName(s: Pick<SupplierCard, 'nameAr' | 'nameEn'>, lang: 'ar' | 'en'): string {
  return lang === 'ar' ? s.nameAr || s.nameEn : s.nameEn;
}

export async function fetchSuppliers(f: SupplierFilters, signal?: AbortSignal): Promise<SupplierListResult> {
  const res = await fetch(`/api/suppliers${filtersToQuery(f)}`, { signal });
  if (!res.ok) throw new Error(`suppliers ${res.status}`);
  return res.json();
}

export async function fetchSupplier(slug: string, signal?: AbortSignal): Promise<SupplierDetail | null> {
  const res = await fetch(`/api/supplier?slug=${encodeURIComponent(slug)}`, { signal });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`supplier ${res.status}`);
  return res.json();
}

/** Data a page needs at first render: filled by the build/SSR, then read from
 *  window.__AG_DATA__ when the browser hydrates the same page. */
export interface PageData {
  suppliers?: SupplierListResult;
  supplier?: SupplierDetail | null;
}

/** Serialises page data for an inline <script>, safe against "</script>". */
export function pageDataScript(data: PageData | undefined): string {
  if (!data || (!data.suppliers && data.supplier === undefined)) return '';
  return `<script>window.__AG_DATA__=${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
}

export function readInitialPageData(): PageData | undefined {
  if (typeof window === 'undefined') return undefined;
  return (window as unknown as { __AG_DATA__?: PageData }).__AG_DATA__;
}
