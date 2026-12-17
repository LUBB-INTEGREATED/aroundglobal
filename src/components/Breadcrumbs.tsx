import React from 'react';
import { ChevronLeft, ChevronRight, Home } from 'lucide-react';
import type { Lang } from '../data/content.ts';

export interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface BreadcrumbsProps {
  lang: Lang;
  items: BreadcrumbItem[];
  onNavigate: (basePath: string, hash?: string) => void;
  /** 'dark' when the breadcrumbs sit on a navy or midnight hero */
  tone?: 'light' | 'dark';
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ lang, items, onNavigate, tone = 'light' }) => {
  const isRtl = lang === 'ar';
  const Separator = isRtl ? ChevronLeft : ChevronRight;
  const dark = tone === 'dark';
  const linkClass = dark
    ? 'hover:text-white underline-offset-4 hover:underline transition-colors'
    : 'hover:text-navy underline-offset-4 hover:underline transition-colors';

  return (
    <nav
      aria-label={isRtl ? 'مسار التنقل' : 'Breadcrumb'}
      className={`flex flex-wrap items-center gap-1.5 text-xs sm:text-[13px] font-semibold ${dark ? 'text-white/70' : 'text-meta'}`}
    >
      <a
        href={lang === 'en' ? '/en' : '/'}
        onClick={(e) => {
          e.preventDefault();
          onNavigate('/');
        }}
        className={`inline-flex items-center gap-1 ${linkClass}`}
      >
        <Home className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>{isRtl ? 'الرئيسية' : 'Home'}</span>
      </a>

      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={`${item.label}-${idx}`}>
            <Separator className={`w-3.5 h-3.5 shrink-0 ${dark ? 'text-white/40' : 'text-line'}`} aria-hidden="true" />
            {item.path && !isLast ? (
              <a
                href={lang === 'en' ? `/en${item.path}` : item.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.path!);
                }}
                className={linkClass}
              >
                {item.label}
              </a>
            ) : (
              <span className={dark ? 'text-white' : 'text-navy'} aria-current="page">
                {item.label}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};
