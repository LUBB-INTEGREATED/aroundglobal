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
    <main className="pt-24 sm:pt-28 xl:pt-32 pb-20 bg-white overflow-x-clip">
      <article className="max-w-[980px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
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
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#0E7C86] hover:text-[#0B2D61] cursor-pointer"
          >
            <BackIcon className="w-4 h-4" />
            <span>{isRtl ? 'جميع الأدلة (8)' : 'All 8 Guides'}</span>
          </button>
        </div>

        {/* Hero Title & Metadata */}
        <header className="space-y-5">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold">
            <span className="px-3.5 py-1.5 rounded-full bg-[#E3F3F2] text-[#0B2D61]">
              {guide.categoryLabel[lang]}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#7A8699]">
              <Clock className="w-3.5 h-3.5 text-[#0E7C86]" />
              <span>{guide.readTime[lang]}</span>
            </span>
            <span className="text-[#C9D1DB]" aria-hidden="true">·</span>
            <span className="text-[#7A8699]">
              {isRtl ? 'مكتب جوانزو — حول العالم' : 'Around Global Guangzhou Desk'}
            </span>
          </div>

          <h1 className="text-[28px] sm:text-4xl xl:text-[44px] font-black text-[#0B2D61] leading-[1.18] text-balance">
            {guide.title[lang]}
          </h1>

          <p className="text-base sm:text-lg text-[#3D4654] leading-[1.75]">
            {guide.excerpt[lang]}
          </p>

          {/* 3D Isometric Editorial Cover */}
          <div className="rounded-[24px] sm:rounded-[32px] overflow-hidden border border-[#E3E8EE] card-shadow bg-[#F4F6F9] aspect-[16/9]">
            <img loading="lazy" decoding="async"
              src={guide.image}
              alt={guide.title[lang]}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </header>

        {/* Mint-Tinted Quick Answer / AI-Overview Box */}
        <section
          aria-label={guide.quickAnswerTitle[lang]}
          className="rounded-[24px] sm:rounded-[28px] bg-[#E3F3F2]/75 border border-[#8ED1CE] p-5 sm:p-8 space-y-4"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#0E7C86] text-white flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <h2 className="text-lg sm:text-xl font-black text-[#0B2D61]">
              {guide.quickAnswerTitle[lang]}
            </h2>
          </div>

          <ul className="space-y-3">
            {guide.quickAnswerBullets[lang].map((bullet, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-sm sm:text-[15.5px] font-semibold text-[#0B2D61] leading-relaxed"
              >
                <CheckCircle2 className="w-5 h-5 text-[#0E7C86] shrink-0 mt-0.5" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Intro Sections */}
        <div className="space-y-7">
          {guide.introSections.map((sec, idx) => (
            <section key={idx} className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-black text-[#0B2D61] leading-snug">
                {sec.heading[lang]}
              </h2>
              <p className="text-base text-[#3D4654] leading-[1.85]">
                {sec.body[lang]}
              </p>
            </section>
          ))}
        </div>

        {/* Structured Comparison Table / Checklist (Horizontally Scrollable for 390px Mobile Safety) */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-black text-[#0B2D61] leading-snug">
            {guide.comparisonTable.title[lang]}
          </h2>
          <div className="rounded-[22px] border border-[#E3E8EE] bg-white overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[580px] text-start border-collapse">
                <thead>
                  <tr className="bg-[#0B2D61] text-white">
                    {guide.comparisonTable.headers[lang].map((header, hIdx) => (
                      <th
                        key={hIdx}
                        className="px-4 sm:px-5 py-3.5 text-start text-xs sm:text-sm font-extrabold"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E3E8EE]">
                  {guide.comparisonTable.rows.map((row, rIdx) => (
                    <tr
                      key={rIdx}
                      className={rIdx % 2 === 0 ? 'bg-white' : 'bg-[#F4F6F9]/75'}
                    >
                      {row[lang].map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-4 sm:px-5 py-3.5 text-xs sm:text-sm leading-relaxed align-top ${
                            cIdx === 0
                              ? 'font-extrabold text-[#0B2D61]'
                              : 'font-medium text-[#3D4654]'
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
          <p className="text-[11.5px] font-semibold text-[#7A8699] sm:hidden">
            {isRtl
              ? '← اسحب الجدول أفقياً لاستعراض كافة الأعمدة'
              : 'Scroll table horizontally to view all columns →'}
          </p>
        </section>

        {/* Real Field Note from Guangzhou Callout */}
        <section className="rounded-[24px] bg-[#F4F6F9] border-s-4 border-[#0E7C86] border-y border-e border-y-[#E3E8EE] border-e-[#E3E8EE] p-5 sm:p-7 space-y-2.5">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-[#0E7C86]">
            <Compass className="w-4 h-4 shrink-0" />
            <span>{guide.fieldNote.title[lang]}</span>
          </div>
          <p className="text-base sm:text-sm sm:text-[15.5px] font-semibold text-[#0B2D61] leading-[1.8]">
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
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-[#8ED1CE]">
              <Lock className="w-3.5 h-3.5" />
              <span>{guide.midCta.eyebrow[lang]}</span>
            </span>

            <h3 className="text-xl sm:text-2xl font-black leading-snug">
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
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-[#0E7C86] hover:bg-[#0A5C6B] text-white text-xs sm:text-sm font-extrabold transition-colors"
              >
                <span>{guide.midCta.buttonLabel[lang]}</span>
                <ForwardIcon className="w-4 h-4 shrink-0" />
              </a>

              <a
                href={directWaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/12 hover:bg-white/20 text-white border border-white/20 text-xs sm:text-sm font-bold transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#8ED1CE] shrink-0" />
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
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#8ED1CE] hover:text-white transition-colors px-2 py-2"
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
              <h2 className="text-xl sm:text-2xl font-black text-[#0B2D61] leading-snug">
                {sec.heading[lang]}
              </h2>
              <p className="text-base text-[#3D4654] leading-[1.85]">
                {sec.body[lang]}
              </p>
            </section>
          ))}
        </div>

        {/* Article-Specific Interactive FAQ Accordion */}
        <section className="space-y-4 pt-2">
          <h2 className="text-xl sm:text-2xl font-black text-[#0B2D61]">
            {isRtl ? 'أسئلة شائعة حول هذا الدليل' : 'Frequently Asked Questions on This Guide'}
          </h2>
          <div className="space-y-3">
            {guide.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-[20px] border bg-white transition-colors ${
                    isOpen ? 'border-[#0E7C86]' : 'border-[#E3E8EE]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full text-start px-5 py-4 flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-base font-extrabold text-[#0B2D61]">
                      {faq.q[lang]}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform ${
                        isOpen
                          ? 'bg-[#0E7C86] text-white rotate-180'
                          : 'bg-[#F4F6F9] text-[#0B2D61]'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-[#3D4654] leading-[1.8] border-t border-[#E3E8EE]/60 pt-3">
                      {faq.a[lang]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Mandatory Internal Linking Grid: 1 Service + 1 Market + 1 Case Dossier */}
        <section className="space-y-4 pt-4 border-t border-[#E3E8EE]">
          <h2 className="text-lg sm:text-xl font-black text-[#0B2D61]">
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
                className="group rounded-2xl border border-[#E3E8EE] bg-[#F4F6F9]/75 hover:bg-white hover:border-[#0E7C86] p-5 space-y-2.5 transition-all"
              >
                <div className="flex items-center gap-2 text-xs font-extrabold text-[#0E7C86]">
                  <Layers className="w-4 h-4" />
                  <span>{isRtl ? 'الخدمة المرتبطة' : 'Matched Service'}</span>
                </div>
                <p className="text-base sm:text-sm font-extrabold text-[#0B2D61] group-hover:text-[#0E7C86] leading-snug">
                  {matchedService.title[lang]}
                </p>
                <p className="text-xs text-[#7A8699] line-clamp-2">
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
                className="group rounded-2xl border border-[#E3E8EE] bg-[#F4F6F9]/75 hover:bg-white hover:border-[#0E7C86] p-5 space-y-2.5 transition-all"
              >
                <div className="flex items-center gap-2 text-xs font-extrabold text-[#0E7C86]">
                  <Anchor className="w-4 h-4" />
                  <span>{isRtl ? 'دليل السوق والموانئ' : 'Market & Ports Guide'}</span>
                </div>
                <p className="text-base sm:text-sm font-extrabold text-[#0B2D61] group-hover:text-[#0E7C86] leading-snug">
                  {matchedMarket.title[lang]}
                </p>
                <p className="text-xs text-[#7A8699] line-clamp-2">
                  {matchedMarket.heroTitle[lang]}
                </p>
              </a>
            )}

            {/* 3. Matched Case Dossier */}
            <button
              type="button"
              onClick={() => onNavigate('/case-studies')}
              className="group text-start rounded-2xl border border-[#E3E8EE] bg-[#F4F6F9]/75 hover:bg-white hover:border-[#0E7C86] p-5 space-y-2.5 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#0E7C86]">
                <FolderLock className="w-4 h-4" />
                <span>{matchedDossier.tag[lang]}</span>
              </div>
              <p className="text-base sm:text-sm font-extrabold text-[#0B2D61] group-hover:text-[#0E7C86] leading-snug">
                {matchedDossier.title[lang]}
              </p>
              <p className="text-xs text-[#7A8699] line-clamp-2">
                {matchedDossier.meta[lang]}
              </p>
            </button>
          </div>
        </section>

        {/* 2 Related Guides */}
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-lg sm:text-xl font-black text-[#0B2D61]">
              {isRtl ? 'أدلة ميدانية أخرى تهمك' : 'Two More Field Guides to Read Next'}
            </h2>
            <button
              type="button"
              onClick={() => onOpenModal({ notes: guide.title[lang], source: `guide_footer_${guide.slug}` })}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0E7C86] hover:text-[#0B2D61] cursor-pointer"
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
                className="group rounded-2xl border border-[#E3E8EE] bg-white hover:border-[#0E7C86] hover:shadow-md overflow-hidden flex flex-col sm:flex-row transition-all"
              >
                <div className="sm:w-36 aspect-[16/10] sm:aspect-auto bg-[#F4F6F9] shrink-0">
                  <img loading="lazy" decoding="async"
                    src={rel.image}
                    alt={rel.title[lang]}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-4 flex flex-col justify-between gap-2">
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold text-[#0E7C86]">
                      {rel.categoryLabel[lang]} · {rel.readTime[lang]}
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0B2D61] group-hover:text-[#0E7C86] leading-snug">
                      {rel.title[lang]}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7A8699] group-hover:text-[#0B2D61]">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{isRtl ? 'اقرأ الدليل' : 'Read Guide'}</span>
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
};
