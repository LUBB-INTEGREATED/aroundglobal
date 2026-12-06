import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import { ASSETS } from '../data/assets.ts';
import { EXTRA_VILLA_CHIP, UI_COPY, VILLA_ZONES, type Lang } from '../data/content.ts';

interface HomeContainerSectionProps {
  lang: Lang;
  onSendPlan: (zoneTitle: string) => void;
  onOpenFlagship?: () => void;
}

export const HomeContainerSection: React.FC<HomeContainerSectionProps> = ({
  lang,
  onSendPlan,
  onOpenFlagship,
}) => {
  const copy = UI_COPY[lang].ch05;
  const isRtl = lang === 'ar';
  const [selectedId, setSelectedId] = useState<number>(1);
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const activeZone = VILLA_ZONES.find((z) => z.id === selectedId) || VILLA_ZONES[0];

  return (
    <section
      id="chapter-05"
      className="py-16 sm:py-20 xl:py-28 bg-[#F4F6F9] border-y border-[#E3E8EE]"
    >
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 xl:gap-10 items-center">
          {/* Copy & Room Filter Chips Column */}
          <div className="xl:col-span-5 space-y-5 sm:space-y-6">
            <div className="ch-pill">
              <span>{copy.pill}</span>
            </div>

            <h2 className="text-[28px] sm:text-4xl xl:text-[42px] font-black text-[#0B2D61] leading-[1.18] text-balance">
              {copy.h2Start}
              <span className="text-[#0E7C86]">{copy.h2Accent}</span>
            </h2>

            <p className="text-[15px] sm:text-base text-[#3D4654] leading-[1.75]">{copy.sub}</p>

            {/* Interactive Room Category Chips */}
            <div className="flex flex-wrap gap-2 pt-1">
              {VILLA_ZONES.map((zone) => {
                const active = zone.id === selectedId;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setSelectedId(zone.id)}
                    className={`px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-[13px] font-bold transition-all duration-150 cursor-pointer border ${
                      active
                        ? 'bg-[#0E7C86] text-white border-[#0E7C86] shadow-sm'
                        : 'bg-white text-[#0B2D61] border-[#E3E8EE] hover:border-[#0E7C86]/50'
                    }`}
                  >
                    {zone.chip[lang]}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => setSelectedId(2)}
                className="px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-[13px] font-bold bg-white text-[#3D4654] border border-[#E3E8EE] hover:border-[#0E7C86]/50 transition-colors cursor-pointer"
              >
                {EXTRA_VILLA_CHIP[lang]}
              </button>
            </div>

            {/* Active Zone Detail Card */}
            <div className="rounded-2xl bg-white border border-[#E3E8EE] p-4 sm:p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0E7C86]">
                <Layers className="w-4 h-4 shrink-0" />
                <span>
                  {lang === 'ar' ? `النطاق 0${activeZone.id}` : `Zone 0${activeZone.id}`}
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-[#0B2D61]">
                {activeZone.title[lang]}
              </h3>
              <p className="text-sm text-[#3D4654] leading-relaxed">{activeZone.summary[lang]}</p>
              <div className="pt-2 flex items-start sm:items-center gap-2 text-xs font-bold text-[#0B2D61]">
                <CheckCircle2 className="w-4 h-4 text-[#0E7C86] shrink-0 mt-0.5 sm:mt-0" />
                <span>{activeZone.containerNote[lang]}</span>
              </div>
            </div>

            {/* Primary Villa Plan CTA + Flagship Page Link */}
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSendPlan(activeZone.title[lang])}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-[#0E7C86] xl:bg-[#0B2D61] hover:bg-[#0A5C6B] xl:hover:bg-[#0E7C86] text-white text-sm font-bold transition-colors pill-shadow cursor-pointer"
              >
                <span>{copy.cta}</span>
                <ArrowIcon className="w-4 h-4 shrink-0" />
              </button>
              {onOpenFlagship && (
                <a
                  href={
                    lang === 'en'
                      ? '/en/services/build-your-home-from-china'
                      : '/services/build-your-home-from-china'
                  }
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenFlagship();
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-extrabold text-[#0E7C86] hover:text-[#0B2D61] transition-colors"
                >
                  <span>
                    {lang === 'ar'
                      ? 'صفحة الخدمة وقائمة الغرف'
                      : 'Full Villa Service & Checklist'}
                  </span>
                  <ArrowIcon className="w-4 h-4 shrink-0" />
                </a>
              )}
            </div>
          </div>

          {/* 3D Villa & Container Cutaway with Clickable Hotspot Pins (1–4) */}
          <div className="xl:col-span-7 space-y-3">
            <div className="relative rounded-[24px] xl:rounded-[36px] overflow-hidden border border-[#E3E8EE] card-shadow bg-white">
              <div className="relative aspect-[16/10] w-full">
                <img
                  src={ASSETS.homeContainer}
                  alt={
                    lang === 'ar'
                      ? 'مجسم ثلاثي الأبعاد لتجهيز وتأثيث فيلا كاملة من الصين في حاوية واحدة'
                      : '3D cutaway of a full luxury villa furnished and packed into one inspected container'
                  }
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />

                {/* 4 Clickable Numbered Hotspot Pins */}
                {VILLA_ZONES.map((zone) => {
                  const active = zone.id === selectedId;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => setSelectedId(zone.id)}
                      style={{ left: `${zone.x}%`, top: `${zone.y}%` }}
                      aria-label={zone.title[lang]}
                      aria-pressed={active}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 xl:w-11 xl:h-11 rounded-full font-latin text-xs sm:text-sm font-bold flex items-center justify-center transition-all duration-200 cursor-pointer z-20 ${
                        active
                          ? 'bg-[#0E7C86] text-white ring-3 sm:ring-4 ring-white shadow-lg scale-110 hotspot-pulse'
                          : 'bg-[#0B2D61]/92 text-white ring-2 sm:ring-3 ring-white/90 hover:bg-[#0E7C86] hover:scale-105'
                      }`}
                    >
                      {zone.pin}
                    </button>
                  );
                })}

                {/* Desktop (>=1280px) Bottom Glass Spec Overlay */}
                <div className="hidden xl:flex absolute inset-x-6 bottom-5 rounded-2xl bg-white/94 backdrop-blur-md border border-white p-4 pill-shadow items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold text-[#0E7C86]">{copy.badgeTitle}</p>
                    <p className="text-sm font-extrabold text-[#0B2D61]">
                      {activeZone.title[lang]}
                    </p>
                  </div>
                  <p className="text-xs font-semibold text-[#3D4654] text-end max-w-[260px]">
                    {activeZone.containerNote[lang]}
                  </p>
                </div>
              </div>

              {/* Mobile & Tablet (<1280px) Clean Bottom Footer Tray (Zero Overlap Over Pins) */}
              <div className="xl:hidden p-4 bg-white border-t border-[#E3E8EE] flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-[#E3F3F2] text-[#0E7C86] flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div className="min-w-0 space-y-0.5">
                  <p className="text-xs font-extrabold text-[#0B2D61]">{copy.badgeTitle}</p>
                  <p className="text-xs font-semibold text-[#7A8699]">
                    {activeZone.containerNote[lang]}
                  </p>
                </div>
              </div>
            </div>
            <p className="text-xs font-semibold text-[#7A8699] text-center">{copy.pinHint}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
