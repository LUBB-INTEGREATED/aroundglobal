import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  Calendar,
  ChevronDown,
  Compass,
  Factory,
  Globe,
  MapPin,
  Menu,
  MessageCircle,
  Plane,
  Ship,
  Sparkles,
  X,
} from 'lucide-react';
import { ASSETS } from '../data/assets.ts';
import { UI_COPY, type Lang } from '../data/content.ts';
import { MARKETS_PAGES } from '../data/markets.ts';
import { FULL_SERVICES, getFullServiceBySlug, SERVICE_NAV_LABELS } from '../data/services.ts';

interface NavbarProps {
  lang: Lang;
  currentBasePath: string;
  onNavigate: (path: string, hash?: string) => void;
  onToggleLang: () => void;
  onOpenModal: (preset?: { projectId?: string; destId?: string; source?: string }) => void;
}

type OpenDropdown = 'services' | 'markets' | 'tools' | null;

const TRADE_TOOLS_NAV = [
  {
    path: '/tools/canton-fair-directory',
    icon: Factory,
    ar: 'دليل مصانع معرض كانتون',
    en: 'Canton Fair Factory Finder',
    subAr: 'فحص قاعات ومصانع المراحل 1–3 + CSV',
    subEn: 'Phases 1–3 factories & CSV export',
  },
  {
    path: '/tools/china-exhibitions',
    icon: Calendar,
    ar: 'دليل معارض الصين التجارية',
    en: 'China Trade Shows Calendar',
    subAr: '14 معرضاً + عناوين التاكسي بالصينية',
    subEn: '14 fairs + Chinese taxi addresses',
  },
  {
    path: '/tools/china-industrial-hubs',
    icon: Compass,
    ar: 'خريطة المدن الصناعية الصينية',
    en: 'China Industrial Hubs Map',
    subAr: 'فوشان · قوانغجو · شينزين · غوجين · إيوو',
    subEn: 'Foshan · GZ · Shenzhen · Guzhen · Yiwu',
  },
  {
    path: '/tools/shipping-cbm-calculator',
    icon: Ship,
    ar: 'حاسبة الحجم CBM ومسارات الشحن',
    en: 'CBM Calculator & Freight Lanes',
    subAr: 'حساب الحاوية + أزمنة إبحار الخليج',
    subEn: 'Container sizing & GCC sea transit',
  },
  {
    path: '/tools/import-readiness-calculator',
    icon: Calculator,
    ar: 'حاسبة جاهزية الشحنة والشهادات',
    en: 'Import Readiness Calculator',
    subAr: 'سابر SABER · ECAS · COC في 4 خطوات',
    subEn: 'SABER · ECAS · COC in 4 steps',
  },
  {
    path: '/tools/china-trip-planner',
    icon: Plane,
    ar: 'منظّم رحلة العمل للصين',
    en: 'China Business Trip Planner',
    subAr: 'دعوة · مطار · سائق · مترجم بقوانغجو',
    subEn: 'Visa invite · driver · interpreter',
  },
] as const;

const CORE_SERVICE_SLUGS = [
  'one-stop-solution',
  'sourcing-verification',
  'quality-inspection',
  'shipping-logistics',
  'certificates-customs-payments',
];

const SPECIALIZED_SERVICE_SLUGS = [
  'build-your-home-from-china',
  'government-tenders',
  'brand-registration-china',
  'canton-fair-china-services',
];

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
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileMarketsOpen, setMobileMarketsOpen] = useState(false);
  const [mobileToolsOpen, setMobileToolsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<OpenDropdown>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setGzTime(formatGuangzhouTime());
    const id = window.setInterval(() => {
      setGzTime(formatGuangzhouTime());
    }, 30000);
    return () => window.clearInterval(id);
  }, []);

  // Auto-close mobile drawer & desktop dropdowns on route change
  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [currentBasePath]);

  // Close dropdowns/drawer on outside click or Escape key
  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const goTo = (path: string, hash?: string) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    onNavigate(path, hash);
  };

  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const coreServices = CORE_SERVICE_SLUGS.map((slug) => getFullServiceBySlug(slug)).filter(
    (s): s is NonNullable<ReturnType<typeof getFullServiceBySlug>> => Boolean(s)
  );
  const specializedServices = SPECIALIZED_SERVICE_SLUGS.map((slug) =>
    getFullServiceBySlug(slug)
  ).filter((s): s is NonNullable<ReturnType<typeof getFullServiceBySlug>> => Boolean(s));

  const isServicesActive =
    currentBasePath === '/services' || currentBasePath.startsWith('/services/');
  const isMarketsActive = currentBasePath.startsWith('/markets/');
  const isToolsActive =
    currentBasePath === '/tools' || currentBasePath.startsWith('/tools/');
  const isGuidesActive =
    currentBasePath === '/guides' || currentBasePath.startsWith('/guides/');
  const isAboutActive = currentBasePath === '/about';
  const isContactActive = currentBasePath === '/contact';

  const linkBaseClass = (active: boolean) =>
    `text-[13px] xl:text-[13.5px] font-bold transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 cursor-pointer inline-flex items-center gap-1 ${
      active
        ? 'text-[#0E7C86] border-[#0E7C86]'
        : 'text-[#3D4654] border-transparent hover:text-[#0E7C86] hover:border-[#0E7C86]'
    }`;

  const mobileDirectLinks = [
    { path: '/', ar: 'الرئيسية', en: 'Home' },
    { path: '/guides', ar: 'الأدلة', en: 'Guides' },
    { path: '/about', ar: 'من نحن', en: 'About Us' },
    { path: '/contact', ar: 'تواصل معنا', en: 'Contact Us' },
  ];

  return (
    <>
      {/* Mobile Drawer Backdrop (closes drawer on click) */}
      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          className="lg:hidden fixed inset-0 z-40 bg-[#061938]/45 backdrop-blur-[2px]"
        />
      )}

      <header className="fixed top-3 lg:top-4 inset-x-0 z-50 px-4 sm:px-6 pointer-events-none">
        <div
          ref={headerRef}
          className="max-w-[1260px] mx-auto pointer-events-auto relative"
          onMouseLeave={() => setOpenDropdown(null)}
        >
          {/* Floating Pill Bar (62px mobile, 78px desktop >= 1024px) */}
          <div className="h-[62px] lg:h-[78px] bg-white/95 backdrop-blur-xl rounded-full pill-shadow border border-[#E3E8EE]/85 px-3.5 sm:px-5 lg:px-6 xl:px-7 flex items-center justify-between gap-2 sm:gap-3">
            {/* Start Side: Official Brand Lockup */}
            <a
              href={lang === 'en' ? '/en' : '/'}
              onClick={(e) => {
                e.preventDefault();
                goTo('/');
              }}
              className="flex items-center gap-2 sm:gap-2.5 shrink-0 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7C86] rounded-full py-1"
              aria-label={copy.brandName}
            >
              <img
                src={ASSETS.markNavy}
                alt="Around Global Mark"
                className="h-8 lg:h-9 w-auto object-contain shrink-0"
                referrerPolicy="no-referrer"
              />
              <img
                src={ASSETS.wordmarkNavy}
                alt="Around Global"
                className="h-[18px] sm:h-5 lg:h-6 xl:h-7 w-auto object-contain shrink-0"
                referrerPolicy="no-referrer"
              />
            </a>

            {/* Center 6 Main Pages (Desktop >= 1024px) */}
            <nav
              aria-label={isRtl ? 'التنقل الرئيسي' : 'Primary navigation'}
              className="hidden lg:flex items-center gap-3.5 xl:gap-5 2xl:gap-6"
            >
              {/* 1. Services (/services + hover mega-dropdown) */}
              <a
                href={lang === 'en' ? '/en/services' : '/services'}
                onMouseEnter={() => setOpenDropdown('services')}
                onClick={(e) => {
                  e.preventDefault();
                  goTo('/services');
                }}
                aria-expanded={openDropdown === 'services'}
                aria-haspopup="menu"
                className={linkBaseClass(isServicesActive || openDropdown === 'services')}
              >
                <span>{isRtl ? 'الخدمات' : 'Services'}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    openDropdown === 'services' ? 'rotate-180 text-[#0E7C86]' : ''
                  }`}
                />
              </a>

              {/* 2. Markets (4 dedicated country pages dropdown) */}
              <button
                type="button"
                onMouseEnter={() => setOpenDropdown('markets')}
                onClick={() =>
                  setOpenDropdown((cur) => (cur === 'markets' ? null : 'markets'))
                }
                aria-expanded={openDropdown === 'markets'}
                aria-haspopup="menu"
                className={linkBaseClass(isMarketsActive || openDropdown === 'markets')}
              >
                <span>{isRtl ? 'الأسواق' : 'Markets'}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    openDropdown === 'markets' ? 'rotate-180 text-[#0E7C86]' : ''
                  }`}
                />
              </button>

              {/* 3. Trade Tools (/tools + hover 6-tools dropdown) */}
              <a
                href={lang === 'en' ? '/en/tools' : '/tools'}
                onMouseEnter={() => setOpenDropdown('tools')}
                onClick={(e) => {
                  e.preventDefault();
                  goTo('/tools');
                }}
                aria-expanded={openDropdown === 'tools'}
                aria-haspopup="menu"
                className={linkBaseClass(isToolsActive || openDropdown === 'tools')}
              >
                <span>{isRtl ? 'أدوات التاجر' : 'Trade Tools'}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    openDropdown === 'tools' ? 'rotate-180 text-[#0E7C86]' : ''
                  }`}
                />
              </a>

              {/* 4. Guides (/guides) */}
              <a
                href={lang === 'en' ? '/en/guides' : '/guides'}
                onClick={(e) => {
                  e.preventDefault();
                  goTo('/guides');
                }}
                onMouseEnter={() => setOpenDropdown(null)}
                className={linkBaseClass(isGuidesActive)}
              >
                {isRtl ? 'الأدلة' : 'Guides'}
              </a>

              {/* 5. About (/about) */}
              <a
                href={lang === 'en' ? '/en/about' : '/about'}
                onClick={(e) => {
                  e.preventDefault();
                  goTo('/about');
                }}
                onMouseEnter={() => setOpenDropdown(null)}
                className={linkBaseClass(isAboutActive)}
              >
                {isRtl ? 'من نحن' : 'About'}
              </a>

              {/* 6. Contact (/contact) */}
              <a
                href={lang === 'en' ? '/en/contact' : '/contact'}
                onClick={(e) => {
                  e.preventDefault();
                  goTo('/contact');
                }}
                onMouseEnter={() => setOpenDropdown(null)}
                className={linkBaseClass(isContactActive)}
              >
                {isRtl ? 'تواصل معنا' : 'Contact'}
              </a>
            </nav>

            {/* End Side: Live Guangzhou UTC+8 Clock + Lang Switcher + Primary CTA / Hamburger */}
            <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
              <button
                type="button"
                onClick={onToggleLang}
                className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-full bg-[#F4F6F9] hover:bg-[#E3F3F2] text-[#0B2D61] border border-[#E3E8EE] transition-colors duration-150 text-[11px] sm:text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                title={
                  isRtl
                    ? `Switch to English · توقيت قوانغجو ${gzTime}`
                    : `التبديل إلى العربية · Guangzhou Time ${gzTime}`
                }
              >
                <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0E7C86] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0E7C86]" />
                </span>
                <span className="font-latin font-bold text-[#0E7C86]">
                  {isRtl ? 'EN' : 'عربي'}
                </span>
                <span className="text-[#C9D1DB]" aria-hidden="true">·</span>
                <span className="font-latin text-[#3D4654] tabular-nums" dir="ltr" suppressHydrationWarning>
                  <span className="hidden xl:inline">Guangzhou </span>
                  {gzTime}
                </span>
              </button>

              {/* Desktop Primary Deep-Navy CTA */}
              <button
                type="button"
                onClick={() => {
                  setOpenDropdown(null);
                  onOpenModal({ source: 'navbar_cta' });
                }}
                className="hidden lg:inline-flex items-center gap-2 px-4 xl:px-5 py-2.5 rounded-full bg-[#0B2D61] hover:bg-[#0E7C86] text-white text-xs xl:text-sm font-bold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{isRtl ? 'ابدأ صفقتك الآن' : 'Start Your Deal'}</span>
                <ArrowIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              {/* Mobile / Tablet 44x44 Circular Deep-Navy Hamburger */}
              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#0B2D61] text-white hover:bg-[#0E7C86] transition-colors cursor-pointer shrink-0"
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Desktop 2-Column Rounded White Mega-Dropdown: Services */}
          {openDropdown === 'services' && (
            <div className="hidden lg:block pt-2.5">
              <div className="bg-white/98 backdrop-blur-xl rounded-[28px] border border-[#E3E8EE] card-shadow overflow-hidden">
                <div className="p-6 grid grid-cols-12 gap-6">
                  {/* Col 1 — Core Sourcing & Supply (5 services) */}
                  <div className="col-span-6 space-y-2.5">
                    <p className="text-[11px] font-extrabold text-[#7A8699] px-2">
                      {isRtl ? 'خدمات الاستيراد الأساسية' : 'Core Sourcing & Supply'}
                    </p>
                    <div className="space-y-1.5">
                      {coreServices.map((svc) => {
                        const active = currentBasePath === `/services/${svc.slug}`;
                        return (
                          <a
                            key={svc.slug}
                            href={
                              lang === 'en' ? `/en/services/${svc.slug}` : `/services/${svc.slug}`
                            }
                            onClick={(e) => {
                              e.preventDefault();
                              goTo(`/services/${svc.slug}`);
                            }}
                            className={`group flex items-start justify-between gap-3 rounded-2xl px-3.5 py-2.5 border transition-all duration-150 ${
                              active
                                ? 'bg-[#E3F3F2]/75 border-[#0E7C86]'
                                : 'bg-transparent border-transparent hover:bg-[#F4F6F9] hover:border-[#E3E8EE]'
                            }`}
                          >
                            <div className="min-w-0 space-y-0.5">
                              <p className="text-[13.5px] font-extrabold text-[#0B2D61] group-hover:text-[#0E7C86] transition-colors leading-snug">
                                {SERVICE_NAV_LABELS[svc.slug]?.[lang] || svc.title[lang]}
                              </p>
                              <p className="text-[11.5px] text-[#7A8699] line-clamp-1">
                                {svc.subtitle[lang]}
                              </p>
                            </div>
                            <span className="font-latin text-[11px] font-bold text-[#0E7C86] shrink-0 pt-0.5">
                              {svc.code}
                            </span>
                          </a>
                        );
                      })}
                    </div>
                  </div>

                  {/* Col 2 — Flagship & Specialized (4 services, Villa highlighted in Mint #E3F3F2) */}
                  <div className="col-span-6 space-y-2.5">
                    <p className="text-[11px] font-extrabold text-[#7A8699] px-2">
                      {isRtl ? 'خدمات مميزة ومتخصصة' : 'Flagship & Specialized'}
                    </p>
                    <div className="space-y-2">
                      {specializedServices.map((svc) => {
                        const active = currentBasePath === `/services/${svc.slug}`;
                        const isVilla = svc.slug === 'build-your-home-from-china';
                        return (
                          <a
                            key={svc.slug}
                            href={
                              lang === 'en' ? `/en/services/${svc.slug}` : `/services/${svc.slug}`
                            }
                            onClick={(e) => {
                              e.preventDefault();
                              goTo(`/services/${svc.slug}`);
                            }}
                            className={`group block rounded-2xl px-4 py-3 border transition-all duration-150 ${
                              isVilla
                                ? 'bg-[#E3F3F2] border-[#8ED1CE] hover:border-[#0E7C86]'
                                : active
                                  ? 'bg-[#E3F3F2]/75 border-[#0E7C86]'
                                  : 'bg-[#F4F6F9]/75 border-transparent hover:bg-white hover:border-[#0E7C86]/45'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 mb-0.5">
                              <p className="text-[13.5px] font-extrabold text-[#0B2D61] group-hover:text-[#0E7C86] transition-colors leading-snug">
                                {isVilla ? '★ ' : ''}
                                {SERVICE_NAV_LABELS[svc.slug]?.[lang] || svc.title[lang]}
                              </p>
                              {svc.badge && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white text-[10.5px] font-extrabold text-[#0E7C86] border border-[#8ED1CE]/60 shrink-0">
                                  <Sparkles className="w-2.5 h-2.5" />
                                  <span>{svc.badge[lang]}</span>
                                </span>
                              )}
                            </div>
                            <p className="text-[11.5px] text-[#3D4654] line-clamp-1">
                              {svc.subtitle[lang]}
                            </p>
                          </a>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Dropdown Footer Bar: All Services + Readiness Calculator */}
                <div className="px-6 py-3.5 bg-[#F4F6F9] border-t border-[#E3E8EE] flex items-center justify-between gap-4">
                  <a
                    href={lang === 'en' ? '/en/services' : '/services'}
                    onClick={(e) => {
                      e.preventDefault();
                      goTo('/services');
                    }}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-[#0B2D61] hover:text-[#0E7C86] transition-colors"
                  >
                    <span>{isRtl ? 'عرض جميع الخدمات' : 'View All Services'}</span>
                    <ArrowIcon className="w-4 h-4 shrink-0" />
                  </a>

                  <a
                    href={
                      lang === 'en'
                        ? '/en/tools/import-readiness-calculator'
                        : '/tools/import-readiness-calculator'
                    }
                    onClick={(e) => {
                      e.preventDefault();
                      goTo('/tools/import-readiness-calculator');
                    }}
                    className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-[#0E7C86] text-[#0B2D61] hover:text-white border border-[#E3E8EE] text-xs font-extrabold transition-colors"
                  >
                    <Calculator className="w-3.5 h-3.5 text-[#0E7C86] group-hover:text-white shrink-0" />
                    <span>{isRtl ? 'حاسبة جاهزية الشحنة' : 'Import Readiness Calculator'}</span>
                    <ArrowIcon className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Desktop Compact Dropdown: Markets (4 Countries) */}
          {openDropdown === 'markets' && (
            <div className="hidden lg:block pt-2.5">
              <div className="max-w-[560px] mx-auto bg-white/98 backdrop-blur-xl rounded-[26px] border border-[#E3E8EE] card-shadow p-5 space-y-3.5">
                <div className="flex items-center gap-2.5 pb-2.5 border-b border-[#E3E8EE]">
                  <MapPin className="w-4 h-4 text-[#0E7C86] shrink-0" />
                  <p className="text-xs font-extrabold text-[#0B2D61]">
                    {isRtl
                      ? 'الأسواق والموانئ المخدومة من قوانغجو'
                      : 'Target Markets & Customs Lanes from Guangzhou'}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {MARKETS_PAGES.map((m) => {
                    const active = currentBasePath === `/markets/${m.slug}`;
                    return (
                      <a
                        key={m.slug}
                        href={lang === 'en' ? `/en/markets/${m.slug}` : `/markets/${m.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          goTo(`/markets/${m.slug}`);
                        }}
                        className={`group rounded-2xl p-3.5 border transition-all duration-150 space-y-1 ${
                          active
                            ? 'bg-[#E3F3F2] border-[#0E7C86]'
                            : 'bg-[#F4F6F9]/75 border-transparent hover:bg-white hover:border-[#0E7C86]/45'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-extrabold text-[#0B2D61] group-hover:text-[#0E7C86] transition-colors">
                            {m.shortName[lang]}
                          </span>
                          <span className="font-latin text-[11px] font-bold text-[#0E7C86]">
                            {m.countryCode}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#7A8699] line-clamp-1">{m.title[lang]}</p>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Desktop Compact Dropdown: Guides & Trade Tools */}
          {openDropdown === 'tools' && (
            <div className="hidden lg:block pt-2.5">
              <div className="max-w-[780px] mx-auto bg-white/98 backdrop-blur-xl rounded-[28px] border border-[#E3E8EE] card-shadow overflow-hidden">
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#E3E8EE]">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#0E7C86] shrink-0" />
                      <p className="text-xs font-extrabold text-[#0B2D61]">
                        {isRtl
                          ? 'أدوات وأدلة التاجر التفاعلية (مجاناً)'
                          : 'Interactive China Trade Directories & Calculators'}
                      </p>
                    </div>
                    <a
                      href={lang === 'en' ? '/en/tools' : '/tools'}
                      onClick={(e) => {
                        e.preventDefault();
                        goTo('/tools');
                      }}
                      className="text-xs font-extrabold text-[#0E7C86] hover:text-[#0B2D61] inline-flex items-center gap-1"
                    >
                      <span>{isRtl ? 'عرض مركز الأدوات' : 'Open Tools Hub'}</span>
                      <ArrowIcon className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    {TRADE_TOOLS_NAV.map((item) => {
                      const Icon = item.icon;
                      const active = currentBasePath === item.path;
                      return (
                        <a
                          key={item.path}
                          href={lang === 'en' ? `/en${item.path}` : item.path}
                          onClick={(e) => {
                            e.preventDefault();
                            goTo(item.path);
                          }}
                          className={`group flex items-start gap-3 rounded-2xl p-3.5 border transition-all duration-150 ${
                            active
                              ? 'bg-[#E3F3F2] border-[#0E7C86]'
                              : 'bg-[#F4F6F9]/75 border-transparent hover:bg-white hover:border-[#0E7C86]/45'
                          }`}
                        >
                          <div className="w-8 h-8 rounded-xl bg-white border border-[#E3E8EE] text-[#0E7C86] flex items-center justify-center shrink-0 mt-0.5">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="min-w-0 space-y-0.5">
                            <p className="text-[13px] font-extrabold text-[#0B2D61] group-hover:text-[#0E7C86] transition-colors leading-snug">
                              {item[lang]}
                            </p>
                            <p className="text-[11px] text-[#7A8699] line-clamp-1">
                              {isRtl ? item.subAr : item.subEn}
                            </p>
                          </div>
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Mobile & Tablet (< 1024px) Full-Height Slide-Down Drawer with Pinned Bottom Teal CTA */}
          {mobileOpen && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label={isRtl ? 'القائمة الرئيسية' : 'Mobile Navigation'}
              className="lg:hidden mt-3 bg-white rounded-[28px] border border-[#E3E8EE] card-shadow flex flex-col max-h-[calc(100dvh-92px)] overflow-hidden"
            >
              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
                {/* Language Switch Row */}
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E3E8EE]">
                  <button
                    type="button"
                    onClick={() => {
                      onToggleLang();
                      setMobileOpen(false);
                    }}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#F4F6F9] text-xs font-bold text-[#0B2D61] cursor-pointer"
                  >
                    <Globe className="w-3.5 h-3.5 text-[#0E7C86]" />
                    <span className="font-latin">
                      {isRtl ? 'Switch to English' : 'التبديل إلى العربية'}
                    </span>
                  </button>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#7A8699] font-latin tabular-nums" dir="ltr">
                    <span className="w-2 h-2 rounded-full bg-[#0E7C86]" />
                    Guangzhou {gzTime}
                  </span>
                </div>

                {/* Accordion 1: Services (All Services + 9 Services) */}
                <div className="rounded-2xl border border-[#E3E8EE] bg-[#F4F6F9]/65 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setMobileServicesOpen((v) => !v)}
                    aria-expanded={mobileServicesOpen}
                    className="w-full px-4 py-3.5 flex items-center justify-between gap-2 text-sm font-extrabold text-[#0B2D61] cursor-pointer"
                  >
                    <span>{isRtl ? 'الخدمات' : 'Services'}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#0E7C86] transition-transform duration-150 ${
                        mobileServicesOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {mobileServicesOpen && (
                    <div className="px-3 pb-3 space-y-1.5 border-t border-[#E3E8EE]/70 pt-2.5">
                      <a
                        href={lang === 'en' ? '/en/services' : '/services'}
                        onClick={(e) => {
                          e.preventDefault();
                          goTo('/services');
                        }}
                        className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-[#0B2D61] text-white text-xs font-extrabold"
                      >
                        <span>{isRtl ? 'عرض جميع الخدمات' : 'All Services'}</span>
                        <ArrowIcon className="w-3.5 h-3.5 shrink-0" />
                      </a>
                      {FULL_SERVICES.map((svc) => (
                        <a
                          key={svc.slug}
                          href={
                            lang === 'en' ? `/en/services/${svc.slug}` : `/services/${svc.slug}`
                          }
                          onClick={(e) => {
                            e.preventDefault();
                            goTo(`/services/${svc.slug}`);
                          }}
                          className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                            svc.slug === 'build-your-home-from-china'
                              ? 'bg-[#E3F3F2] text-[#0B2D61] border border-[#8ED1CE]'
                              : 'bg-white text-[#0B2D61] hover:bg-[#E3F3F2]'
                          }`}
                        >
                          <span className="truncate">
                            {svc.slug === 'build-your-home-from-china' ||
                            svc.slug === 'government-tenders'
                              ? '★ '
                              : ''}
                            {SERVICE_NAV_LABELS[svc.slug]?.[lang] || svc.title[lang]}
                          </span>
                          <span className="font-latin text-[10.5px] font-bold text-[#0E7C86] shrink-0">
                            {svc.code}
                          </span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {/* Accordion 2: Markets (4 Countries) */}
                <div className="rounded-2xl border border-[#E3E8EE] bg-[#F4F6F9]/65 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setMobileMarketsOpen((v) => !v)}
                    aria-expanded={mobileMarketsOpen}
                    className="w-full px-4 py-3.5 flex items-center justify-between gap-2 text-sm font-extrabold text-[#0B2D61] cursor-pointer"
                  >
                    <span>{isRtl ? 'الأسواق' : 'Markets'}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#0E7C86] transition-transform duration-150 ${
                        mobileMarketsOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {mobileMarketsOpen && (
                    <div className="px-3 pb-3 grid grid-cols-2 gap-1.5 border-t border-[#E3E8EE]/70 pt-2.5">
                      {MARKETS_PAGES.map((m) => (
                        <a
                          key={m.slug}
                          href={lang === 'en' ? `/en/markets/${m.slug}` : `/markets/${m.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            goTo(`/markets/${m.slug}`);
                          }}
                          className="px-3 py-2.5 rounded-xl bg-white hover:bg-[#E3F3F2] text-xs font-bold text-[#0B2D61] transition-colors"
                        >
                          {m.shortName[lang]}
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {/* Accordion 3: Trade Intelligence & Tools (Hub + 6 Tools) */}
                <div className="rounded-2xl border border-[#E3E8EE] bg-[#F4F6F9]/65 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setMobileToolsOpen((v) => !v)}
                    aria-expanded={mobileToolsOpen}
                    className="w-full px-4 py-3.5 flex items-center justify-between gap-2 text-sm font-extrabold text-[#0B2D61] cursor-pointer"
                  >
                    <span>{isRtl ? 'أدوات وأدلة التاجر (6)' : 'Trade Tools & Directories (6)'}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#0E7C86] transition-transform duration-150 ${
                        mobileToolsOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {mobileToolsOpen && (
                    <div className="px-3 pb-3 space-y-1.5 border-t border-[#E3E8EE]/70 pt-2.5">
                      <a
                        href={lang === 'en' ? '/en/tools' : '/tools'}
                        onClick={(e) => {
                          e.preventDefault();
                          goTo('/tools');
                        }}
                        className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-[#0B2D61] text-white text-xs font-extrabold"
                      >
                        <span>{isRtl ? 'مركز أدوات التاجر بالكامل' : 'All Trade Tools Hub'}</span>
                        <ArrowIcon className="w-3.5 h-3.5 shrink-0" />
                      </a>
                      {TRADE_TOOLS_NAV.map((item) => (
                        <a
                          key={item.path}
                          href={lang === 'en' ? `/en${item.path}` : item.path}
                          onClick={(e) => {
                            e.preventDefault();
                            goTo(item.path);
                          }}
                          className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                            currentBasePath === item.path
                              ? 'bg-[#E3F3F2] text-[#0E7C86] border border-[#8ED1CE]'
                              : 'bg-white text-[#0B2D61] hover:bg-[#E3F3F2]'
                          }`}
                        >
                          <span className="truncate">{item[lang]}</span>
                          <ArrowIcon className="w-3.5 h-3.5 text-[#0E7C86] shrink-0" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {/* Direct Links (exact vertical sequence) */}
                <div className="space-y-1.5">
                  {mobileDirectLinks.map((item) => {
                    const active = currentBasePath === item.path;
                    return (
                      <a
                        key={item.path}
                        href={lang === 'en' ? `/en${item.path}` : item.path}
                        onClick={(e) => {
                          e.preventDefault();
                          goTo(item.path);
                        }}
                        className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                          active
                            ? 'bg-[#E3F3F2] text-[#0E7C86] border border-[#8ED1CE]'
                            : 'bg-[#F4F6F9]/75 hover:bg-[#E3F3F2] text-[#0B2D61]'
                        }`}
                      >
                        <span>{item[lang]}</span>
                        <ArrowIcon className="w-3.5 h-3.5 text-[#0E7C86] shrink-0" />
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Pinned Bottom Full-Width Teal CTA (min-height 50px) + Official Payment Safety Note */}
              <div className="p-4 bg-white border-t border-[#E3E8EE] shrink-0 space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenModal({ source: 'mobile_drawer_bottom_cta' });
                  }}
                  className="w-full min-h-[50px] inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-full bg-[#0E7C86] hover:bg-[#0A5C6B] text-white text-sm font-extrabold transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>
                    {isRtl ? 'ابدأ صفقتك عبر واتساب' : 'Start Your Deal on WhatsApp'}
                  </span>
                  <ArrowIcon className="w-4 h-4 shrink-0" />
                </button>
                <p className="text-center text-[11px] font-bold text-[#7A8699]">
                  {isRtl
                    ? 'نستقبل المدفوعات على حساب الشركة البنكي الرسمي فقط · سرية NDA'
                    : 'Official corporate bank account transfers only · Default NDA'}
                </p>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
};
