import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Box, MapPin, MessageCircle, ShieldCheck, Truck } from 'lucide-react';
import { whatsappForPath } from '../content/whatsapp.ts';
import { ASSETS } from '../data/assets.ts';
import { CERTIFICATES, DESTINATIONS, PROJECT_TYPES, UI_COPY, type Lang } from '../data/content.ts';

interface HeroSectionProps {
  lang: Lang;
  onStartDeal: (preset: { projectId: string; destId: string; source: string }) => void;
}

function useAnimatedCount(target: number, durationMs = 1100): number {
  const [value, setValue] = useState(target);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const start = performance.now();
    setValue(0);

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [target, durationMs]);

  return value;
}

const StatCounter: React.FC<{
  value: number;
  prefix: string;
  suffix: string;
  label: string;
}> = ({ value, prefix, suffix, label }) => {
  const animated = useAnimatedCount(value);
  return (
    <div className="space-y-1">
      <div
        className="font-latin text-2xl sm:text-3xl xl:text-[34px] font-bold text-[#0B2D61] leading-none"
        dir="ltr"
      >
        {prefix}
        {animated.toLocaleString('en-US')}
        {suffix}
      </div>
      <p className="text-xs xl:text-[13px] font-semibold text-[#7A8699] leading-snug">
        {label}
      </p>
    </div>
  );
};

export const HeroSection: React.FC<HeroSectionProps> = ({ lang, onStartDeal }) => {
  const copy = UI_COPY[lang].ch01;
  const homeWa = whatsappForPath("/", lang);
  const isRtl = lang === 'ar';
  const [projectId, setProjectId] = useState<string>(PROJECT_TYPES[0].id);
  const [destId, setDestId] = useState<string>(DESTINATIONS[0].id);

  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section id="chapter-01" className="relative bg-white overflow-x-clip">
      {/* Hero Stage: Clean Mobile/Tablet Stack (<1280px) + Approved Full-Bleed 3D Stage (>=1280px) */}
      <div className="relative pt-24 pb-10 sm:pt-28 sm:pb-14 xl:min-h-[860px] xl:flex xl:items-center xl:pt-32 xl:pb-20">
        {/* Desktop (>=1280px) Full-Bleed 3D Isometric Background */}
        <div className="hidden xl:block absolute inset-0 pointer-events-none select-none overflow-hidden">
          <img
            src={ASSETS.heroClean}
            alt={
              isRtl
                ? 'مركز الفحص الميداني وشحن الحاويات لحول العالم في جوانزو'
                : 'Around Global Guangzhou 3D Field Inspection Portal & Container Hub'
            }
            className={`w-full h-full object-cover object-center ${
              isRtl ? '' : '-scale-x-100'
            }`}
            referrerPolicy="no-referrer"
          />
          <div
            className="absolute inset-0"
            style={{
              background: isRtl
                ? 'linear-gradient(270deg, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.88) 42%, rgba(255,255,255,0.22) 68%, rgba(255,255,255,0.02) 100%)'
                : 'linear-gradient(90deg, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.88) 42%, rgba(255,255,255,0.22) 68%, rgba(255,255,255,0.02) 100%)',
            }}
          />
        </div>

        {/* Main Hero Grid */}
        <div className="relative z-10 max-w-[1260px] w-full mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 xl:grid-cols-12 gap-8 xl:gap-10 items-center">
          {/* Copy & Interactive Deal-Starter Column */}
          <div className="xl:col-span-6 w-full max-w-[620px] mx-auto xl:mx-0 space-y-5 sm:space-y-6 xl:space-y-7">
            <h1 className="text-[38px] sm:text-[52px] xl:text-[72px] font-black leading-[1.1] xl:leading-[1.08] text-balance">
              <span className="block text-[#0B2D61]">{copy.h1Line1}</span>
              <span className="block text-[#0E7C86]">{copy.h1Line2}</span>
            </h1>

            {/* Phones: headline, one line, one WhatsApp button (owner item 64) */}
            <p className="sm:hidden text-base text-[#3D4654] leading-[1.75]">{copy.subShort}</p>
            <a
              href={homeWa.href}
              target="_blank"
              rel="noopener noreferrer"
              className="sm:hidden w-full min-h-12 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#0E7C86] active:bg-[#0A5C6B] text-white text-base font-extrabold pill-shadow"
            >
              <MessageCircle className="w-5 h-5 shrink-0" />
              <span>{homeWa.label}</span>
            </a>

            <p className="hidden sm:block text-base xl:text-[18px] text-[#3D4654] leading-[1.75] max-w-[560px]">
              {copy.sub}
            </p>

            {/* Interactive Deal-Starter Bar: Clean Vertical Card on Mobile -> Floating Pill on sm/xl */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onStartDeal({ projectId, destId, source: 'hero_deal_starter' });
              }}
              className="bg-white rounded-[24px] xl:rounded-full pill-shadow border border-[#E3E8EE] p-3.5 sm:p-4 xl:p-2.5 hidden sm:flex flex-col xl:flex-row items-stretch xl:items-center gap-3 xl:gap-2 w-full max-w-[620px]"
            >
              {/* Field 1: Goods / Project */}
              <div className="flex-1 flex items-center gap-3 px-2 sm:px-3 xl:px-4 py-1 min-w-0">
                <div className="w-10 h-10 rounded-xl xl:rounded-full bg-[#E3F3F2] text-[#0E7C86] flex items-center justify-center shrink-0">
                  <Box className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <label
                    htmlFor="hero-project"
                    className="block text-xs font-bold text-[#7A8699] truncate"
                  >
                    {copy.field1Label}
                  </label>
                  <select
                    id="hero-project"
                    value={projectId}
                    onChange={(e) => setProjectId(e.target.value)}
                    className="w-full bg-transparent text-sm font-bold text-[#0B2D61] focus:outline-none cursor-pointer truncate"
                  >
                    {PROJECT_TYPES.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p[lang]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="h-px xl:h-10 xl:w-px bg-[#E3E8EE] shrink-0" />

              {/* Field 2: Destination */}
              <div className="flex-1 flex items-center gap-3 px-2 sm:px-3 xl:px-4 py-1 min-w-0">
                <div className="w-10 h-10 rounded-xl xl:rounded-full bg-[#F4F6F9] text-[#0B2D61] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <label
                    htmlFor="hero-dest"
                    className="block text-xs font-bold text-[#7A8699] truncate"
                  >
                    {copy.field2Label}
                  </label>
                  <select
                    id="hero-dest"
                    value={destId}
                    onChange={(e) => setDestId(e.target.value)}
                    className="w-full bg-transparent text-sm font-bold text-[#0B2D61] focus:outline-none cursor-pointer truncate"
                  >
                    {DESTINATIONS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d[lang]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Submit Button: Full-Width Teal Pill on Mobile/Tablet, Circular Teal Button on Desktop */}
              <button
                type="submit"
                aria-label={copy.submitAria}
                className="h-12 sm:h-13 xl:w-[58px] xl:h-[58px] px-5 xl:px-0 rounded-full bg-[#0E7C86] hover:bg-[#0A5C6B] text-white flex items-center justify-center gap-2 shrink-0 transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] cursor-pointer shadow-md"
              >
                <span className="xl:hidden text-sm font-extrabold whitespace-nowrap">
                  {copy.submitAria}
                </span>
                <ArrowIcon className="w-5 h-5 shrink-0" />
              </button>
            </form>

            {/* Mobile & Tablet (<1280px) Clean Framed 3D Hero Card + Stacked Telemetry Strips */}
            <div className="xl:hidden rounded-[24px] overflow-hidden border border-[#E3E8EE] card-shadow bg-white">
              <div className="aspect-[16/11] w-full overflow-hidden bg-[#F4F6F9]">
                <img
                  src={ASSETS.heroClean}
                  alt={
                    isRtl
                      ? 'مركز الفحص الميداني وشحن الحاويات لحول العالم في جوانزو'
                      : 'Around Global Guangzhou 3D Field Inspection Portal & Container Hub'
                  }
                  className="w-full h-full object-cover object-left"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-3.5 sm:p-4 bg-[#F4F6F9]/85 border-t border-[#E3E8EE] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="flex items-center gap-2.5 bg-white rounded-xl px-3.5 py-2.5 border border-[#E3E8EE]">
                  <ShieldCheck className="w-4 h-4 text-[#0E7C86] shrink-0" />
                  <span className="text-xs font-extrabold text-[#0B2D61] leading-snug">
                    {copy.badge1Title}
                  </span>
                </div>
                <div className="flex items-center gap-2.5 bg-white rounded-xl px-3.5 py-2.5 border border-[#E3E8EE]">
                  <Truck className="w-4 h-4 text-[#0B2D61] shrink-0" />
                  <span className="text-xs font-extrabold text-[#0B2D61] leading-snug">
                    {copy.badge2Title}
                  </span>
                </div>
              </div>
            </div>

            {/* 3-Column Bottom Stats: Clean Soft Cards on Mobile/Tablet, Hairline Columns on Desktop */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-4 xl:gap-8 pt-1 xl:pt-3 max-w-[560px]">
              {copy.stats.map((st, idx) => (
                <div
                  key={idx}
                  className={`rounded-2xl xl:rounded-none bg-[#F4F6F9]/80 xl:bg-transparent border border-[#E3E8EE] xl:border-0 p-3 sm:p-4 xl:p-0 text-center xl:text-start ${
                    idx > 0 ? 'xl:border-s xl:border-[#E3E8EE] xl:ps-6' : ''
                  }`}
                >
                  <StatCounter
                    value={st.value}
                    prefix={st.prefix}
                    suffix={st.suffix}
                    label={st.label}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Desktop (>=1280px) Floating Glass Telemetry Badges Over the 3D Scene */}
          <div className="hidden xl:flex xl:col-span-6 relative min-h-[540px] flex-col justify-between items-end pointer-events-none">
            {/* Badge 1: Over the glowing teal inspection portal */}
            <div className="pointer-events-auto bg-white/88 backdrop-blur-md border border-white/90 rounded-2xl pill-shadow px-4 py-3.5 max-w-[295px] flex items-center gap-3 mt-16 me-12">
              <div className="w-10 h-10 rounded-xl bg-[#E3F3F2] text-[#0E7C86] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-extrabold text-[#0B2D61] leading-snug">
                  {copy.badge1Title}
                </p>
                <p className="text-xs font-semibold text-[#7A8699] leading-snug mt-0.5">
                  {copy.badge1Sub}
                </p>
              </div>
            </div>

            {/* Badge 2: Over the 40ft container truck */}
            <div className="pointer-events-auto bg-[#0B2D61]/92 backdrop-blur-md border border-white/15 rounded-2xl card-shadow px-4 py-3.5 max-w-[325px] flex items-center gap-3 mb-10 self-start">
              <div className="w-10 h-10 rounded-xl bg-[#0E7C86] text-white flex items-center justify-center shrink-0">
                <Truck className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-extrabold text-white leading-snug">
                  {copy.badge2Title}
                </p>
                <p className="text-xs font-medium text-[#8ED1CE] leading-snug mt-0.5">
                  {copy.badge2Sub}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Certificates Strip Below Hero */}
      <div className="border-y border-[#E3E8EE] bg-white">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 md:gap-4">
          <p className="text-xs sm:text-sm font-bold text-[#0B2D61] shrink-0">
            {copy.certsTitle}
          </p>
          <div
            className="flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-1.5 text-xs sm:text-[13px] font-latin font-bold text-[#7A8699]"
            dir="ltr"
          >
            {CERTIFICATES.map((cert, i) => (
              <React.Fragment key={cert}>
                {i > 0 && (
                  <span className="hidden sm:inline text-[#C9D1DB]" aria-hidden="true">
                    ·
                  </span>
                )}
                <span className="text-[#0B2D61]/85">{cert}</span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
