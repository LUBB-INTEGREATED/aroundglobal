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
      className="py-16 sm:py-20 xl:py-28 bg-fog border-y border-hair"
    >
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 xl:gap-10 items-center">
          {/* Copy & Room Filter Chips Column */}
          <div className="xl:col-span-5 space-y-5 sm:space-y-6">
            <h2 className="section-title text-navy">
              {copy.h2Start}
              <span className="text-accent">{copy.h2Accent}</span>
            </h2>

            <p className="section-lead text-ink">{copy.sub}</p>

            {/* Interactive Room Category Chips */}
            <div className="flex flex-wrap gap-2 pt-1">
              {VILLA_ZONES.map((zone) => {
                const active = zone.id === selectedId;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setSelectedId(zone.id)}
                    className={`px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-[13px] font-semibold transition-colors duration-150 cursor-pointer border ${
                      active
                        ? 'bg-navy text-white border-navy shadow-sm'
                        : 'bg-white text-navy border-edge hover:border-navy'
                    }`}
                  >
                    {zone.chip[lang]}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => setSelectedId(2)}
                className="px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-[13px] font-semibold bg-white text-navy border border-edge hover:border-navy transition-colors cursor-pointer"
              >
                {EXTRA_VILLA_CHIP[lang]}
              </button>
            </div>

            {/* Active Zone Detail Card */}
            <div className="rounded-2xl bg-white border border-hair p-4 sm:p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-accent">
                <Layers className="w-4 h-4 shrink-0" />
                <span>
                  {lang === 'ar' ? `النطاق 0${activeZone.id}` : `Zone 0${activeZone.id}`}
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-navy">
                {activeZone.title[lang]}
              </h3>
              <p className="text-base sm:text-sm text-ink leading-relaxed">{activeZone.summary[lang]}</p>
              <div className="pt-2 flex items-start sm:items-center gap-2 text-xs font-semibold text-navy">
                <CheckCircle2 className="w-4 h-4 text-verified shrink-0 mt-0.5 sm:mt-0" />
                <span>{activeZone.containerNote[lang]}</span>
              </div>
            </div>

            {/* Primary Villa Plan CTA + Flagship Page Link */}
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSendPlan(activeZone.title[lang])}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-action hover:bg-action-hover text-on-action text-sm font-semibold transition-colors pill-shadow cursor-pointer"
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
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-navy underline-offset-4 hover:underline"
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
            <div className="relative rounded-[24px] xl:rounded-[36px] overflow-hidden border border-hair card-shadow bg-white">
              <div className="relative aspect-[16/10] w-full">
                <img loading="lazy" decoding="async"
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
                      className={`absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 xl:w-11 xl:h-11 rounded-full font-latin text-xs sm:text-sm font-semibold flex items-center justify-center transition-[background-color,color,box-shadow,scale] duration-200 cursor-pointer z-20 ${
                        active
                          ? 'bg-navy text-white ring-3 sm:ring-4 ring-white shadow-lg scale-110 hotspot-pulse'
                          : 'bg-white text-navy ring-2 sm:ring-3 ring-navy/25 shadow-md hover:ring-navy'
                      }`}
                    >
                      {zone.pin}
                    </button>
                  );
                })}

                {/* Desktop (>=1280px) Bottom Glass Spec Overlay */}
                <div className="hidden xl:flex absolute inset-x-6 bottom-5 rounded-2xl bg-white/94 backdrop-blur-md border border-white p-4 pill-shadow items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-accent">{copy.badgeTitle}</p>
                    <p className="text-base sm:text-sm font-semibold text-navy">
                      {activeZone.title[lang]}
                    </p>
                  </div>
                  <p className="text-xs font-semibold text-ink text-end max-w-[260px]">
                    {activeZone.containerNote[lang]}
                  </p>
                </div>
              </div>

              {/* Mobile & Tablet (<1280px) Clean Bottom Footer Tray (Zero Overlap Over Pins) */}
              <div className="xl:hidden p-4 bg-white border-t border-hair flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-verified-tint text-verified flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div className="min-w-0 space-y-0.5">
                  <p className="text-xs font-semibold text-navy">{copy.badgeTitle}</p>
                  <p className="text-xs font-semibold text-meta">
                    {activeZone.containerNote[lang]}
                  </p>
                </div>
              </div>
            </div>
            <p className="text-xs font-semibold text-meta text-center">{copy.pinHint}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
