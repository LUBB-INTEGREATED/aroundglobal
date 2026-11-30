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
            <div className="ch-pill">
              <span>{copy.pill}</span>
            </div>
            <h2 className="text-[28px] sm:text-4xl xl:text-[44px] font-black text-[#0B2D61] leading-[1.18] text-balance">
              {copy.h2Start}
              <span className="text-[#0E7C86]">{copy.h2Accent}</span>
            </h2>
          </div>

          {/* Interactive Comparison Segmented Toggle: Full-width clean 2-col on mobile, pill row on sm+ */}
          <div
            role="tablist"
            aria-label={lang === 'ar' ? 'مقارنة طريقة الاستيراد' : 'Import mode comparison'}
            className="w-full sm:w-auto grid grid-cols-2 sm:inline-flex items-center p-1.5 rounded-2xl sm:rounded-full bg-[#F4F6F9] border border-[#E3E8EE] self-start xl:self-end shrink-0 gap-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'protected'}
              onClick={() => setMode('protected')}
              className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-5 py-2.5 rounded-xl sm:rounded-full text-[11.5px] sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                mode === 'protected'
                  ? 'bg-[#0E7C86] text-white shadow-sm'
                  : 'text-[#3D4654] hover:text-[#0B2D61]'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="truncate">{copy.toggleProtected}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'alone'}
              onClick={() => setMode('alone')}
              className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-5 py-2.5 rounded-xl sm:rounded-full text-[11.5px] sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                mode === 'alone'
                  ? 'bg-[#0B2D61] text-white shadow-sm'
                  : 'text-[#3D4654] hover:text-[#0B2D61]'
              }`}
            >
              <XCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="truncate">{copy.toggleAlone}</span>
            </button>
          </div>
        </div>

        {/* 2-Column Split: 3D Split Diorama + 3 Loss/Protection Cards */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 xl:gap-8 items-stretch">
          {/* 3D Comparison Visual */}
          <div className="xl:col-span-5 flex flex-col">
            <div
              className="relative flex-1 rounded-[24px] xl:rounded-[32px] overflow-hidden border border-[#E3E8EE] card-shadow bg-white flex flex-col transition-transform duration-300 ease-out"
              style={{
                transform:
                  mode === 'protected'
                    ? 'perspective(1100px) rotateY(-1deg)'
                    : 'perspective(1100px) rotateY(1deg)',
              }}
            >
              <div className="relative aspect-[16/11] xl:aspect-auto xl:flex-1 w-full bg-[#F4F6F9]">
                <img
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
                <div className="hidden xl:block absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#061938]/55 via-[#061938]/15 to-transparent pointer-events-none" />
                <div className="hidden xl:flex absolute inset-x-4 bottom-4 flex-wrap items-center justify-between gap-2.5">
                  <div
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full backdrop-blur-md text-xs font-bold transition-all duration-200 ${
                      mode === 'alone'
                        ? 'bg-[#0B2D61] text-white ring-2 ring-white/80 scale-[1.03]'
                        : 'bg-white/90 text-[#3D4654]'
                    }`}
                  >
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    <span>{copy.imgBadgeBad}</span>
                  </div>

                  <div
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full backdrop-blur-md text-xs font-bold transition-all duration-200 ${
                      mode === 'protected'
                        ? 'bg-[#0E7C86] text-white ring-2 ring-[#8ED1CE] scale-[1.03]'
                        : 'bg-white/90 text-[#0B2D61]'
                    }`}
                  >
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                    <span>{copy.imgBadgeGood}</span>
                  </div>
                </div>
              </div>

              {/* Mobile & Tablet (<1280px) Clean Stacked Status Strips Below the Image (Zero Overlap) */}
              <div className="xl:hidden p-3.5 sm:p-4 bg-[#F4F6F9] border-t border-[#E3E8EE] space-y-2">
                <div
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold border transition-colors ${
                    mode === 'protected'
                      ? 'bg-[#E3F3F2] border-[#0E7C86]/40 text-[#0B2D61]'
                      : 'bg-white border-[#E3E8EE] text-[#3D4654]'
                  }`}
                >
                  <ShieldCheck className="w-4 h-4 text-[#0E7C86] shrink-0" />
                  <span>{copy.imgBadgeGood}</span>
                </div>
                <div
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold border transition-colors ${
                    mode === 'alone'
                      ? 'bg-[#FFF7F5] border-amber-400/60 text-[#0B2D61]'
                      : 'bg-white border-[#E3E8EE] text-[#7A8699]'
                  }`}
                >
                  <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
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
                className="rounded-[22px] sm:rounded-[24px] border border-[#E3E8EE] bg-white overflow-hidden grid grid-cols-1 md:grid-cols-2 transition-shadow duration-200 hover:shadow-lg"
              >
                {/* Risk Half */}
                <div
                  className={`p-5 sm:p-6 transition-all duration-200 border-b md:border-b-0 md:border-e border-[#E3E8EE] ${
                    mode === 'alone'
                      ? 'bg-[#FFF7F5] opacity-100'
                      : 'bg-[#F4F6F9]/60 opacity-80'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-[#9A3412] mb-2">
                    <XCircle className="w-4 h-4 shrink-0" />
                    <span>{copy.riskLabel}</span>
                  </div>
                  <h3 className="text-base sm:text-[17px] font-extrabold text-[#0B2D61] mb-1.5">
                    {card.riskTitle}
                  </h3>
                  <p className="text-sm text-[#3D4654] leading-relaxed">{card.riskDesc}</p>
                </div>

                {/* Protection Half */}
                <div
                  className={`p-5 sm:p-6 transition-all duration-200 ${
                    mode === 'protected'
                      ? 'bg-[#E3F3F2]/55 opacity-100'
                      : 'bg-white opacity-80'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-[#0E7C86] mb-2">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>{copy.protectLabel}</span>
                  </div>
                  <h3 className="text-base sm:text-[17px] font-extrabold text-[#0B2D61] mb-1.5">
                    {card.protectTitle}
                  </h3>
                  <p className="text-sm text-[#3D4654] leading-relaxed">{card.protectDesc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
