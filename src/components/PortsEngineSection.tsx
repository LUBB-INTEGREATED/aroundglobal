import React, { useState } from 'react';
import { Anchor, ArrowLeft, ArrowRight, Calculator, FileBadge, Plane, ShieldCheck } from 'lucide-react';
import { ASSETS } from '../data/assets.ts';
import { MARKETS_ENGINE, UI_COPY, type Lang } from '../data/content.ts';

interface PortsEngineSectionProps {
  lang: Lang;
  onNavigate?: (basePath: string, hash?: string) => void;
}

const MARKET_ID_TO_SLUG: Record<string, string> = {
  ksa: 'saudi-arabia',
  uae: 'uae',
  yemen: 'yemen',
  maghreb: 'north-africa',
};

export const PortsEngineSection: React.FC<PortsEngineSectionProps> = ({ lang, onNavigate }) => {
  const copy = UI_COPY[lang].ch08;
  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const [activeId, setActiveId] = useState<string>(MARKETS_ENGINE[0].id);

  const market = MARKETS_ENGINE.find((m) => m.id === activeId) || MARKETS_ENGINE[0];
  const marketSlug = MARKET_ID_TO_SLUG[market.id] || 'saudi-arabia';

  const specBoxes = [
    {
      icon: Anchor,
      label: copy.boxPorts,
      value: market.ports[lang],
    },
    {
      icon: FileBadge,
      label: copy.boxCerts,
      value: market.certificates[lang],
    },
    {
      icon: Plane,
      label: copy.boxModes,
      value: market.modes[lang],
    },
    {
      icon: ShieldCheck,
      label: copy.boxClearance,
      value: market.clearance[lang],
    },
  ];

  return (
    <section
      id="chapter-08"
      className="py-16 sm:py-20 xl:py-28 bg-fog border-y border-hair"
    >
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 xl:gap-10 items-stretch">
          {/* 3D Sea & Air Diorama */}
          <div className="xl:col-span-5 flex flex-col">
            <div className="relative flex-1 rounded-[24px] xl:rounded-[32px] overflow-hidden border border-hair card-shadow bg-white flex flex-col">
              <div className="relative aspect-[16/10] xl:aspect-auto xl:flex-1 w-full bg-white">
                <img loading="lazy" decoding="async"
                  src={ASSETS.seaAirRoutes}
                  alt={
                    lang === 'ar'
                      ? 'مسارات الشحن البحري والجوي وشهادات المطابقة من جوانزو'
                      : '3D sea vessel, gantry crane, cargo aircraft and conformity shield route from Guangzhou'
                  }
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                {/* Desktop Overlay Pill */}
                <div className="hidden xl:flex absolute inset-x-4 bottom-4 rounded-2xl bg-navy/92 backdrop-blur-md text-white px-4 py-3 items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-mint">{market.label[lang]}</span>
                  <span className="font-latin text-xs font-semibold text-white" dir="ltr">
                    FCL · LCL · AIR · DDP
                  </span>
                </div>
              </div>

              {/* Mobile & Tablet Bottom Bar */}
              <div className="xl:hidden px-4 py-3 bg-navy text-white flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-mint">{market.label[lang]}</span>
                <span className="font-latin text-xs font-semibold text-white" dir="ltr">
                  FCL · LCL · AIR · DDP
                </span>
              </div>
            </div>
          </div>

          {/* Interactive Country Selector & 4 Spec Boxes */}
          <div className="xl:col-span-7 flex flex-col justify-between space-y-5 sm:space-y-6">
            <div className="space-y-4">
              <h2 className="section-title text-navy">
                {copy.h2Start}
                <span className="text-accent">{copy.h2Accent}</span>
              </h2>
              <p className="section-lead text-ink">{copy.sub}</p>
            </div>

            {/* 4 Interactive Country Pills */}
            <div className="flex flex-wrap gap-2 sm:gap-2.5" role="tablist">
              {MARKETS_ENGINE.map((m) => {
                const active = m.id === activeId;
                return (
                  <button
                    key={m.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveId(m.id)}
                    className={`px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-150 cursor-pointer border ${
                      active
                        ? 'bg-navy text-white border-navy shadow-sm'
                        : 'bg-white text-navy border-edge hover:border-navy'
                    }`}
                  >
                    {m.label[lang]}
                  </button>
                );
              })}
            </div>

            {/* 4 Dynamic Specification Boxes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              {specBoxes.map((box, idx) => {
                const Icon = box.icon;
                return (
                  <div
                    key={`${market.id}-${idx}`}
                    className="rounded-2xl bg-white border border-hair p-4 sm:p-5 space-y-2 transition-colors duration-200 hover:border-navy/40"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-accent-tint text-accent flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="text-xs sm:text-[13px] font-semibold text-meta">
                        {box.label}
                      </h3>
                    </div>
                    <p className="text-base sm:text-sm font-semibold text-navy leading-relaxed">{box.value}</p>
                  </div>
                );
              })}
            </div>
            {/* Direct Links to Dedicated Market Guide & Readiness Calculator */}
            {onNavigate && (
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={lang === 'en' ? `/en/markets/${marketSlug}` : `/markets/${marketSlug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/markets/${marketSlug}`);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-edge text-navy hover:border-navy hover:bg-fog text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>
                    {lang === 'ar'
                      ? `دليل الشحن والجمارك إلى ${market.shortLabel.ar}`
                      : `Full ${market.shortLabel.en} Import Guide`}
                  </span>
                  <ArrowIcon className="w-4 h-4 shrink-0" />
                </a>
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
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-edge text-navy hover:border-navy hover:bg-fog text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Calculator className="w-4 h-4 text-accent shrink-0" />
                  <span>
                    {lang === 'ar' ? 'حاسبة جاهزية الاستيراد' : 'Import Readiness Calculator'}
                  </span>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
