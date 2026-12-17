import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronDown,
  Compass,
  Factory,
  Ship,
} from 'lucide-react';
import { FAQS, UI_COPY, type Lang } from '../data/content.ts';
import { PILLAR_GUIDES } from '../data/guides.ts';

interface GuidesAndFaqSectionProps {
  lang: Lang;
  onOpenGuide: (slug: string) => void;
  onOpenGuidesHub?: () => void;
  onNavigate?: (basePath: string) => void;
}

export const GuidesAndFaqSection: React.FC<GuidesAndFaqSectionProps> = ({
  lang,
  onOpenGuide,
  onOpenGuidesHub,
  onNavigate,
}) => {
  const copy = UI_COPY[lang].ch12_13;
  const isRtl = lang === 'ar';
  const [openFaq, setOpenFaq] = useState<number>(0);
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const quickTools = [
    {
      path: '/suppliers',
      icon: Factory,
      ar: 'دليل الموردين والمصانع',
      en: 'Supplier directory',
      metaAr: 'بحث حسب المنتج والمدينة',
      metaEn: 'Search by product and city',
    },
    {
      path: '/tools/china-exhibitions',
      icon: Calendar,
      ar: 'دليل معارض الصين وعناوين التاكسي',
      en: 'China Trade Shows & 中文 Taxi',
      metaAr: '14 معرضاً · 6 مدن',
      metaEn: '14 Fairs · 6 Cities',
    },
    {
      path: '/tools/china-industrial-hubs',
      icon: Compass,
      ar: 'خريطة المدن الصناعية الصينية',
      en: 'China Industrial Hubs Map',
      metaAr: '8 مدن · 6 قطاعات',
      metaEn: '8 Hubs · 6 Sectors',
    },
    {
      path: '/tools/shipping-cbm-calculator',
      icon: Ship,
      ar: 'حاسبة الحجم CBM ومسارات الشحن',
      en: 'CBM Calculator & Freight Lanes',
      metaAr: 'LCL / 20ft / 40ft HQ',
      metaEn: 'LCL / 20ft / 40ft HQ',
    },
  ];

  return (
    <section
      id="chapter-12"
      className="py-16 sm:py-20 xl:py-28 bg-fog border-t border-hair"
    >
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 xl:gap-12 items-start">
          {/* Chapter 12: Field Intelligence Guides (SEO Hub) */}
          <div className="xl:col-span-6 space-y-5 sm:space-y-6">
            <div className="space-y-3">
              <h2 className="section-title text-navy">
                {copy.h2GuidesStart}
                <span className="text-accent">{copy.h2GuidesAccent}</span>
              </h2>
            </div>

            <div className="space-y-3.5 sm:space-y-4">
              {PILLAR_GUIDES.slice(0, 3).map((guide) => (
                <article
                  key={guide.slug}
                  className="group rounded-[22px] xl:rounded-[24px] bg-white border border-hair p-5 sm:p-6 transition-[border-color,box-shadow] duration-200 hover:border-navy/40 hover:shadow-lg"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-meta mb-2">
                    <span className="text-accent">{guide.categoryLabel[lang]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{guide.readTime[lang]}</span>
                  </div>

                  <h3 className="text-base sm:text-lg font-semibold text-navy leading-snug mb-2 underline-offset-4 group-hover:underline">
                    <a
                      href={
                        lang === 'en' ? `/en/guides/${guide.slug}` : `/guides/${guide.slug}`
                      }
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenGuide(guide.slug);
                      }}
                      className="focus:outline-none focus-visible:underline"
                    >
                      {guide.title[lang]}
                    </a>
                  </h3>

                  <p className="text-base sm:text-sm text-ink leading-relaxed mb-4">
                    {guide.excerpt[lang]}
                  </p>

                  <a
                    href={lang === 'en' ? `/en/guides/${guide.slug}` : `/guides/${guide.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenGuide(guide.slug);
                    }}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-navy underline-offset-4 hover:underline py-1"
                  >
                    <BookOpen className="w-4 h-4 shrink-0" />
                    <span>{copy.readGuide}</span>
                    <ArrowIcon className="w-4 h-4" />
                  </a>
                </article>
              ))}
            </div>

            {onOpenGuidesHub && (
              <div className="pt-1 flex flex-wrap gap-3">
                <a
                  href={lang === 'en' ? '/en/guides' : '/guides'}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenGuidesHub();
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-edge text-navy hover:border-navy hover:bg-fog text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>
                    {isRtl ? 'تصفّح جميع الأدلة الميدانية (8)' : 'Browse All 8 Field Guides'}
                  </span>
                  <ArrowIcon className="w-4 h-4 shrink-0" />
                </a>
              </div>
            )}
          </div>

          {/* Chapter 13: Objection-Crushing Interactive FAQ Accordion */}
          <div id="chapter-13" className="xl:col-span-6 space-y-5 sm:space-y-6">
            <div className="space-y-3">
              <h2 className="section-title text-navy">
                {copy.h2FaqStart}
                <span className="text-accent">{copy.h2FaqAccent}</span>
              </h2>
            </div>

            <div className="space-y-3">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className={`rounded-[20px] xl:rounded-[22px] bg-white border transition-colors ${
                      isOpen ? 'border-navy' : 'border-hair'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full text-start px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-3 sm:gap-4 cursor-pointer"
                    >
                      <span className="text-base font-semibold text-navy leading-snug">
                        {item.q[lang]}
                      </span>
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                          isOpen
                            ? 'bg-navy text-white rotate-180'
                            : 'bg-fog text-navy'
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-4 sm:px-6 pb-5 pt-0 text-sm text-ink leading-[1.8] border-t border-hair/60">
                        <p className="pt-3.5">{item.a[lang]}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Trade Intelligence & Tools Quick-Access Strip */}
        {onNavigate && (
          <div className="rounded-[28px] bg-white border border-hair card-shadow p-5 sm:p-7 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-hair">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-accent">
                  {isRtl
                    ? 'أدوات وقواعد بيانات التاجر المجانية'
                    : 'Free China Trade Directories & Calculators'}
                </p>
                <h3 className="text-lg sm:text-xl font-bold text-navy">
                  {isRtl
                    ? 'استكشف دليل المعارض ومصانع كانتون وحاسبة الحاويات CBM'
                    : 'Explore Exhibitions, Canton Fair Factories, Industrial Hubs & CBM Tools'}
                </h3>
              </div>

              <a
                href={lang === 'en' ? '/en/tools' : '/tools'}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/tools');
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-edge text-navy hover:border-navy hover:bg-fog text-xs font-semibold transition-colors shrink-0 self-start sm:self-auto"
              >
                <span>{isRtl ? 'كل الأدوات (6)' : 'All 6 Trade Tools'}</span>
                <ArrowIcon className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
              {quickTools.map((t) => {
                const Icon = t.icon;
                return (
                  <a
                    key={t.path}
                    href={lang === 'en' ? `/en${t.path}` : t.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(t.path);
                    }}
                    className="group rounded-2xl bg-fog hover:bg-hair border border-hair hover:border-navy/40 p-4 flex flex-col justify-between gap-3 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-9 h-9 rounded-xl bg-white border border-hair text-accent flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-semibold text-meta">
                        {isRtl ? t.metaAr : t.metaEn}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs sm:text-sm font-semibold text-navy underline-offset-4 group-hover:underline leading-snug">
                        {t[lang]}
                      </span>
                      <ArrowIcon className="w-4 h-4 text-navy shrink-0" />
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

