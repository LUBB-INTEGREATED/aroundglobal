import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Camera, CheckCircle2, ClipboardCheck } from 'lucide-react';
import { ASSETS } from '../data/assets.ts';
import { INSPECTION_TABS, UI_COPY, type Lang } from '../data/content.ts';

interface InspectionLabSectionProps {
  lang: Lang;
  onBookInspection: () => void;
}

export const InspectionLabSection: React.FC<InspectionLabSectionProps> = ({
  lang,
  onBookInspection,
}) => {
  const copy = UI_COPY[lang].ch04;
  const isRtl = lang === 'ar';
  const [activeTabIdx, setActiveTabIdx] = useState(0);
  const [animateKey, setAnimateKey] = useState(0);
  const [barReady, setBarReady] = useState(true);

  const activeTab = INSPECTION_TABS[activeTabIdx];
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  useEffect(() => {
    if (animateKey === 0) return;
    setBarReady(false);
    const id = window.setTimeout(() => setBarReady(true), 45);
    return () => window.clearTimeout(id);
  }, [animateKey]);

  const handleSelectTab = (idx: number) => {
    setActiveTabIdx(idx);
    setAnimateKey((k) => k + 1);
  };

  return (
    <section id="chapter-04" className="py-16 sm:py-20 xl:py-28 bg-white">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
        {/* Section Header */}
        <div className="max-w-[720px] space-y-3.5 sm:space-y-4">
          <div className="ch-pill">
            <span>{copy.pill}</span>
          </div>
          <h2 className="text-[28px] sm:text-4xl xl:text-[44px] font-black text-[#0B2D61] leading-[1.16] text-balance">
            {copy.h2Start}
            <span className="text-[#0E7C86]">{copy.h2Accent}</span>
          </h2>
          <p className="text-[15px] sm:text-[17px] text-[#3D4654] leading-relaxed">{copy.sub}</p>
        </div>

        {/* 2-Column Grid: Interactive #QC-2048 Inspection Portal + 3D Lab Cutaway */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 xl:gap-8 items-stretch">
          {/* Interactive Inspection Report Widget */}
          <div className="xl:col-span-7 flex flex-col rounded-[24px] xl:rounded-[32px] border border-[#E3E8EE] bg-white card-shadow overflow-hidden">
            {/* Widget Top Bar */}
            <div className="bg-[#0B2D61] text-white px-4 sm:px-6 py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/10 text-[#8ED1CE] flex items-center justify-center shrink-0">
                  <ClipboardCheck className="w-5 h-5" />
                </div>
                <p className="text-sm sm:text-base font-extrabold leading-snug">
                  {copy.widgetTitle}
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0E7C86] text-white text-xs font-bold self-start sm:self-auto shrink-0">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#8ED1CE] shrink-0" />
                <span>{activeTab.status[lang]}</span>
              </div>
            </div>

            {/* 4 Interactive Inspection Tabs: Clean 2x2 grid on mobile, inline flex wrap on sm+ */}
            <div className="px-4 sm:px-6 pt-4 sm:pt-5 pb-3.5 border-b border-[#E3E8EE] bg-[#F4F6F9]/60">
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2" role="tablist">
                {INSPECTION_TABS.map((tab, idx) => {
                  const active = idx === activeTabIdx;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleSelectTab(idx)}
                      className={`px-3 sm:px-3.5 py-2.5 sm:py-2 rounded-xl sm:rounded-full text-[11.5px] sm:text-[13px] font-bold transition-all duration-150 text-center cursor-pointer ${
                        active
                          ? 'bg-[#0B2D61] xl:bg-[#0E7C86] text-white shadow-sm'
                          : 'bg-white text-[#3D4654] border border-[#E3E8EE] hover:border-[#0E7C86]/40 hover:text-[#0B2D61]'
                      }`}
                    >
                      {tab.label[lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Animated Conformity Bars */}
            <div className="p-4 sm:p-7 space-y-5 sm:space-y-6 flex-1 flex flex-col justify-center">
              {activeTab.metrics.map((metric, idx) => (
                <div key={`${activeTab.id}-${idx}`} className="space-y-2">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-[13px] sm:text-[15px] font-bold text-[#0B2D61] leading-snug">
                      {metric.label[lang]}
                    </span>
                    <span
                      className="font-latin text-sm sm:text-base font-bold text-[#0E7C86] shrink-0"
                      dir="ltr"
                    >
                      {metric.value}%
                    </span>
                  </div>
                  <div className="h-2.5 sm:h-3 w-full rounded-full bg-[#F4F6F9] overflow-hidden border border-[#E3E8EE]/70">
                    <div
                      className="h-full rounded-full transition-transform duration-700 ease-out"
                      style={{
                        width: `${metric.value}%`,
                        transform: barReady ? 'scaleX(1)' : 'scaleX(0.05)',
                        transformOrigin: isRtl ? 'right center' : 'left center',
                        background: 'linear-gradient(90deg, #0E7C86 0%, #8ED1CE 100%)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Attachments Footer + Booking CTA */}
            <div className="px-4 sm:px-6 py-4 sm:py-5 bg-[#F4F6F9] border-t border-[#E3E8EE] flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
              <div className="flex items-start sm:items-center gap-2 text-xs sm:text-sm font-semibold text-[#3D4654]">
                <Camera className="w-4 h-4 text-[#0E7C86] shrink-0 mt-0.5 sm:mt-0" />
                <span>{copy.attachments}</span>
              </div>
              <button
                type="button"
                onClick={onBookInspection}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 rounded-full bg-[#0B2D61] hover:bg-[#0E7C86] text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{copy.cta}</span>
                <ArrowIcon className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 3D Inspection Lab Visual */}
          <div className="xl:col-span-5 flex flex-col">
            <div className="relative flex-1 rounded-[24px] xl:rounded-[32px] overflow-hidden border border-[#E3E8EE] card-shadow bg-white flex flex-col">
              <div className="relative aspect-[16/11] xl:aspect-auto xl:flex-1 w-full bg-[#F4F6F9]">
                <img
                  src={ASSETS.inspectionLab}
                  alt={
                    lang === 'ar'
                      ? 'مجسم ثلاثي الأبعاد لمختبر وبوابة الفحص الميداني قبل الشحن'
                      : '3D cutaway of Around Global pre-shipment inspection lab and laser measurement grid'
                  }
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                {/* Desktop Overlay Caption */}
                <div className="hidden xl:flex absolute inset-x-4 bottom-4 rounded-2xl bg-white/92 backdrop-blur-md border border-white px-4 py-3 items-center justify-between gap-3 pill-shadow">
                  <p className="text-xs font-bold text-[#0B2D61]">{copy.labCaption}</p>
                  <span className="font-latin text-xs font-bold text-[#0E7C86] shrink-0" dir="ltr">
                    #QC-2048
                  </span>
                </div>
              </div>

              {/* Mobile & Tablet Clean Bottom Tray */}
              <div className="xl:hidden px-4 py-3 bg-[#F4F6F9] border-t border-[#E3E8EE] flex items-center justify-between gap-3">
                <p className="text-xs font-bold text-[#0B2D61]">{copy.labCaption}</p>
                <span className="font-latin text-xs font-bold text-[#0E7C86] shrink-0" dir="ltr">
                  #QC-2048
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
