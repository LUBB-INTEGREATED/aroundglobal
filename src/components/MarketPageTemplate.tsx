import React from 'react';
import {
  AlertTriangle,
  Anchor,
  ArrowLeft,
  ArrowRight,
  Calculator,
  FileBadge,
  MessageCircle,
  Plane,
  ShieldCheck,
} from 'lucide-react';
import { Breadcrumbs } from './Breadcrumbs.tsx';
import { buildWhatsAppUrl } from '../data/assets.ts';
import type { Lang } from '../data/content.ts';
import { getPillarGuideBySlug, type PillarGuide } from '../data/guides.ts';
import { MARKETS_PAGES, type MarketPageData } from '../data/markets.ts';
import { getFullServiceBySlug } from '../data/services.ts';

interface MarketPageTemplateProps {
  market: MarketPageData;
  lang: Lang;
  onNavigate: (basePath: string, hash?: string) => void;
  onOpenModal: (preset?: { projectId?: string; destId?: string; source?: string }) => void;
}

export const MarketPageTemplate: React.FC<MarketPageTemplateProps> = ({
  market,
  lang,
  onNavigate,
  onOpenModal,
}) => {
  const isRtl = lang === 'ar';
  const ForwardIcon = isRtl ? ArrowLeft : ArrowRight;

  const waHref = buildWhatsAppUrl({
    lang,
    destination: market.shortName[lang],
    source: `market_${market.slug}`,
  });

  const relatedServices = market.relatedServiceSlugs
    .map((slug) => getFullServiceBySlug(slug))
    .filter((s): s is NonNullable<ReturnType<typeof getFullServiceBySlug>> => Boolean(s));

  const relatedGuides = market.relatedGuideSlugs
    .map((slug) => getPillarGuideBySlug(slug))
    .filter((g): g is PillarGuide => Boolean(g));

  return (
    <main className="pb-20 bg-white overflow-x-clip">
      <div className="bg-sand pt-24 sm:pt-28 xl:pt-32 pb-12 sm:pb-16 xl:pb-20">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          {/* Market Switcher Breadcrumb */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <Breadcrumbs
              lang={lang}
              items={[{ label: market.title[lang] }]}
              onNavigate={onNavigate}
            />

            {/* Quick Market Tabs */}
            <div className="flex flex-wrap gap-1.5">
              {MARKETS_PAGES.map((m) => {
                const active = m.slug === market.slug;
                return (
                  <a
                    key={m.slug}
                    href={lang === 'en' ? `/en/markets/${m.slug}` : `/markets/${m.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/markets/${m.slug}`);
                    }}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors border ${
                      active
                        ? 'bg-navy text-white border-navy'
                        : 'bg-white text-navy border-sand-deep hover:border-navy'
                    }`}
                  >
                    {m.shortName[lang]}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Hero Split */}
          <section className="grid grid-cols-1 xl:grid-cols-12 gap-8 xl:gap-10 items-center">
            <div className="xl:col-span-6 space-y-5">
              <div className="ch-pill">
                <span>
                  {isRtl
                    ? `دليل الموانئ والجمارك · ${market.shortName.ar}`
                    : `Ports & Customs Corridor · ${market.shortName.en}`}
                </span>
              </div>

              <h1 className="text-[30px] sm:text-4xl xl:text-[44px] font-bold text-navy leading-[1.16] text-balance">
                {market.heroTitle[lang]}
              </h1>

              <p className="text-base text-ink leading-[1.8]">
                {market.heroLead[lang]}
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-2">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-action hover:bg-action-hover text-on-action text-sm font-semibold pill-shadow transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>
                    {isRtl
                      ? `ابدأ شحنتك إلى ${market.shortName.ar} عبر واتساب`
                      : `Start Your ${market.shortName.en} Shipment on WhatsApp`}
                  </span>
                  <ForwardIcon className="w-4 h-4 shrink-0" />
                </a>

                <button
                  type="button"
                  onClick={() => onNavigate('/tools/import-readiness-calculator')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-full bg-white border border-sand-deep text-navy hover:border-navy text-sm font-semibold cursor-pointer transition-colors"
                >
                  <Calculator className="w-4 h-4 text-accent shrink-0" />
                  <span>{isRtl ? 'حاسبة جاهزية الشحنة' : 'Readiness Planner'}</span>
                </button>
              </div>
            </div>

            <div className="xl:col-span-6">
              <div className="rounded-[28px] xl:rounded-[36px] overflow-hidden border border-sand-deep card-shadow bg-white">
                <img loading="lazy" decoding="async"
                  src={market.primaryImage}
                  alt={market.title[lang]}
                  className="w-full h-full object-cover aspect-[16/10]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </section>
        </div>
      </div>

      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 space-y-14 sm:space-y-18">
        {/* Destination Ports Grid */}
        <section className="space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-accent">
              {isRtl ? 'الموانئ والمحطات الجمركية المعتمدة' : 'Supported Destination Ports'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy">
              {isRtl
                ? `الموانئ التي نشحن إليها في ${market.shortName.ar}`
                : `Primary Ports We Serve in ${market.shortName.en}`}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {market.ports.map((port, idx) => (
              <div
                key={idx}
                className="rounded-[24px] border border-hair bg-white p-6 space-y-3 hover:border-navy/40 transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-xl bg-accent-tint text-accent flex items-center justify-center shrink-0">
                    <Anchor className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold text-meta">{port.type[lang]}</span>
                </div>
                <h3 className="text-lg font-semibold text-navy">{port.name[lang]}</h3>
                <p className="text-base sm:text-sm text-ink leading-relaxed">{port.note[lang]}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Mandatory Certificates + Secondary 3D Coastal Port Visual */}
        <section className="rounded-[28px] xl:rounded-[36px] bg-fog border border-hair p-5 sm:p-8 xl:p-10 space-y-8">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-center">
            <div className="xl:col-span-7 space-y-5">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-accent">
                  {isRtl ? 'الشهادات الإلزامية قبل الإبحار' : 'Mandatory Pre-Sailing Compliance'}
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-navy">
                  {isRtl
                    ? 'الشهادات والاختبارات التي نُنجزها قبل شحن الحاوية'
                    : 'Certificates & Testing Completed Before Loading'}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {market.certificates.map((cert, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl bg-white border border-hair p-5 space-y-2"
                  >
                    <div className="flex items-center gap-2 text-accent">
                      <FileBadge className="w-4 h-4 shrink-0" />
                      <span className="font-latin text-xs font-semibold" dir="ltr">
                        {cert.code}
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-navy">
                      {cert.name[lang]}
                    </h3>
                    <p className="text-xs sm:text-sm text-ink leading-relaxed">
                      {cert.desc[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="xl:col-span-5">
              <div className="rounded-[24px] overflow-hidden border border-hair card-shadow bg-white">
                <img loading="lazy" decoding="async"
                  src={market.secondaryImage}
                  alt={
                    isRtl
                      ? `مجسم ثلاثي الأبعاد لموانئ وبوابات التخليص الجمركي في ${market.shortName.ar}`
                      : `3D coastal port corridor and customs clearance checkpoints for ${market.shortName.en}`
                  }
                  className="w-full h-full object-cover aspect-[16/11]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Shipping Modes + Pitfalls We Prevent */}
        <section className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          {/* Modes */}
          <div className="xl:col-span-6 space-y-4">
            <h2 className="text-2xl font-bold text-navy">
              {isRtl ? 'خيارات الشحن المتاحة من جوانزو' : 'Available Guangzhou Freight Modes'}
            </h2>
            <div className="space-y-3.5">
              {market.shippingModes.map((sm, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-hair bg-white p-5 flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-accent-tint text-accent flex items-center justify-center shrink-0">
                    <Plane className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-latin text-xs font-semibold text-accent" dir="ltr">
                      {sm.mode}
                    </p>
                    <h3 className="text-base font-semibold text-navy">{sm.title[lang]}</h3>
                    <p className="text-base sm:text-sm text-ink leading-relaxed">{sm.desc[lang]}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pitfalls */}
          <div className="xl:col-span-6 space-y-4">
            <h2 className="text-2xl font-bold text-navy">
              {isRtl ? 'أخطاء جمركية نمنعها قبل الإبحار' : 'Customs Pitfalls We Prevent Pre-Sailing'}
            </h2>
            <div className="space-y-4">
              {market.pitfalls.map((pit, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-hair overflow-hidden bg-white"
                >
                  <div className="p-4 sm:p-5 bg-risk-tint border-b border-risk-line flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 text-risk shrink-0 mt-1" />
                    <p className="text-base sm:text-sm font-semibold text-navy">{pit.risk[lang]}</p>
                  </div>
                  <div className="p-4 sm:p-5 bg-verified-tint/40 flex items-start gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-verified shrink-0 mt-1" />
                    <p className="text-base sm:text-sm text-ink leading-relaxed">{pit.solution[lang]}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related Services & Guides */}
        <section className="pt-6 border-t border-hair grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-xl font-bold text-navy">
              {isRtl ? 'الخدمات الأكثر طلباً لهذا السوق' : 'Most Requested Services for This Market'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {relatedServices.map((svc) => (
                <a
                  key={svc.slug}
                  href={lang === 'en' ? `/en/services/${svc.slug}` : `/services/${svc.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/services/${svc.slug}`);
                  }}
                  className="rounded-2xl border border-hair bg-white p-4 flex flex-col justify-between gap-3 hover:border-navy transition-colors"
                >
                  <h4 className="text-sm font-semibold text-navy leading-snug">
                    {svc.title[lang]}
                  </h4>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-navy">
                    <span>{isRtl ? 'التفاصيل' : 'View'}</span>
                    <ForwardIcon className="w-3.5 h-3.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xl font-bold text-navy">
              {isRtl ? 'أدلة عملية قبل الشحن' : 'Recommended Field Guides'}
            </h3>
            <div className="space-y-3">
              {relatedGuides.map((g) => (
                <a
                  key={g.slug}
                  href={lang === 'en' ? `/en/guides/${g.slug}` : `/guides/${g.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/guides/${g.slug}`);
                  }}
                  className="block rounded-2xl border border-hair bg-fog hover:border-navy p-4 transition-colors"
                >
                  <p className="text-base sm:text-sm font-semibold text-navy leading-snug">
                    {g.title[lang]}
                  </p>
                </a>
              ))}
              <button
                type="button"
                onClick={() =>
                  onOpenModal({ destId: market.whatsappDestId, source: `market_footer_${market.slug}` })
                }
                className="w-full py-3.5 rounded-full bg-action hover:bg-action-hover text-on-action text-sm font-semibold transition-colors cursor-pointer"
              >
                {isRtl ? 'تحدث مع فريق الشحن والجمارك الآن' : 'Speak with Our Freight & Customs Desk'}
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};
