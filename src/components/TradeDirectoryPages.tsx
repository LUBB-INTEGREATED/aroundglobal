import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calculator,
  Calendar,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  Download,
  Factory,
  Filter,
  Lock,
  MapPin,
  MessageCircle,
  Plane,
  Search,
  ShieldCheck,
  Ship,
  Sparkles,
  X,
} from 'lucide-react';
import { Breadcrumbs } from './Breadcrumbs.tsx';
import { ASSETS, buildWhatsAppUrl } from '../data/assets.ts';
import type { Lang } from '../data/content.ts';
import {
  CHINA_EXHIBITIONS,
  EXHIBITION_SECTORS,
  type ExhibitionSectorId,
} from '../data/tradeIntelligence.ts';

interface TradePageProps {
  lang: Lang;
  onNavigate: (basePath: string, hash?: string) => void;
  onOpenModal?: (preset?: {
    projectId?: string;
    destId?: string;
    notes?: string;
    source?: string;
  }) => void;
}

/* ============================================================================
   1. TRADE INTELLIGENCE & TOOLS HUB (/tools)
   ============================================================================ */
export const TradeHubPage: React.FC<TradePageProps> = ({ lang, onNavigate, onOpenModal }) => {
  const isRtl = lang === 'ar';
  const ForwardIcon = isRtl ? ArrowLeft : ArrowRight;

  const tools = [
    {
      path: '/suppliers',
      code: 'DIR-01',
      image: ASSETS.cantonFair,
      icon: Factory,
      title: {
        ar: 'دليل الموردين والمصانع في الصين',
        en: 'Chinese supplier and factory directory',
      },
      summary: {
        ar: 'ابحث في الموردين حسب المنتج والمدينة ونوع الشركة، مع الموردين الذين زارهم فريقنا أولاً، واطلب عرض سعر أو فحصاً ميدانياً عبر جوانزو.',
        en: 'Search suppliers by product, city and company type, with suppliers our team has visited first, then request a quote or a site check through Guangzhou.',
      },
      meta: { ar: 'بحث · فلاتر · صفحة لكل مورد', en: 'Search · filters · a page per supplier' },
    },
    {
      path: '/tools/china-exhibitions',
      code: 'DIR-02',
      image: ASSETS.guangzhouOffice,
      icon: Calendar,
      title: {
        ar: 'دليل معارض الصين التجارية وعناوين التاكسي بالصينية',
        en: 'China Trade Shows Calendar & Chinese Taxi Addresses',
      },
      summary: {
        ar: 'تقويم 14 معرضاً محورياً في جوانزو وفوشان وشنغهاي وشينزين وإيوو ونينغبو مع المواعيد والقاعات وعنوان كل معرض بالصينية للنسخ بضغطة واحدة.',
        en: '14 flagship trade fairs across Guangzhou, Foshan, Shanghai, Shenzhen, Yiwu & Ningbo with dates, halls, and 1-click copy Chinese taxi addresses.',
      },
      meta: { ar: '14 معرضاً · 6 مدن · عنوان 中文 للنسخ', en: '14 Fairs · 6 Cities · 1-Click 中文 Address' },
    },
    {
      path: '/tools/china-industrial-hubs',
      code: 'MAP-03',
      image: ASSETS.fourTracks,
      icon: Compass,
      title: {
        ar: 'خريطة المدن الصناعية الصينية وقطاعات التصنيع',
        en: 'China Industrial Hubs & Sourcing Sectors Map',
      },
      summary: {
        ar: 'أين يُصنع منتجك فعلياً في الصين؟ دليل ميداني لأهم 8 مدن صناعية (فوشان، جوانزو، شينزين، غوجين، شويتو، إيوو، نينغبو، شنغهاي) وأقرب ميناء ومعايير المطابقة.',
        en: 'Field map of China’s 8 core manufacturing clusters (Foshan, Guangzhou, Shenzhen, Guzhen, Shuitou, Yiwu, Ningbo, Shanghai), ports, and compliance standards.',
      },
      meta: { ar: '8 مدن صناعية · 6 قطاعات كبرى', en: '8 Manufacturing Hubs · 6 Core Sectors' },
    },
    {
      path: '/tools/shipping-cbm-calculator',
      code: 'CBM-04',
      image: ASSETS.seaAirRoutes,
      icon: Ship,
      title: {
        ar: 'حاسبة الحجم CBM والحاوية ومؤشر مسارات الشحن',
        en: 'CBM Container Calculator & Freight Corridors Tracker',
      },
      summary: {
        ar: 'احسب إجمالي الأمتار المكعبة (CBM) والوزن القائم والحجمي الجوي وحدّد أنسب حاوية (LCL / 20ft / 40ft HQ) مع تتبع مدة الإبحار إلى جدة والدمام وجبل علي وعدن والمغرب.',
        en: 'Calculate exact multi-carton CBM, gross/volumetric weight, and container utilization (LCL / 20ft / 40ft HQ) plus GCC & North Africa ocean transit corridors.',
      },
      meta: { ar: 'حاسبة متعددة الأصناف · 5 مسارات بحرية', en: 'Multi-Row CBM · 5 Maritime Lanes' },
    },
    {
      path: '/tools/import-readiness-calculator',
      code: 'PLN-05',
      image: ASSETS.readinessPlanner,
      icon: Calculator,
      title: {
        ar: 'حاسبة جاهزية الشحنة والحاوية والشهادات',
        en: 'Import & Container Readiness Planner',
      },
      summary: {
        ar: 'حدّد مشروعك وبلد الوصول في 4 خطوات للحصول فوراً على خطة الشحن، الشهادات الإلزامية (SABER / ECAS / COC)، والجدول الزمني الواقعي.',
        en: '4-step shipment planner generating your consolidation strategy, mandatory compliance checklist (SABER / ECAS / COC), and realistic phase timeline.',
      },
      meta: { ar: '4 خطوات · شهادات SABER / ECAS / COC', en: '4 Steps · SABER / ECAS / COC Checklist' },
    },
    {
      path: '/tools/china-trip-planner',
      code: 'TRP-06',
      image: ASSETS.warehouseHub,
      icon: Plane,
      title: {
        ar: 'منظّم رحلة العمل والزيارة الميدانية للصين',
        en: 'China Business Trip & Field Support Planner',
      },
      summary: {
        ar: 'خطّط لزيارتك إلى جوانزو وفوشان ومعرض كانتون: خطاب دعوة، استقبال مطار، سيارة خاصة مع سائق، مترجم تجاري/فني عربي صيني، وجدول جولات المصانع.',
        en: 'Configure your Guangzhou, Foshan & Canton Fair business visit: invitation letter, airport pickup, private car + driver, bilingual interpreter, and factory tour.',
      },
      meta: { ar: 'جوانزو · فوشان · استقبال ومرافقة', en: 'Guangzhou · Foshan · Escort & Transport' },
    },
  ];

  return (
    <main className="pb-20 bg-white overflow-x-clip">
      <div className="hero-grid pt-24 sm:pt-28 xl:pt-32 pb-12 sm:pb-16 xl:pb-20">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-center">
            <div className="xl:col-span-7 space-y-4">
              <Breadcrumbs
                lang={lang}
                items={[{ label: isRtl ? 'أدوات وأدلة التاجر' : 'Trade Tools & Directories' }]}
                onNavigate={onNavigate}
              />

              <div className="ch-pill">
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  {isRtl
                    ? 'مركز بيانات وميدان التاجر · مجاني بالكامل'
                    : 'Importer Field Intelligence & Calculators · Free Access'}
                </span>
              </div>

              <h1 className="text-[30px] sm:text-4xl xl:text-[46px] font-black text-navy leading-[1.15] text-balance">
                {isRtl ? (
                  <>
                    أدوات وأدلة التاجر{' '}
                    <span className="text-accent">للشراء الذكي من الصين</span>
                  </>
                ) : (
                  <>
                    China Trade Intelligence{' '}
                    <span className="text-accent">&amp; Importer Tools</span>
                  </>
                )}
              </h1>

              <p className="text-base text-ink leading-[1.8] max-w-[650px]">
                {isRtl
                  ? 'كل ما يحتاجه التاجر والمقاول وصاحب المشروع قبل السفر أو تحويل ريال واحد: دليل مصانع ومعرض كانتون، تقويم المعارض الصينية بعناوين التاكسي الصينية، خريطة المدن الصناعية، حاسبة CBM، ومنظّم رحلتك إلى جوانزو وفوشان.'
                  : 'Everything a serious Gulf or Arab importer needs before booking a flight or wiring a deposit: Canton Fair factory finder, China exhibitions calendar with Chinese taxi addresses, industrial city maps, CBM calculator, and Guangzhou/Foshan field trip planner.'}
              </p>
            </div>

            <div className="xl:col-span-5">
              <div className="rounded-[28px] xl:rounded-[34px] overflow-hidden border border-hair card-shadow bg-white">
                <img loading="lazy" decoding="async"
                  src={ASSETS.gulfPortsHub}
                  alt={
                    isRtl
                      ? 'مركز أدوات وبيانات التاجر للشحن والتوريد من الصين إلى الخليج'
                      : '3D isometric China-to-GCC trade intelligence hub and container logistics'
                  }
                  className="w-full h-full object-cover aspect-[16/10]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 space-y-12">
        {/* 6 Interactive Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <article
                key={tool.path}
                className="group rounded-[26px] bg-white border border-hair card-shadow overflow-hidden flex flex-col transition-all duration-200 hover:border-navy/40 hover:-translate-y-0.5"
              >
                <div className="relative aspect-[16/10] bg-fog overflow-hidden border-b border-hair">
                  <img loading="lazy" decoding="async"
                    src={tool.image}
                    alt={tool.title[lang]}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3.5 start-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[11px] font-extrabold text-navy border border-hair">
                    <Icon className="w-3.5 h-3.5 text-accent" />
                    <span className="font-latin">{tool.code}</span>
                  </div>
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <p className="text-[11.5px] font-bold text-accent">{tool.meta[lang]}</p>
                    <h2 className="text-lg font-black text-navy leading-snug underline-offset-4 group-hover:underline">
                      <a
                        href={lang === 'en' ? `/en${tool.path}` : tool.path}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(tool.path);
                        }}
                      >
                        {tool.title[lang]}
                      </a>
                    </h2>
                    <p className="text-base sm:text-sm text-ink leading-relaxed">{tool.summary[lang]}</p>
                  </div>

                  <a
                    href={lang === 'en' ? `/en${tool.path}` : tool.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(tool.path);
                    }}
                    className="inline-flex items-center justify-center gap-2 w-full min-h-[44px] px-4 py-2.5 rounded-full bg-fog group-hover:bg-navy text-navy group-hover:text-white text-xs sm:text-sm font-extrabold transition-colors"
                  >
                    <span>{isRtl ? 'افتح الأداة الآن' : 'Open Tool'}</span>
                    <ForwardIcon className="w-4 h-4 shrink-0" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Direct Desk Strip */}
        <div
          className="rounded-[28px] p-6 sm:p-8 xl:p-10 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
          style={{ background: 'linear-gradient(135deg, #0B2D61 0%, #061938 100%)' }}
        >
          <div className="space-y-2 max-w-[680px]">
            <p className="text-xs font-bold text-mint">
              {isRtl
                ? 'فريق جوانزو الميداني · تواصل مباشر بدون وسطاء'
                : 'Guangzhou Field Team · Direct Execution'}
            </p>
            <h2 className="text-xl sm:text-2xl font-black leading-snug">
              {isRtl
                ? 'هل تبحث عن مصنع محدّد أو عرض سعر لخط شحن أو شهادة مطابقة؟'
                : 'Need a specific factory audit, freight quote, or conformity check?'}
            </h2>
            <p className="text-base sm:text-sm text-white/80 leading-relaxed">
              {isRtl
                ? 'أرسل مواصفات منتجك أو قائمة المعرض لفريقنا في جوانزو — جميع طلباتك ومورّديك محميون بميثاق سرية NDA افتراضياً.'
                : 'Send your product specs or exhibition target list to our Guangzhou desk — all inquiries and suppliers stay strictly confidential under NDA.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onOpenModal?.({
                source: 'trade_hub_cta',
                notes: isRtl
                  ? 'استفسار من مركز أدوات وأدلة التاجر'
                  : 'Inquiry from Trade Intelligence & Tools Hub',
              })
            }
            className="w-full lg:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-action hover:bg-action-hover text-on-action text-sm font-extrabold transition-colors cursor-pointer shrink-0"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>{isRtl ? 'تواصل مع مكتب جوانزو' : 'Message Guangzhou Desk'}</span>
            <ForwardIcon className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </div>
    </main>
  );
};

/* ============================================================================
   2. CHINA TRADE SHOWS & EXHIBITIONS DIRECTORY (/tools/china-exhibitions)
   ============================================================================ */
export const ChinaExhibitionsPage: React.FC<TradePageProps> = ({ lang, onNavigate }) => {
  const isRtl = lang === 'ar';
  const ForwardIcon = isRtl ? ArrowLeft : ArrowRight;

  const [sector, setSector] = useState<ExhibitionSectorId>('all');
  const [cityFilter, setCityFilter] = useState<string>('all');
  const [query, setQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const cityOptions = [
    { id: 'all', ar: 'كل المدن', en: 'All Cities' },
    { id: 'guangzhou', ar: 'جوانزو', en: 'Guangzhou' },
    { id: 'foshan', ar: 'فوشان', en: 'Foshan' },
    { id: 'shanghai', ar: 'شنغهاي', en: 'Shanghai' },
    { id: 'shenzhen', ar: 'شينزين', en: 'Shenzhen' },
    { id: 'yiwu', ar: 'إيوو', en: 'Yiwu' },
    { id: 'ningbo', ar: 'نينغبو', en: 'Ningbo' },
  ];

  const filteredExhibitions = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CHINA_EXHIBITIONS.filter((ex) => {
      if (sector !== 'all' && ex.sector !== sector) return false;
      if (cityFilter !== 'all' && ex.cityId !== cityFilter) return false;
      if (!q) return true;
      return (
        ex.name.ar.toLowerCase().includes(q) ||
        ex.name.en.toLowerCase().includes(q) ||
        ex.highlights.ar.toLowerCase().includes(q) ||
        ex.highlights.en.toLowerCase().includes(q) ||
        ex.city.ar.toLowerCase().includes(q) ||
        ex.city.en.toLowerCase().includes(q) ||
        ex.venue.en.toLowerCase().includes(q)
      );
    });
  }, [sector, cityFilter, query]);

  const handleCopyChinese = async (id: string, address: string) => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(address);
      }
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((cur) => (cur === id ? null : cur));
      }, 2200);
    } catch {
      setCopiedId(id);
    }
  };

  return (
    <main className="pb-20 bg-white overflow-x-clip">
      <div className="hero-grid pt-24 sm:pt-28 xl:pt-32 pb-12 sm:pb-16 xl:pb-20">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-center">
            <div className="xl:col-span-7 space-y-4">
              <Breadcrumbs
                lang={lang}
                items={[
                  { label: isRtl ? 'أدوات التاجر' : 'Trade Tools', path: '/tools' },
                  { label: isRtl ? 'دليل معارض الصين التجارية' : 'China Exhibitions Directory' },
                ]}
                onNavigate={onNavigate}
              />

              <div className="ch-pill">
                <Calendar className="w-3.5 h-3.5" />
                <span>
                  {isRtl
                    ? 'دليل المعارض الصينية · مواعيد وعناوين التاكسي بالصينية'
                    : 'China Trade Fairs Calendar · Ready Chinese Taxi Addresses'}
                </span>
              </div>

              <h1 className="text-[30px] sm:text-4xl xl:text-[44px] font-black text-navy leading-[1.16] text-balance">
                {isRtl ? (
                  <>
                    دليل معارض الصين التجارية{' '}
                    <span className="text-accent">للخليج والتجار العرب</span>
                  </>
                ) : (
                  <>
                    China Trade Shows &amp;{' '}
                    <span className="text-accent">Exhibitions Directory</span>
                  </>
                )}
              </h1>

              <p className="text-base text-ink leading-[1.78]">
                {isRtl
                  ? 'أهم 14 معرضاً تجارياً وصناعياً في جوانزو وفوشان وشنغهاي وشينزين وإيوو ونينغبو مع مواعيدها الموسمية، عنوان كل معرض باللغة الصينية (中文) لتقديمه لسائق التاكسي أو تطبيق DiDi بضغطة واحدة، وخيار حجز مترجم ومرافق ميداني من فريقنا.'
                  : 'Explore 14 flagship trade shows across Guangzhou, Foshan, Shanghai, Shenzhen, Yiwu, and Ningbo—complete with dates, venues, 1-click copy Chinese taxi/DiDi addresses, and direct WhatsApp booking for our bilingual interpreters.'}
              </p>
            </div>

            <div className="xl:col-span-5">
              <div className="rounded-[28px] overflow-hidden border border-hair card-shadow bg-white">
                <img loading="lazy" decoding="async"
                  src={ASSETS.cantonFair}
                  alt={
                    isRtl
                      ? 'مجسم ثلاثي الأبعاد لقاعات معرض كانتون ومرافقة التجار'
                      : '3D isometric Canton Fair complex and trade exhibition accompaniment'
                  }
                  className="w-full h-full object-cover aspect-[16/10]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12 space-y-10">
        {/* Search + Filters Card */}
        <div className="rounded-[26px] bg-white border border-hair card-shadow p-4 sm:p-6 space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-center">
            <div className="lg:col-span-6 relative">
              <Search className="w-4 h-4 text-meta absolute top-1/2 -translate-y-1/2 start-4 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isRtl
                    ? 'ابحث باسم المعرض أو المنتج (مثل: كانتون، بورسلان، طاقة شمسية، سيارات)...'
                    : 'Search by exhibition, product, or venue (e.g., Canton, Solar, Ceramic, Auto)...'
                }
                className="w-full min-h-[46px] ps-11 pe-4 py-2.5 rounded-full bg-fog border border-hair focus:border-navy focus:ring-2 focus:ring-navy/15 focus:bg-white focus:outline-none text-sm text-navy placeholder:text-meta"
              />
            </div>

            <div className="lg:col-span-6 flex flex-wrap items-center gap-2">
              {cityOptions.map((c) => {
                const active = cityFilter === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setCityFilter(c.id)}
                    className={`min-h-[40px] px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer border ${
                      active
                        ? 'bg-navy text-white border-navy'
                        : 'bg-fog text-ink border-hair hover:border-navy'
                    }`}
                  >
                    {c[lang]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-hair">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-meta me-1">
              <Filter className="w-3.5 h-3.5 text-accent" />
              <span>{isRtl ? 'القطاع:' : 'Sector:'}</span>
            </span>
            {EXHIBITION_SECTORS.map((sec) => {
              const active = sector === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => setSector(sec.id)}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer border ${
                    active
                      ? 'bg-navy text-white border-navy'
                      : 'bg-white text-navy border-edge hover:border-navy'
                  }`}
                >
                  {sec[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Count */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-base sm:text-sm font-extrabold text-navy">
            {isRtl
              ? `عرض ${filteredExhibitions.length} من أصل ${CHINA_EXHIBITIONS.length} معرضاً تجارياً`
              : `Showing ${filteredExhibitions.length} of ${CHINA_EXHIBITIONS.length} China Trade Shows`}
          </p>
          <a
            href={lang === 'en' ? '/en/tools/china-trip-planner' : '/tools/china-trip-planner'}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/tools/china-trip-planner');
            }}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-navy underline-offset-4 hover:underline"
          >
            <Plane className="w-4 h-4 shrink-0" />
            <span>{isRtl ? 'خطّط لرحلة المعرض مع سائق ومترجم' : 'Plan Exhibition Trip + Driver & Interpreter'}</span>
            <ForwardIcon className="w-4 h-4 shrink-0" />
          </a>
        </div>

        {/* Exhibitions Cards Grid */}
        {filteredExhibitions.length === 0 ? (
          <div className="rounded-[26px] bg-white border border-hair p-10 text-center space-y-3">
            <p className="text-base font-extrabold text-navy">
              {isRtl ? 'لا توجد معارض مطابقة لبحثك الحالي' : 'No exhibitions match your current filter'}
            </p>
            <button
              type="button"
              onClick={() => {
                setSector('all');
                setCityFilter('all');
                setQuery('');
              }}
              className="px-5 py-2.5 rounded-full bg-white border border-edge text-navy hover:border-navy hover:bg-fog text-xs font-bold transition-colors cursor-pointer"
            >
              {isRtl ? 'إعادة ضبط الفلاتر' : 'Reset Filters'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredExhibitions.map((ex) => {
              const isCopied = copiedId === ex.id;
              const waHref = buildWhatsAppUrl({
                lang,
                projectType: isRtl
                  ? `مرافقة ومترجم لمعرض: ${ex.name.ar}`
                  : `Interpreter & Accompaniment for: ${ex.name.en}`,
                notes: isRtl
                  ? `المدينة: ${ex.city.ar} | الموعد: ${ex.dates.ar}`
                  : `City: ${ex.city.en} | Dates: ${ex.dates.en}`,
                source: `exhibition_directory_${ex.id}`,
              });

              return (
                <article
                  key={ex.id}
                  className="rounded-[26px] bg-white border border-hair card-shadow p-5 sm:p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3.5">
                    {/* Top Clean Metadata Row */}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                      <span className="inline-flex items-center gap-1.5 text-accent">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span>{ex.city[lang]}</span>
                        <span className="text-line">·</span>
                        <span className="text-meta">{ex.season[lang]}</span>
                      </span>
                      <span className="font-latin text-navy bg-accent-tint px-3 py-1 rounded-full tabular-nums">
                        {ex.dates[lang]}
                      </span>
                    </div>

                    <h2 className="text-lg sm:text-xl font-black text-navy leading-snug">
                      {ex.name[lang]}
                    </h2>

                    <p className="text-xs sm:text-sm font-bold text-ink flex items-start gap-2">
                      <Building2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <span>{ex.venue[lang]}</span>
                    </p>

                    <p className="text-base sm:text-sm text-ink leading-relaxed">
                      {ex.highlights[lang]}
                    </p>

                    {/* Chinese Taxi Address Box with 1-Click Copy */}
                    <div className="rounded-2xl bg-fog border border-hair p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="min-w-0 space-y-0.5">
                        <p className="text-[11px] font-extrabold text-meta">
                          {isRtl
                            ? 'عنوان المعرض بالصينية (للتاكسـي / تطبيق DiDi)'
                            : 'Chinese Taxi / DiDi Address (中文地址)'}
                        </p>
                        <p className="text-base sm:text-sm font-bold text-navy break-words" dir="ltr">
                          {ex.chineseAddress}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyChinese(ex.id, ex.chineseAddress)}
                        className={`min-h-[40px] px-3.5 py-2 rounded-full text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer shrink-0 ${
                          isCopied
                            ? 'bg-navy text-white border border-navy'
                            : 'bg-white text-navy border border-edge hover:border-navy'
                        }`}
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5 shrink-0" />
                            <span>{isRtl ? 'تم النسخ' : 'Copied'}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 shrink-0" />
                            <span>{isRtl ? 'نسخ العنوان' : 'Copy Address'}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Action Footer */}
                  <div className="pt-3 border-t border-hair flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white border border-edge text-navy hover:border-navy hover:bg-fog text-xs sm:text-sm font-extrabold transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" />
                      <span>
                        {isRtl ? 'احجز مرافقاً ومترجماً للمعرض' : 'Book Fair Interpreter & Escort'}
                      </span>
                    </a>

                    <a
                      href={
                        lang === 'en'
                          ? '/en/services/canton-fair-china-services'
                          : '/services/canton-fair-china-services'
                      }
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/services/canton-fair-china-services');
                      }}
                      className="text-xs font-extrabold text-navy underline-offset-4 hover:underline inline-flex items-center gap-1"
                    >
                      <span>{isRtl ? 'تفاصيل خدمة المرافقة' : 'Accompaniment Service'}</span>
                      <ForwardIcon className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
};
