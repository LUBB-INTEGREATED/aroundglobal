import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Clock,
  FileBadge,
  Lock,
  MessageCircle,
  Ship,
} from 'lucide-react';
import { Breadcrumbs } from './Breadcrumbs.tsx';
import { ASSETS, buildWhatsAppUrl } from '../data/assets.ts';
import type { Lang } from '../data/content.ts';

interface ReadinessCalculatorPageProps {
  lang: Lang;
  onNavigate: (basePath: string, hash?: string) => void;
}

const STEP1_PROJECTS = [
  { id: 'villa', ar: 'مواد بناء وتأثيث فيلا', en: 'Villa Building Materials & Furnishing' },
  { id: 'wholesale', ar: 'بضاعة جملة', en: 'Wholesale Commercial Goods' },
  { id: 'oem', ar: 'تصنيع بعلامة خاصة OEM', en: 'Private-Label Manufacturing (OEM)' },
  { id: 'tender', ar: 'توريد مشروع / مناقصة', en: 'Project / Government Tender Supply' },
] as const;

const STEP2_VOLUMES = [
  { id: 'air', ar: 'شحنة تجريبية / جوي', en: 'Trial / Air Cargo' },
  { id: 'lcl', ar: 'شحن جزئي LCL', en: 'Consolidated LCL' },
  { id: '20ft', ar: 'حاوية 20ft', en: '20ft Full Container' },
  { id: '40hq', ar: 'حاوية 40ft HQ', en: '40ft HQ Container' },
  { id: 'multi', ar: 'حاويتان أو أكثر', en: '2+ Containers' },
] as const;

const STEP3_COUNTRIES = [
  { id: 'ksa', ar: 'السعودية', en: 'Saudi Arabia', slug: 'saudi-arabia' },
  { id: 'uae', ar: 'الإمارات', en: 'UAE', slug: 'uae' },
  { id: 'yemen', ar: 'اليمن', en: 'Yemen', slug: 'yemen' },
  { id: 'maghreb', ar: 'المغرب والجزائر', en: 'Morocco & Algeria', slug: 'north-africa' },
] as const;

const STEP4_WINDOWS = [
  { id: '45d', ar: 'خلال 45 يوماً', en: 'Within 45 Days' },
  { id: '2-3m', ar: 'خلال 2–3 أشهر', en: 'Within 2–3 Months' },
  { id: 'plan', ar: 'مرحلة التخطيط', en: 'Planning Stage' },
] as const;

export const ReadinessCalculatorPage: React.FC<ReadinessCalculatorPageProps> = ({
  lang,
  onNavigate,
}) => {
  const isRtl = lang === 'ar';
  const ForwardIcon = isRtl ? ArrowLeft : ArrowRight;

  const [project, setProject] = useState<(typeof STEP1_PROJECTS)[number]['id']>('villa');
  const [volume, setVolume] = useState<(typeof STEP2_VOLUMES)[number]['id']>('40hq');
  const [country, setCountry] = useState<(typeof STEP3_COUNTRIES)[number]['id']>('ksa');
  const [windowOpt, setWindowOpt] = useState<(typeof STEP4_WINDOWS)[number]['id']>('2-3m');

  const plan = useMemo(() => {
    // 1. Recommended shipping strategy
    const shippingStrategy =
      volume === 'air'
        ? {
            ar: 'شحن جوي سريع من جوانزو مع فحص وتغليف محكم للعيّنات أو الدفعات العاجلة.',
            en: 'Express air freight from Guangzhou with intake QC and reinforced parcel packing for urgent or trial batches.',
          }
        : volume === 'lcl'
          ? {
              ar: 'تجميع متعدد المصانع في مستودعنا المركزي بجوانزو ثم الشحن الجزئي (LCL) داخل صناديق محمية لتفادي تلف الكراتين.',
              en: 'Multi-factory consolidation at our Guangzhou warehouse followed by crated LCL ocean freight to eliminate carton damage.',
            }
          : volume === 'multi'
            ? {
                ar: 'خطة شحن مرحلية على حاويات كاملة (FCL 40ft HQ) مع هندسة تحميل للأوزان الثقيلة (بورسلان/معدات) وإصدار شهادات لكل إرسالية.',
                en: 'Staged full-container dispatch (FCL 40ft HQ) with engineered heavy/fragile load balancing and per-shipment certificates.',
              }
            : {
                ar: `حاوية كاملة (${volume === '20ft' ? '20ft' : '40ft HQ'}) من مستودع التجميع في جوانزو — مثالية لدمج عدة مصانع في بوليصة واحدة وتقليل مخاطر الكسر.`,
                en: `Dedicated full container (${volume === '20ft' ? '20ft' : '40ft HQ'}) loaded at our Guangzhou hub—ideal for combining multiple factories under one bill of lading.`,
              };

    // 2. Mandatory Certificates Checklist (Country + Product)
    const certs: Array<{ ar: string; en: string }> = [];
    if (country === 'ksa') {
      certs.push(
        { ar: 'شهادة سابر للمنتج (PCoC) وشهادة الإرسالية (SCoC)', en: 'SABER Product (PCoC) & Shipment (SCoC) Certificates' },
        { ar: 'مواصفات SASO / الشارة الخليجية G-Mark (للأجهزة والإنارة والصحي)', en: 'SASO / Gulf G-Mark (electrical, lighting & sanitaryware)' }
      );
      if (project === 'villa' || project === 'tender') {
        certs.push({ ar: 'بطاقة كفاءة الطاقة / تقارير اختبار مواد البناء عند الطلب', en: 'Energy efficiency / regulated building-material lab reports' });
      }
    } else if (country === 'uae') {
      certs.push(
        { ar: 'شهادة المطابقة الإماراتية (ECAS) للأصناف الخاضعة للرقابة', en: 'Emirates Conformity Assessment (ECAS) for regulated goods' },
        { ar: 'شارة المطابقة الخليجية (G-Mark) أو علامة الجودة (EQM)', en: 'GCC G-Mark / Emirates Quality Mark (EQM) where applicable' }
      );
    } else if (country === 'yemen') {
      certs.push(
        { ar: 'تقرير فحص ميداني مصوّر (+50 صورة) قبل إطلاق الدفعة النهائية', en: '50+ photo pre-shipment field QC report before final balance' },
        { ar: 'قوائم تعبئة وفواتير تجارية معتمدة ومطابقة للأوزان الفعلية', en: 'Certified commercial invoices & exact gross-weight packing lists' }
      );
    } else {
      certs.push(
        { ar: 'شهادة المطابقة (COC) عبر جهة تفتيش معتمدة قبل الإبحار', en: 'Certificate of Conformity (COC) via accredited inspection body' },
        { ar: 'شهادة وتقارير المطابقة الأوروبية (CE) للآلات والأجهزة', en: 'Authentic European CE compliance reports for machinery & electricals' }
      );
    }
    if (project === 'oem') {
      certs.push({
        ar: 'تسجيل/فحص العلامة التجارية داخل الصين + اتفاقية NNN/NDA لحماية القوالب',
        en: 'China first-to-file trademark clearance + bilingual NNN/NDA mold contract',
      });
    }
    certs.push({
      ar: 'شهادة المنشأ الرسمية + التحقق الميداني من وسم Made in China الدائم',
      en: 'Attested Certificate of Origin + field check of permanent Made in China labels',
    });

    // 3. Realistic Phase-by-Phase Timeline
    const sourcingDays = project === 'oem' || project === 'tender' ? '7–12' : '5–8';
    const prodDays =
      project === 'villa'
        ? '18–28'
        : project === 'oem'
          ? '22–35'
          : project === 'tender'
            ? '20–30'
            : '12–20';
    const qcDays = '3–5';
    const transitDays =
      volume === 'air'
        ? '5–8'
        : country === 'maghreb'
          ? '28–36'
          : country === 'yemen'
            ? '20–28'
            : '18–24';

    const timeline = [
      {
        stage: { ar: '1. البحث والتحقق والعيّنات', en: '1. Factory Audit & Samples' },
        days: { ar: `${sourcingDays} يوماً`, en: `${sourcingDays} days` },
      },
      {
        stage: { ar: '2. التصنيع والمتابعة الميدانية', en: '2. Production & Oversight' },
        days: { ar: `${prodDays} يوماً`, en: `${prodDays} days` },
      },
      {
        stage: { ar: '3. الفحص الميداني والشهادات', en: '3. Field QC & Certificates' },
        days: { ar: `${qcDays} أيام`, en: `${qcDays} days` },
      },
      {
        stage: { ar: '4. الشحن والتخليص للوصول', en: '4. Transit & Port Arrival' },
        days: { ar: `${transitDays} يوماً`, en: `${transitDays} days` },
      },
    ];

    // 4. Critical Customs / Timing Warning
    let warning: { ar: string; en: string };
    if (windowOpt === '45d' && volume !== 'air') {
      warning = {
        ar: 'تنبيه الجدول الزمني (45 يوماً): شحن البحر + التصنيع يحتاج بدء الفحص وحجز سابر/المطابقة فوراً مع اختيار أصناف جاهزة أو قصيرة الإنتاج لتفادي أي تأخير.',
        en: '45-Day Window Alert: Ocean transit + manufacturing requires immediate HS Code / certificate kickoff and prioritizing ready-stock or short-lead factories.',
      };
    } else if (country === 'ksa') {
      warning = {
        ar: 'تنبيه جمركي للسعودية: لا تُبحر الحاوية أبداً قبل مطابقة HS Code وإصدار شهادة سابر (PCoC & SCoC) والتأكد من حفر/طباعة Made in China بشكل غير قابل للإزالة.',
        en: 'Saudi Customs Warning: Never let a container sail without verified HS Codes, issued SABER (PCoC & SCoC), and permanent Made in China markings.',
      };
    } else if (country === 'maghreb') {
      warning = {
        ar: 'تنبيه جمركي للمغرب والجزائر: مراجعة شهادة COC ومعايير CE ومطابقة مستندات الاعتماد البنكي قبل الشحن تمنع احتجاز الحاوية في الميناء.',
        en: 'North Africa Warning: Verifying COC, authentic CE test reports, and exact LC bank documentation pre-sailing prevents costly port holds.',
      };
    } else if (country === 'uae') {
      warning = {
        ar: 'تنبيه جمركي للإمارات: تأكد من اعتماد ECAS للإنارة والأجهزة الكهربائية وتوحيد الباركود والفاتورة قبل التحميل لتسريع الفسح في جبل علي.',
        en: 'UAE Warning: Complete ECAS approvals for lighting/electricals and reconcile carton barcodes pre-loading for rapid Jebel Ali release.',
      };
    } else {
      warning = {
        ar: 'تنبيه مهم لليمن: الفحص الميداني الصارم قبل إطلاق الدفعة النهائية وتدعيم الكراتين في جوانزو هما خط الدفاع الأول ضد أي تلف أو نقص عند الوصول.',
        en: 'Yemen Shipment Alert: Strict pre-shipment QC before final factory balance and reinforced Guangzhou crating are essential to prevent transit loss.',
      };
    }

    return { shippingStrategy, certs, timeline, warning };
  }, [project, volume, country, windowOpt]);

  const projectObj = STEP1_PROJECTS.find((p) => p.id === project)!;
  const volumeObj = STEP2_VOLUMES.find((v) => v.id === volume)!;
  const countryObj = STEP3_COUNTRIES.find((c) => c.id === country)!;
  const windowObj = STEP4_WINDOWS.find((w) => w.id === windowOpt)!;

  const waHref = buildWhatsAppUrl({
    lang,
    projectType: projectObj[lang],
    destination: countryObj[lang],
    notes: isRtl
      ? `حجم الشحنة: ${volumeObj.ar} | الإطار الزمني المستهدف: ${windowObj.ar}`
      : `Volume: ${volumeObj.en} | Target Window: ${windowObj.en}`,
    source: 'import_readiness_calculator',
  });

  return (
    <main className="pb-20 bg-white overflow-x-clip">
      <div className="hero-grid pt-24 sm:pt-28 xl:pt-32 pb-12 sm:pb-16 xl:pb-20">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header + 3D Readiness Planner Showcase */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-center">
            <div className="xl:col-span-6 space-y-4">
              <Breadcrumbs
                lang={lang}
                items={[
                  { label: isRtl ? 'أدوات التاجر' : 'Trade Tools', path: '/tools' },
                  { label: isRtl ? 'حاسبة جاهزية الاستيراد' : 'Import Readiness Calculator' },
                ]}
                onNavigate={onNavigate}
              />

              <div className="ch-pill">
                <Calculator className="w-3.5 h-3.5" />
                <span>
                  {isRtl
                    ? 'أداة تخطيط تفاعلية · 4 خطوات سريعة'
                    : 'Interactive Readiness Planner · 4 Quick Steps'}
                </span>
              </div>

              <h1 className="text-[30px] sm:text-4xl xl:text-[44px] font-bold text-navy leading-[1.16] text-balance">
                {isRtl ? (
                  <>
                    حاسبة جاهزية الشحنة والحاوية{' '}
                    <span className="text-accent">حتى مستودعك</span>
                  </>
                ) : (
                  <>
                    Import & Container{' '}
                    <span className="text-accent">Readiness Planner</span>
                  </>
                )}
              </h1>

              <p className="text-base text-ink leading-[1.75]">
                {isRtl
                  ? 'حدّد مواصفات مشروعك في 4 اختيارات سريعة لتحصل فوراً على نمط الشحن الأنسب، قائمة الشهادات الإلزامية لبلدك، الجدول الزمني الواقعي من جوانزو حتى الوصول، وأهم تنبيه جمركي قبل الشحن.'
                  : 'Configure your shipment in 4 quick selections to instantly generate your recommended freight strategy, mandatory destination certificates, realistic Guangzhou-to-port timeline, and critical customs safeguard.'}
              </p>
            </div>

            <div className="xl:col-span-6">
              <div className="rounded-[28px] xl:rounded-[34px] overflow-hidden border border-hair card-shadow bg-white">
                <img loading="lazy" decoding="async"
                  src={ASSETS.readinessPlanner}
                  alt={
                    isRtl
                      ? 'مجسم ثلاثي الأبعاد لتخطيط وجاهزية حاوية 40ft وقائمة الشهادات'
                      : '3D wireframe 40ft container readiness planner with modular cargo and conformity shield'
                  }
                  className="w-full h-full object-cover aspect-[16/9]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12 space-y-10 sm:space-y-12">
        {/* 4-Step Interactive Wizard + Instant Results Panel */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 xl:gap-8 items-start">
          {/* Left/Right: 4 Interactive Steps */}
          <div className="xl:col-span-6 rounded-[28px] bg-white border border-hair card-shadow p-5 sm:p-7 space-y-6">
            {/* Step 1 */}
            <div className="space-y-3">
              <p className="text-xs sm:text-sm font-semibold text-navy">
                <span className="font-latin text-accent me-1.5">01.</span>
                {isRtl ? 'نوع المشروع أو البضاعة' : 'Project or Goods Type'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {STEP1_PROJECTS.map((item) => {
                  const active = item.id === project;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setProject(item.id)}
                      className={`px-4 py-3 rounded-2xl text-xs sm:text-sm font-semibold text-start transition-colors cursor-pointer border ${
                        active
                          ? 'bg-navy text-white border-navy shadow-sm'
                          : 'bg-fog text-ink border-hair hover:border-navy'
                      }`}
                    >
                      {item[lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2 */}
            <div className="space-y-3 pt-4 border-t border-hair">
              <p className="text-xs sm:text-sm font-semibold text-navy">
                <span className="font-latin text-accent me-1.5">02.</span>
                {isRtl ? 'الحجم التقديري للشحنة' : 'Estimated Shipment Volume'}
              </p>
              <div className="flex flex-wrap gap-2">
                {STEP2_VOLUMES.map((item) => {
                  const active = item.id === volume;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setVolume(item.id)}
                      className={`px-3.5 sm:px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer border ${
                        active
                          ? 'bg-navy text-white border-navy shadow-sm'
                          : 'bg-fog text-ink border-hair hover:border-navy'
                      }`}
                    >
                      {item[lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3 */}
            <div className="space-y-3 pt-4 border-t border-hair">
              <p className="text-xs sm:text-sm font-semibold text-navy">
                <span className="font-latin text-accent me-1.5">03.</span>
                {isRtl ? 'بلد الوصول' : 'Destination Country'}
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {STEP3_COUNTRIES.map((item) => {
                  const active = item.id === country;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setCountry(item.id)}
                      className={`px-4 py-3 rounded-2xl text-xs sm:text-sm font-semibold text-center transition-colors cursor-pointer border ${
                        active
                          ? 'bg-navy text-white border-navy shadow-sm'
                          : 'bg-fog text-ink border-hair hover:border-navy'
                      }`}
                    >
                      {item[lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4 */}
            <div className="space-y-3 pt-4 border-t border-hair">
              <p className="text-xs sm:text-sm font-semibold text-navy">
                <span className="font-latin text-accent me-1.5">04.</span>
                {isRtl ? 'الإطار الزمني المستهدف للوصول' : 'Target Readiness Window'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {STEP4_WINDOWS.map((item) => {
                  const active = item.id === windowOpt;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setWindowOpt(item.id)}
                      className={`px-3.5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-center transition-colors cursor-pointer border ${
                        active
                          ? 'bg-navy text-white border-navy shadow-sm'
                          : 'bg-fog text-ink border-hair hover:border-navy'
                      }`}
                    >
                      {item[lang]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Instant Dynamic Results Panel (Zero Published Fees) */}
          <div className="xl:col-span-6 rounded-[28px] bg-navy text-white card-shadow p-5 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/12">
              <div>
                <p className="text-xs font-semibold text-mint">
                  {isRtl ? 'خطة الجاهزية الفورية لشحنتك' : 'Instant Shipment Readiness Plan'}
                </p>
                <h2 className="text-lg sm:text-xl font-bold mt-0.5">
                  {projectObj[lang]} · {countryObj[lang]}
                </h2>
              </div>
              <a
                href={lang === 'en' ? `/en/markets/${countryObj.slug}` : `/markets/${countryObj.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/markets/${countryObj.slug}`);
                }}
                className="text-xs font-semibold text-white underline underline-offset-4 hover:decoration-2"
              >
                {isRtl ? `دليل موانئ ${countryObj.ar}` : `${countryObj.en} Ports Guide`}
              </a>
            </div>

            {/* Recommended Strategy */}
            <div className="rounded-2xl bg-white/[0.07] border border-white/12 p-4 sm:p-5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-mint">
                <Ship className="w-4 h-4 shrink-0" />
                <span>{isRtl ? 'استراتيجية الشحن والتجميع الموصى بها' : 'Recommended Shipping & Consolidation Strategy'}</span>
              </div>
              <p className="text-base sm:text-sm text-white leading-relaxed">{plan.shippingStrategy[lang]}</p>
            </div>

            {/* Mandatory Certificates Checklist */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-mint">
                <FileBadge className="w-4 h-4 shrink-0" />
                <span>{isRtl ? 'قائمة الشهادات الإلزامية قبل الشحن' : 'Mandatory Pre-Sailing Certificates Checklist'}</span>
              </div>
              <ul className="space-y-2.5">
                {plan.certs.map((c, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/80">
                    <CheckCircle2 className="w-4 h-4 text-mint shrink-0 mt-0.5" />
                    <span>{c[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Phase-by-Phase Realistic Timeline */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-mint">
                <Clock className="w-4 h-4 shrink-0" />
                <span>{isRtl ? 'الجدول الزمني التقديري لكل مرحلة' : 'Realistic Phase-by-Phase Timeline'}</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {plan.timeline.map((step, i) => (
                  <div
                    key={i}
                    className="rounded-xl bg-midnight/70 border border-white/10 p-3 space-y-1"
                  >
                    <p className="text-xs font-semibold text-white/70">{step.stage[lang]}</p>
                    <p className="text-base sm:text-sm font-semibold text-mint">{step.days[lang]}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Critical Customs / Schedule Warning */}
            <div className="rounded-2xl bg-risk-soft/12 border border-risk-soft/30 p-4 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-risk-soft shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-risk-soft leading-relaxed">
                {plan.warning[lang]}
              </p>
            </div>

            {/* 1-Click WhatsApp CTA */}
            <div className="space-y-3 pt-1">
              <a
                href={waHref}
                data-track="calculator_complete"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-action hover:bg-action-hover text-on-action text-base font-semibold transition-colors shadow-lg text-center"
              >
                <MessageCircle className="w-5 h-5 shrink-0" />
                <span>
                  {isRtl
                    ? 'أرسل خطة شحنتك لفريق جوانزو عبر واتساب'
                    : 'Send Your Shipment Plan to Guangzhou via WhatsApp'}
                </span>
                <ForwardIcon className="w-4 h-4 shrink-0" />
              </a>
              <p className="flex items-center justify-center gap-1.5 text-xs text-white/70">
                <Lock className="w-3.5 h-3.5 text-mint shrink-0" />
                <span>
                  {isRtl
                    ? 'للصفقات والمشاريع الجادة · جميع بياناتك محمية بميثاق السرية NDA'
                    : 'For serious deals & projects · Protected by default NDA'}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
