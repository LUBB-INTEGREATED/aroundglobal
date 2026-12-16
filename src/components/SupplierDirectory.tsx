import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BadgeCheck,
  Building2,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Factory,
  MapPin,
  MessageCircle,
  Search,
  SearchX,
  SlidersHorizontal,
  ShieldCheck,
  Store,
  Users,
  X,
} from 'lucide-react';
import { Breadcrumbs } from './Breadcrumbs.tsx';
import { buildWhatsAppUrl } from '../data/assets.ts';
import type { Lang } from '../data/content.ts';
import { localizePath } from '../seo/metadata.ts';
import {
  COMPANY_SIZE_LABEL,
  COMPANY_SIZES,
  COMPANY_TYPE_LABEL,
  COMPANY_TYPES,
  fetchSupplier,
  fetchSuppliers,
  filtersToQuery,
  parseFilters,
  supplierName,
  type CompanySize,
  type CompanyType,
  type SupplierCard,
  type SupplierDetail,
  type SupplierFilters,
  type SupplierListResult,
} from '../lib/suppliers.ts';

type Navigate = (basePath: string, hash?: string) => void;

const NAVY = 'text-[#0B2D61]';

/* ---------------------------------------------------------------------------
   Shared bits
   --------------------------------------------------------------------------- */

function SupplierLink({
  slug,
  lang,
  onNavigate,
  className,
  children,
}: {
  slug: string;
  lang: Lang;
  onNavigate: Navigate;
  className?: string;
  children: React.ReactNode;
}) {
  const path = `/suppliers/${slug}`;
  return (
    <a
      href={localizePath(path, lang)}
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        onNavigate(path);
      }}
    >
      {children}
    </a>
  );
}

function VerifiedBadge({ lang, on }: { lang: Lang; on?: string | null }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#E6F4F1] px-2.5 py-1 text-xs font-bold text-[#0E7C86]">
      <BadgeCheck className="h-3.5 w-3.5" aria-hidden />
      {lang === 'ar' ? 'زاره فريقنا' : 'Visited by our team'}
      {on ? <span className="font-semibold opacity-80">· {on}</span> : null}
    </span>
  );
}

function metaLine(s: SupplierCard, lang: Lang): string {
  return [
    s.city?.[lang],
    s.companyType ? COMPANY_TYPE_LABEL[s.companyType][lang] : null,
    s.foundedYear ? (lang === 'ar' ? `منذ ${s.foundedYear}` : `since ${s.foundedYear}`) : null,
  ]
    .filter(Boolean)
    .join(' · ');
}

function SupplierCardView({ s, lang, onNavigate }: { s: SupplierCard; lang: Lang; onNavigate: Navigate }) {
  const products = lang === 'ar' ? s.productsAr || s.productsEn : s.productsEn || s.productsAr;
  return (
    <li className="flex flex-col rounded-2xl border border-[#E3E8EF] bg-white p-5 transition-shadow hover:shadow-[0_8px_24px_rgba(11,45,97,0.08)]">
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#F1F4F8] text-[#0B2D61]">
          {s.photo ? (
            <img src={s.photo} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
          ) : (
            <Factory className="h-5 w-5" aria-hidden />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <h2 className={`text-base font-extrabold leading-snug ${NAVY}`}>
            <SupplierLink slug={s.slug} lang={lang} onNavigate={onNavigate} className="hover:underline">
              {supplierName(s, lang)}
            </SupplierLink>
          </h2>
          {s.nameZh ? (
            <p lang="zh" className="mt-0.5 truncate text-sm text-[#7A8699]">
              {s.nameZh}
            </p>
          ) : null}
        </div>
      </div>

      <p className="mt-3 text-sm font-semibold text-[#4A5568]">{metaLine(s, lang)}</p>
      {products ? <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#4A5568]">{products}</p> : null}

      <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
        {s.verified ? <VerifiedBadge lang={lang} /> : null}
        {s.category ? (
          <span className="rounded-full bg-[#F1F4F8] px-2.5 py-1 text-xs font-bold text-[#4A5568]">{s.category[lang]}</span>
        ) : null}
        {s.cantonBooth ? (
          <span className="rounded-full bg-[#F1F4F8] px-2.5 py-1 text-xs font-bold text-[#4A5568]">
            {lang === 'ar' ? 'جناح ' : 'Booth '}
            <bdi dir="ltr">{s.cantonBooth}</bdi>
          </span>
        ) : null}
      </div>
    </li>
  );
}

function FindForMeCard({ lang, query }: { lang: Lang; query?: string }) {
  const isAr = lang === 'ar';
  const href = buildWhatsAppUrl({
    lang,
    projectType: isAr ? 'أبحث عن مورد في الصين' : 'Looking for a supplier in China',
    notes: query ? (isAr ? `المنتج: ${query}` : `Product: ${query}`) : undefined,
    source: isAr ? 'دليل الموردين' : 'Supplier directory',
  });
  return (
    <div className="flex flex-col gap-4 rounded-2xl bg-[#0B2D61] p-6 text-white sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1">
        <p className="text-lg font-extrabold">{isAr ? 'لم تجد المورد المناسب؟' : "Can't find the right supplier?"}</p>
        <p className="text-base text-white/80">
          {isAr
            ? 'أرسل لنا المنتج والكمية، وفريقنا في جوانزو يبحث ويتحقق لك.'
            : 'Send us the product and quantity; our Guangzhou team searches and checks for you.'}
        </p>
      </div>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        data-wa-location="page"
        className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-5 font-bold text-white"
      >
        <MessageCircle className="h-5 w-5" aria-hidden />
        {isAr ? 'اطلب من فريقنا' : 'Ask our team'}
      </a>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Directory: /suppliers
   --------------------------------------------------------------------------- */

type LoadState = 'idle' | 'loading' | 'error' | 'unavailable';

export function SupplierDirectoryPage({
  lang,
  onNavigate,
  initial,
}: {
  lang: Lang;
  onNavigate: Navigate;
  initial?: SupplierListResult;
}) {
  const isAr = lang === 'ar';
  const [filters, setFilters] = useState<SupplierFilters>({ page: 1 });
  const [result, setResult] = useState<SupplierListResult | undefined>(initial);
  const [state, setState] = useState<LoadState>(initial ? 'idle' : 'loading');
  const [draftQ, setDraftQ] = useState('');
  const [showFilters, setShowFilters] = useState(false); // phones only; always shown from lg
  const firstRun = useRef(true);

  // Read filters from the address bar once in the browser.
  useEffect(() => {
    const f = parseFilters(window.location.search);
    setFilters(f);
    setDraftQ(f.q || '');
    const onPop = () => {
      const next = parseFilters(window.location.search);
      setFilters(next);
      setDraftQ(next.q || '');
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // Fetch whenever filters change (skipped when the build already rendered page 1).
  useEffect(() => {
    const isDefault = !filtersToQuery(filters);
    if (firstRun.current) {
      firstRun.current = false;
      if (initial && isDefault) return;
    }
    const ctrl = new AbortController();
    setState('loading');
    fetchSuppliers(filters, ctrl.signal)
      .then((r) => {
        setResult(r);
        setState('idle');
      })
      .catch((err: Error) => {
        if (ctrl.signal.aborted) return;
        setState(err.message.endsWith('503') ? 'unavailable' : 'error');
      });
    return () => ctrl.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtersToQuery(filters)]);

  const apply = (patch: Partial<SupplierFilters>, push = true) => {
    const next = { ...filters, ...patch, page: patch.page ?? 1 };
    setFilters(next);
    const url = `${window.location.pathname}${filtersToQuery(next)}`;
    if (push) window.history.pushState({}, '', url);
    else window.history.replaceState({}, '', url);
    if (patch.page) document.getElementById('results')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const activeCount = [filters.q, filters.category, filters.city, filters.type, filters.size, filters.verified].filter(
    Boolean
  ).length;
  const totalPages = result ? Math.max(1, Math.ceil(result.total / result.pageSize)) : 1;
  // Western digits, as on the rest of the site.
  const nf = useMemo(() => new Intl.NumberFormat('en-US'), []);

  const selectCls =
    'min-h-12 w-full rounded-2xl border border-[#D9E0EA] bg-white px-3 text-base font-semibold text-[#0B2D61] focus:border-[#0E7C86] focus:outline-none focus:ring-2 focus:ring-[#0E7C86]/20';

  return (
    <main className="overflow-x-clip bg-[#F4F6F9] pb-20 pt-24 sm:pt-28 xl:pt-32">
      <div className="mx-auto max-w-[1260px] space-y-8 px-4 sm:px-6 lg:px-8">
        <header className="space-y-4">
          <Breadcrumbs lang={lang} items={[{ label: isAr ? 'دليل الموردين' : 'Supplier directory' }]} onNavigate={onNavigate} />
          <h1 className={`section-title ${NAVY}`}>
            {isAr ? 'دليل الموردين والمصانع في الصين' : 'Chinese supplier and factory directory'}
          </h1>
          <p className="section-lead max-w-[720px] text-[#4A5568]">
            {isAr
              ? 'ابحث حسب المنتج أو اسم الشركة، وصفِّ حسب المدينة ونوع الشركة. الموردون الذين زارهم فريقنا يظهرون أولاً، ونتواصل مع أي مورد نيابةً عنك.'
              : 'Search by product or company name, then filter by city and company type. Suppliers our team has visited come first, and we contact any supplier on your behalf.'}
          </p>

          <form
            role="search"
            className="flex max-w-[760px] gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              apply({ q: draftQ.trim() || undefined });
            }}
          >
            <label className="relative flex-1">
              <span className="sr-only">{isAr ? 'ابحث في الموردين' : 'Search suppliers'}</span>
              <Search className="pointer-events-none absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#7A8699]" aria-hidden />
              <input
                type="search"
                value={draftQ}
                onChange={(e) => setDraftQ(e.target.value)}
                maxLength={80}
                placeholder={isAr ? 'منتج أو اسم شركة، مثل: بلاط بورسلان' : 'Product or company, e.g. porcelain tiles'}
                className="min-h-14 w-full rounded-2xl border border-[#D9E0EA] bg-white pe-4 ps-12 text-base text-[#0B2D61] placeholder:text-[#9AA5B5] focus:border-[#0E7C86] focus:outline-none focus:ring-2 focus:ring-[#0E7C86]/20"
              />
            </label>
            <button type="submit" className="min-h-14 shrink-0 rounded-2xl bg-[#0B2D61] px-6 text-base font-bold text-white">
              {isAr ? 'بحث' : 'Search'}
            </button>
          </form>
        </header>

        <button
          type="button"
          aria-expanded={showFilters}
          aria-controls="supplier-filters"
          onClick={() => setShowFilters((v) => !v)}
          className="inline-flex min-h-12 items-center gap-2 rounded-2xl border border-[#D9E0EA] bg-white px-4 text-base font-bold text-[#0B2D61] lg:hidden"
        >
          <SlidersHorizontal className="h-5 w-5" aria-hidden />
          {isAr ? 'الفلاتر' : 'Filters'}
          {activeCount > 0 ? (
            <span className="rounded-full bg-[#0E7C86] px-2 text-sm text-white">{activeCount}</span>
          ) : null}
        </button>

        <section
          id="supplier-filters"
          aria-label={isAr ? 'تصفية النتائج' : 'Filter results'}
          className={`${showFilters ? 'grid' : 'hidden'} grid-cols-2 gap-3 lg:grid lg:grid-cols-5`}
        >
          <label className="col-span-2 space-y-1 lg:col-span-1">
            <span className="text-sm font-bold text-[#4A5568]">{isAr ? 'القطاع' : 'Category'}</span>
            <select className={selectCls} value={filters.category || ''} onChange={(e) => apply({ category: e.target.value || undefined })}>
              <option value="">{isAr ? 'كل القطاعات' : 'All categories'}</option>
              {result?.facets.categories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c[lang]} ({nf.format(c.count)})
                </option>
              ))}
            </select>
          </label>
          <label className="col-span-2 space-y-1 sm:col-span-1">
            <span className="text-sm font-bold text-[#4A5568]">{isAr ? 'المدينة' : 'City'}</span>
            <select className={selectCls} value={filters.city || ''} onChange={(e) => apply({ city: e.target.value || undefined })}>
              <option value="">{isAr ? 'كل المدن' : 'All cities'}</option>
              {result?.facets.cities.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c[lang]} ({nf.format(c.count)})
                </option>
              ))}
            </select>
          </label>
          <label className="space-y-1">
            <span className="text-sm font-bold text-[#4A5568]">{isAr ? 'نوع الشركة' : 'Company type'}</span>
            <select
              className={selectCls}
              value={filters.type || ''}
              onChange={(e) => apply({ type: (e.target.value || undefined) as CompanyType | undefined })}
            >
              <option value="">{isAr ? 'الكل' : 'All'}</option>
              {COMPANY_TYPES.map((t) => (
                <option key={t} value={t}>
                  {COMPANY_TYPE_LABEL[t][lang]}
                </option>
              ))}
            </select>
          </label>
          <label className="space-y-1">
            <span className="text-sm font-bold text-[#4A5568]">{isAr ? 'حجم الشركة' : 'Company size'}</span>
            <select
              className={selectCls}
              value={filters.size || ''}
              onChange={(e) => apply({ size: (e.target.value || undefined) as CompanySize | undefined })}
            >
              <option value="">{isAr ? 'الكل' : 'All'}</option>
              {COMPANY_SIZES.map((s) => (
                <option key={s} value={s}>
                  {COMPANY_SIZE_LABEL[s][lang]}
                </option>
              ))}
            </select>
          </label>
          <label className="col-span-2 flex min-h-12 cursor-pointer items-center gap-3 self-end rounded-2xl border border-[#D9E0EA] bg-white px-4 lg:col-span-1">
            <input
              type="checkbox"
              className="h-5 w-5 accent-[#0E7C86]"
              checked={Boolean(filters.verified)}
              onChange={(e) => apply({ verified: e.target.checked || undefined })}
            />
            <span className="text-base font-bold text-[#0B2D61]">{isAr ? 'زارهم فريقنا فقط' : 'Visited by our team only'}</span>
          </label>
        </section>

        <div id="results" className="scroll-mt-28 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3" aria-live="polite">
            <p className={`text-base font-extrabold ${NAVY}`}>
              {state === 'loading'
                ? isAr
                  ? 'جارٍ البحث…'
                  : 'Searching…'
                : result
                  ? isAr
                    ? `${nf.format(result.total)} مورد`
                    : `${nf.format(result.total)} suppliers`
                  : ''}
            </p>
            {activeCount > 0 ? (
              <button
                type="button"
                onClick={() => {
                  setDraftQ('');
                  setFilters({ page: 1 });
                  window.history.pushState({}, '', window.location.pathname);
                }}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 text-sm font-bold text-[#0E7C86] hover:bg-[#E6F4F1]"
              >
                <X className="h-4 w-4" aria-hidden />
                {isAr ? 'مسح الفلاتر' : 'Clear filters'}
              </button>
            ) : null}
          </div>

          {state === 'unavailable' ? (
            <div className="rounded-2xl border border-[#E3E8EF] bg-white p-8 text-center">
              <Store className="mx-auto h-8 w-8 text-[#7A8699]" aria-hidden />
              <p className={`mt-3 text-lg font-extrabold ${NAVY}`}>{isAr ? 'الدليل قيد التجهيز' : 'The directory is being prepared'}</p>
              <p className="mt-1 text-base text-[#4A5568]">
                {isAr ? 'إلى أن يكتمل، فريقنا يبحث لك عن المورد مباشرة.' : 'Until it is ready, our team can find the supplier for you directly.'}
              </p>
            </div>
          ) : state === 'error' ? (
            <div role="alert" className="rounded-2xl border border-[#F3D2D2] bg-white p-6 text-base text-[#8A1C1C]">
              {isAr ? 'تعذّر تحميل النتائج. حاول مرة أخرى بعد قليل.' : 'Results could not be loaded. Please try again shortly.'}
            </div>
          ) : result && result.items.length === 0 && state === 'idle' ? (
            <div className="rounded-2xl border border-[#E3E8EF] bg-white p-8 text-center">
              <SearchX className="mx-auto h-8 w-8 text-[#7A8699]" aria-hidden />
              <p className={`mt-3 text-lg font-extrabold ${NAVY}`}>{isAr ? 'لا توجد نتائج مطابقة' : 'No matching suppliers'}</p>
              <p className="mt-1 text-base text-[#4A5568]">
                {isAr ? 'جرّب كلمة أخرى أو امسح بعض الفلاتر.' : 'Try another word or clear some filters.'}
              </p>
            </div>
          ) : result ? (
            <ul className={`grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 ${state === 'loading' ? 'opacity-60' : ''}`}>
              {result.items.map((s) => (
                <SupplierCardView key={s.slug} s={s} lang={lang} onNavigate={onNavigate} />
              ))}
            </ul>
          ) : null}

          {result && totalPages > 1 ? (
            <nav aria-label={isAr ? 'الصفحات' : 'Pages'} className="flex items-center justify-center gap-3">
              <PageButton
                disabled={result.page <= 1}
                onClick={() => apply({ page: result.page - 1 })}
                label={isAr ? 'السابق' : 'Previous'}
                icon={isAr ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
              />
              <span className="text-base font-bold text-[#4A5568]">
                {isAr
                  ? `صفحة ${nf.format(result.page)} من ${nf.format(totalPages)}`
                  : `Page ${nf.format(result.page)} of ${nf.format(totalPages)}`}
              </span>
              <PageButton
                disabled={result.page >= totalPages}
                onClick={() => apply({ page: result.page + 1 })}
                label={isAr ? 'التالي' : 'Next'}
                icon={isAr ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
                iconAfter
              />
            </nav>
          ) : null}
        </div>

        <FindForMeCard lang={lang} query={filters.q} />
      </div>
    </main>
  );
}

function PageButton({
  disabled,
  onClick,
  label,
  icon,
  iconAfter,
}: {
  disabled: boolean;
  onClick: () => void;
  label: string;
  icon: React.ReactNode;
  iconAfter?: boolean;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="inline-flex min-h-12 items-center gap-1 rounded-2xl border border-[#D9E0EA] bg-white px-4 text-base font-bold text-[#0B2D61] disabled:opacity-40"
    >
      {iconAfter ? null : icon}
      {label}
      {iconAfter ? icon : null}
    </button>
  );
}

/* ---------------------------------------------------------------------------
   Profile: /suppliers/<slug>
   --------------------------------------------------------------------------- */

export function SupplierProfilePage({
  slug,
  lang,
  onNavigate,
  initial,
}: {
  slug: string;
  lang: Lang;
  onNavigate: Navigate;
  initial?: SupplierDetail | null;
}) {
  const isAr = lang === 'ar';
  const [supplier, setSupplier] = useState<SupplierDetail | null | undefined>(initial);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (initial !== undefined && initial?.slug === slug) return;
    const ctrl = new AbortController();
    setSupplier(undefined);
    setFailed(false);
    fetchSupplier(slug, ctrl.signal)
      .then((s) => {
        setSupplier(s);
        if (s && typeof document !== 'undefined') {
          document.title = `${supplierName(s, lang)} | ${isAr ? 'دليل الموردين' : 'Supplier directory'}`;
        }
      })
      .catch(() => !ctrl.signal.aborted && setFailed(true));
    return () => ctrl.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  const crumbs = [{ label: isAr ? 'دليل الموردين' : 'Supplier directory', path: '/suppliers' }];

  if (supplier === undefined || supplier === null) {
    return (
      <main className="bg-[#F4F6F9] pb-20 pt-24 sm:pt-28 xl:pt-32">
        <div className="mx-auto max-w-[960px] space-y-6 px-4 sm:px-6 lg:px-8">
          <Breadcrumbs lang={lang} items={crumbs} onNavigate={onNavigate} />
          {supplier === null || failed ? (
            <div className="rounded-2xl border border-[#E3E8EF] bg-white p-8 text-center">
              <SearchX className="mx-auto h-8 w-8 text-[#7A8699]" aria-hidden />
              <h1 className={`mt-3 text-xl font-extrabold ${NAVY}`}>
                {failed
                  ? isAr
                    ? 'تعذّر تحميل بيانات المورد'
                    : 'Supplier details could not be loaded'
                  : isAr
                    ? 'هذا المورد غير موجود في الدليل'
                    : 'This supplier is not in the directory'}
              </h1>
              <a
                href={localizePath('/suppliers', lang)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/suppliers');
                }}
                className="mt-4 inline-flex min-h-12 items-center rounded-2xl bg-[#0B2D61] px-5 font-bold text-white"
              >
                {isAr ? 'العودة إلى الدليل' : 'Back to the directory'}
              </a>
            </div>
          ) : (
            <div className="h-64 animate-pulse rounded-2xl bg-white" aria-busy="true" aria-label={isAr ? 'جارٍ التحميل' : 'Loading'} />
          )}
        </div>
      </main>
    );
  }

  const s = supplier;
  const name = supplierName(s, lang);
  const products = isAr ? s.productsAr || s.productsEn : s.productsEn || s.productsAr;
  const about = isAr ? s.aboutAr || s.aboutEn : s.aboutEn || s.aboutAr;
  const quoteHref = buildWhatsAppUrl({
    lang,
    projectType: isAr ? `عرض سعر من المورد: ${s.nameEn}` : `Quote from supplier: ${s.nameEn}`,
    notes: isAr ? 'المنتج والكمية: ' : 'Product and quantity: ',
    source: isAr ? 'صفحة مورد' : 'Supplier page',
  });
  const checkHref = buildWhatsAppUrl({
    lang,
    projectType: isAr ? `فحص ميداني للمورد: ${s.nameEn}` : `Site check of supplier: ${s.nameEn}`,
    source: isAr ? 'صفحة مورد' : 'Supplier page',
  });

  const facts: Array<[string, React.ReactNode, React.ReactNode]> = [
    [isAr ? 'المدينة' : 'City', <MapPin key="i" className="h-4 w-4" />, s.city?.[lang]],
    [isAr ? 'القطاع' : 'Category', <Building2 key="i" className="h-4 w-4" />, s.category?.[lang]],
    [isAr ? 'نوع الشركة' : 'Company type', <Factory key="i" className="h-4 w-4" />, s.companyType ? COMPANY_TYPE_LABEL[s.companyType][lang] : null],
    [isAr ? 'سنة التأسيس' : 'Founded', <CalendarDays key="i" className="h-4 w-4" />, s.foundedYear],
    [isAr ? 'حجم الشركة' : 'Company size', <Users key="i" className="h-4 w-4" />, s.size ? COMPANY_SIZE_LABEL[s.size][lang] : null],
    [
      isAr ? 'جناح معرض كانتون' : 'Canton Fair booth',
      <Store key="i" className="h-4 w-4" />,
      s.cantonBooth ? (
        <span>
          <bdi dir="ltr">{s.cantonBooth}</bdi>
          {s.cantonPhase ? (isAr ? ` · المرحلة ${s.cantonPhase}` : ` · Phase ${s.cantonPhase}`) : ''}
        </span>
      ) : null,
    ],
  ];

  return (
    <main className="overflow-x-clip bg-[#F4F6F9] pb-20 pt-24 sm:pt-28 xl:pt-32">
      <div className="mx-auto grid max-w-[1260px] grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="space-y-6 lg:col-span-8">
          <Breadcrumbs lang={lang} items={[...crumbs, { label: name }]} onNavigate={onNavigate} />
          <header className="space-y-3">
            <h1 className={`section-title ${NAVY}`}>{name}</h1>
            <div className="space-y-0.5 text-base text-[#4A5568]">
              {isAr && s.nameAr ? <p dir="ltr" className="text-start">{s.nameEn}</p> : null}
              {s.nameZh ? <p lang="zh">{s.nameZh}</p> : null}
            </div>
            {s.verified ? <VerifiedBadge lang={lang} on={s.verifiedOn} /> : null}
          </header>

          <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#E3E8EF] bg-[#E3E8EF] sm:grid-cols-2">
            {facts
              .filter(([, , v]) => v !== null && v !== undefined && v !== '')
              .map(([label, icon, value]) => (
                <div key={label} className="flex items-center justify-between gap-4 bg-white px-5 py-4">
                  <dt className="flex items-center gap-2 text-sm font-bold text-[#7A8699]">
                    {icon}
                    {label}
                  </dt>
                  <dd className={`text-base font-bold ${NAVY}`}>{value}</dd>
                </div>
              ))}
          </dl>

          {products ? (
            <section className="space-y-2 rounded-2xl border border-[#E3E8EF] bg-white p-6">
              <h2 className={`text-lg font-extrabold ${NAVY}`}>{isAr ? 'المنتجات الرئيسية' : 'Main products'}</h2>
              <p className="text-base leading-relaxed text-[#4A5568]">{products}</p>
            </section>
          ) : null}

          {about ? (
            <section className="space-y-2 rounded-2xl border border-[#E3E8EF] bg-white p-6">
              <h2 className={`text-lg font-extrabold ${NAVY}`}>{isAr ? 'عن الشركة' : 'About the company'}</h2>
              <p className="whitespace-pre-line text-base leading-relaxed text-[#4A5568]">{about}</p>
            </section>
          ) : null}

          {s.photos.length > 0 ? (
            <section className="space-y-3">
              <h2 className={`text-lg font-extrabold ${NAVY}`}>{isAr ? 'صور' : 'Photos'}</h2>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {s.photos.map((src) => (
                  <li key={src} className="aspect-[4/3] overflow-hidden rounded-xl bg-white">
                    <img src={src} alt={name} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <p className="rounded-2xl bg-[#FFF8E6] p-4 text-sm leading-relaxed text-[#6B5200]">
            {s.verified
              ? isAr
                ? 'زار فريقنا هذا المورد في التاريخ الموضّح. الأسعار والقدرة الإنتاجية تتغيّر، فاطلب تحديثاً قبل الطلب.'
                : 'Our team visited this supplier on the date shown. Prices and capacity change, so ask for an update before ordering.'
              : isAr
                ? 'بيانات هذا المورد من سجلات عامة ومن المورد نفسه، ولم يزره فريقنا بعد. اطلب فحصاً ميدانياً قبل أي دفعة.'
                : 'This supplier’s details come from public records and the supplier itself; our team has not visited yet. Ask for a site check before paying anything.'}
          </p>
        </div>

        <aside className="space-y-4 lg:col-span-4 lg:pt-12">
          <div className="space-y-3 rounded-2xl border border-[#E3E8EF] bg-white p-6 lg:sticky lg:top-28">
            <p className={`text-lg font-extrabold ${NAVY}`}>{isAr ? 'اطلب عبر فريقنا في جوانزو' : 'Order through our Guangzhou team'}</p>
            <p className="text-base leading-relaxed text-[#4A5568]">
              {isAr
                ? 'نتواصل مع المورد بالصينية، نفاوض على السعر، ونفحص البضاعة قبل الشحن.'
                : 'We contact the supplier in Chinese, negotiate the price and inspect the goods before shipping.'}
            </p>
            <a
              href={quoteHref}
              target="_blank"
              rel="noopener noreferrer"
              data-wa-location="page"
              className="flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-4 font-bold text-white"
            >
              <MessageCircle className="h-5 w-5" aria-hidden />
              {isAr ? 'اطلب عرض سعر من هذا المورد' : 'Request a quote from this supplier'}
            </a>
            <a
              href={checkHref}
              target="_blank"
              rel="noopener noreferrer"
              data-wa-location="page"
              className="flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-[#0B2D61] px-4 font-bold text-[#0B2D61]"
            >
              <ShieldCheck className="h-5 w-5" aria-hidden />
              {isAr ? 'اطلب فحصاً ميدانياً للمورد' : 'Request a site check'}
            </a>
          </div>
        </aside>

        {s.related.length > 0 ? (
          <section className="space-y-4 lg:col-span-12">
            <h2 className={`text-xl font-extrabold ${NAVY}`}>
              {isAr ? `موردون آخرون${s.category ? ` في ${s.category.ar}` : ''}` : `Other suppliers${s.category ? ` in ${s.category.en}` : ''}`}
            </h2>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {s.related.map((r) => (
                <SupplierCardView key={r.slug} s={r} lang={lang} onNavigate={onNavigate} />
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </main>
  );
}
