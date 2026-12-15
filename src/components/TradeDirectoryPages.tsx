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
  CANTON_DIRECTORY_ENTRIES,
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
      path: '/tools/canton-fair-directory',
      code: 'DIR-01',
      image: ASSETS.cantonFair,
      icon: Factory,
      title: {
        ar: 'دليل مصانع وقاعات معرض كانتون الموثّقة',
        en: 'Canton Fair Verified Factory Finder',
      },
      summary: {
        ar: 'تصفّح وابحث في فئات المصانع المباشرة ومصنّعي OEM عبر المراحل الثلاث لمعرض كانتون، ابنِ قائمة مرشّحة وصدّرها بصيغة CSV أو أرسلها لفريق جوانزو للفحص والعيّنات.',
        en: 'Filter vetted direct factories and OEM manufacturers across Phases 1–3, build a custom shortlist, export CSV, or dispatch directly to our Guangzhou audit team.',
      },
      meta: { ar: 'المراحل 1–3 · تصدير CSV · تدقيق USCC', en: 'Phases 1–3 · CSV Export · USCC Audit' },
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
    <main className="pt-24 sm:pt-28 xl:pt-32 pb-20 bg-[#F4F6F9] overflow-x-clip">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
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

            <h1 className="text-[30px] sm:text-4xl xl:text-[46px] font-black text-[#0B2D61] leading-[1.15] text-balance">
              {isRtl ? (
                <>
                  أدوات وأدلة التاجر{' '}
                  <span className="text-[#0E7C86]">للشراء الذكي من الصين</span>
                </>
              ) : (
                <>
                  China Trade Intelligence{' '}
                  <span className="text-[#0E7C86]">&amp; Importer Tools</span>
                </>
              )}
            </h1>

            <p className="text-base text-[#3D4654] leading-[1.8] max-w-[650px]">
              {isRtl
                ? 'كل ما يحتاجه التاجر والمقاول وصاحب المشروع قبل السفر أو تحويل ريال واحد: دليل مصانع ومعرض كانتون، تقويم المعارض الصينية بعناوين التاكسي الصينية، خريطة المدن الصناعية، حاسبة CBM، ومنظّم رحلتك إلى جوانزو وفوشان.'
                : 'Everything a serious Gulf or Arab importer needs before booking a flight or wiring a deposit: Canton Fair factory finder, China exhibitions calendar with Chinese taxi addresses, industrial city maps, CBM calculator, and Guangzhou/Foshan field trip planner.'}
            </p>
          </div>

          <div className="xl:col-span-5">
            <div className="rounded-[28px] xl:rounded-[34px] overflow-hidden border border-[#E3E8EE] card-shadow bg-white">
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

        {/* 6 Interactive Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <article
                key={tool.path}
                className="group rounded-[26px] bg-white border border-[#E3E8EE] card-shadow overflow-hidden flex flex-col transition-all duration-200 hover:border-[#0E7C86]/60 hover:-translate-y-0.5"
              >
                <div className="relative aspect-[16/10] bg-[#F4F6F9] overflow-hidden border-b border-[#E3E8EE]">
                  <img loading="lazy" decoding="async"
                    src={tool.image}
                    alt={tool.title[lang]}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3.5 start-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[11px] font-extrabold text-[#0B2D61] border border-[#E3E8EE]">
                    <Icon className="w-3.5 h-3.5 text-[#0E7C86]" />
                    <span className="font-latin">{tool.code}</span>
                  </div>
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <p className="text-[11.5px] font-bold text-[#0E7C86]">{tool.meta[lang]}</p>
                    <h2 className="text-lg font-black text-[#0B2D61] leading-snug group-hover:text-[#0E7C86] transition-colors">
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
                    <p className="text-base sm:text-sm text-[#3D4654] leading-relaxed">{tool.summary[lang]}</p>
                  </div>

                  <a
                    href={lang === 'en' ? `/en${tool.path}` : tool.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(tool.path);
                    }}
                    className="inline-flex items-center justify-center gap-2 w-full min-h-[44px] px-4 py-2.5 rounded-full bg-[#F4F6F9] group-hover:bg-[#0B2D61] text-[#0B2D61] group-hover:text-white text-xs sm:text-sm font-extrabold transition-colors"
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
            <p className="text-xs font-bold text-[#8ED1CE]">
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
            className="w-full lg:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#0E7C86] hover:bg-[#0A5C6B] text-white text-sm font-extrabold transition-colors cursor-pointer shrink-0"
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
    <main className="pt-24 sm:pt-28 xl:pt-32 pb-20 bg-[#F4F6F9] overflow-x-clip">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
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

            <h1 className="text-[30px] sm:text-4xl xl:text-[44px] font-black text-[#0B2D61] leading-[1.16] text-balance">
              {isRtl ? (
                <>
                  دليل معارض الصين التجارية{' '}
                  <span className="text-[#0E7C86]">للخليج والتجار العرب</span>
                </>
              ) : (
                <>
                  China Trade Shows &amp;{' '}
                  <span className="text-[#0E7C86]">Exhibitions Directory</span>
                </>
              )}
            </h1>

            <p className="text-base text-[#3D4654] leading-[1.78]">
              {isRtl
                ? 'أهم 14 معرضاً تجارياً وصناعياً في جوانزو وفوشان وشنغهاي وشينزين وإيوو ونينغبو مع مواعيدها الموسمية، عنوان كل معرض باللغة الصينية (中文) لتقديمه لسائق التاكسي أو تطبيق DiDi بضغطة واحدة، وخيار حجز مترجم ومرافق ميداني من فريقنا.'
                : 'Explore 14 flagship trade shows across Guangzhou, Foshan, Shanghai, Shenzhen, Yiwu, and Ningbo—complete with dates, venues, 1-click copy Chinese taxi/DiDi addresses, and direct WhatsApp booking for our bilingual interpreters.'}
            </p>
          </div>

          <div className="xl:col-span-5">
            <div className="rounded-[28px] overflow-hidden border border-[#E3E8EE] card-shadow bg-white">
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

        {/* Search + Filters Card */}
        <div className="rounded-[26px] bg-white border border-[#E3E8EE] card-shadow p-4 sm:p-6 space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-center">
            <div className="lg:col-span-6 relative">
              <Search className="w-4 h-4 text-[#7A8699] absolute top-1/2 -translate-y-1/2 start-4 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isRtl
                    ? 'ابحث باسم المعرض أو المنتج (مثل: كانتون، بورسلان، طاقة شمسية، سيارات)...'
                    : 'Search by exhibition, product, or venue (e.g., Canton, Solar, Ceramic, Auto)...'
                }
                className="w-full min-h-[46px] ps-11 pe-4 py-2.5 rounded-full bg-[#F4F6F9] border border-[#E3E8EE] focus:border-[#0E7C86] focus:bg-white focus:outline-none text-sm text-[#0B2D61] placeholder:text-[#7A8699]"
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
                        ? 'bg-[#0B2D61] text-white border-[#0B2D61]'
                        : 'bg-[#F4F6F9] text-[#3D4654] border-[#E3E8EE] hover:border-[#0E7C86]'
                    }`}
                  >
                    {c[lang]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#E3E8EE]">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#7A8699] me-1">
              <Filter className="w-3.5 h-3.5 text-[#0E7C86]" />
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
                      ? 'bg-[#0E7C86] text-white border-[#0E7C86]'
                      : 'bg-white text-[#3D4654] border-[#E3E8EE] hover:border-[#0E7C86]'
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
          <p className="text-base sm:text-sm font-extrabold text-[#0B2D61]">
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
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#0E7C86] hover:text-[#0B2D61] transition-colors"
          >
            <Plane className="w-4 h-4 shrink-0" />
            <span>{isRtl ? 'خطّط لرحلة المعرض مع سائق ومترجم' : 'Plan Exhibition Trip + Driver & Interpreter'}</span>
            <ForwardIcon className="w-4 h-4 shrink-0" />
          </a>
        </div>

        {/* Exhibitions Cards Grid */}
        {filteredExhibitions.length === 0 ? (
          <div className="rounded-[26px] bg-white border border-[#E3E8EE] p-10 text-center space-y-3">
            <p className="text-base font-extrabold text-[#0B2D61]">
              {isRtl ? 'لا توجد معارض مطابقة لبحثك الحالي' : 'No exhibitions match your current filter'}
            </p>
            <button
              type="button"
              onClick={() => {
                setSector('all');
                setCityFilter('all');
                setQuery('');
              }}
              className="px-5 py-2.5 rounded-full bg-[#0B2D61] text-white text-xs font-bold cursor-pointer"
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
                  className="rounded-[26px] bg-white border border-[#E3E8EE] card-shadow p-5 sm:p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3.5">
                    {/* Top Clean Metadata Row */}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                      <span className="inline-flex items-center gap-1.5 text-[#0E7C86]">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span>{ex.city[lang]}</span>
                        <span className="text-[#C9D1DB]">·</span>
                        <span className="text-[#7A8699]">{ex.season[lang]}</span>
                      </span>
                      <span className="font-latin text-[#0B2D61] bg-[#E3F3F2] px-3 py-1 rounded-full tabular-nums">
                        {ex.dates[lang]}
                      </span>
                    </div>

                    <h2 className="text-lg sm:text-xl font-black text-[#0B2D61] leading-snug">
                      {ex.name[lang]}
                    </h2>

                    <p className="text-xs sm:text-sm font-bold text-[#3D4654] flex items-start gap-2">
                      <Building2 className="w-4 h-4 text-[#0E7C86] shrink-0 mt-0.5" />
                      <span>{ex.venue[lang]}</span>
                    </p>

                    <p className="text-base sm:text-sm text-[#3D4654] leading-relaxed">
                      {ex.highlights[lang]}
                    </p>

                    {/* Chinese Taxi Address Box with 1-Click Copy */}
                    <div className="rounded-2xl bg-[#F4F6F9] border border-[#E3E8EE] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="min-w-0 space-y-0.5">
                        <p className="text-[11px] font-extrabold text-[#7A8699]">
                          {isRtl
                            ? 'عنوان المعرض بالصينية (للتاكسـي / تطبيق DiDi)'
                            : 'Chinese Taxi / DiDi Address (中文地址)'}
                        </p>
                        <p className="text-base sm:text-sm font-bold text-[#0B2D61] break-words" dir="ltr">
                          {ex.chineseAddress}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyChinese(ex.id, ex.chineseAddress)}
                        className={`min-h-[40px] px-3.5 py-2 rounded-full text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer shrink-0 ${
                          isCopied
                            ? 'bg-[#0E7C86] text-white'
                            : 'bg-white text-[#0B2D61] border border-[#E3E8EE] hover:border-[#0E7C86]'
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
                  <div className="pt-3 border-t border-[#E3E8EE] flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#0E7C86] hover:bg-[#0A5C6B] text-white text-xs sm:text-sm font-extrabold transition-colors"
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
                      className="text-xs font-extrabold text-[#0B2D61] hover:text-[#0E7C86] transition-colors inline-flex items-center gap-1"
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

/* ============================================================================
   3. CANTON FAIR VERIFIED FACTORY FINDER (/tools/canton-fair-directory)
   ============================================================================ */
export const CantonDirectoryPage: React.FC<TradePageProps> = ({ lang, onNavigate }) => {
  const isRtl = lang === 'ar';
  const ForwardIcon = isRtl ? ArrowLeft : ArrowRight;

  const [phaseFilter, setPhaseFilter] = useState<'all' | 1 | 2 | 3>('all');
  const [cityFilter, setCityFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | 'direct-factory' | 'oem-manufacturer'>('all');
  const [auditedOnly, setAuditedOnly] = useState<boolean>(false);
  const [query, setQuery] = useState<string>('');
  const [shortlistIds, setShortlistIds] = useState<string[]>([]);

  const filteredEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CANTON_DIRECTORY_ENTRIES.filter((entry) => {
      if (phaseFilter !== 'all' && entry.phase !== phaseFilter) return false;
      if (cityFilter !== 'all' && entry.cityId !== cityFilter) return false;
      if (typeFilter !== 'all' && entry.supplierType !== typeFilter) return false;
      if (auditedOnly && !entry.auditedByTeam) return false;
      if (!q) return true;
      return (
        entry.code.toLowerCase().includes(q) ||
        entry.hall.toLowerCase().includes(q) ||
        entry.category.ar.toLowerCase().includes(q) ||
        entry.category.en.toLowerCase().includes(q) ||
        entry.specialty.ar.toLowerCase().includes(q) ||
        entry.specialty.en.toLowerCase().includes(q) ||
        entry.products.ar.toLowerCase().includes(q) ||
        entry.products.en.toLowerCase().includes(q) ||
        entry.certs.some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [phaseFilter, cityFilter, typeFilter, auditedOnly, query]);

  const shortlistedEntries = useMemo(
    () => CANTON_DIRECTORY_ENTRIES.filter((e) => shortlistIds.includes(e.id)),
    [shortlistIds]
  );

  const toggleShortlist = (id: string) => {
    setShortlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleDownloadCsv = () => {
    const rowsToExport = shortlistedEntries.length > 0 ? shortlistedEntries : filteredEntries;
    const headers = [
      'Code',
      'Phase',
      'Canton Fair Hall',
      'City',
      'Supplier Type',
      'Category',
      'Specialty',
      'Products',
      'Certificates',
      'Field Audited',
    ];
    const escapeCsv = (val: string) => `"${val.replace(/"/g, '""')}"`;
    const csvLines = [
      headers.join(','),
      ...rowsToExport.map((r) =>
        [
          r.code,
          `Phase ${r.phase}`,
          r.hall,
          r.city[lang],
          r.supplierType === 'direct-factory' ? 'Direct Factory' : 'OEM Manufacturer',
          r.category[lang],
          r.specialty[lang],
          r.products[lang],
          r.certs.join(' | '),
          r.auditedByTeam ? 'Yes' : 'Pending',
        ]
          .map(escapeCsv)
          .join(',')
      ),
    ];

    const blob = new Blob(['\uFEFF' + csvLines.join('\n')], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download =
      shortlistedEntries.length > 0
        ? 'around-global-canton-shortlist.csv'
        : 'around-global-canton-directory.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const shortlistWaHref = buildWhatsAppUrl({
    lang,
    projectType: isRtl
      ? 'طلب تدقيق USCC وعيّنات لقائمة مصانع معرض كانتون'
      : 'USCC Audit & Samples Request for Canton Fair Shortlist',
    notes:
      shortlistedEntries.length > 0
        ? shortlistedEntries
            .map((e) => `${e.code} (${e.category[lang]} - ${e.hall})`)
            .join(' | ')
        : isRtl
          ? 'أرغب بالوصول لقاعدة المصانع المباشرة في معرض كانتون حسب قطاعي'
          : 'I need vetted Canton Fair direct factories for my product category',
    source: 'canton_fair_directory_shortlist',
  });

  const cityFilters = [
    { id: 'all', ar: 'كل المدن', en: 'All Cities' },
    { id: 'foshan', ar: 'فوشان', en: 'Foshan' },
    { id: 'guangzhou', ar: 'جوانزو', en: 'Guangzhou' },
    { id: 'shenzhen', ar: 'شينزين', en: 'Shenzhen' },
    { id: 'zhongshan', ar: 'تشونغشان', en: 'Zhongshan' },
    { id: 'ningbo', ar: 'نينغبو', en: 'Ningbo' },
    { id: 'shanghai', ar: 'شنغهاي', en: 'Shanghai' },
    { id: 'yiwu', ar: 'إيوو', en: 'Yiwu' },
  ];

  return (
    <main className="pt-24 sm:pt-28 xl:pt-32 pb-20 bg-[#F4F6F9] overflow-x-clip">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-center">
          <div className="xl:col-span-7 space-y-4">
            <Breadcrumbs
              lang={lang}
              items={[
                { label: isRtl ? 'أدوات التاجر' : 'Trade Tools', path: '/tools' },
                { label: isRtl ? 'دليل مصانع معرض كانتون' : 'Canton Fair Factory Finder' },
              ]}
              onNavigate={onNavigate}
            />

            <div className="ch-pill">
              <Factory className="w-3.5 h-3.5" />
              <span>
                {isRtl
                  ? 'فهرس قاعات ومصانع معرض كانتون · محمي بالسرية NDA'
                  : 'Curated Canton Fair Hall & Factory Index · NDA-Protected'}
              </span>
            </div>

            <h1 className="text-[30px] sm:text-4xl xl:text-[44px] font-black text-[#0B2D61] leading-[1.16] text-balance">
              {isRtl ? (
                <>
                  دليل مصانع وقاعات{' '}
                  <span className="text-[#0E7C86]">معرض كانتون الموثّقة</span>
                </>
              ) : (
                <>
                  Canton Fair Verified{' '}
                  <span className="text-[#0E7C86]">Factory &amp; Hall Finder</span>
                </>
              )}
            </h1>

            <p className="text-base text-[#3D4654] leading-[1.78]">
              {isRtl
                ? 'فرز فوري لقاعات وفئات المصانع المباشرة ومصنّعي العلامات الخاصة (OEM) عبر المراحل الثلاث لمعرض كانتون. أضف الفئات التي تهمّك إلى قائمتك المرشّحة، صدّرها بصيغة CSV، أو أرسلها لفريق جوانزو لفحص السجل التجاري الصيني (USCC) وجلب العيّنات.'
                : 'Search curated direct-factory and OEM categories across Phases 1, 2, and 3 of the Canton Fair. Build your target shortlist, download CSV, or send it to our Guangzhou team for USCC license checks, factory visits, and sample consolidation.'}
            </p>
          </div>

          {/* NDA Privacy Notice Card */}
          <div className="xl:col-span-5">
            <div className="rounded-[26px] bg-[#0B2D61] text-white p-6 space-y-4 card-shadow">
              <div className="flex items-center gap-2.5 text-xs font-extrabold text-[#8ED1CE]">
                <Lock className="w-4 h-4 shrink-0" />
                <span>
                  {isRtl ? 'لماذا نعرض أكواداً مشفّرة بدون أسماء عملائنا؟' : 'Why NDA-Safe Factory Codes?'}
                </span>
              </div>
              <p className="text-base sm:text-sm text-white/85 leading-relaxed">
                {isRtl
                  ? 'نحمي خصوصية عملائنا ومورّديهم بميثاق NDA صارم؛ لذلك نعرض التخصص والقاعة والشهادات والمدينة الصناعية بكود مرجعي، وعند إرسال قائمتك المرشّحة نكشف لك ملفات المصانع المناسبة لصفقتك تحديداً مع التحقق الميداني.'
                  : 'We never expose our clients’ proprietary supplier lists publicly. Select the NDA-safe factory profiles matching your project, and our Guangzhou desk will match, verify USCC licenses, and arrange direct quotes exclusively for you.'}
              </p>
              <div className="flex flex-wrap gap-3 text-xs font-bold text-[#8ED1CE] pt-2 border-t border-white/12">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" />
                  <span>{isRtl ? 'تحقق USCC صيني' : 'USCC License Audit'}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isRtl ? 'بدون عمولات مخفية' : 'Zero Hidden Middlemen'}</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Filter Toolbar */}
        <div className="rounded-[26px] bg-white border border-[#E3E8EE] card-shadow p-4 sm:p-6 space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-center">
            <div className="lg:col-span-5 relative">
              <Search className="w-4 h-4 text-[#7A8699] absolute top-1/2 -translate-y-1/2 start-4 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isRtl
                    ? 'ابحث بالمنتج، الشهادة (SABER, ECE R90)، القاعة أو الكود...'
                    : 'Search product, cert (SABER, ECE R90, G-Mark), hall or code...'
                }
                className="w-full min-h-[46px] ps-11 pe-4 py-2.5 rounded-full bg-[#F4F6F9] border border-[#E3E8EE] focus:border-[#0E7C86] focus:bg-white focus:outline-none text-sm text-[#0B2D61] placeholder:text-[#7A8699]"
              />
            </div>

            {/* Phase Tabs */}
            <div className="lg:col-span-4 flex flex-wrap gap-1.5">
              {(['all', 1, 2, 3] as const).map((ph) => {
                const active = phaseFilter === ph;
                return (
                  <button
                    key={String(ph)}
                    type="button"
                    onClick={() => setPhaseFilter(ph)}
                    className={`min-h-[40px] px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-colors cursor-pointer border ${
                      active
                        ? 'bg-[#0B2D61] text-white border-[#0B2D61]'
                        : 'bg-[#F4F6F9] text-[#3D4654] border-[#E3E8EE] hover:border-[#0E7C86]'
                    }`}
                  >
                    {ph === 'all'
                      ? isRtl
                        ? 'كل المراحل'
                        : 'All Phases'
                      : isRtl
                        ? `المرحلة ${ph}`
                        : `Phase ${ph}`}
                  </button>
                );
              })}
            </div>

            {/* Audited Only Toggle */}
            <div className="lg:col-span-3 flex items-center lg:justify-end">
              <button
                type="button"
                onClick={() => setAuditedOnly((v) => !v)}
                className={`w-full lg:w-auto min-h-[42px] px-4 py-2 rounded-full text-xs font-extrabold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer border ${
                  auditedOnly
                    ? 'bg-[#0E7C86] text-white border-[#0E7C86]'
                    : 'bg-[#F4F6F9] text-[#0B2D61] border-[#E3E8EE] hover:border-[#0E7C86]'
                }`}
              >
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>{isRtl ? 'المفحوصة ميدانياً فقط' : 'Field-Audited Only'}</span>
              </button>
            </div>
          </div>

          {/* City & Supplier Type Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E3E8EE]">
            <div className="flex flex-wrap items-center gap-1.5">
              {cityFilters.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCityFilter(c.id)}
                  className={`min-h-[36px] px-3 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer border ${
                    cityFilter === c.id
                      ? 'bg-[#E3F3F2] text-[#0B2D61] border-[#0E7C86]'
                      : 'bg-white text-[#3D4654] border-[#E3E8EE] hover:border-[#0E7C86]'
                  }`}
                >
                  {c[lang]}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'all', ar: 'الكل', en: 'All Types' },
                  { id: 'direct-factory', ar: 'مصنع مباشر', en: 'Direct Factory' },
                  { id: 'oem-manufacturer', ar: 'تصنيع خاص OEM', en: 'OEM Manufacturer' },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTypeFilter(t.id)}
                  className={`min-h-[36px] px-3 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer border ${
                    typeFilter === t.id
                      ? 'bg-[#0B2D61] text-white border-[#0B2D61]'
                      : 'bg-[#F4F6F9] text-[#3D4654] border-[#E3E8EE]'
                  }`}
                >
                  {t[lang]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky Shortlist Action Bar */}
        <div className="rounded-[22px] bg-[#0B2D61] text-white px-5 py-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-latin text-xs font-black px-3 py-1 rounded-full bg-[#0E7C86] text-white tabular-nums">
              {shortlistIds.length}
            </span>
            <p className="text-base sm:text-sm font-bold">
              {shortlistIds.length > 0
                ? isRtl
                  ? `قائمتك المرشّحة جاهزة (${shortlistIds.length} فئات مصانع محدّدة)`
                  : `Your shortlist is ready (${shortlistIds.length} selected factory profiles)`
                : isRtl
                  ? 'اختر المصانع التي تناسب نشاطك لبناء قائمتك المرشّحة أو تصدير الدليل بصيغة CSV'
                  : 'Select factory profiles below to build your shortlist or export CSV'}
            </p>
            {shortlistIds.length > 0 && (
              <button
                type="button"
                onClick={() => setShortlistIds([])}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#8ED1CE] hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>{isRtl ? 'مسح القائمة' : 'Clear'}</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
            <button
              type="button"
              onClick={handleDownloadCsv}
              className="flex-1 md:flex-none min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-white/12 hover:bg-white/20 text-white text-xs font-extrabold transition-colors cursor-pointer border border-white/20"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>
                {shortlistIds.length > 0
                  ? isRtl
                    ? 'تصدير القائمة CSV'
                    : 'Export Shortlist CSV'
                  : isRtl
                    ? 'تصدير النتائج CSV'
                    : 'Export Filtered CSV'}
              </span>
            </button>

            <a
              href={shortlistWaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 md:flex-none min-h-[42px] inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full bg-[#0E7C86] hover:bg-[#0A5C6B] text-white text-xs font-extrabold transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>
                {isRtl ? 'أرسل القائمة لفريق جوانزو' : 'Send Shortlist to Guangzhou'}
              </span>
            </a>
          </div>
        </div>

        {/* Directory Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredEntries.map((entry) => {
            const isSelected = shortlistIds.includes(entry.id);
            return (
              <article
                key={entry.id}
                className={`rounded-[24px] bg-white border p-5 sm:p-6 flex flex-col justify-between gap-4 transition-all ${
                  isSelected
                    ? 'border-[#0E7C86] ring-2 ring-[#0E7C86]/20 card-shadow'
                    : 'border-[#E3E8EE] hover:border-[#0E7C86]/50'
                }`}
              >
                <div className="space-y-3">
                  {/* Top clean metadata */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                    <div className="flex flex-wrap items-center gap-2 text-[#0E7C86]">
                      <span className="font-latin font-black text-[#0B2D61]">{entry.code}</span>
                      <span className="text-[#C9D1DB]">·</span>
                      <span>
                        {isRtl ? `المرحلة ${entry.phase}` : `Phase ${entry.phase}`}
                      </span>
                      <span className="text-[#C9D1DB]">·</span>
                      <span className="font-latin text-[#3D4654]">{entry.hall}</span>
                    </div>

                    {entry.auditedByTeam && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#0E7C86] bg-[#E3F3F2] px-2.5 py-1 rounded-full">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>{isRtl ? 'مفحوص ميدانياً' : 'Field Audited'}</span>
                      </span>
                    )}
                  </div>

                  <div className="space-y-1">
                    <h2 className="text-lg font-black text-[#0B2D61] leading-snug">
                      {entry.category[lang]}
                    </h2>
                    <p className="text-xs font-bold text-[#7A8699]">
                      {entry.city[lang]} ·{' '}
                      {entry.supplierType === 'direct-factory'
                        ? isRtl
                          ? 'مصنع مباشر'
                          : 'Direct Factory'
                        : isRtl
                          ? 'مصنّع بعلامة خاصة (OEM)'
                          : 'Private-Label OEM'}
                    </p>
                  </div>

                  <p className="text-base sm:text-sm font-semibold text-[#0B2D61] leading-relaxed">
                    {entry.specialty[lang]}
                  </p>

                  <p className="text-xs sm:text-sm text-[#3D4654] leading-relaxed">
                    <strong className="text-[#0B2D61]">
                      {isRtl ? 'أبرز المنتجات: ' : 'Key Products: '}
                    </strong>
                    {entry.products[lang]}
                  </p>

                  {/* Certs clean inline row */}
                  <p className="text-[11.5px] font-bold text-[#7A8699] font-latin" dir="ltr">
                    {entry.certs.join(' · ')}
                  </p>
                </div>

                {/* Action Row */}
                <div className="pt-3 border-t border-[#E3E8EE] flex flex-wrap items-center justify-between gap-2.5">
                  <button
                    type="button"
                    onClick={() => toggleShortlist(entry.id)}
                    className={`min-h-[42px] px-4 py-2 rounded-full text-xs font-extrabold inline-flex items-center gap-2 transition-colors cursor-pointer border ${
                      isSelected
                        ? 'bg-[#0E7C86] text-white border-[#0E7C86]'
                        : 'bg-[#F4F6F9] text-[#0B2D61] border-[#E3E8EE] hover:border-[#0E7C86]'
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="w-4 h-4 shrink-0" />
                        <span>{isRtl ? 'مضاف لقائمتك' : 'Shortlisted'}</span>
                      </>
                    ) : (
                      <span>{isRtl ? '+ أضف للقائمة المرشّحة' : '+ Add to Shortlist'}</span>
                    )}
                  </button>

                  <a
                    href={buildWhatsAppUrl({
                      lang,
                      projectType: `${entry.code} — ${entry.category[lang]}`,
                      notes: isRtl
                        ? `أرغب بفحص مصنع وتوفير عيّنات وعروض أسعار لفئة: ${entry.specialty.ar} (${entry.hall})`
                        : `Requesting USCC audit, factory quotes & samples for: ${entry.specialty.en} (${entry.hall})`,
                      source: `canton_entry_${entry.code}`,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0E7C86] hover:text-[#0B2D61] transition-colors py-1"
                  >
                    <span>{isRtl ? 'اطلب تدقيق وعيّنات' : 'Request Audit & Samples'}</span>
                    <ForwardIcon className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </main>
  );
};
