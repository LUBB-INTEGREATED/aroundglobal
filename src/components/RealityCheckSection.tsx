import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, ShieldCheck, XCircle } from 'lucide-react';
import { ASSETS } from '../data/assets.ts';
import { UI_COPY, type Lang } from '../data/content.ts';

interface RealityCheckSectionProps {
  lang: Lang;
}

export const RealityCheckSection: React.FC<RealityCheckSectionProps> = ({ lang }) => {
  const copy = UI_COPY[lang].ch02;
  const [mode, setMode] = useState<'protected' | 'alone'>('protected');

  return (
    <section id="chapter-02" className="py-16 sm:py-20 xl:py-28 bg-white">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
        {/* Header + Interactive Mode Toggle */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-5 sm:gap-6">
          <div className="space-y-3.5 sm:space-y-4 max-w-[680px]">
            <h2 className="section-title text-navy">
              {copy.h2Start}
              <span className="text-accent">{copy.h2Accent}</span>
            </h2>
          </div>

          {/* Interactive Comparison Segmented Toggle: Full-width clean 2-col on mobile, pill row on sm+ */}
          <div
            role="tablist"
            aria-label={lang === 'ar' ? 'مقارنة طريقة الاستيراد' : 'Import mode comparison'}
            className="w-full sm:w-auto grid grid-cols-2 sm:inline-flex items-center p-1.5 rounded-2xl sm:rounded-full bg-fog border border-hair self-start xl:self-end shrink-0 gap-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'protected'}
              onClick={() => setMode('protected')}
              className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-5 py-2.5 rounded-xl sm:rounded-full text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer ${
                mode === 'protected'
                  ? 'bg-navy text-white shadow-sm'
                  : 'text-ink hover:text-navy'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="leading-snug">{copy.toggleProtected}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'alone'}
              onClick={() => setMode('alone')}
              className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-5 py-2.5 rounded-xl sm:rounded-full text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer ${
                mode === 'alone'
                  ? 'bg-navy text-white shadow-sm'
                  : 'text-ink hover:text-navy'
              }`}
            >
              <XCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="leading-snug">{copy.toggleAlone}</span>
            </button>
          </div>
        </div>

        {/* 2-Column Split: 3D Split Diorama + 3 Loss/Protection Cards */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 xl:gap-8 items-stretch">
          {/* 3D Comparison Visual */}
          <div className="xl:col-span-5 flex flex-col">
            <div
              className="relative flex-1 rounded-[24px] xl:rounded-[32px] overflow-hidden border border-hair card-shadow bg-white flex flex-col transition-transform duration-300 ease-out"
              style={{
                transform:
                  mode === 'protected'
                    ? 'perspective(1100px) rotateY(-1deg)'
                    : 'perspective(1100px) rotateY(1deg)',
              }}
            >
              <div className="relative aspect-[16/11] xl:aspect-auto xl:flex-1 w-full bg-fog">
                <img loading="lazy" decoding="async"
                  src={ASSETS.comparisonSplit}
                  alt={
                    lang === 'ar'
                      ? 'مقارنة بين مصنع موثق وبضاعة مفحوصة مقابل شحن عشوائي بدون فحص'
                      : '3D comparison between verified inspection gate and unverified broken shipment'
                  }
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />

                {/* Desktop (>=1280px) Floating Bottom Pills */}
                <div className="hidden xl:block absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-midnight/55 via-midnight/15 to-transparent pointer-events-none" />
                <div className="hidden xl:flex absolute inset-x-4 bottom-4 flex-wrap items-center justify-between gap-2.5">
                  <div
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full backdrop-blur-md text-xs font-semibold transition-colors duration-200 ${
                      mode === 'alone'
                        ? 'bg-risk text-white ring-2 ring-risk-soft scale-[1.03]'
                        : 'bg-white/90 text-ink'
                    }`}
                  >
                    <AlertTriangle
                      className={`w-3.5 h-3.5 shrink-0 ${mode === 'alone' ? 'text-white' : 'text-risk'}`}
                    />
                    <span>{copy.imgBadgeBad}</span>
                  </div>

                  <div
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full backdrop-blur-md text-xs font-semibold transition-colors duration-200 ${
                      mode === 'protected'
                        ? 'bg-verified text-white ring-2 ring-mint scale-[1.03]'
                        : 'bg-white/90 text-navy'
                    }`}
                  >
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                    <span>{copy.imgBadgeGood}</span>
                  </div>
                </div>
              </div>

              {/* Mobile & Tablet (<1280px) Clean Stacked Status Strips Below the Image (Zero Overlap) */}
              <div className="xl:hidden p-3.5 sm:p-4 bg-fog border-t border-hair space-y-2">
                <div
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
                    mode === 'protected'
                      ? 'bg-verified-tint border-verified/40 text-navy'
                      : 'bg-white border-hair text-ink'
                  }`}
                >
                  <ShieldCheck className="w-4 h-4 text-verified shrink-0" />
                  <span>{copy.imgBadgeGood}</span>
                </div>
                <div
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
                    mode === 'alone'
                      ? 'bg-risk-tint border-risk-line text-navy'
                      : 'bg-white border-hair text-meta'
                  }`}
                >
                  <AlertTriangle className="w-4 h-4 text-risk shrink-0" />
                  <span>{copy.imgBadgeBad}</span>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Comparison Cards */}
          <div className="xl:col-span-7 flex flex-col justify-between gap-4">
            {copy.cards.map((card, idx) => (
              <div
                key={idx}
                className="rounded-[22px] sm:rounded-[24px] border border-hair bg-white overflow-hidden grid grid-cols-1 md:grid-cols-2 transition-shadow duration-200 hover:shadow-lg"
              >
                {/* Risk Half */}
                <div
                  className={`p-5 sm:p-6 transition-[background-color,border-color,opacity] duration-200 border-b md:border-b-0 md:border-e ${
                    mode === 'alone'
                      ? 'bg-risk-tint border-risk-line opacity-100'
                      : 'bg-fog/60 border-hair opacity-80'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-risk mb-2">
                    <XCircle className="w-4 h-4 shrink-0" />
                    <span>{copy.riskLabel}</span>
                  </div>
                  <h3 className="text-base sm:text-[17px] font-semibold text-navy mb-1.5">
                    {card.riskTitle}
                  </h3>
                  <p className="text-base sm:text-sm text-ink leading-relaxed">{card.riskDesc}</p>
                </div>

                {/* Protection Half */}
                <div
                  className={`p-5 sm:p-6 transition-[background-color,border-color,opacity] duration-200 ${
                    mode === 'protected'
                      ? 'bg-verified-tint/55 opacity-100'
                      : 'bg-white opacity-80'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-verified-deep mb-2">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>{copy.protectLabel}</span>
                  </div>
                  <h3 className="text-base sm:text-[17px] font-semibold text-navy mb-1.5">
                    {card.protectTitle}
                  </h3>
                  <p className="text-base sm:text-sm text-ink leading-relaxed">{card.protectDesc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
