import React, { useMemo, useState } from 'react';
import {
  Anchor,
  ArrowLeft,
  ArrowRight,
  Box,
  Car,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Factory,
  FileText,
  Hotel,
  Languages,
  Layers,
  Lock,
  MapPin,
  MessageCircle,
  Plane,
  Plus,
  ShieldCheck,
  Ship,
  Trash2,
} from 'lucide-react';
import { Breadcrumbs } from './Breadcrumbs.tsx';
import { ASSETS, buildWhatsAppUrl } from '../data/assets.ts';
import type { Lang } from '../data/content.ts';
import {
  CONTAINER_SPECS,
  FREIGHT_CORRIDORS,
  INDUSTRIAL_HUBS,
  SOURCING_SECTOR_FAMILIES,
} from '../data/tradeIntelligence.ts';

interface TradeUtilityProps {
  lang: Lang;
  onNavigate: (basePath: string, hash?: string) => void;
}

/* ============================================================================
   4. CHINA INDUSTRIAL HUBS & SOURCING SECTORS (/tools/china-industrial-hubs)
   ============================================================================ */
export const IndustrialHubsPage: React.FC<TradeUtilityProps> = ({ lang, onNavigate }) => {
  const isRtl = lang === 'ar';
  const ForwardIcon = isRtl ? ArrowLeft : ArrowRight;
  const [activeHubId, setActiveHubId] = useState<string>(INDUSTRIAL_HUBS[0].id);

  const activeHub =
    INDUSTRIAL_HUBS.find((h) => h.id === activeHubId) || INDUSTRIAL_HUBS[0];

  const hubWaHref = buildWhatsAppUrl({
    lang,
    projectType: isRtl
      ? `استيراد وتدقيق مصانع من مدينة ${activeHub.city.ar}`
      : `Factory Sourcing & Audit in ${activeHub.city.en}`,
    notes: isRtl
      ? `أرغب بالتوريد أو فحص مصنع في ${activeHub.city.ar} (${activeHub.chineseName})`
      : `Looking for vetted manufacturers or factory audit in ${activeHub.city.en} (${activeHub.chineseName})`,
    source: `industrial_hub_${activeHub.id}`,
  });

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
                  { label: isRtl ? 'خريطة المدن الصناعية الصينية' : 'China Industrial Hubs' },
                ]}
                onNavigate={onNavigate}
              />

              <div className="ch-pill">
                <Compass className="w-3.5 h-3.5" />
                <span>
                  {isRtl
                    ? 'خريطة التصنيع الميدانية · 8 مدن و6 قطاعات رئيسية'
                    : 'Field Manufacturing Map · 8 Industrial Clusters & 6 Sectors'}
                </span>
              </div>

              <h1 className="text-[30px] sm:text-4xl xl:text-[44px] font-bold text-navy leading-[1.16] text-balance">
                {isRtl ? (
                  <>
                    خريطة المدن الصناعية الصينية{' '}
                    <span className="text-accent">وقطاعات التصنيع</span>
                  </>
                ) : (
                  <>
                    China Industrial Hubs &amp;{' '}
                    <span className="text-accent">Sourcing Sectors</span>
                  </>
                )}
              </h1>

              <p className="text-base text-ink leading-[1.78]">
                {isRtl
                  ? 'في الصين تتجمّع المصانع المتخصصة جغرافياً حسب المدينة — معرفة المدينة الصحيحة لمنتجك تختصر عليك الوسطاء وتمنحك السعر الحقيقي من المصنع مباشرة. استكشف أهم 8 مدن صناعية نغطيها ميدانياً من مكتبنا في جوانزو.'
                  : 'In China, specialized factories cluster by city. Sourcing from the right industrial hub cuts out trading middlemen and unlocks direct-factory pricing. Explore the 8 manufacturing hubs we audit directly from our Guangzhou headquarters.'}
              </p>
            </div>

            <div className="xl:col-span-5">
              <div className="rounded-[28px] overflow-hidden border border-hair card-shadow bg-white">
                <img loading="lazy" decoding="async"
                  src={ASSETS.fourTracks}
                  alt={
                    isRtl
                      ? 'خريطة مسارات المدن الصناعية والتوريد في الصين'
                      : '3D isometric China industrial hubs and sourcing sectors showcase'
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
        {/* Interactive Hub Selector + Deep Dive Spotlight */}
        <section className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {INDUSTRIAL_HUBS.map((hub) => {
              const active = hub.id === activeHub.id;
              return (
                <button
                  key={hub.id}
                  type="button"
                  onClick={() => setActiveHubId(hub.id)}
                  className={`min-h-[44px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer border ${
                    active
                      ? 'bg-navy text-white border-navy shadow-sm'
                      : 'bg-white text-navy border-edge hover:border-navy'
                  }`}
                >
                  {hub.city[lang]}
                </button>
              );
            })}
          </div>

          {/* Active Hub Detail Card */}
          <div className="rounded-[28px] bg-white border border-hair card-shadow overflow-hidden grid grid-cols-1 xl:grid-cols-12">
            <div className="xl:col-span-7 p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-hair">
                <div>
                  <p className="text-xs font-semibold text-accent">
                    {activeHub.province[lang]} · <span dir="ltr">{activeHub.chineseName}</span>
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold text-navy mt-1">
                    {activeHub.city[lang]}
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy bg-accent-tint px-3.5 py-1.5 rounded-full">
                  <MapPin className="w-3.5 h-3.5 text-accent" />
                  <span>{activeHub.distanceFromGz[lang]}</span>
                </span>
              </div>

              <p className="text-base text-ink leading-[1.8]">
                {activeHub.specialty[lang]}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-fog border border-hair p-4 space-y-2.5">
                  <p className="text-xs font-semibold text-navy">
                    {isRtl ? 'أبرز الأسواق والمناطق الصناعية' : 'Key Wholesale Markets & Zones'}
                  </p>
                  <ul className="space-y-2">
                    {activeHub.markets[lang].map((m, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-ink">
                        <CheckCircle2 className="w-4 h-4 text-navy shrink-0 mt-0.5" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-fog border border-hair p-4 space-y-2.5">
                  <p className="text-xs font-semibold text-navy">
                    {isRtl ? 'أهم خطوط المنتجات المتخصصة' : 'Flagship Product Families'}
                  </p>
                  <ul className="space-y-2">
                    {activeHub.productFamilies[lang].map((p, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-ink">
                        <Factory className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Deep Navy Side Dossier */}
            <div className="xl:col-span-5 bg-navy text-white p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-mint">
                    {isRtl ? 'أقرب ميناء بحري للتصدير' : 'Primary Export Seaport'}
                  </p>
                  <p className="text-base font-semibold flex items-center gap-2">
                    <Anchor className="w-4 h-4 text-mint shrink-0" />
                    <span>{activeHub.nearestPort[lang]}</span>
                  </p>
                </div>

                <div className="space-y-1.5 pt-4 border-t border-white/12">
                  <p className="text-xs font-semibold text-mint">
                    {isRtl ? 'لمن تناسب هذه المدينة؟' : 'Best Suited For'}
                  </p>
                  <p className="text-base sm:text-sm text-white/80 leading-relaxed">
                    {activeHub.bestFor[lang]}
                  </p>
                </div>

                <div className="space-y-2 pt-4 border-t border-white/12">
                  <p className="text-xs font-semibold text-mint">
                    {isRtl ? 'الشهادات والمعايير الشائعة هنا' : 'Typical Compliance Standards'}
                  </p>
                  <p className="font-latin text-xs font-semibold text-white" dir="ltr">
                    {activeHub.complianceFocus.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="space-y-2.5 pt-2">
                <a
                  href={hubWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-action hover:bg-action-hover text-on-action text-sm font-semibold transition-colors text-center"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>
                    {isRtl
                      ? `اطلب بحث مصنع في ${activeHub.city.ar.split(' ')[0]}`
                      : `Source Factories in ${activeHub.city.en.split(' ')[0]}`}
                  </span>
                </a>
                <p className="text-center text-xs text-white/70">
                  {isRtl
                    ? 'زيارة ميدانية وتدقيق USCC وتجميع في مستودع جوانزو'
                    : 'On-site USCC audit & consolidation at our Guangzhou hub'}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 6 Sourcing Sector Families */}
        <section className="space-y-6 pt-4">
          <div className="space-y-2 max-w-[760px]">
            <p className="text-xs font-semibold text-accent">
              {isRtl ? 'القطاعات الاستراتيجية التي نورّدها للخليج والمنطقة' : 'Core Sourcing Verticals'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy">
              {isRtl
                ? '6 قطاعات تصنيع رئيسية نربطك بمصانعها المباشرة'
                : '6 High-Demand Manufacturing Sectors We Audit & Ship'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {SOURCING_SECTOR_FAMILIES.map((sec) => (
              <article
                key={sec.id}
                className="rounded-[24px] bg-white border border-hair card-shadow p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3.5">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-accent">{sec.hubs[lang]}</p>
                    <h3 className="text-lg font-semibold text-navy leading-snug">
                      {sec.title[lang]}
                    </h3>
                  </div>

                  <ul className="space-y-2">
                    {sec.items[lang].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-ink">
                        <Check className="w-4 h-4 text-navy shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="text-xs font-semibold text-meta font-latin pt-1" dir="ltr">
                    {sec.standards.join(' · ')}
                  </p>
                </div>

                <a
                  href={
                    lang === 'en'
                      ? `/en/services/${sec.serviceSlug}`
                      : `/services/${sec.serviceSlug}`
                  }
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/services/${sec.serviceSlug}`);
                  }}
                  className="inline-flex items-center justify-between gap-2 px-4 py-2.5 rounded-full bg-fog hover:bg-navy text-navy hover:text-white text-xs font-semibold transition-colors"
                >
                  <span>{isRtl ? 'استكشف الخدمة المطابقة' : 'Explore Matching Service'}</span>
                  <ForwardIcon className="w-4 h-4 shrink-0" />
                </a>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};

/* ============================================================================
   5. CBM CONTAINER CALCULATOR & FREIGHT CORRIDORS (/tools/shipping-cbm-calculator)
   ============================================================================ */
interface CartonRow {
  id: string;
  label: string;
  lengthCm: number;
  widthCm: number;
  heightCm: number;
  weightKg: number;
  qty: number;
}

const PRESET_ROWS: Array<{
  id: string;
  ar: string;
  en: string;
  lengthCm: number;
  widthCm: number;
  heightCm: number;
  weightKg: number;
  qty: number;
}> = [
  {
    id: 'porcelain',
    ar: '+ باليت بورسلان (120×60)',
    en: '+ Porcelain Pallet',
    lengthCm: 125,
    widthCm: 80,
    heightCm: 95,
    weightKg: 980,
    qty: 8,
  },
  {
    id: 'furniture',
    ar: '+ كرتون أثاث/كنب',
    en: '+ Furniture Carton',
    lengthCm: 180,
    widthCm: 95,
    heightCm: 85,
    weightKg: 58,
    qty: 12,
  },
  {
    id: 'electronics',
    ar: '+ كرتون إلكترونيات/إنارة',
    en: '+ Electronics / LED Box',
    lengthCm: 52,
    widthCm: 42,
    heightCm: 38,
    weightKg: 14,
    qty: 40,
  },
];

export const ShippingCbmPage: React.FC<TradeUtilityProps> = ({ lang, onNavigate }) => {
  const isRtl = lang === 'ar';
  const ForwardIcon = isRtl ? ArrowLeft : ArrowRight;

  const [rows, setRows] = useState<CartonRow[]>([
    {
      id: 'row-1',
      label: isRtl ? 'كراتين بضاعة (صنف 1)' : 'Cargo Cartons (SKU 1)',
      lengthCm: 60,
      widthCm: 45,
      heightCm: 40,
      weightKg: 18,
      qty: 60,
    },
    {
      id: 'row-2',
      label: isRtl ? 'صناديق تجهيزات (صنف 2)' : 'Equipment Boxes (SKU 2)',
      lengthCm: 110,
      widthCm: 75,
      heightCm: 80,
      weightKg: 65,
      qty: 14,
    },
  ]);

  const addEmptyRow = () => {
    setRows((prev) => [
      ...prev,
      {
        id: `row-${Date.now()}`,
        label: isRtl ? `صنف إضافي ${prev.length + 1}` : `Additional SKU ${prev.length + 1}`,
        lengthCm: 50,
        widthCm: 40,
        heightCm: 35,
        weightKg: 15,
        qty: 20,
      },
    ]);
  };

  const addPresetRow = (preset: (typeof PRESET_ROWS)[number]) => {
    setRows((prev) => [
      ...prev,
      {
        id: `preset-${Date.now()}`,
        label: preset[lang].replace(/^\+\s*/, ''),
        lengthCm: preset.lengthCm,
        widthCm: preset.widthCm,
        heightCm: preset.heightCm,
        weightKg: preset.weightKg,
        qty: preset.qty,
      },
    ]);
  };

  const updateRow = (id: string, field: keyof CartonRow, value: string | number) => {
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: value } : row))
    );
  };

  const removeRow = (id: string) => {
    setRows((prev) => (prev.length > 1 ? prev.filter((r) => r.id !== id) : prev));
  };

  const metrics = useMemo(() => {
    let totalCbm = 0;
    let totalWeightKg = 0;
    let totalCartons = 0;

    for (const r of rows) {
      const l = Math.max(0, Number(r.lengthCm) || 0);
      const w = Math.max(0, Number(r.widthCm) || 0);
      const h = Math.max(0, Number(r.heightCm) || 0);
      const kg = Math.max(0, Number(r.weightKg) || 0);
      const q = Math.max(0, Number(r.qty) || 0);
      totalCbm += ((l * w * h) / 1_000_000) * q;
      totalWeightKg += kg * q;
      totalCartons += q;
    }

    const airVolumetricKg = totalCbm * 167;
    const chargeableAirKg = Math.max(totalWeightKg, airVolumetricKg);

    let recommendedSpec: (typeof CONTAINER_SPECS)[number] | null = CONTAINER_SPECS[0];
    let containersCount = 1;
    let fillPercent = 0;

    if (totalCbm <= 1.2 && chargeableAirKg <= 250) {
      recommendedSpec = CONTAINER_SPECS[0];
      fillPercent = Math.min(100, Math.round((totalCbm / 14) * 100));
    } else if (totalCbm <= 14 && totalWeightKg <= 10000) {
      recommendedSpec = CONTAINER_SPECS[0];
      fillPercent = Math.min(100, Math.round((totalCbm / 14) * 100));
    } else if (totalCbm <= 28 && totalWeightKg <= 21700) {
      recommendedSpec = CONTAINER_SPECS[1];
      fillPercent = Math.min(100, Math.round((totalCbm / 28) * 100));
    } else if (totalCbm <= 58 && totalWeightKg <= 26500) {
      recommendedSpec = CONTAINER_SPECS[2];
      fillPercent = Math.min(100, Math.round((totalCbm / 58) * 100));
    } else if (totalCbm <= 68 && totalWeightKg <= 26500) {
      recommendedSpec = CONTAINER_SPECS[3];
      fillPercent = Math.min(100, Math.round((totalCbm / 68) * 100));
    } else {
      recommendedSpec = CONTAINER_SPECS[3];
      containersCount = Math.max(Math.ceil(totalCbm / 68), Math.ceil(totalWeightKg / 26500));
      fillPercent = Math.min(100, Math.round((totalCbm / (containersCount * 68)) * 100));
    }

    const isAirViable = totalCbm <= 1.5 && chargeableAirKg <= 300;
    const weightWarning =
      totalWeightKg > 21700 && totalCbm < 30
        ? {
            ar: 'تنبيه وزن ثقيل: البضاعة عالية الكثافة (مثل البورسلان/الرخام/البطاريات) — نوصي بحاوية 20ft GP أو توزيع هندسي للوزن داخل الحاوية.',
            en: 'Heavy Cargo Alert: High-density cargo (tiles/stone/batteries) hits container payload limit before volume — 20ft GP or engineered load balancing recommended.',
          }
        : null;

    return {
      totalCbm,
      totalWeightKg,
      totalCartons,
      airVolumetricKg,
      chargeableAirKg,
      recommendedSpec,
      containersCount,
      fillPercent,
      isAirViable,
      weightWarning,
    };
  }, [rows]);

  const recommendationLabel =
    metrics.isAirViable
      ? isRtl
        ? 'شحن جوي سريع أو LCL جزئي'
        : 'Express Air Cargo or LCL'
      : metrics.containersCount > 1
        ? isRtl
          ? `${metrics.containersCount} × حاوية 40ft HQ`
          : `${metrics.containersCount} × 40ft High Cube Containers`
        : metrics.recommendedSpec.label[lang];

  const waHref = buildWhatsAppUrl({
    lang,
    projectType: isRtl ? 'طلب تسعيرة شحن وحاوية بناءً على حساب CBM' : 'Freight & Container Quote from CBM Calculator',
    notes: isRtl
      ? `الحجم الإجمالي: ${metrics.totalCbm.toFixed(2)} CBM | الوزن القائم: ${Math.round(metrics.totalWeightKg)} كجم | عدد الكراتين: ${metrics.totalCartons} | التوصية: ${recommendationLabel}`
      : `Total Volume: ${metrics.totalCbm.toFixed(2)} CBM | Gross Weight: ${Math.round(metrics.totalWeightKg)} kg | Cartons: ${metrics.totalCartons} | Recommended: ${recommendationLabel}`,
    source: 'cbm_container_calculator',
  });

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
                  { label: isRtl ? 'حاسبة CBM ومؤشر الشحن' : 'CBM Calculator & Freight Tracker' },
                ]}
                onNavigate={onNavigate}
              />

              <div className="ch-pill">
                <Ship className="w-3.5 h-3.5" />
                <span>
                  {isRtl
                    ? 'حاسبة الحجم والحاوية + مؤشر الخطوط البحرية من جوانزو'
                    : 'Multi-Carton CBM Calculator + Guangzhou Ocean Lanes Tracker'}
                </span>
              </div>

              <h1 className="text-[30px] sm:text-4xl xl:text-[44px] font-bold text-navy leading-[1.16] text-balance">
                {isRtl ? (
                  <>
                    حاسبة الحجم <span className="font-latin text-accent">CBM</span>{' '}
                    ومؤشر مسارات الشحن للخليج
                  </>
                ) : (
                  <>
                    CBM Container Calculator &amp;{' '}
                    <span className="text-accent">GCC Freight Corridors</span>
                  </>
                )}
              </h1>

              <p className="text-base text-ink leading-[1.78]">
                {isRtl
                  ? 'أدخل أبعاد الكراتين بالسنتيمتر والوزن والكمية لحساب الحجم الفعلي (CBM) وتحديد ما إذا كانت شحنتك تحتاج شحناً جزئياً (LCL) أو حاوية 20ft أو 40ft HQ، مع متابعة أحدث أزمنة الإبحار من جوانزو ونينغبو إلى موانئ الخليج واليمن والمغرب العربي.'
                  : 'Enter your carton dimensions (cm), gross weight, and quantities to compute exact CBM, air volumetric weight, and optimal container sizing (LCL vs. 20ft GP vs. 40ft HQ)—plus live Guangzhou-to-GCC & North Africa maritime lane timings.'}
              </p>
            </div>

            <div className="xl:col-span-5">
              <div className="rounded-[28px] overflow-hidden border border-hair card-shadow bg-white">
                <img loading="lazy" decoding="async"
                  src={ASSETS.seaAirRoutes}
                  alt={
                    isRtl
                      ? 'مسارات الشحن البحري والجوي من الصين إلى الخليج'
                      : '3D isometric sea and air shipping lanes from China to GCC ports'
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
        {/* CBM Calculator Grid */}
        <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Left: Editable Carton Rows */}
          <div className="xl:col-span-7 rounded-[28px] bg-white border border-hair card-shadow p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-navy">
                  {isRtl ? 'أبعاد الكراتين والأصناف' : 'Carton Dimensions & Quantities'}
                </h2>
                <p className="text-xs text-meta">
                  {isRtl
                    ? 'الأبعاد بالسنتيمتر (سم) والوزن بالكيلوجرام للكرتون الواحد'
                    : 'Enter length, width, height in cm and gross weight (kg) per carton'}
                </p>
              </div>
              <button
                type="button"
                onClick={addEmptyRow}
                className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-edge text-navy hover:border-navy hover:bg-fog text-xs font-semibold transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4 shrink-0" />
                <span>{isRtl ? 'أضف سطراً جديداً' : 'Add Cargo Row'}</span>
              </button>
            </div>

            {/* Quick Presets */}
            <div className="flex flex-wrap items-center gap-2 pb-3 border-b border-hair">
              <span className="text-xs font-semibold text-meta">
                {isRtl ? 'إضافة سريعة:' : 'Quick Add:'}
              </span>
              {PRESET_ROWS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => addPresetRow(p)}
                  className="px-3 py-1.5 rounded-full bg-fog hover:bg-hair hover:border-navy text-navy border border-hair text-xs font-semibold transition-colors cursor-pointer"
                >
                  {p[lang]}
                </button>
              ))}
            </div>

            {/* Rows List */}
            <div className="space-y-4">
              {rows.map((row, index) => {
                const rowCbm =
                  ((Math.max(0, row.lengthCm) *
                    Math.max(0, row.widthCm) *
                    Math.max(0, row.heightCm)) /
                    1_000_000) *
                  Math.max(0, row.qty);

                return (
                  <div
                    key={row.id}
                    className="rounded-2xl bg-fog border border-hair p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <input
                        type="text"
                        value={row.label}
                        onChange={(e) => updateRow(row.id, 'label', e.target.value)}
                        aria-label={isRtl ? `اسم الصنف ${index + 1}` : `SKU ${index + 1} label`}
                        className="flex-1 min-w-0 bg-white rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold text-navy border border-hair focus:border-navy focus:ring-2 focus:ring-navy/15 focus:outline-none"
                      />
                      <span className="font-latin text-xs font-semibold text-accent bg-white px-3 py-2 rounded-xl border border-hair tabular-nums shrink-0">
                        {rowCbm.toFixed(2)} CBM
                      </span>
                      {rows.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeRow(row.id)}
                          aria-label={isRtl ? 'حذف الصنف' : 'Remove row'}
                          className="w-9 h-9 rounded-xl bg-white border border-hair text-meta hover:text-navy hover:border-navy inline-flex items-center justify-center cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                      {(
                        [
                          { key: 'lengthCm', ar: 'الطول (سم)', en: 'Length (cm)' },
                          { key: 'widthCm', ar: 'العرض (سم)', en: 'Width (cm)' },
                          { key: 'heightCm', ar: 'الارتفاع (سم)', en: 'Height (cm)' },
                          { key: 'weightKg', ar: 'الوزن (كجم)', en: 'Weight (kg)' },
                          { key: 'qty', ar: 'عدد الكراتين', en: 'Cartons Qty' },
                        ] as const
                      ).map((field) => (
                        <label key={field.key} className="space-y-1 block">
                          <span className="text-xs font-semibold text-meta block">
                            {field[lang]}
                          </span>
                          <input
                            type="number"
                            min={0}
                            value={row[field.key]}
                            onChange={(e) =>
                              updateRow(row.id, field.key, Math.max(0, Number(e.target.value)))
                            }
                            className="w-full min-h-[40px] rounded-xl bg-white px-3 py-1.5 text-sm font-semibold text-navy border border-hair focus:border-navy focus:ring-2 focus:ring-navy/15 focus:outline-none font-latin tabular-nums"
                            dir="ltr"
                          />
                        </label>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Live Container Recommendation Dashboard */}
          <div className="xl:col-span-5 rounded-[28px] bg-navy text-white card-shadow p-5 sm:p-7 space-y-6">
            <div className="space-y-1 pb-4 border-b border-white/12">
              <p className="text-xs font-semibold text-mint">
                {isRtl ? 'النتيجة الفورية للشحنة والحاوية' : 'Live Volume & Container Load Analysis'}
              </p>
              <h2 className="text-2xl font-bold text-white">{recommendationLabel}</h2>
            </div>

            {/* KPI Summary Tiles */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-white/[0.08] border border-white/12 p-4 space-y-1">
                <p className="text-xs font-semibold text-white/70">
                  {isRtl ? 'إجمالي الحجم (CBM)' : 'Total Volume (CBM)'}
                </p>
                <p className="font-latin text-2xl font-bold text-mint tabular-nums" dir="ltr">
                  {metrics.totalCbm.toFixed(2)} m³
                </p>
              </div>
              <div className="rounded-2xl bg-white/[0.08] border border-white/12 p-4 space-y-1">
                <p className="text-xs font-semibold text-white/70">
                  {isRtl ? 'الوزن القائم الإجمالي' : 'Total Gross Weight'}
                </p>
                <p className="font-latin text-2xl font-bold text-white tabular-nums" dir="ltr">
                  {Math.round(metrics.totalWeightKg).toLocaleString()} kg
                </p>
              </div>
              <div className="rounded-2xl bg-white/[0.08] border border-white/12 p-4 space-y-1">
                <p className="text-xs font-semibold text-white/70">
                  {isRtl ? 'الوزن الحجمي الجوي (×167)' : 'Air Volumetric Weight'}
                </p>
                <p className="font-latin text-lg font-semibold text-white tabular-nums" dir="ltr">
                  {Math.round(metrics.airVolumetricKg).toLocaleString()} kg
                </p>
              </div>
              <div className="rounded-2xl bg-white/[0.08] border border-white/12 p-4 space-y-1">
                <p className="text-xs font-semibold text-white/70">
                  {isRtl ? 'إجمالي الكراتين' : 'Total Cartons'}
                </p>
                <p className="font-latin text-lg font-semibold text-white tabular-nums" dir="ltr">
                  {metrics.totalCartons.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Visual Container Fill Gauge */}
            <div className="rounded-2xl bg-midnight/80 border border-white/12 p-4 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-white/80">
                  {isRtl ? 'نسبة امتلاء الحاوية المقترحة' : 'Estimated Container Utilization'}
                </span>
                <span className="font-latin text-mint tabular-nums">
                  {metrics.fillPercent}%
                </span>
              </div>
              <div className="w-full h-3 rounded-full bg-white/12 overflow-hidden">
                <div
                  className="h-full rounded-full bg-mint transition-[width] duration-300"
                  style={{ width: `${Math.max(4, metrics.fillPercent)}%` }}
                />
              </div>
              <p className="text-xs text-white/70 font-latin" dir="ltr">
                {metrics.recommendedSpec.dims} · Max ~{metrics.recommendedSpec.maxCbm} CBM /{' '}
                {(metrics.recommendedSpec.maxKg / 1000).toFixed(1)}t
              </p>
            </div>

            {metrics.weightWarning && (
              <div className="rounded-2xl bg-risk-soft/12 border border-risk-soft/30 p-4 text-xs sm:text-sm text-risk-soft leading-relaxed">
                {metrics.weightWarning[lang]}
              </div>
            )}

            {/* LCL vs FCL Golden Rule Tip */}
            <div className="rounded-2xl bg-white/[0.06] border border-white/12 p-4 flex items-start gap-3">
              <Box className="w-4 h-4 text-mint shrink-0 mt-0.5" />
              <p className="text-xs text-white/80 leading-relaxed">
                {isRtl
                  ? 'قاعدة ذهبية من مستودعنا في جوانزو: عند تجاوز حجم الشحنة 14 CBM يصبح حجز حاوية كاملة 20ft GP غالباً أوفر وأكثر أماناً من الشحن الجزئي LCL ويحميك من رسوم التفريغ المرتفعة في ميناء الوصول.'
                  : 'Guangzhou Hub Rule of Thumb: Once consolidated volume crosses ~14 CBM, booking a dedicated 20ft GP container is typically safer and more cost-effective than LCL destination deconsolidation fees.'}
              </p>
            </div>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[50px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-action hover:bg-action-hover text-on-action text-sm font-semibold transition-colors text-center shadow-lg"
            >
              <MessageCircle className="w-5 h-5 shrink-0" />
              <span>
                {isRtl
                  ? 'أرسل حساب CBM لطلب تسعيرة شحن رسمية'
                  : 'Send CBM Breakdown for Freight Quote'}
              </span>
              <ForwardIcon className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </section>

        {/* Freight Corridors Tracker */}
        <section className="space-y-6 pt-2">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-accent">
                {isRtl
                  ? 'مؤشر المسارات البحرية والجوية من موانئ الصين'
                  : 'China-to-GCC & North Africa Maritime Lanes'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-navy">
                {isRtl
                  ? 'مسارات الشحن الرئيسية وأزمنة الإبحار التقديرية'
                  : 'Active Freight Corridors & Port Transit Guide'}
              </h2>
            </div>
            <p className="text-xs font-semibold text-meta">
              {isRtl
                ? 'أسعار الشحن تتغير أسبوعياً حسب الخط الملاحي — نرسل عرض السعر الحي عبر واتساب'
                : 'Ocean rates adjust weekly by carrier — request live sailing quotes via WhatsApp'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {FREIGHT_CORRIDORS.map((lane) => (
              <article
                key={lane.id}
                className="rounded-[24px] bg-white border border-hair card-shadow p-5 sm:p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                    <span className="inline-flex items-center gap-1.5 text-accent bg-accent-tint px-3 py-1 rounded-full">
                      <span className="w-2 h-2 rounded-full bg-accent" />
                      <span>{lane.statusLabel[lang]}</span>
                    </span>
                    <span className="font-latin text-navy tabular-nums">
                      {isRtl
                        ? `بحري ${lane.seaDays} يوم · جوي ${lane.airDays} أيام`
                        : `Sea ${lane.seaDays}d · Air ${lane.airDays}d`}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-meta">{lane.origin[lang]}</p>
                    <h3 className="text-lg font-semibold text-navy">{lane.destination[lang]}</h3>
                  </div>

                  <p className="text-xs sm:text-sm font-semibold text-ink">
                    {lane.routingType[lang]} · {lane.lclNote[lang]}
                  </p>

                  <div className="rounded-xl bg-fog border border-hair px-3.5 py-2.5 text-xs text-ink leading-relaxed">
                    <strong className="text-navy">
                      {isRtl ? 'ملاحظة التخليص: ' : 'Customs Advisory: '}
                    </strong>
                    {lane.advisory[lang]}
                  </div>
                </div>

                <div className="pt-3 border-t border-hair flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={
                      lang === 'en'
                        ? `/en/markets/${lane.countrySlug}`
                        : `/markets/${lane.countrySlug}`
                    }
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/markets/${lane.countrySlug}`);
                    }}
                    className="text-xs font-semibold text-navy underline-offset-4 hover:underline inline-flex items-center gap-1"
                  >
                    <span>{isRtl ? 'دليل موانئ وشهادات السوق' : 'Market Customs Guide'}</span>
                    <ForwardIcon className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href={buildWhatsAppUrl({
                      lang,
                      projectType: isRtl ? 'تسعيرة شحن بحري/جوي' : 'Ocean/Air Freight Quote',
                      destination: lane.destination[lang],
                      notes: isRtl
                        ? `المسار: ${lane.origin.ar} ← ${lane.destination.ar}`
                        : `Lane: ${lane.origin.en} → ${lane.destination.en}`,
                      source: `freight_lane_${lane.id}`,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-navy underline-offset-4 hover:underline inline-flex items-center gap-1.5"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>{isRtl ? 'اطلب السعر الأسبوعي الحي' : 'Get Live Weekly Rate'}</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};

/* ============================================================================
   6. CHINA BUSINESS TRIP & FIELD SUPPORT PLANNER (/tools/china-trip-planner)
   ============================================================================ */
const TRIP_GOALS = [
  { id: 'canton', ar: 'زيارة معرض كانتون (جوانزو)', en: 'Canton Fair Visit (Guangzhou)' },
  { id: 'foshan-villa', ar: 'شراء مواد بناء وأثاث فيلا (فوشان)', en: 'Villa Materials & Furniture (Foshan)' },
  { id: 'factory-tour', ar: 'جولة فحص وتعاقد مصانع (قوانغدونغ)', en: 'Factory Audit & Sourcing Tour' },
  { id: 'multi-city', ar: 'رحلة متعددة المدن (جوانزو + إيوو / شينزين)', en: 'Multi-City Sourcing (GZ + Shenzhen/Yiwu)' },
] as const;

const TRIP_DURATIONS = [
  { id: '3-5', ar: '3–5 أيام', en: '3–5 Days' },
  { id: '6-10', ar: '6–10 أيام', en: '6–10 Days' },
  { id: '11+', ar: 'أكثر من 10 أيام', en: '11+ Days' },
] as const;

const SUPPORT_MODULES = [
  {
    id: 'invitation',
    icon: FileText,
    ar: 'خطاب دعوة تجارية رسمي لتأشيرة الصين',
    en: 'Official Business Invitation Letter for China Visa',
    descAr: 'صادر من شركتنا المسجّلة في جوانزو لتسهيل إجراءات التأشيرة.',
    descEn: 'Issued by our registered Guangzhou company for smooth visa filing.',
  },
  {
    id: 'airport',
    icon: Plane,
    ar: 'استقبال مطار جوانزو باييون (CAN) والتوصيل للفندق',
    en: 'Guangzhou Baiyun Airport (CAN) VIP Pickup',
    descAr: 'سائق ومندوب ينتظرك بالاسم فور الوصول بدون عناء المواصلات.',
    descEn: 'Meet-and-greet pickup directly at arrivals with zero language friction.',
  },
  {
    id: 'driver',
    icon: Car,
    ar: 'سيارة خاصة مع سائق (جوانزو ↔ فوشان ↔ غوجين)',
    en: 'Private Car & Driver (Guangzhou ↔ Foshan ↔ Guzhen)',
    descAr: 'تنقل يومي مريح بين أسواق اللوفر والسيراميك والمصانع ومجمع باتشو.',
    descEn: 'Dedicated daily vehicle between Pazhou, Louvre, Foshan mills & factories.',
  },
  {
    id: 'interpreter',
    icon: Languages,
    ar: 'مترجم تجاري وفني متخصّص (عربي / صيني / إنجليزي)',
    en: 'Bilingual Commercial & Technical Interpreter (AR/ZH/EN)',
    descAr: 'تفاوض احترافي على الأسعار والمواصفات الفنية وتدوين تفاصيل كل مصنع.',
    descEn: 'Professional price negotiation, technical spec translation & quote logging.',
  },
  {
    id: 'hotel',
    icon: Hotel,
    ar: 'ترشيح وحجز الفندق في الحي الأنسب (باتشو / ليكونغ / تيانهي)',
    en: 'Strategic Hotel Zone Guidance (Pazhou / Lecong / Tianhe)',
    descAr: 'قريب من قاعات المعرض أو أسواق فوشان مع خيارات مطاعم حلال.',
    descEn: 'Prime proximity to exhibition halls or Foshan markets with Halal dining nearby.',
  },
  {
    id: 'samples',
    icon: Layers,
    ar: 'تجميع العيّنات والكتالوجات في مستودعنا بجوانزو',
    en: 'Sample & Catalog Consolidation at Our Guangzhou Hub',
    descAr: 'لا تحمل العيّنات الثقيلة في حقيبتك — نجمعها ونشحنها لك معاً.',
    descEn: 'Skip carrying heavy tile/hardware samples—we collect and ship them together.',
  },
] as const;

export const ChinaTripPlannerPage: React.FC<TradeUtilityProps> = ({ lang, onNavigate }) => {
  const isRtl = lang === 'ar';
  const ForwardIcon = isRtl ? ArrowLeft : ArrowRight;

  const [goalId, setGoalId] = useState<(typeof TRIP_GOALS)[number]['id']>('canton');
  const [durationId, setDurationId] = useState<(typeof TRIP_DURATIONS)[number]['id']>('6-10');
  const [selectedModules, setSelectedModules] = useState<string[]>([
    'airport',
    'driver',
    'interpreter',
    'samples',
  ]);
  const [travelMonth, setTravelMonth] = useState<string>(isRtl ? 'أبريل / أكتوبر' : 'April / October');

  const toggleModule = (id: string) => {
    setSelectedModules((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const goalObj = TRIP_GOALS.find((g) => g.id === goalId)!;
  const durationObj = TRIP_DURATIONS.find((d) => d.id === durationId)!;
  const activeModules = SUPPORT_MODULES.filter((m) => selectedModules.includes(m.id));

  const tripWaHref = buildWhatsAppUrl({
    lang,
    projectType: isRtl ? 'تنظيم رحلة عمل ومرافقة ميدانية في الصين' : 'China Business Trip & Field Support',
    notes: isRtl
      ? `هدف الزيارة: ${goalObj.ar} | المدة: ${durationObj.ar} | الموعد المتوقع: ${travelMonth} | الخدمات المطلوبة: ${activeModules.map((m) => m.ar).join('، ')}`
      : `Trip Goal: ${goalObj.en} | Duration: ${durationObj.en} | Target Timing: ${travelMonth} | Modules: ${activeModules.map((m) => m.en).join(', ')}`,
    source: 'china_trip_planner',
  });

  const hotelZones = [
    {
      zone: { ar: 'حي باتشو / هايتشو (جوانزو)', en: 'Pazhou / Haizhu District (Guangzhou)' },
      best: { ar: 'الأقرب لمعرض كانتون ومعارض CIFF وCBD وGILE', en: 'Walkable to Canton Fair, CIFF, CBD & GILE halls' },
    },
    {
      zone: { ar: 'حي تيانهي / يويشيو (وسط جوانزو)', en: 'Tianhe / Yuexiu (Central Guangzhou)' },
      best: { ar: 'قريب من المطاعم العربية والحلال، أسواق الملابس، وسهل الوصول لباتشو', en: 'Best access to Halal dining, wholesale markets & metro to Pazhou' },
    },
    {
      zone: { ar: 'حي ليكونغ وتشان تشينغ (فوشان)', en: 'Lecong & Chancheng (Foshan)' },
      best: { ar: 'مثالي لمشاريع تشطيب وتأثيث الفلل (اللوفر + مدينة السيراميك)', en: 'Ideal for villa furnishing trips (Louvre Mall & China Ceramics City)' },
    },
  ];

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
                  { label: isRtl ? 'منظّم رحلة العمل للصين' : 'China Business Trip Planner' },
                ]}
                onNavigate={onNavigate}
              />

              <div className="ch-pill">
                <Plane className="w-3.5 h-3.5" />
                <span>
                  {isRtl
                    ? 'خدمات رجال الأعمال والزيارات الميدانية · جوانزو وفوشان'
                    : 'Executive Sourcing Trip Logistics · Guangzhou & Foshan'}
                </span>
              </div>

              <h1 className="text-[30px] sm:text-4xl xl:text-[44px] font-bold text-navy leading-[1.16] text-balance">
                {isRtl ? (
                  <>
                    نظّم رحلة عملك إلى الصين{' '}
                    <span className="text-accent">بمرافقة مكتبنا الميداني</span>
                  </>
                ) : (
                  <>
                    Plan Your China Sourcing Trip{' '}
                    <span className="text-accent">with Our Guangzhou Team</span>
                  </>
                )}
              </h1>

              <p className="text-base text-ink leading-[1.78]">
                {isRtl
                  ? 'سواء كنت قادماً لمعرض كانتون، أو لتأثيث فيلتك من فوشان، أو لتفقد مصانعك في قوانغدونغ — اختر احتياجات رحلتك لنجهّز لك جدول الزيارات، السائق والسيارة الخاصة، والمترجم التجاري قبل وصولك إلى مطار جوانزو.'
                  : 'Whether you are flying in for the Canton Fair, furnishing a villa in Foshan, or auditing Guangdong factories—configure your visit modules below so our Guangzhou team arranges your invitation, private car, bilingual interpreter, and factory schedule before you land.'}
              </p>
            </div>

            <div className="xl:col-span-5">
              <div className="rounded-[28px] overflow-hidden border border-hair card-shadow bg-white">
                <img loading="lazy" decoding="async"
                  src={ASSETS.guangzhouOffice}
                  alt={
                    isRtl
                      ? 'مكتب حول العالم في جوانزو واستقبال رحلات رجال الأعمال'
                      : 'Around Global Guangzhou headquarters and business visitor reception'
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
        {/* Configurator + Live Itinerary Summary */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Left: Builder */}
          <div className="xl:col-span-7 rounded-[28px] bg-white border border-hair card-shadow p-5 sm:p-7 space-y-6">
            {/* Step 1: Goal */}
            <div className="space-y-3">
              <p className="text-xs sm:text-sm font-semibold text-navy">
                <span className="font-latin text-accent me-1.5">01.</span>
                {isRtl ? 'الهدف الرئيسي من زيارتك للصين' : 'Primary Purpose of Your Visit'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {TRIP_GOALS.map((g) => {
                  const active = g.id === goalId;
                  return (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setGoalId(g.id)}
                      className={`min-h-[46px] px-4 py-3 rounded-2xl text-xs sm:text-sm font-semibold text-start transition-colors cursor-pointer border ${
                        active
                          ? 'bg-navy text-white border-navy'
                          : 'bg-fog text-ink border-hair hover:border-navy'
                      }`}
                    >
                      {g[lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Duration & Timing */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-hair">
              <div className="space-y-2.5">
                <p className="text-xs sm:text-sm font-semibold text-navy">
                  <span className="font-latin text-accent me-1.5">02.</span>
                  {isRtl ? 'مدة الرحلة المتوقعة' : 'Expected Duration'}
                </p>
                <div className="flex flex-wrap gap-2">
                  {TRIP_DURATIONS.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setDurationId(d.id)}
                      className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer border ${
                        durationId === d.id
                          ? 'bg-navy text-white border-navy'
                          : 'bg-fog text-ink border-hair hover:border-navy'
                      }`}
                    >
                      {d[lang]}
                    </button>
                  ))}
                </div>
              </div>

              <label className="space-y-2.5 block">
                <span className="text-xs sm:text-sm font-semibold text-navy block">
                  <span className="font-latin text-accent me-1.5">03.</span>
                  {isRtl ? 'الشهر أو الموعد المتوقع' : 'Expected Travel Month'}
                </span>
                <input
                  type="text"
                  value={travelMonth}
                  onChange={(e) => setTravelMonth(e.target.value)}
                  className="w-full min-h-[42px] px-4 py-2 rounded-full bg-fog border border-hair focus:border-navy focus:ring-2 focus:ring-navy/15 focus:bg-white focus:outline-none text-sm font-semibold text-navy"
                />
              </label>
            </div>

            {/* Step 4: Selectable Field Support Modules */}
            <div className="space-y-3 pt-4 border-t border-hair">
              <p className="text-xs sm:text-sm font-semibold text-navy">
                <span className="font-latin text-accent me-1.5">04.</span>
                {isRtl ? 'اختر خدمات المرافقة واللوجستيات المطلوبة' : 'Select Field Support Modules'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SUPPORT_MODULES.map((mod) => {
                  const Icon = mod.icon;
                  const active = selectedModules.includes(mod.id);
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => toggleModule(mod.id)}
                      className={`p-4 rounded-2xl text-start transition-colors cursor-pointer border space-y-1.5 ${
                        active
                          ? 'bg-white border-navy/40'
                          : 'bg-fog/75 border-hair hover:border-navy/40'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-navy leading-snug">
                          <Icon className="w-4 h-4 text-accent shrink-0" />
                          <span>{mod[lang]}</span>
                        </span>
                        <span
                          className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 border ${
                            active
                              ? 'bg-navy text-white border-navy'
                              : 'bg-white border-line'
                          }`}
                        >
                          {active && <Check className="w-3 h-3" />}
                        </span>
                      </div>
                      <p className="text-xs text-ink leading-relaxed">
                        {isRtl ? mod.descAr : mod.descEn}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Trip Brief Summary + Recommended Hotel Zones */}
          <div className="xl:col-span-5 space-y-5">
            <div className="rounded-[28px] bg-navy text-white card-shadow p-6 sm:p-7 space-y-5">
              <div className="space-y-1 pb-4 border-b border-white/12">
                <p className="text-xs font-semibold text-mint">
                  {isRtl ? 'ملخّص خطة زيارتك الميدانية' : 'Your Configured China Trip Brief'}
                </p>
                <h2 className="text-xl font-bold">{goalObj[lang]}</h2>
                <p className="text-xs text-white/80 flex items-center gap-2 pt-1">
                  <Clock className="w-3.5 h-3.5 text-mint" />
                  <span>
                    {durationObj[lang]} · {travelMonth}
                  </span>
                </p>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-mint">
                  {isRtl
                    ? `الخدمات المختارة (${activeModules.length}):`
                    : `Selected Support Modules (${activeModules.length}):`}
                </p>
                {activeModules.length === 0 ? (
                  <p className="text-xs text-white/70">
                    {isRtl ? 'اختر خدمة واحدة على الأقل من القائمة.' : 'Select at least one support module.'}
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {activeModules.map((m) => (
                      <li key={m.id} className="flex items-start gap-2 text-xs sm:text-sm text-white">
                        <CheckCircle2 className="w-4 h-4 text-mint shrink-0 mt-0.5" />
                        <span>{m[lang]}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="pt-2 space-y-3">
                <a
                  href={tripWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[50px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-action hover:bg-action-hover text-on-action text-sm font-semibold transition-colors text-center shadow-lg"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" />
                  <span>
                    {isRtl
                      ? 'أرسل خطة رحلتك لمكتب جوانزو عبر واتساب'
                      : 'Send Trip Plan to Guangzhou via WhatsApp'}
                  </span>
                  <ForwardIcon className="w-4 h-4 shrink-0" />
                </a>
                <p className="flex items-center justify-center gap-1.5 text-xs text-white/70">
                  <Lock className="w-3.5 h-3.5 text-mint shrink-0" />
                  <span>
                    {isRtl
                      ? 'جدولة مسبقة للمصانع والمترجم · خصوصية تامة لصفقتك'
                      : 'Pre-booked factory schedule & interpreter · Strict NDA'}
                  </span>
                </p>
              </div>
            </div>

            {/* Recommended Hotel Districts Card */}
            <div className="rounded-[24px] bg-white border border-hair card-shadow p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-navy">
                <Hotel className="w-4 h-4 text-accent shrink-0" />
                <span>
                  {isRtl ? 'أفضل أحياء السكن الموصى بها للتجار' : 'Recommended Hotel Districts'}
                </span>
              </div>
              <div className="space-y-3">
                {hotelZones.map((hz, i) => (
                  <div
                    key={i}
                    className="rounded-xl bg-fog border border-hair p-3.5 space-y-1"
                  >
                    <p className="text-xs sm:text-sm font-semibold text-navy">
                      {hz.zone[lang]}
                    </p>
                    <p className="text-xs text-ink leading-relaxed">{hz.best[lang]}</p>
                  </div>
                ))}
              </div>
              <a
                href={lang === 'en' ? '/en/tools/china-exhibitions' : '/tools/china-exhibitions'}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/tools/china-exhibitions');
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy underline-offset-4 hover:underline"
              >
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>
                  {isRtl
                    ? 'راجع مواعيد المعارض الصينية وعناوين التاكسي الصينية'
                    : 'View China Exhibitions & Chinese Taxi Addresses'}
                </span>
                <ForwardIcon className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
