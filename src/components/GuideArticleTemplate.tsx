import React, { useState } from 'react';
import {
  Anchor,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  Compass,
  FolderLock,
  Layers,
  Lock,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { Breadcrumbs } from './Breadcrumbs.tsx';
import { buildWhatsAppUrl } from '../data/assets.ts';
import { DOSSIERS, type Lang } from '../data/content.ts';
import { getPillarGuideBySlug, type PillarGuide } from '../data/guides.ts';
import { getMarketBySlug } from '../data/markets.ts';
import { getFullServiceBySlug } from '../data/services.ts';

interface GuideArticleTemplateProps {
  guide: PillarGuide;
  lang: Lang;
  onNavigate: (basePath: string, hash?: string) => void;
  onOpenModal: (preset?: { projectId?: string; notes?: string; source?: string }) => void;
}

export const GuideArticleTemplate: React.FC<GuideArticleTemplateProps> = ({
  guide,
  lang,
  onNavigate,
  onOpenModal,
}) => {
  const isRtl = lang === 'ar';
  const ForwardIcon = isRtl ? ArrowLeft : ArrowRight;
  const BackIcon = isRtl ? ArrowRight : ArrowLeft;
  const [openFaq, setOpenFaq] = useState<number>(0);

  const matchedService = getFullServiceBySlug(guide.relatedServiceSlug);
  const matchedMarket = getMarketBySlug(guide.relatedMarketSlug);
  const matchedDossier =
    DOSSIERS.find((d) => d.id === guide.relatedDossierId) || DOSSIERS[0];
  const relatedGuides = guide.relatedGuideSlugs
    .map((slug) => getPillarGuideBySlug(slug))
    .filter((g): g is PillarGuide => Boolean(g));

  const directWaHref = buildWhatsAppUrl({
    lang,
    notes: guide.title[lang],
    source: `guide_${guide.slug}`,
  });

  return (
    <main className="pb-20 bg-white overflow-x-clip">
      <article>
        <div className="bg-paper pt-24 sm:pt-28 xl:pt-32 pb-12 sm:pb-16 xl:pb-20">
          <div className="max-w-[980px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
            {/* Breadcrumb & Back Link */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Breadcrumbs
                lang={lang}
                items={[
                  { label: isRtl ? 'مركز الأدلة الميدانية' : 'Field Guides Hub', path: '/guides' },
                  { label: guide.code },
                ]}
                onNavigate={onNavigate}
              />

              <button
                type="button"
                onClick={() => onNavigate('/guides')}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-navy underline-offset-4 hover:underline cursor-pointer"
              >
                <BackIcon className="w-4 h-4" />
                <span>{isRtl ? 'جميع الأدلة (8)' : 'All 8 Guides'}</span>
              </button>
            </div>

            {/* Hero Title & Metadata */}
            <header className="space-y-5">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
                <span className="px-3.5 py-1.5 rounded-full bg-accent-tint text-navy">
                  {guide.categoryLabel[lang]}
                </span>
                <span className="inline-flex items-center gap-1.5 text-meta">
                  <Clock className="w-3.5 h-3.5 text-accent" />
                  <span>{guide.readTime[lang]}</span>
                </span>
                <span className="text-line" aria-hidden="true">·</span>
                <span className="text-meta">
                  {isRtl ? 'مكتب جوانزو — حول العالم' : 'Around Global Guangzhou Desk'}
                </span>
              </div>

              <h1 className="text-[28px] sm:text-4xl xl:text-[44px] font-bold text-navy leading-[1.18] text-balance">
                {guide.title[lang]}
              </h1>

              <p className="text-base sm:text-lg text-ink leading-[1.75]">
                {guide.excerpt[lang]}
              </p>

              {/* 3D Isometric Editorial Cover */}
              <div className="rounded-[24px] sm:rounded-[32px] overflow-hidden border border-hair card-shadow bg-fog aspect-[16/9]">
                <img loading="lazy" decoding="async"
                  src={guide.image}
                  alt={guide.title[lang]}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </header>
          </div>
        </div>

        <div className="max-w-[980px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12 space-y-10 sm:space-y-12">
          {/* Quick Answer / AI-Overview Box */}
          <section
            aria-label={guide.quickAnswerTitle[lang]}
            className="rounded-[24px] sm:rounded-[28px] bg-fog border border-hair p-5 sm:p-8 space-y-4"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-accent-tint text-accent flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-navy">
                {guide.quickAnswerTitle[lang]}
              </h2>
            </div>

            <ul className="space-y-3">
              {guide.quickAnswerBullets[lang].map((bullet, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm sm:text-[15px] font-semibold text-navy leading-relaxed"
                >
                  <CheckCircle2 className="w-5 h-5 text-navy shrink-0 mt-0.5" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Intro Sections */}
          <div className="space-y-7">
            {guide.introSections.map((sec, idx) => (
              <section key={idx} className="space-y-3">
                <h2 className="text-xl sm:text-2xl font-bold text-navy leading-snug">
                  {sec.heading[lang]}
                </h2>
                <p className="text-base text-ink leading-[1.85]">
                  {sec.body[lang]}
                </p>
              </section>
            ))}
          </div>

          {/* Structured Comparison Table / Checklist (Horizontally Scrollable for 390px Mobile Safety) */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-navy leading-snug">
              {guide.comparisonTable.title[lang]}
            </h2>
            <div className="rounded-[22px] border border-hair bg-white overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[580px] text-start border-collapse">
                  <thead>
                    <tr className="bg-navy text-white">
                      {guide.comparisonTable.headers[lang].map((header, hIdx) => (
                        <th
                          key={hIdx}
                          className="px-4 sm:px-5 py-3.5 text-start text-xs sm:text-sm font-semibold"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-hair">
                    {guide.comparisonTable.rows.map((row, rIdx) => (
                      <tr
                        key={rIdx}
                        className={rIdx % 2 === 0 ? 'bg-white' : 'bg-fog/75'}
                      >
                        {row[lang].map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-4 sm:px-5 py-3.5 text-xs sm:text-sm leading-relaxed align-top ${
                              cIdx === 0
                                ? 'font-semibold text-navy'
                                : 'font-medium text-ink'
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <p className="text-xs font-semibold text-meta sm:hidden">
              {isRtl
                ? '← اسحب الجدول أفقياً لاستعراض كافة الأعمدة'
                : 'Scroll table horizontally to view all columns →'}
            </p>
          </section>

          {/* Real Field Note from Guangzhou Callout */}
          <section className="rounded-[24px] bg-paper border border-hair p-5 sm:p-7 space-y-2.5">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-navy">
              <Compass className="w-4 h-4 shrink-0" />
              <span>{guide.fieldNote.title[lang]}</span>
            </div>
            <p className="text-base sm:text-sm sm:text-[15px] font-semibold text-navy leading-[1.8]">
              {guide.fieldNote.body[lang]}
            </p>
          </section>

          {/* Embedded Mid-Article Service CTA Card */}
          <section
            className="rounded-[28px] p-6 sm:p-8 text-white relative overflow-hidden card-shadow"
            style={{
              background: 'linear-gradient(135deg, #0B2D61 0%, #061938 100%)',
            }}
          >
            <div className="space-y-4 relative z-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-mint">
                <Lock className="w-3.5 h-3.5" />
                <span>{guide.midCta.eyebrow[lang]}</span>
              </span>

              <h3 className="text-xl sm:text-2xl font-bold leading-snug">
                {guide.midCta.title[lang]}
              </h3>

              <p className="text-base text-white/80 leading-relaxed max-w-[680px]">
                {guide.midCta.desc[lang]}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={
                    lang === 'en'
                      ? `/en/services/${guide.midCta.serviceSlug}`
                      : `/services/${guide.midCta.serviceSlug}`
                  }
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/services/${guide.midCta.serviceSlug}`);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-action hover:bg-action-hover text-on-action text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>{guide.midCta.buttonLabel[lang]}</span>
                  <ForwardIcon className="w-4 h-4 shrink-0" />
                </a>

                <a
                  href={directWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-white/25 text-white hover:bg-white/10 text-xs sm:text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-mint shrink-0" />
                  <span>{isRtl ? 'تواصل عبر واتساب جوانزو' : 'Message Guangzhou WhatsApp'}</span>
                </a>

                {guide.secondaryLink && (
                  <a
                    href={
                      lang === 'en'
                        ? `/en${guide.secondaryLink.path}`
                        : guide.secondaryLink.path
                    }
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(guide.secondaryLink!.path);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white underline-offset-4 hover:underline px-2 py-2"
                  >
                    <span>{guide.secondaryLink.label[lang]}</span>
                    <ForwardIcon className="w-3.5 h-3.5 shrink-0" />
                  </a>
                )}
              </div>
            </div>
          </section>

          {/* Closing Sections */}
          <div className="space-y-7">
            {guide.closingSections.map((sec, idx) => (
              <section key={idx} className="space-y-3">
                <h2 className="text-xl sm:text-2xl font-bold text-navy leading-snug">
                  {sec.heading[lang]}
                </h2>
                <p className="text-base text-ink leading-[1.85]">
                  {sec.body[lang]}
                </p>
              </section>
            ))}
          </div>

          {/* Article-Specific Interactive FAQ Accordion */}
          <section className="space-y-4 pt-2">
            <h2 className="text-xl sm:text-2xl font-bold text-navy">
              {isRtl ? 'أسئلة شائعة حول هذا الدليل' : 'Frequently Asked Questions on This Guide'}
            </h2>
            <div className="space-y-3">
              {guide.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className={`rounded-[20px] border bg-white transition-colors ${
                      isOpen ? 'border-navy/40' : 'border-hair'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full text-start px-5 py-4 flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="text-base font-semibold text-navy">
                        {faq.q[lang]}
                      </span>
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform ${
                          isOpen
                            ? 'bg-navy text-white rotate-180'
                            : 'bg-fog text-navy'
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-sm text-ink leading-[1.8] border-t border-hair/60 pt-3">
                        {faq.a[lang]}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Mandatory Internal Linking Grid: 1 Service + 1 Market + 1 Case Dossier */}
          <section className="space-y-4 pt-4 border-t border-hair">
            <h2 className="text-lg sm:text-xl font-bold text-navy">
              {isRtl ? 'روابط عملية مرتبطة بهذا الدليل' : 'Connected Services, Markets & Field Proof'}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* 1. Matched Service */}
              {matchedService && (
                <a
                  href={
                    lang === 'en'
                      ? `/en/services/${matchedService.slug}`
                      : `/services/${matchedService.slug}`
                  }
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/services/${matchedService.slug}`);
                  }}
                  className="group rounded-2xl border border-hair bg-fog/75 hover:bg-white hover:border-navy/40 p-5 space-y-2.5 transition-colors"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-accent">
                    <Layers className="w-4 h-4" />
                    <span>{isRtl ? 'الخدمة المرتبطة' : 'Matched Service'}</span>
                  </div>
                  <p className="text-base sm:text-sm font-semibold text-navy underline-offset-4 group-hover:underline leading-snug">
                    {matchedService.title[lang]}
                  </p>
                  <p className="text-xs text-meta line-clamp-2">
                    {matchedService.subtitle[lang]}
                  </p>
                </a>
              )}

              {/* 2. Matched Market Page */}
              {matchedMarket && (
                <a
                  href={
                    lang === 'en'
                      ? `/en/markets/${matchedMarket.slug}`
                      : `/markets/${matchedMarket.slug}`
                  }
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/markets/${matchedMarket.slug}`);
                  }}
                  className="group rounded-2xl border border-hair bg-fog/75 hover:bg-white hover:border-navy/40 p-5 space-y-2.5 transition-colors"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-accent">
                    <Anchor className="w-4 h-4" />
                    <span>{isRtl ? 'دليل السوق والموانئ' : 'Market & Ports Guide'}</span>
                  </div>
                  <p className="text-base sm:text-sm font-semibold text-navy underline-offset-4 group-hover:underline leading-snug">
                    {matchedMarket.title[lang]}
                  </p>
                  <p className="text-xs text-meta line-clamp-2">
                    {matchedMarket.heroTitle[lang]}
                  </p>
                </a>
              )}

              {/* 3. Matched Case Dossier */}
              <button
                type="button"
                onClick={() => onNavigate('/case-studies')}
                className="group text-start rounded-2xl border border-hair bg-fog/75 hover:bg-white hover:border-navy/40 p-5 space-y-2.5 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-accent">
                  <FolderLock className="w-4 h-4" />
                  <span>{matchedDossier.tag[lang]}</span>
                </div>
                <p className="text-base sm:text-sm font-semibold text-navy underline-offset-4 group-hover:underline leading-snug">
                  {matchedDossier.title[lang]}
                </p>
                <p className="text-xs text-meta line-clamp-2">
                  {matchedDossier.meta[lang]}
                </p>
              </button>
            </div>
          </section>

          {/* 2 Related Guides */}
          <section className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-lg sm:text-xl font-bold text-navy">
                {isRtl ? 'أدلة ميدانية أخرى تهمك' : 'Two More Field Guides to Read Next'}
              </h2>
              <button
                type="button"
                onClick={() => onOpenModal({ notes: guide.title[lang], source: `guide_footer_${guide.slug}` })}
                className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-navy underline-offset-4 hover:underline cursor-pointer"
              >
                <span>{isRtl ? 'استشارة سريعة عبر واتساب' : 'Quick WhatsApp Consultation'}</span>
                <ForwardIcon className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {relatedGuides.map((rel) => (
                <a
                  key={rel.slug}
                  href={lang === 'en' ? `/en/guides/${rel.slug}` : `/guides/${rel.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/guides/${rel.slug}`);
                  }}
                  className="group rounded-2xl border border-hair bg-white hover:border-navy/40 hover:shadow-md overflow-hidden flex flex-col sm:flex-row transition-[border-color,box-shadow]"
                >
                  <div className="sm:w-36 aspect-[16/10] sm:aspect-auto bg-fog shrink-0">
                    <img loading="lazy" decoding="async"
                      src={rel.image}
                      alt={rel.title[lang]}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-4 flex flex-col justify-between gap-2">
                    <div className="space-y-1">
                      <span className="text-xs font-semibold text-accent">
                        {rel.categoryLabel[lang]} · {rel.readTime[lang]}
                      </span>
                      <h3 className="text-sm font-semibold text-navy underline-offset-4 group-hover:underline leading-snug">
                        {rel.title[lang]}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-meta group-hover:text-navy">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{isRtl ? 'اقرأ الدليل' : 'Read Guide'}</span>
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </section>
        </div>
      </article>
    </main>
  );
};
