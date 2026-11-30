import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Globe, Menu, X } from 'lucide-react';
import { ASSETS } from '../data/assets.ts';
import { UI_COPY, type Lang } from '../data/content.ts';

interface NavbarProps {
  lang: Lang;
  currentBasePath: string;
  onNavigate: (path: string, hash?: string) => void;
  onToggleLang: () => void;
  onOpenModal: (preset?: { projectId?: string; destId?: string; source?: string }) => void;
}

function formatGuangzhouTime(): string {
  try {
    const now = new Date();
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Shanghai',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(now);
  } catch {
    return '14:30';
  }
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  currentBasePath,
  onNavigate,
  onToggleLang,
  onOpenModal,
}) => {
  const copy = UI_COPY[lang];
  const isRtl = lang === 'ar';
  const [gzTime, setGzTime] = useState<string>('14:30');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setGzTime(formatGuangzhouTime());
    const id = window.setInterval(() => {
      setGzTime(formatGuangzhouTime());
    }, 30000);
    return () => window.clearInterval(id);
  }, []);

  const navLinks: Array<{ label: string; hash: string; path: string }> = [
    { label: copy.nav.home, hash: 'chapter-01', path: '/' },
    { label: copy.nav.journey, hash: 'chapter-03', path: '/' },
    { label: copy.nav.inspection, hash: 'chapter-04', path: '/' },
    { label: copy.nav.villa, hash: 'chapter-05', path: '/' },
    { label: copy.nav.ports, hash: 'chapter-08', path: '/' },
    { label: copy.nav.vault, hash: 'chapter-09', path: '/' },
    { label: copy.nav.guides, hash: 'chapter-12', path: '/' },
  ];

  const handleLinkClick = (e: React.MouseEvent, item: { path: string; hash: string }) => {
    e.preventDefault();
    setMobileOpen(false);
    if (currentBasePath === '/' && item.path === '/') {
      const el = document.getElementById(item.hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    onNavigate(item.path, item.hash);
  };

  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <header className="fixed top-3 xl:top-4 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none">
      <div className="max-w-[1260px] mx-auto pointer-events-auto">
        <div
          className="h-[58px] sm:h-[66px] xl:h-[78px] bg-white/95 backdrop-blur-xl rounded-full pill-shadow border border-[#E3E8EE]/85 px-3.5 sm:px-6 xl:px-7 flex items-center justify-between gap-2 sm:gap-4"
        >
          {/* Brand Lockup */}
          <a
            href={lang === 'en' ? '/en' : '/'}
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              onNavigate('/', 'chapter-01');
            }}
            className="flex items-center gap-2 sm:gap-2.5 shrink-0 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7C86] rounded-full py-1"
            aria-label={copy.brandName}
          >
            <img
              src={ASSETS.markNavy}
              alt="Around Global Mark"
              className="h-7 sm:h-8 xl:h-9 w-auto object-contain shrink-0"
              referrerPolicy="no-referrer"
            />
            <img
              src={ASSETS.wordmarkNavy}
              alt="Around Global"
              className="h-5 sm:h-6 xl:h-7 w-auto object-contain shrink-0"
              referrerPolicy="no-referrer"
            />
          </a>

          {/* Center Chapter Links (Desktop >= 1280px) */}
          <nav
            aria-label={isRtl ? 'التنقل الرئيسي' : 'Primary navigation'}
            className="hidden xl:flex items-center gap-5 2xl:gap-6"
          >
            {navLinks.map((item) => (
              <a
                key={item.hash}
                href={`#${item.hash}`}
                onClick={(e) => handleLinkClick(e, item)}
                className="text-[13.5px] font-bold text-[#3D4654] hover:text-[#0E7C86] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#0E7C86]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Actions: Guangzhou Live Time + Lang Switch + Primary CTA */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleLang}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-full bg-[#F4F6F9] hover:bg-[#E3F3F2] text-[#0B2D61] border border-[#E3E8EE] transition-colors duration-150 text-[11px] sm:text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
              title={isRtl ? 'Switch to English' : 'التبديل إلى العربية'}
            >
              <Globe className="hidden sm:block w-3.5 h-3.5 text-[#0E7C86]" aria-hidden="true" />
              <span className="font-latin font-bold text-[#0E7C86]">{copy.nav.langSwitch}</span>
              <span className="text-[#C9D1DB]" aria-hidden="true">·</span>
              <span className="font-latin text-[#3D4654]" dir="ltr" suppressHydrationWarning>
                <span className="hidden sm:inline">Guangzhou </span>
                {gzTime}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onOpenModal({ source: 'navbar_cta' })}
              className="hidden xl:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0B2D61] hover:bg-[#0E7C86] text-white text-sm font-bold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{copy.nav.cta}</span>
              <ArrowIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>

            {/* Mobile / Tablet menu toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#0B2D61] text-white hover:bg-[#0E7C86] transition-colors cursor-pointer shrink-0"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="xl:hidden mt-3 bg-white/98 backdrop-blur-xl rounded-[28px] border border-[#E3E8EE] card-shadow p-5 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E3E8EE]">
              <button
                type="button"
                onClick={() => {
                  onToggleLang();
                  setMobileOpen(false);
                }}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#F4F6F9] text-xs font-bold text-[#0B2D61]"
              >
                <Globe className="w-3.5 h-3.5 text-[#0E7C86]" />
                <span className="font-latin">{copy.nav.langSwitch}</span>
                <span className="text-[#C9D1DB]">·</span>
                <span className="font-latin text-[#3D4654]" dir="ltr" suppressHydrationWarning>
                  Guangzhou {gzTime}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenModal({ source: 'mobile_drawer_cta' });
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0B2D61] text-white text-xs font-bold"
              >
                <span>{copy.nav.cta}</span>
                <ArrowIcon className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((item) => (
                <a
                  key={item.hash}
                  href={`#${item.hash}`}
                  onClick={(e) => handleLinkClick(e, item)}
                  className="px-3.5 py-2.5 rounded-xl bg-[#F4F6F9] hover:bg-[#E3F3F2] text-sm font-bold text-[#0B2D61] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
