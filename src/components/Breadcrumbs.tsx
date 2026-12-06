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
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ lang, items, onNavigate }) => {
  const isRtl = lang === 'ar';
  const Separator = isRtl ? ChevronLeft : ChevronRight;

  return (
    <nav
      aria-label={isRtl ? 'مسار التنقل' : 'Breadcrumb'}
      className="flex flex-wrap items-center gap-1.5 text-xs sm:text-[13px] font-bold text-[#7A8699]"
    >
      <a
        href={lang === 'en' ? '/en' : '/'}
        onClick={(e) => {
          e.preventDefault();
          onNavigate('/');
        }}
        className="inline-flex items-center gap-1 hover:text-[#0E7C86] transition-colors"
      >
        <Home className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>{isRtl ? 'الرئيسية' : 'Home'}</span>
      </a>

      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={`${item.label}-${idx}`}>
            <Separator className="w-3.5 h-3.5 text-[#C9D1DB] shrink-0" aria-hidden="true" />
            {item.path && !isLast ? (
              <a
                href={lang === 'en' ? `/en${item.path}` : item.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.path!);
                }}
                className="hover:text-[#0E7C86] transition-colors"
              >
                {item.label}
              </a>
            ) : (
              <span className="text-[#0B2D61]" aria-current="page">
                {item.label}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};
