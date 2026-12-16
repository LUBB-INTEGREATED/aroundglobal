import React, { useEffect, useRef, useState } from 'react';
import { Building, EyeOff, FileLock2, Lock, Video } from 'lucide-react';
import { ASSETS } from '../data/assets.ts';
import { UI_COPY, type Lang } from '../data/content.ts';

interface ConfidentialityVaultSectionProps {
  lang: Lang;
}

const PILLAR_ICONS = [FileLock2, Building, Video];

export const ConfidentialityVaultSection: React.FC<ConfidentialityVaultSectionProps> = ({
  lang,
}) => {
  const copy = UI_COPY[lang].ch09;
  const sectionRef = useRef<HTMLElement | null>(null);
  const [sealed, setSealed] = useState<boolean>(true);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setSealed(true);
      return;
    }

    setSealed(false);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setSealed(true);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="chapter-09"
      ref={sectionRef}
      className="relative py-16 sm:py-20 xl:py-28 text-white overflow-x-clip"
      style={{
        background: 'linear-gradient(180deg, var(--color-navy) 0%, var(--color-midnight) 100%)',
      }}
    >
      {/* Subtle Brand Mark Emblem Watermark */}
      <img loading="lazy" decoding="async"
        src={ASSETS.markMint}
        alt=""
        aria-hidden="true"
        className="hidden sm:block pointer-events-none select-none absolute -top-16 -end-16 w-[260px] sm:w-[380px] h-[260px] sm:h-[380px] object-contain opacity-[0.06]"
        referrerPolicy="no-referrer"
      />

      <div className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 xl:gap-10 items-center">
          {/* Content + Scroll-Triggered Redaction Widget */}
          <div className="xl:col-span-6 space-y-5 sm:space-y-7 min-w-0">
            <h2 className="section-title">
              {copy.h2Start}
              <span className="text-mint">{copy.h2Accent}</span>
            </h2>

            <p className="section-lead text-white/80">{copy.sub}</p>

            {/* Animated Redaction Widget */}
            <div className="rounded-[24px] xl:rounded-[28px] bg-white/[0.06] backdrop-blur-md border border-white/12 p-4 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
                <span className="text-xs font-bold text-mint">{copy.redactHeader}</span>
                <button
                  type="button"
                  onClick={() => setSealed((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 hover:bg-white/16 text-xs font-bold text-white transition-colors cursor-pointer shrink-0"
                >
                  <EyeOff className="w-3.5 h-3.5 text-mint" />
                  <span>{copy.redactActive}</span>
                </button>
              </div>

              <div className="space-y-3">
                {copy.redactRows.map((row, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 rounded-2xl bg-midnight/65 border border-white/8 px-3.5 sm:px-4 py-3 sm:py-3.5 min-w-0"
                  >
                    <span className="text-xs sm:text-[13px] font-bold text-white/80 leading-snug">
                      {row.label}
                    </span>

                    <div className="relative h-7 w-full sm:w-[215px] min-w-0 shrink-0 rounded-lg overflow-hidden bg-white/10 flex items-center px-3">
                      <span className="text-xs font-semibold text-white/70 select-none truncate">
                        {row.hiddenText}
                      </span>
                      {/* Animated Redaction Sweep: solid mint so the midnight glyphs keep contrast (overrides the .redaction-bar gradient) */}
                      <div
                        className="redaction-bar absolute inset-0 rounded-lg flex items-center justify-between px-2.5"
                        style={{
                          background: 'var(--color-mint)',
                          transform: sealed ? 'scaleX(1)' : 'scaleX(0)',
                          transitionDelay: `${idx * 140}ms`,
                        }}
                      >
                        <span className="font-latin text-xs font-bold text-midnight tracking-widest truncate">
                          ████████████
                        </span>
                        <Lock className="w-3.5 h-3.5 text-midnight shrink-0" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 3D Security Vault Render */}
          <div className="xl:col-span-6">
            <div className="rounded-[24px] xl:rounded-[36px] overflow-hidden border border-white/15 shadow-2xl bg-midnight">
              <img loading="lazy" decoding="async"
                src={ASSETS.securityVault}
                alt={
                  lang === 'ar'
                    ? 'خزنة السرية والأمان المالي لحول العالم في جوانزو'
                    : '3D isometric Confidentiality and Financial Safety Vault with sealed redacted contract'
                }
                className="w-full h-full object-cover aspect-[16/10]"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>

        {/* 3 Ironclad Security Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 pt-2">
          {copy.pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx] || Lock;
            return (
              <div
                key={idx}
                className="rounded-[22px] xl:rounded-[24px] bg-white/[0.06] border border-white/12 p-5 sm:p-6 space-y-2.5 sm:space-y-3"
              >
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-mint/15 text-mint flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-white">{pillar.title}</h3>
                <p className="text-base sm:text-sm text-white/80 leading-relaxed">{pillar.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
