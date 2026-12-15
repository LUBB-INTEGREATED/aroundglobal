import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  Compass,
  Lock,
  Sparkles,
} from 'lucide-react';
import { Breadcrumbs } from './Breadcrumbs.tsx';
import { MARKETS_PAGES } from '../data/markets.ts';
import {
  FULL_SERVICES,
  SERVICE_CATEGORIES,
  type ServiceCategory,
} from '../data/services.ts';
import type { Lang } from '../data/content.ts';

interface ServicesHubPageProps {
  lang: Lang;
  onNavigate: (basePath: string, hash?: string) => void;
  onOpenModal: (preset?: { projectId?: string; notes?: string; source?: string }) => void;
}

export const ServicesHubPage: React.FC<ServicesHubPageProps> = ({
  lang,
  onNavigate,
  onOpenModal,
}) => {
  const isRtl = lang === 'ar';
  const [activeCat, setActiveCat] = useState<'all' | ServiceCategory>('all');
  const ForwardIcon = isRtl ? ArrowLeft : ArrowRight;

  const filtered =
    activeCat === 'all'
      ? FULL_SERVICES
      : FULL_SERVICES.filter((s) => s.category === activeCat);

  return (
    <main className="pt-24 sm:pt-28 xl:pt-32 pb-20 bg-white overflow-x-clip">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        {/* Top Header */}
        <div className="space-y-5 max-w-[820px]">
          <Breadcrumbs
            lang={lang}
            items={[{ label: isRtl ? 'الخدمات' : 'Services' }]}
            onNavigate={onNavigate}
          />

          <div className="ch-pill">
            <span>
              {isRtl
                ? 'مركز الخدمات المتكامل · 9 خدمات متخصصة من جوانزو'
                : 'Complete Services Hub · 9 Specialized Guangzhou Services'}
            </span>
          </div>

          <h1 className="text-[32px] sm:text-4xl xl:text-[48px] font-black text-[#0B2D61] leading-[1.14] text-balance">
            {isRtl ? (
              <>
                كل ما تحتاجه صفقتك في الصين،{' '}
                <span className="text-[#0E7C86]">بمعيار مكتب مشتريات خاص</span>
              </>
            ) : (
              <>
                Every China Sourcing Capability,{' '}
                <span className="text-[#0E7C86]">Under One Private Office</span>
              </>
            )}
          </h1>

          <p className="text-base sm:text-lg text-[#3D4654] leading-[1.75]">
            {isRtl
              ? 'اختر الخدمة المناسبة لمرحلة مشروعك — سواء كنت تبدأ من الصفر بالحل المتكامل، أو تحتاج فحصاً ميدانياً لشحنة جاهزة، أو توريد كامل مواد فيلتك، أو التجهيز لمناقصة حكومية.'
              : 'Select the service matching your deal stage—from turnkey A-to-Z sourcing and field QC to full villa container furnishing, OEM protection, or institutional government tenders.'}
          </p>

          {/* Interactive Category Filter */}
          <div className="flex flex-wrap gap-2 pt-2" role="tablist">
            {SERVICE_CATEGORIES.map((cat) => {
              const active = cat.id === activeCat;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCat(cat.id)}
                  className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                    active
                      ? 'bg-[#0B2D61] text-white border-[#0B2D61] shadow-sm'
                      : 'bg-[#F4F6F9] text-[#3D4654] border-[#E3E8EE] hover:border-[#0E7C86]/50 hover:text-[#0B2D61]'
                  }`}
                >
                  {cat[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* All 9 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map((svc) => (
            <article
              key={svc.slug}
              className={`group rounded-[26px] border overflow-hidden flex flex-col justify-between bg-white transition-all duration-200 hover:shadow-xl hover:-translate-y-0.5 ${
                svc.isVillaFlagship || svc.isGovTender
                  ? 'border-[#0E7C86]/55 ring-1 ring-[#0E7C86]/15'
                  : 'border-[#E3E8EE] hover:border-[#0E7C86]/50'
              }`}
            >
              <div>
                <a
                  href={lang === 'en' ? `/en/services/${svc.slug}` : `/services/${svc.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/services/${svc.slug}`);
                  }}
                  className="block relative aspect-[16/10] bg-[#F4F6F9] overflow-hidden"
                >
                  <img loading="lazy" decoding="async"
                    src={svc.image}
                    alt={svc.title[lang]}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    referrerPolicy="no-referrer"
                  />
                </a>

                <div className="p-5 sm:p-6 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                    <span className="font-latin text-[#0E7C86]">{svc.code}</span>
                    {svc.badge && (
                      <span className="text-[#0B2D61] bg-[#E3F3F2] px-2.5 py-0.5 rounded-full text-[11px]">
                        {svc.badge[lang]}
                      </span>
                    )}
                  </div>

                  <h2 className="text-lg sm:text-xl font-extrabold text-[#0B2D61] leading-snug group-hover:text-[#0E7C86] transition-colors">
                    <a
                      href={lang === 'en' ? `/en/services/${svc.slug}` : `/services/${svc.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/services/${svc.slug}`);
                      }}
                    >
                      {svc.title[lang]}
                    </a>
                  </h2>

                  <p className="text-base sm:text-sm text-[#3D4654] leading-relaxed">{svc.subtitle[lang]}</p>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-[#E3E8EE]/70 flex items-center justify-between gap-3">
                <a
                  href={lang === 'en' ? `/en/services/${svc.slug}` : `/services/${svc.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/services/${svc.slug}`);
                  }}
                  className="inline-flex items-center gap-2 text-sm font-extrabold text-[#0E7C86] hover:text-[#0B2D61] transition-colors"
                >
                  <span>{isRtl ? 'استعراض التفاصيل الكاملة' : 'Explore Full Service'}</span>
                  <ForwardIcon className="w-4 h-4" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Readiness Calculator & Markets Cross-Navigation Strip */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
          {/* Interactive Readiness Planner Promo */}
          <div className="xl:col-span-7 rounded-[28px] bg-gradient-to-br from-[#0B2D61] to-[#061938] text-white p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#8ED1CE]">
                <Calculator className="w-4 h-4" />
                <span>{isRtl ? 'أداة تفاعلية مجانية · 4 خطوات' : 'Interactive 4-Step Tool'}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black leading-snug">
                {isRtl
                  ? 'حاسبة جاهزية الشحنة والحاوية حتى مستودعك'
                  : 'Import & Container Readiness Planner'}
              </h2>
              <p className="text-base text-white/80 leading-relaxed">
                {isRtl
                  ? 'حدّد نوع مشروعك وحجم الشحنة وبلد الوصول لتحصل فوراً على نمط الشحن الأنسب، قائمة الشهادات الإلزامية، والجدول الزمني الواقعي من جوانزو حتى مستودعك.'
                  : 'Select your project type, container volume, and destination country to get your tailored shipping strategy, mandatory certificates checklist, and realistic phase timeline.'}
              </p>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onNavigate('/tools/import-readiness-calculator')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#0E7C86] hover:bg-[#0A5C6B] text-white text-sm font-bold transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>{isRtl ? 'جرّب حاسبة الجاهزية الآن' : 'Launch Readiness Planner'}</span>
                <ForwardIcon className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 4 Market Pages Quick Hub */}
          <div className="xl:col-span-5 rounded-[28px] bg-[#F4F6F9] border border-[#E3E8EE] p-6 sm:p-8 flex flex-col justify-between gap-5">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#0E7C86]">
                <Compass className="w-4 h-4" />
                <span>{isRtl ? 'أدلة الموانئ والجمارك حسب بلدك' : 'Destination Ports & Customs Guides'}</span>
              </div>
              <h2 className="text-xl font-extrabold text-[#0B2D61]">
                {isRtl ? 'الأسواق والموانئ التي نشحن إليها يومياً' : 'Markets & Ports We Ship to Daily'}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {MARKETS_PAGES.map((m) => (
                <a
                  key={m.slug}
                  href={lang === 'en' ? `/en/markets/${m.slug}` : `/markets/${m.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/markets/${m.slug}`);
                  }}
                  className="flex items-center justify-between gap-2 px-4 py-3 rounded-2xl bg-white border border-[#E3E8EE] hover:border-[#0E7C86] text-sm font-extrabold text-[#0B2D61] hover:text-[#0E7C86] transition-colors"
                >
                  <span>{m.shortName[lang]}</span>
                  <ForwardIcon className="w-4 h-4 shrink-0" />
                </a>
              ))}
            </div>

            <div className="pt-2 border-t border-[#E3E8EE] flex items-center justify-between gap-3 text-xs font-bold text-[#7A8699]">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-[#0E7C86]" />
                <span>{isRtl ? 'للصفقات والمشاريع الجادة · سرية تامة' : 'Serious deals & projects · Default NDA'}</span>
              </span>
              <button
                type="button"
                onClick={() => onOpenModal({ source: 'services_hub_cta' })}
                className="text-[#0E7C86] hover:text-[#0B2D61] cursor-pointer"
              >
                {isRtl ? 'تواصل معنا' : 'Contact Us'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
