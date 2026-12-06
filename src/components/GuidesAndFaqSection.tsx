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
      path: '/tools/canton-fair-directory',
      icon: Factory,
      ar: 'دليل مصانع معرض كانتون',
      en: 'Canton Fair Factory Finder',
      metaAr: 'المراحل 1–3 · CSV',
      metaEn: 'Phases 1–3 · CSV',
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
      className="py-16 sm:py-20 xl:py-28 bg-[#F4F6F9] border-t border-[#E3E8EE]"
    >
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 xl:gap-12 items-start">
          {/* Chapter 12: Field Intelligence Guides (SEO Hub) */}
          <div className="xl:col-span-6 space-y-5 sm:space-y-6">
            <div className="space-y-3">
              <div className="ch-pill">
                <span>{copy.pillGuides}</span>
              </div>
              <h2 className="text-[26px] sm:text-3xl xl:text-[36px] font-black text-[#0B2D61] leading-[1.2] text-balance">
                {copy.h2GuidesStart}
                <span className="text-[#0E7C86]">{copy.h2GuidesAccent}</span>
              </h2>
            </div>

            <div className="space-y-3.5 sm:space-y-4">
              {PILLAR_GUIDES.slice(0, 3).map((guide) => (
                <article
                  key={guide.slug}
                  className="group rounded-[22px] xl:rounded-[24px] bg-white border border-[#E3E8EE] p-5 sm:p-6 transition-all duration-200 hover:border-[#0E7C86]/55 hover:shadow-lg"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#7A8699] mb-2">
                    <span className="text-[#0E7C86]">{guide.categoryLabel[lang]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{guide.readTime[lang]}</span>
                  </div>

                  <h3 className="text-base sm:text-lg font-extrabold text-[#0B2D61] leading-snug mb-2 group-hover:text-[#0E7C86] transition-colors">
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

                  <p className="text-sm text-[#3D4654] leading-relaxed mb-4">
                    {guide.excerpt[lang]}
                  </p>

                  <a
                    href={lang === 'en' ? `/en/guides/${guide.slug}` : `/guides/${guide.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenGuide(guide.slug);
                    }}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-[#0E7C86] group-hover:text-[#0B2D61] transition-colors py-1"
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
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#0B2D61] hover:bg-[#0E7C86] text-white text-xs sm:text-sm font-bold transition-colors"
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
              <div className="ch-pill">
                <span>{copy.pillFaq}</span>
              </div>
              <h2 className="text-[26px] sm:text-3xl xl:text-[36px] font-black text-[#0B2D61] leading-[1.2] text-balance">
                {copy.h2FaqStart}
                <span className="text-[#0E7C86]">{copy.h2FaqAccent}</span>
              </h2>
            </div>

            <div className="space-y-3">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className={`rounded-[20px] xl:rounded-[22px] bg-white border transition-colors ${
                      isOpen ? 'border-[#0E7C86]' : 'border-[#E3E8EE]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full text-start px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-3 sm:gap-4 cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-extrabold text-[#0B2D61] leading-snug">
                        {item.q[lang]}
                      </span>
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                          isOpen
                            ? 'bg-[#0E7C86] text-white rotate-180'
                            : 'bg-[#F4F6F9] text-[#0B2D61]'
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-4 sm:px-6 pb-5 pt-0 text-sm text-[#3D4654] leading-[1.8] border-t border-[#E3E8EE]/60">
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
          <div className="rounded-[28px] bg-white border border-[#E3E8EE] card-shadow p-5 sm:p-7 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E3E8EE]">
              <div className="space-y-1">
                <p className="text-xs font-extrabold text-[#0E7C86]">
                  {isRtl
                    ? 'أدوات وقواعد بيانات التاجر المجانية'
                    : 'Free China Trade Directories & Calculators'}
                </p>
                <h3 className="text-lg sm:text-xl font-black text-[#0B2D61]">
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
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#E3F3F2] hover:bg-[#0E7C86] text-[#0B2D61] hover:text-white text-xs font-extrabold transition-colors shrink-0 self-start sm:self-auto"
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
                    className="group rounded-2xl bg-[#F4F6F9] hover:bg-[#E3F3F2] border border-[#E3E8EE] hover:border-[#0E7C86]/60 p-4 flex flex-col justify-between gap-3 transition-all"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-9 h-9 rounded-xl bg-white border border-[#E3E8EE] text-[#0E7C86] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-[11px] font-bold text-[#7A8699]">
                        {isRtl ? t.metaAr : t.metaEn}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs sm:text-sm font-extrabold text-[#0B2D61] group-hover:text-[#0E7C86] leading-snug">
                        {t[lang]}
                      </span>
                      <ArrowIcon className="w-4 h-4 text-[#0E7C86] shrink-0" />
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

