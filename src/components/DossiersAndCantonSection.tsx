import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, FolderLock } from 'lucide-react';
import { DOSSIERS, UI_COPY, type Lang } from '../data/content.ts';

interface DossiersAndCantonSectionProps {
  lang: Lang;
  onDiscussDossier: (title: string, projectId: string) => void;
  onViewAllCases: () => void;
}

export const DossiersAndCantonSection: React.FC<DossiersAndCantonSectionProps> = ({
  lang,
  onDiscussDossier,
  onViewAllCases,
}) => {
  const copy = UI_COPY[lang].ch10_11;
  const isRtl = lang === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section id="chapter-10" className="py-16 sm:py-20 xl:py-28 bg-white">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6">
          <div className="max-w-[720px] space-y-3.5 sm:space-y-4">
            <div className="ch-pill">
              <span>{copy.pill}</span>
            </div>
            <h2 className="text-[28px] sm:text-4xl xl:text-[42px] font-black text-[#0B2D61] leading-[1.18] text-balance">
              {copy.h2Start}
              <span className="text-[#0E7C86]">{copy.h2Accent}</span>
            </h2>
            <p className="text-[15px] sm:text-base text-[#3D4654] leading-relaxed">{copy.sub}</p>
          </div>

          <button
            type="button"
            onClick={onViewAllCases}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#F4F6F9] hover:bg-[#E3F3F2] text-[#0B2D61] text-sm font-bold border border-[#E3E8EE] transition-colors self-start md:self-end shrink-0 cursor-pointer"
          >
            <span>{copy.allCases}</span>
            <ArrowIcon className="w-4 h-4" />
          </button>
        </div>

        {/* 3 Open Dossier Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
          {DOSSIERS.map((dossier) => {
            const projectId =
              dossier.id === 'AG-114'
                ? 'home-building'
                : dossier.id === 'AG-209'
                  ? 'wholesale'
                  : 'canton';
            return (
              <article
                key={dossier.id}
                className="rounded-[24px] xl:rounded-[28px] border border-[#E3E8EE] bg-white overflow-hidden flex flex-col justify-between transition-all duration-200 hover:shadow-xl hover:border-[#0E7C86]/45"
              >
                <div>
                  {/* Documentary Visual Header */}
                  <div className="relative h-48 sm:h-52 overflow-hidden bg-[#0B2D61]">
                    <img
                      src={dossier.image}
                      alt={dossier.title[lang]}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061938]/88 via-[#061938]/25 to-transparent" />
                    <div className="absolute inset-x-4 sm:inset-x-5 bottom-3.5 sm:bottom-4 flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-white">
                      <span className="inline-flex items-center gap-1.5 text-[#8ED1CE]">
                        <FolderLock className="w-3.5 h-3.5 shrink-0" />
                        <span>{dossier.tag[lang]}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 text-white/95">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#8ED1CE] shrink-0" />
                        <span>{dossier.status[lang]}</span>
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5 sm:p-6 space-y-2.5 sm:space-y-3">
                    <p className="text-xs font-bold text-[#7A8699] leading-relaxed">
                      {dossier.meta[lang]}
                    </p>
                    <h3 className="text-lg sm:text-xl font-extrabold text-[#0B2D61] leading-snug">
                      {dossier.title[lang]}
                    </h3>
                    <p className="text-sm text-[#3D4654] leading-relaxed">
                      {dossier.summary[lang]}
                    </p>
                  </div>
                </div>

                {/* Metrics & Action Footer */}
                <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-2 space-y-4 sm:space-y-5">
                  <div className="grid grid-cols-3 gap-2 rounded-2xl bg-[#F4F6F9] p-3 sm:p-3.5 border border-[#E3E8EE]">
                    {dossier.metrics.map((m, i) => (
                      <div key={i} className="text-center space-y-0.5 min-w-0">
                        <p
                          className="font-latin text-xs sm:text-base font-bold text-[#0B2D61] truncate"
                          dir="ltr"
                        >
                          {m.value}
                        </p>
                        <p className="text-[10.5px] sm:text-[11px] font-semibold text-[#7A8699] leading-tight">
                          {m.label[lang]}
                        </p>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onDiscussDossier(dossier.title[lang], projectId)}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#0B2D61] hover:bg-[#0E7C86] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                  >
                    <span>{copy.ctaDossier}</span>
                    <ArrowIcon className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
