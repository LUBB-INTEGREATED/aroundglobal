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
          <div className="max-w-[720px] space-y-4">
            <h2 className="section-title text-navy">
              {copy.h2Start}
              <span className="text-accent">{copy.h2Accent}</span>
            </h2>
            <p className="section-lead text-ink">{copy.sub}</p>
          </div>

          <button
            type="button"
            onClick={onViewAllCases}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-fog hover:bg-hair hover:border-navy text-navy text-sm font-semibold border border-hair transition-colors self-start md:self-end shrink-0 cursor-pointer"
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
                className="rounded-[24px] xl:rounded-[28px] border border-hair bg-white overflow-hidden flex flex-col justify-between transition-[border-color,box-shadow] duration-200 hover:shadow-xl hover:border-navy/40"
              >
                <div>
                  {/* Documentary Visual Header */}
                  <div className="relative h-48 sm:h-52 overflow-hidden bg-navy">
                    <img loading="lazy" decoding="async"
                      src={dossier.image}
                      alt={dossier.title[lang]}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-midnight/88 via-midnight/25 to-transparent" />
                    <div className="absolute inset-x-4 sm:inset-x-5 bottom-3.5 sm:bottom-4 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-white">
                      <span className="inline-flex items-center gap-1.5 text-mint">
                        <FolderLock className="w-3.5 h-3.5 shrink-0" />
                        <span>{dossier.tag[lang]}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 text-white">
                        <CheckCircle2 className="w-3.5 h-3.5 text-mint shrink-0" />
                        <span>{dossier.status[lang]}</span>
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5 sm:p-6 space-y-2.5 sm:space-y-3">
                    <p className="text-xs font-semibold text-meta leading-relaxed">
                      {dossier.meta[lang]}
                    </p>
                    <h3 className="text-lg sm:text-xl font-bold text-navy leading-snug">
                      {dossier.title[lang]}
                    </h3>
                    <p className="text-base sm:text-sm text-ink leading-relaxed">
                      {dossier.summary[lang]}
                    </p>
                  </div>
                </div>

                {/* Metrics & Action Footer */}
                <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-2 space-y-4 sm:space-y-5">
                  <div className="grid grid-cols-3 gap-2 rounded-2xl bg-fog p-3 sm:p-3.5 border border-hair">
                    {dossier.metrics.map((m, i) => (
                      <div key={i} className="text-center space-y-0.5 min-w-0">
                        <p
                          className="font-latin text-xs sm:text-base font-semibold text-navy truncate"
                          dir="ltr"
                        >
                          {m.value}
                        </p>
                        <p className="text-xs font-semibold text-meta leading-tight">
                          {m.label[lang]}
                        </p>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onDiscussDossier(dossier.title[lang], projectId)}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white border border-edge text-navy hover:border-navy hover:bg-fog text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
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
