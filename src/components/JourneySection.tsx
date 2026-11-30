import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, FileCheck2 } from 'lucide-react';
import { ASSETS } from '../data/assets.ts';
import { UI_COPY, type Lang } from '../data/content.ts';

interface JourneySectionProps {
  lang: Lang;
}

// Desktop (>=1280px) card placements paired with the 4 3D stations on isometric_journey_path_9546ed84.jpg
const STATION_LAYOUT = [
  {
    cardClass: 'xl:top-[5%] xl:left-[3%]',
    dotX: 67,
    dotY: 16,
    lineStartX: 29,
    lineStartY: 16,
  },
  {
    cardClass: 'xl:top-[28%] xl:right-[3%]',
    dotX: 46,
    dotY: 32,
    lineStartX: 70,
    lineStartY: 36,
  },
  {
    cardClass: 'xl:bottom-[26%] xl:left-[3%]',
    dotX: 54,
    dotY: 61,
    lineStartX: 30,
    lineStartY: 63,
  },
  {
    cardClass: 'xl:bottom-[4%] xl:right-[3%]',
    dotX: 28,
    dotY: 79,
    lineStartX: 69,
    lineStartY: 82,
  },
] as const;

export const JourneySection: React.FC<JourneySectionProps> = ({ lang }) => {
  const copy = UI_COPY[lang].ch03;
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeStation, setActiveStation] = useState<number>(0);
  const [inView, setInView] = useState<boolean>(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveStation((prev) => (prev + 1) % 4);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [inView]);

  return (
    <section
      id="chapter-03"
      ref={sectionRef}
      className="py-16 sm:py-20 xl:py-28 bg-[#F4F6F9] border-y border-[#E3E8EE]"
    >
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
        {/* Centered Editorial Header */}
        <div className="text-center max-w-[740px] mx-auto space-y-3.5 sm:space-y-4">
          <div className="ch-pill">
            <span>{copy.pill}</span>
          </div>
          <h2 className="text-[28px] sm:text-4xl xl:text-[46px] font-black text-[#0B2D61] leading-[1.16] text-balance">
            {copy.h2Start}
            <span className="text-[#0E7C86]">{copy.h2Accent}</span>
          </h2>
          <p className="text-[15px] sm:text-[17px] text-[#3D4654] leading-relaxed">{copy.sub}</p>

          {/* Desktop Quick-Step Pills */}
          <div className="hidden xl:flex flex-wrap items-center justify-center gap-2 pt-2">
            {copy.stations.map((st, idx) => {
              const active = idx === activeStation;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveStation(idx)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-150 cursor-pointer border ${
                    active
                      ? 'bg-[#0E7C86] text-white border-[#0E7C86] shadow-sm'
                      : 'bg-white text-[#3D4654] border-[#E3E8EE] hover:border-[#0E7C86]/40'
                  }`}
                >
                  <span className="font-latin me-1.5">0{idx + 1}</span>
                  <span>{st.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop (>=1280px) 3D S-Curve Canvas with Dotted Teal Leader Lines + Floating Cards */}
        <div className="hidden xl:block relative rounded-[36px] overflow-hidden border border-[#E3E8EE] card-shadow bg-white">
          <div className="relative h-[780px] w-full">
            <img
              src={ASSETS.journeyPath}
              alt={
                lang === 'ar'
                  ? 'مسار رحلة الصفقة مع حول العالم من المصنع إلى المستودع'
                  : 'Around Global 3D winding S-curve partner journey from factory to warehouse'
              }
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />

            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              {STATION_LAYOUT.map((pos, idx) => {
                const isActive = idx === activeStation;
                return (
                  <g key={idx}>
                    <line
                      x1={pos.lineStartX}
                      y1={pos.lineStartY}
                      x2={pos.dotX}
                      y2={pos.dotY}
                      stroke={isActive ? '#0E7C86' : '#8ED1CE'}
                      strokeWidth={isActive ? '0.32' : '0.22'}
                      strokeDasharray="0.9 0.9"
                    />
                  </g>
                );
              })}
            </svg>

            {STATION_LAYOUT.map((pos, idx) => {
              const isActive = idx === activeStation;
              return (
                <button
                  key={`dot-${idx}`}
                  type="button"
                  onClick={() => setActiveStation(idx)}
                  aria-label={copy.stations[idx].title}
                  style={{ left: `${pos.dotX}%`, top: `${pos.dotY}%` }}
                  className={`flex absolute -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full items-center justify-center transition-transform duration-200 cursor-pointer z-20 ${
                    isActive
                      ? 'bg-[#0E7C86] ring-[8px] ring-[#8ED1CE]/55 scale-110'
                      : 'bg-white border-2 border-[#0E7C86] ring-4 ring-white/70 hover:scale-110'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-white" />
                </button>
              );
            })}

            {copy.stations.map((station, idx) => {
              const isActive = idx === activeStation;
              const layout = STATION_LAYOUT[idx];
              return (
                <article
                  key={idx}
                  onMouseEnter={() => setActiveStation(idx)}
                  onClick={() => setActiveStation(idx)}
                  className={`flex flex-col justify-between absolute ${layout.cardClass} w-[335px] rounded-[24px] bg-white/94 backdrop-blur-xl p-5 transition-all duration-300 cursor-pointer z-20 ${
                    isActive
                      ? 'border-2 border-[#0E7C86] card-shadow -translate-y-1'
                      : 'border border-[#E3E8EE] pill-shadow opacity-95 hover:opacity-100'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11.5px] font-bold text-[#0E7C86]">
                        {station.step}
                      </span>
                      {isActive && <CheckCircle2 className="w-4 h-4 text-[#0E7C86] shrink-0" />}
                    </div>
                    <h3 className="text-[17px] font-extrabold text-[#0B2D61] leading-snug">
                      {station.title}
                    </h3>
                    <p className="text-[13px] text-[#3D4654] leading-relaxed">{station.desc}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-dashed border-[#C9D1DB] flex items-center gap-2 text-xs font-bold text-[#0B2D61]">
                    <FileCheck2 className="w-4 h-4 text-[#0E7C86] shrink-0" />
                    <span className="text-[#7A8699]">{copy.deliverLabel}</span>
                    <span className="text-[#0B2D61]">{station.deliverable}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Mobile & Tablet (<1280px) Clean 3D Path Banner + Vertical Teal Timeline Spine */}
        <div className="xl:hidden space-y-6">
          <div className="rounded-[24px] overflow-hidden border border-[#E3E8EE] card-shadow bg-white aspect-[16/10]">
            <img
              src={ASSETS.journeyPath}
              alt={
                lang === 'ar'
                  ? 'مسار رحلة الصفقة مع حول العالم من المصنع إلى المستودع'
                  : 'Around Global 3D winding S-curve partner journey from factory to warehouse'
              }
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Vertical Teal Timeline Rail linking all 4 station cards */}
          <div className="relative ps-7 sm:ps-9 space-y-4">
            <div
              className="absolute top-5 bottom-5 start-2.5 sm:start-3 w-0.5 bg-[#8ED1CE]"
              aria-hidden="true"
            />
            {copy.stations.map((station, idx) => {
              const isActive = idx === activeStation;
              return (
                <article
                  key={idx}
                  onClick={() => setActiveStation(idx)}
                  className={`relative rounded-[22px] p-5 bg-white border transition-all cursor-pointer ${
                    isActive
                      ? 'border-[#0E7C86] shadow-md'
                      : 'border-[#E3E8EE] hover:border-[#0E7C86]/50'
                  }`}
                >
                  {/* Node dot on timeline rail */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-6 -start-[23px] sm:-start-[29px] w-3.5 h-3.5 rounded-full border-2 border-white transition-colors ${
                      isActive
                        ? 'bg-[#0E7C86] ring-4 ring-[#8ED1CE]/55'
                        : 'bg-[#0E7C86]/65 ring-2 ring-[#E3F3F2]'
                    }`}
                  />

                  <div className="space-y-2">
                    <div className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#E3F3F2] text-[11px] font-bold text-[#0E7C86]">
                      {station.step}
                    </div>
                    <h3 className="text-[17px] font-extrabold text-[#0B2D61] leading-snug">
                      {station.title}
                    </h3>
                    <p className="text-sm text-[#3D4654] leading-relaxed">{station.desc}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-dashed border-[#C9D1DB] flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                    <span className="text-[#7A8699] inline-flex items-center gap-1.5">
                      <FileCheck2 className="w-3.5 h-3.5 text-[#0E7C86] shrink-0" />
                      <span>{copy.deliverLabel}</span>
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#F4F6F9] text-[#0B2D61] border border-[#E3E8EE]">
                      {station.deliverable}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
