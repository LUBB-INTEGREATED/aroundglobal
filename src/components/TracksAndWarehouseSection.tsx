import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Factory,
  Landmark,
  PackageCheck,
} from 'lucide-react';
import { ASSETS } from '../data/assets.ts';
import { UI_COPY, type Lang } from '../data/content.ts';

interface TracksAndWarehouseSectionProps {
  lang: Lang;
  onSelectTrack: (projectId: string) => void;
  onNavigateServices: () => void;
}

const TRACK_ICONS = [PackageCheck, Building2, Factory, Landmark];

export const TracksAndWarehouseSection: React.FC<TracksAndWarehouseSectionProps> = ({
  lang,
  onSelectTrack,
  onNavigateServices,
}) => {
  const copy = UI_COPY[lang].ch06_07;
  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section id="chapter-06" className="py-16 sm:py-20 xl:py-28 bg-white">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-14">
        {/* Section Header */}
        <div className="max-w-[760px] space-y-3.5 sm:space-y-4">
          <div className="ch-pill">
            <span>{copy.pill}</span>
          </div>
          <h2 className="text-[28px] sm:text-4xl xl:text-[44px] font-black text-[#0B2D61] leading-[1.16] text-balance">
            {copy.h2Start}
            <span className="text-[#0E7C86]">{copy.h2Accent}</span>
          </h2>
          <p className="text-[15px] sm:text-[17px] text-[#3D4654] leading-relaxed">{copy.sub}</p>
        </div>

        {/* Chapter 06: 4 Interactive Persona Track Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
          {copy.tracks.map((track, idx) => {
            const Icon = TRACK_ICONS[idx] || PackageCheck;
            return (
              <div
                key={track.code}
                className="group rounded-[24px] xl:rounded-[26px] border border-[#E3E8EE] bg-white p-5 sm:p-6 flex flex-col justify-between transition-all duration-200 hover:border-[#0E7C86]/60 hover:shadow-xl hover:-translate-y-0.5"
              >
                <div className="space-y-3.5 sm:space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#E3F3F2] text-[#0E7C86] flex items-center justify-center group-hover:bg-[#0E7C86] group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold text-[#7A8699]">{track.code}</span>
                  </div>
                  <h3 className="text-lg font-extrabold text-[#0B2D61] leading-snug">
                    {track.title}
                  </h3>
                  <p className="text-sm text-[#3D4654] leading-relaxed">{track.desc}</p>
                </div>

                <div className="pt-5 mt-4 border-t border-[#E3E8EE]">
                  <button
                    type="button"
                    onClick={() => onSelectTrack(track.projectId)}
                    className="inline-flex items-center gap-2 text-sm font-extrabold text-[#0E7C86] group-hover:text-[#0B2D61] transition-colors cursor-pointer py-1"
                  >
                    <span>{track.cta}</span>
                    <ArrowIcon className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Chapter 07: Central Guangzhou Consolidation Warehouse Banner */}
        <div
          id="chapter-07"
          className="rounded-[28px] xl:rounded-[36px] border border-[#E3E8EE] bg-[#F4F6F9] overflow-hidden card-shadow grid grid-cols-1 xl:grid-cols-12 items-stretch"
        >
          <div className="xl:col-span-6 p-5 sm:p-8 xl:p-12 flex flex-col justify-between gap-5 sm:gap-6">
            <div className="space-y-3 sm:space-y-4">
              <p className="text-xs font-extrabold text-[#0E7C86]">{copy.whEyebrow}</p>
              <h3 className="text-2xl sm:text-3xl xl:text-[34px] font-black text-[#0B2D61] leading-[1.2] text-balance">
                {copy.whTitle}
              </h3>
              <p className="text-sm sm:text-base text-[#3D4654] leading-[1.75]">{copy.whDesc}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {copy.whPoints.map((pt, i) => (
                <div
                  key={i}
                  className="flex items-start sm:items-center gap-2.5 text-xs sm:text-[13.5px] font-bold text-[#0B2D61]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#0E7C86] shrink-0 mt-0.5 sm:mt-0" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>

            <div className="pt-1">
              <button
                type="button"
                onClick={onNavigateServices}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#0B2D61] hover:bg-[#0E7C86] text-white text-sm font-bold transition-colors cursor-pointer"
              >
                <span>{copy.whCta}</span>
                <ArrowIcon className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="xl:col-span-6 relative aspect-[16/10] xl:aspect-auto xl:min-h-full bg-white">
            <img
              src={ASSETS.warehouseHub}
              alt={
                lang === 'ar'
                  ? 'مجسم ثلاثي الأبعاد لمستودع التجميع المركزي لحول العالم في قوانغجو'
                  : '3D isometric cutaway of Around Global Guangzhou multi-factory consolidation warehouse'
              }
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
