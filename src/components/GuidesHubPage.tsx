import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  Clock,
  Lock,
  Sparkles,
} from 'lucide-react';
import { Breadcrumbs } from './Breadcrumbs.tsx';
import type { Lang } from '../data/content.ts';
import {
  GUIDE_CATEGORIES,
  PILLAR_GUIDES,
  type GuideCategoryId,
} from '../data/guides.ts';

interface GuidesHubPageProps {
  lang: Lang;
  onNavigate: (basePath: string, hash?: string) => void;
  onOpenModal: (preset?: { projectId?: string; notes?: string; source?: string }) => void;
}

export const GuidesHubPage: React.FC<GuidesHubPageProps> = ({
  lang,
  onNavigate,
  onOpenModal,
}) => {
  const isRtl = lang === 'ar';
  const [activeCat, setActiveCat] = useState<'all' | GuideCategoryId>('all');
  const ForwardIcon = isRtl ? ArrowLeft : ArrowRight;

  const filtered =
    activeCat === 'all'
      ? PILLAR_GUIDES
      : PILLAR_GUIDES.filter((g) => g.categoryId === activeCat);

  return (
    <main className="pb-20 bg-white overflow-x-clip">
      <div className="bg-paper pt-24 sm:pt-28 xl:pt-32 pb-12 sm:pb-16 xl:pb-20">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          {/* Header */}
          <div className="space-y-5 max-w-[840px]">
            <Breadcrumbs
              lang={lang}
              items={[{ label: isRtl ? 'مركز الأدلة الميدانية' : 'Field Intelligence Guides' }]}
              onNavigate={onNavigate}
            />

            <div className="ch-pill">
              <span>
                {isRtl
                  ? 'مركز المعرفة الميدانية · 8 أدلة عملية من جوانزو'
                  : 'Field Intelligence SEO Hub · 8 Practical Guangzhou Guides'}
              </span>
            </div>

            <h1 className="text-[30px] sm:text-4xl xl:text-[48px] font-bold text-navy leading-[1.15] text-balance">
              {isRtl ? (
                <>
                  أدلة الاستيراد والفحص والشهادات من{' '}
                  <span className="text-accent">قلب الميدان في الصين</span>
                </>
              ) : (
                <>
                  Field-Tested China Sourcing & Compliance{' '}
                  <span className="text-accent">Playbooks from Guangzhou</span>
                </>
              )}
            </h1>

            <p className="text-base sm:text-lg text-ink leading-relaxed">
              {isRtl
                ? 'خلاصة فحص وشحن أكثر من 370 حاوية منذ 2022 — أدلة عملية منظّمة بجداول مقارنة، وقوائم تحقق، وملاحظات حقيقية من أرض المصانع في فوشان وجوانزو.'
                : 'Distilled from 370+ inspected containers since 2022 — structured field guides featuring quick answers, comparison tables, checklists, and live Guangzhou notes.'}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 space-y-12 sm:space-y-16">
        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2" role="tablist">
          {GUIDE_CATEGORIES.map((cat) => {
            const active = cat.id === activeCat;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCat(cat.id)}
                className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-150 cursor-pointer border ${
                  active
                    ? 'bg-navy text-white border-navy shadow-sm'
                    : 'bg-white text-navy border-edge hover:border-navy'
                }`}
              >
                {cat[lang]}
              </button>
            );
          })}
        </div>

        {/* 1 / 2 / 3 Column Responsive Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((guide) => (
            <article
              key={guide.slug}
              className="group rounded-[26px] border border-hair bg-white overflow-hidden flex flex-col justify-between transition-[border-color,box-shadow] duration-200 hover:shadow-xl hover:border-navy/40"
            >
              <div>
                <a
                  href={lang === 'en' ? `/en/guides/${guide.slug}` : `/guides/${guide.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/guides/${guide.slug}`);
                  }}
                  className="block relative aspect-[16/10] bg-fog overflow-hidden"
                >
                  <img loading="lazy" decoding="async"
                    src={guide.image}
                    alt={guide.title[lang]}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3.5 start-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm border border-hair text-xs font-semibold text-navy">
                    <span className="font-latin text-accent">{guide.code}</span>
                    <span aria-hidden="true">·</span>
                    <span>{guide.categoryLabel[lang]}</span>
                  </div>
                </a>

                <div className="p-5 sm:p-6 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-meta">
                    <Clock className="w-3.5 h-3.5 text-accent shrink-0" />
                    <span>{guide.readTime[lang]}</span>
                  </div>

                  <h2 className="text-lg sm:text-[19px] font-semibold text-navy leading-snug underline-offset-4 group-hover:underline">
                    <a
                      href={lang === 'en' ? `/en/guides/${guide.slug}` : `/guides/${guide.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/guides/${guide.slug}`);
                      }}
                    >
                      {guide.title[lang]}
                    </a>
                  </h2>

                  <p className="text-base sm:text-sm text-ink leading-relaxed line-clamp-3">
                    {guide.excerpt[lang]}
                  </p>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-hair/70 flex items-center justify-between gap-2">
                <a
                  href={lang === 'en' ? `/en/guides/${guide.slug}` : `/guides/${guide.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/guides/${guide.slug}`);
                  }}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-navy underline-offset-4 group-hover:underline"
                >
                  <BookOpen className="w-4 h-4 shrink-0" />
                  <span>{isRtl ? 'اقرأ الدليل الكامل' : 'Read Full Guide'}</span>
                  <ForwardIcon className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Readiness Calculator & Direct Desk Banner */}
        <div className="rounded-[28px] xl:rounded-[34px] bg-fog border border-hair p-6 sm:p-8 xl:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-accent">
              <Sparkles className="w-4 h-4" />
              <span>
                {isRtl ? 'طبّق المعرفة على صفقتك الآن' : 'Apply These Playbooks to Your Deal'}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy leading-tight">
              {isRtl
                ? 'استخرج خطة الشهادات ونمط الحاوية الأنسب لصفقتك في 60 ثانية'
                : 'Map Your Mandatory Certificates & Container Plan in 60 Seconds'}
            </h2>
            <p className="text-base text-ink leading-relaxed">
              {isRtl
                ? 'استخدم حاسبة جاهزية الاستيراد المجانية أو تواصل مباشرة مع مكتبنا في جوانزو بسرية تامة — للصفقات والمشاريع الجادة.'
                : 'Run our free Import Readiness Calculator or message our Guangzhou purchasing office directly under default NDA.'}
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 lg:justify-end">
            <a
              href={
                lang === 'en'
                  ? '/en/tools/import-readiness-calculator'
                  : '/tools/import-readiness-calculator'
              }
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/tools/import-readiness-calculator');
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-white border border-edge text-navy hover:border-navy hover:bg-fog text-sm font-semibold transition-colors"
            >
              <Calculator className="w-4 h-4 shrink-0" />
              <span>{isRtl ? 'حاسبة جاهزية الاستيراد' : 'Readiness Calculator'}</span>
            </a>
            <button
              type="button"
              onClick={() => onOpenModal({ source: 'guides_hub_cta' })}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-action hover:bg-action-hover text-on-action text-sm font-semibold pill-shadow transition-colors cursor-pointer"
            >
              <Lock className="w-4 h-4 shrink-0" />
              <span>{isRtl ? 'تواصل مع مكتب جوانزو' : 'Message Guangzhou Desk'}</span>
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};
