import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  EyeOff,
  FileCheck2,
  Landmark,
  Layers,
  Lock,
  MessageCircle,
  Package,
  ShieldCheck,
  Sparkles,
  Video,
} from 'lucide-react';
import { ASSETS, buildWhatsAppUrl } from '../data/assets.ts';
import type { Lang } from '../data/content.ts';
import { Breadcrumbs } from './Breadcrumbs.tsx';

interface TrustPageProps {
  lang: Lang;
  onNavigate: (basePath: string, hash?: string) => void;
  onOpenModal: (preset?: { projectId?: string; notes?: string; source?: string }) => void;
}

/* ============================================================================
   1. HOW WE WORK PAGE (/how-we-work & /en/how-we-work)
   ============================================================================ */
export const HowWeWorkPage: React.FC<TrustPageProps> = ({ lang, onNavigate, onOpenModal }) => {
  const isRtl = lang === 'ar';
  const ForwardIcon = isRtl ? ArrowLeft : ArrowRight;
  const [openFaq, setOpenFaq] = useState<number>(0);

  const steps = [
    {
      num: '01',
      title: { ar: 'التواصل وتحديد المواصفات', en: 'Initial Brief & Specifications' },
      desc: {
        ar: 'تشاركنا تفاصيل البضاعة أو مخطط المشروع وبلد الوصول عبر واتساب، لنحدد فوراً المتطلبات الجمركية والشهادات اللازمة قبل أي تواصل مع المصانع.',
        en: 'Share your product specs or architectural drawings and destination country via WhatsApp so we map customs and certificate requirements upfront.',
      },
      deliverable: {
        ar: 'خطة أولية + قائمة الشهادات المطلوبة لبلدك',
        en: 'Initial sourcing plan + mandatory destination certificate checklist',
      },
    },
    {
      num: '02',
      title: { ar: 'البحث والتحقق الميداني من المصانع', en: 'Factory Sourcing & License Audit' },
      desc: {
        ar: 'نفرز المصانع الحقيقية عن الوسطاء عبر فحص السجل التجاري الصيني (USCC) وزيارة خطوط الإنتاج، ثم نجمع العروض والعيّنات المرجعية للمقارنة.',
        en: 'We separate real factories from middlemen via Chinese USCC license checks and site visits, then compare verified quotes and golden samples.',
      },
      deliverable: {
        ar: 'جدول مقارنة مصانع موثّقة + عيّنة مرجعية مختومة',
        en: 'Verified factory comparison table + sealed golden sample',
      },
    },
    {
      num: '03',
      title: { ar: 'التعاقد الرسمي والدفعة المحمية', en: 'Official Contracting & Protected Deposit' },
      desc: {
        ar: 'نوقّع عقوداً ثنائية اللغة تلزم المصنع بالمواصفة والجدول الزمني والتغليف، وتتم المدفوعات حصراً عبر حساب الشركة البنكي الرسمي.',
        en: 'We execute bilingual factory contracts locking specs, lead time, and packaging—with commercial settlements strictly via our official corporate bank account.',
      },
      deliverable: {
        ar: 'عقد مصنعي رسمي + إيصال تحويل بنكي موثّق',
        en: 'Signed bilingual factory contract + official corporate bank receipt',
      },
    },
    {
      num: '04',
      title: { ar: 'متابعة الإنتاج على أرض المصنع', en: 'On-Site Production Follow-Up' },
      desc: {
        ar: 'نتابع مراحل التصنيع في فوشان وجوانزو والمدن الصناعية لضمان الالتزام بالخامات ودرجات اللون والموعد المحدد دون مفاجآت.',
        en: 'Our Guangzhou team tracks manufacturing milestones across Foshan and industrial hubs to catch material or shade deviations early.',
      },
      deliverable: {
        ar: 'تحديثات مصوّرة من خط الإنتاج أولاً بأول',
        en: 'Live photo & video progress updates from the factory floor',
      },
    },
    {
      num: '05',
      title: { ar: 'الفحص الميداني وشهادات المطابقة', en: 'Pre-Shipment Field QC & Certificates' },
      desc: {
        ar: 'نفحص البضاعة قطعةً بقطعة قبل دفع الرصيد النهائي، ونُصدر شهادات سابر (PCoC & SCoC) أو ECAS أو COC وشهادة المنشأ قبل إبحار الحاوية.',
        en: 'We perform piece-by-piece QC before final balance release and issue SABER (PCoC/SCoC), ECAS, COC, and Certificate of Origin pre-sailing.',
      },
      deliverable: {
        ar: 'تقرير فحص #QC (+50 صورة) + الشهادات الجمركية',
        en: '#QC inspection dossier (50+ photos) + issued conformity certificates',
      },
    },
    {
      num: '06',
      title: { ar: 'تجميع المستودع والشحن حتى مستودعك', en: 'Guangzhou Consolidation & Delivery' },
      desc: {
        ar: 'نستقبل البضائع من عدة مصانع في مستودعنا المركزي بجوانزو، نعيد تدعيم التغليف، نُشرف على تحميل الحاوية وختمها، ونتابع حتى وصولها إلى ميناء بلدك.',
        en: 'We consolidate multi-factory orders at our Guangzhou hub, reinforce export packing, supervise container sealing, and track transit through arrival.',
      },
      deliverable: {
        ar: 'صور تحميل وختم الحاوية + بوليصة الشحن الكاملة',
        en: 'Container loading & seal photos + full shipping documentation',
      },
    },
  ];

  const matrixRows = [
    {
      youDo: {
        ar: 'تحديد المواصفات أو إرسال المخطط (PDF / AutoCAD) والكمية التقريبية',
        en: 'Share product specs or drawings (PDF / AutoCAD) and approximate scale',
      },
      weDo: {
        ar: 'البحث الميداني، التحقق من التراخيص الصينية، والمفاوضة المباشرة بالصينية',
        en: 'On-site factory sourcing, Chinese license auditing, and native negotiation',
      },
    },
    {
      youDo: {
        ar: 'اعتماد العيّنة المرجعية والموافقة على جدول المقارنة النهائي',
        en: 'Approve the golden sample and verified factory comparison matrix',
      },
      weDo: {
        ar: 'صياغة العقود ثنائية اللغة، حماية القوالب (NDA/NNN)، ومتابعة التصنيع',
        en: 'Draft bilingual contracts, protect OEM molds (NDA/NNN), and track production',
      },
    },
    {
      youDo: {
        ar: 'مراجعة تقرير الفحص المصوّر (#QC) والموافقة على إطلاق الرصيد النهائي',
        en: 'Review the visual #QC inspection dossier before approving final balance',
      },
      weDo: {
        ar: 'الفحص الميداني قطعةً بقطعة وإصدار سابر/ECAS/COC قبل التحميل',
        en: 'Piece-by-piece field QC and pre-sailing SABER/ECAS/COC certification',
      },
    },
    {
      youDo: {
        ar: 'استلام البضاعة في ميناء بلدك أو مستودعك بوثائق جمركية مطابقة',
        en: 'Receive compliant, verified cargo at your destination port or warehouse',
      },
      weDo: {
        ar: 'التجميع في مستودع جوانزو، الإشراف على التحميل، والشحن البحري أو الجوي',
        en: 'Guangzhou hub consolidation, engineered container loading, and sea/air dispatch',
      },
    },
  ];

  const faqs = [
    {
      q: {
        ar: 'كيف تحتسبون أتعاب مكتب المشتريات دون نشر أسعار ثابتة؟',
        en: 'How do you structure your purchasing office fees without publishing fixed rates?',
      },
      a: {
        ar: 'تتحدد آلية العمل بوضوح تام قبل البدء بناءً على نطاق الخدمات المطلوبة (حل متكامل من الألف إلى الياء، فحص ميداني فقط، أو توريد مشروع متعدد المصانع) وحجم الصفقة. نتفق معك كتابياً على هيكل واضح وشفاف دون أي عمولات خفية من المصانع.',
        en: 'Our engagement structure is agreed in writing before kickoff based on exact service scope (turnkey A-to-Z, standalone QC, or multi-factory project consolidation) and shipment scale—completely transparent with zero hidden factory kickbacks.',
      },
    },
    {
      q: {
        ar: 'هل يمكنني الاستعانة بكم للفحص الميداني فقط إذا كان لدي مصنع بالفعل؟',
        en: 'Can I hire Around Global strictly for pre-shipment QC if I already have a factory?',
      },
      a: {
        ar: 'نعم، ننفّذ زيارات التحقق من المصنع والفحص الميداني قبل الشحن وتجميع الحاويات كخدمات مستقلة، مع احتفاظك التام بسرية موردك تحت ميثاق NDA.',
        en: 'Yes. We provide standalone factory audits, piece-by-piece pre-shipment QC, and Guangzhou warehouse consolidation while keeping your existing supplier strictly confidential under NDA.',
      },
    },
    {
      q: {
        ar: 'كيف أضمن سلامة التحويلات المالية عند العمل عن بُعد؟',
        en: 'How are commercial payments safeguarded when managing deals remotely?',
      },
      a: {
        ar: 'نستقبل المدفوعات حصراً عبر حساب الشركة البنكي الرسمي لشركة حول العالم للاستيراد والتصدير وبموجب فواتير رسمية، ولا نطلق الرصيد النهائي للمصنع قبل اعتمادك لتقرير الفحص الميداني المصوّر.',
        en: 'All payments go exclusively to Around Global’s official corporate bank account against formal invoices, and final factory balances are never released until you approve the visual QC report.',
      },
    },
  ];

  return (
    <main className="pb-20 bg-white overflow-x-clip">
      <div className="bg-midnight pt-24 sm:pt-28 xl:pt-32 pb-12 sm:pb-16 xl:pb-20">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero */}
          <section className="grid grid-cols-1 xl:grid-cols-12 gap-8 xl:gap-12 items-center">
            <div className="xl:col-span-6 space-y-5">
              <Breadcrumbs
                lang={lang}
                items={[{ label: isRtl ? 'كيف نعمل' : 'How We Work' }]}
                onNavigate={onNavigate}
                tone="dark"
              />
              <div className="ch-pill-dark">
                <span>
                  {isRtl
                    ? 'منهجية العمل · 6 محطات محمية من جوانزو'
                    : 'Execution Methodology · 6 Protected Guangzhou Stages'}
                </span>
              </div>
              <h1 className="text-[30px] sm:text-4xl xl:text-[46px] font-bold text-white leading-[1.15] text-balance">
                {isRtl ? (
                  <>
                    كيف تحمي حول العالم صفقتك{' '}
                    <span className="text-mint">من الفكرة حتى المستودع</span>
                  </>
                ) : (
                  <>
                    How Around Global Protects Your Deal{' '}
                    <span className="text-mint">from Brief to Warehouse</span>
                  </>
                )}
              </h1>
              <p className="text-base text-white/80 leading-[1.8]">
                {isRtl
                  ? 'نعمل كمكتب مشترياتك الخاص على أرض الصين — خطوات موثّقة بمخرجات واضحة في كل محطة، مع حجز الرصيد النهائي حتى مطابقة البضاعة للعيّنة وإصدار الشهادات الجمركية قبل إبحار الحاوية.'
                  : 'We operate as your private purchasing office on the ground in China—every stage delivers verifiable evidence, holding final factory balances until field QC passes and certificates are issued.'}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenModal({ source: 'how_we_work_hero' })}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-action hover:bg-action-hover text-on-action text-sm font-semibold transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>{isRtl ? 'ابدأ خطوتك الأولى عبر واتساب' : 'Start Step 01 on WhatsApp'}</span>
                  <ForwardIcon className="w-4 h-4 shrink-0" />
                </button>
                <a
                  href={lang === 'en' ? '/en/tools/import-readiness-calculator' : '/tools/import-readiness-calculator'}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/tools/import-readiness-calculator');
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full border border-white/25 text-white hover:bg-white/10 text-sm font-semibold transition-colors"
                >
                  <span>{isRtl ? 'جرّب حاسبة جاهزية الشحنة' : 'Try Readiness Calculator'}</span>
                </a>
              </div>
            </div>

            <div className="xl:col-span-6">
              <div className="rounded-[28px] xl:rounded-[34px] overflow-hidden border border-white/10 card-shadow bg-white/5">
                <img loading="lazy" decoding="async"
                  src={ASSETS.journeyPath}
                  alt={isRtl ? 'مسار العمل الميداني في جوانزو' : 'Guangzhou protected import workflow'}
                  className="w-full h-full object-cover aspect-[16/10]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </section>
        </div>
      </div>

      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 space-y-16 sm:space-y-20">
        {/* 6-Step Detailed Journey */}
        <section className="space-y-8">
          <div className="space-y-2 max-w-[740px]">
            <p className="text-xs font-semibold text-accent">
              {isRtl ? 'المسار التفصيلي الكامل' : 'DETAILED 6-STAGE EXECUTION'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy">
              {isRtl ? 'ست محطات واضحة — لكل محطة مستند تستلمه' : 'Six Clear Stages — Every Stage Produces Proof'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {steps.map((st) => (
              <div
                key={st.num}
                className="rounded-[26px] border border-hair bg-white p-6 flex flex-col justify-between gap-4 hover:border-navy/40 hover:shadow-lg transition-[border-color,box-shadow]"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-accent-tint text-accent font-latin text-sm font-semibold">
                      {st.num}
                    </span>
                    <FileCheck2 className="w-4 h-4 text-accent" />
                  </div>
                  <h3 className="text-lg font-semibold text-navy">{st.title[lang]}</h3>
                  <p className="text-base sm:text-sm text-ink leading-relaxed">{st.desc[lang]}</p>
                </div>
                <div className="rounded-xl bg-fog border border-hair px-3.5 py-2.5 text-xs font-semibold text-navy">
                  <span className="text-accent me-1">{isRtl ? 'تستلم:' : 'Deliverable:'}</span>
                  <span>{st.deliverable[lang]}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* What You Do vs. What Around Global Does Matrix */}
        <section className="rounded-[28px] xl:rounded-[34px] bg-fog border border-hair p-6 sm:p-8 xl:p-10 space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-navy">
              {isRtl
                ? 'مصفوفة المسؤوليات: ماذا تفعل أنت مقابل ماذا يتولى مكتبنا في جوانزو؟'
                : 'Responsibility Matrix: What You Do vs. What Around Global Handles'}
            </h2>
            <p className="text-base text-ink">
              {isRtl
                ? 'تركّز أنت على قرارات الشراء والمبيعات، ونتولى نحن التنفيذ الميداني الكامل داخل الصين.'
                : 'You stay focused on commercial decisions and growth while our Guangzhou team manages every on-the-ground step.'}
            </p>
          </div>

          <div className="space-y-3">
            {matrixRows.map((row, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 lg:grid-cols-2 gap-2 rounded-2xl bg-white border border-hair p-2 sm:p-2.5"
              >
                <div className="space-y-1 p-3 sm:p-3.5">
                  <span className="inline-block text-xs font-semibold text-meta">
                    {isRtl ? `الخطوة 0${idx + 1} · دورك أنت` : `Step 0${idx + 1} · Your Role`}
                  </span>
                  <p className="text-base sm:text-sm font-semibold text-navy leading-relaxed">
                    {row.youDo[lang]}
                  </p>
                </div>
                <div className="space-y-1 rounded-xl bg-verified-tint p-3 sm:p-3.5">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-verified-deep">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{isRtl ? 'يتولاه فريق حول العالم في الصين' : 'Handled by Around Global in China'}</span>
                  </span>
                  <p className="text-base sm:text-sm font-semibold text-ink leading-relaxed">
                    {row.weDo[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How We Calculate Our Fees (Transparent in Words — Zero Published Numbers) */}
        <section className="rounded-[28px] bg-navy text-white p-6 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-3">
            <div className="ch-pill-dark">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{isRtl ? 'شفافية كاملة · للصفقات والمشاريع الجادة' : 'Full Transparency · Serious Deals & Projects'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold leading-snug">
              {isRtl
                ? 'كيف نحتسب أتعاب المكتب بشفافية تامة؟'
                : 'How We Structure Our Office Fees Transparently'}
            </h2>
            <p className="text-base text-white/80 leading-[1.85]">
              {isRtl
                ? 'لأن كل صفقة ومشروع له طبيعته (بضاعة جملة، تجهيز فيلا متعددة المصانع، تصنيع OEM، أو مناقصة حكومية)، لا ننشر قوائم أسعار عامة أو عمولات نمطية. بعد مراجعة طلبك، نقدم لك اتفاقية خدمة واضحة ومكتوبة تحدد الأتعاب بناءً على نطاق العمل المطلوب وحجم الإرسالية — مع التزام صارم بعدم أخذ أي عمولات خفية من المصانع، وحصر كافة المدفوعات في حساب الشركة البنكي الرسمي فقط.'
                : 'Because every serious deal differs in complexity—wholesale replenishment, multi-factory villa containers, OEM production, or B2G tenders—we do not publish generic fee tables or minimums. Once we review your scope, you receive a clear written agreement aligned to deliverables and scale, with zero hidden factory commissions and all settlements strictly through our official corporate bank account.'}
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => onOpenModal({ source: 'how_we_work_fees_cta' })}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-action hover:bg-action-hover text-on-action text-sm font-semibold transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>{isRtl ? 'ناقش نطاق صفقتك الآن' : 'Discuss Your Deal Scope'}</span>
            </button>
            <a
              href={lang === 'en' ? '/en/confidentiality' : '/confidentiality'}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/confidentiality');
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-white/25 text-white hover:bg-white/10 text-xs font-semibold transition-colors"
            >
              <Lock className="w-3.5 h-3.5 text-mint shrink-0" />
              <span>{isRtl ? 'اطّلع على ميثاق السرية والأمان المالي' : 'Read Confidentiality & Financial Safety'}</span>
            </a>
          </div>
        </section>

        {/* Dedicated FAQ Accordion */}
        <section className="space-y-6 max-w-[880px]">
          <h2 className="text-2xl sm:text-3xl font-bold text-navy">
            {isRtl ? 'أسئلة متكررة حول آلية العمل' : 'Frequently Asked Questions on Our Process'}
          </h2>
          <div className="space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-hair bg-white overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-start font-semibold text-base text-navy cursor-pointer"
                  >
                    <span>{item.q[lang]}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-accent shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-ink leading-relaxed border-t border-hair/70 pt-3">
                      {item.a[lang]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
};

/* ============================================================================
   2. WHO WE SERVE PAGE (/who-we-serve & /en/who-we-serve)
   ============================================================================ */
export const WhoWeServePage: React.FC<TrustPageProps> = ({ lang, onNavigate, onOpenModal }) => {
  const isRtl = lang === 'ar';
  const ForwardIcon = isRtl ? ArrowLeft : ArrowRight;

  const personas = [
    {
      code: 'TRACK 01',
      projectId: 'wholesale',
      icon: Package,
      title: { ar: 'تجّار الجملة والموزّعون', en: 'Wholesale Traders & Distributors' },
      subtitle: {
        ar: 'للمستوردين الباحثين عن هوامش ربح أعلى، مصانع أصلية، وتجميع شحنات متكررة بثبات في الجودة.',
        en: 'For commercial importers seeking direct factory margins, consistent batch quality, and repeatable multi-supplier consolidation.',
      },
      highlights: {
        ar: [
          'فرز المصانع الأصلية عن الوسطاء وتأمين أسعار المصنع المباشرة',
          'فحص الجودة قطعةً بقطعة قبل إطلاق الرصيد النهائي',
          'تجميع طلبات عدة مصانع في مستودع جوانزو داخل حاوية واحدة',
        ],
        en: [
          'Direct USCC-audited factories instead of layered trading middlemen',
          'Piece-by-piece pre-shipment QC before releasing final factory balance',
          'Multi-factory consolidation in Guangzhou into a single optimized container',
        ],
      },
      links: [
        { path: '/services/one-stop-solution', ar: 'الحل المتكامل', en: 'One-Stop Solution' },
        { path: '/services/sourcing-verification', ar: 'التحقق من المصانع', en: 'Factory Verification' },
      ],
      cta: { ar: 'ابدأ صفقة تجارة جملة', en: 'Start a Wholesale Deal' },
    },
    {
      code: 'TRACK 02',
      projectId: 'home-building',
      icon: Building2,
      title: { ar: 'المقاولون وأصحاب الفلل والمصمّمون', en: 'Contractors, Designers & Villa Owners' },
      subtitle: {
        ar: 'توريد كافة مواد التشطيب والتأثيث من فوشان وجوانزو في حاوية واحدة مفحوصة حسب مخططك الهندسي.',
        en: 'Sourcing complete villa finishing and furniture from Foshan & Guangzhou in one inspected container tailored to your AutoCAD/PDF plans.',
      },
      highlights: {
        ar: [
          'بورسلان، رخام، أبواب، نوافذ ألمنيوم، مطابخ، أطقم صحية، إنارة وأثاث',
          'تطابق الدرجة اللونية (Shade & Caliber) وهندسة تحميل مانعة للكسر',
          'متاح عبر زيارتك الشخصية معنا أو التوريد الكامل عن بُعد من مخططك',
        ],
        en: [
          'Porcelain, marble, doors, aluminum windows, kitchens, sanitaryware, lighting & furniture',
          'Batch shade/caliber matching plus anti-breakage engineered container loading',
          'Available via accompanied Foshan visit or 100% remote sourcing from plans',
        ],
      },
      links: [
        { path: '/services/build-your-home-from-china', ar: 'كل مواد بيتك في حاوية واحدة', en: 'Build Your Home in One Container' },
        { path: '/services/shipping-logistics', ar: 'الشحن والتجميع', en: 'Shipping & Consolidation' },
      ],
      cta: { ar: 'أرسل مخطط مشروعك أو فيلتك', en: 'Send Your Project or Villa Plan' },
    },
    {
      code: 'TRACK 03',
      projectId: 'oem',
      icon: Sparkles,
      title: { ar: 'أصحاب العلامات التجارية الخاصة (OEM)', en: 'Private-Label (OEM) Brand Builders' },
      subtitle: {
        ar: 'حماية علامتك التجارية داخل الصين أولاً، وتصنيع منتجك بعبواتك الخاصة دون تسريب قوالبك أو تصاميمك.',
        en: 'First-to-file trademark registration in China paired with NNN mold contracts and custom retail packaging oversight.',
      },
      highlights: {
        ar: [
          'فحص وتسجيل علامتك التجارية في الصين قبل مشاركة التصميم مع المصانع',
          'عقود NNN/NDA ثنائية اللغة تمنع المصنع من نسخ منتجك أو بيعه لغيرك',
          'إشراف ميداني على التغليف الخاص، الباركود، ومتطلبات المطابقة الجمركية',
        ],
        en: [
          'China First-to-File trademark clearance before sharing artwork with factories',
          'Enforceable bilingual NNN/NDA contracts protecting molds and pricing',
          'On-site oversight of custom packaging, barcodes, and conformity markings',
        ],
      },
      links: [
        { path: '/services/brand-registration-china', ar: 'تسجيل البراند والتصنيع OEM', en: 'China Brand & OEM' },
        { path: '/services/quality-inspection', ar: 'الفحص ومراقبة الجودة', en: 'Quality Inspection' },
      ],
      cta: { ar: 'صنّع بعلامتك التجارية بأمان', en: 'Launch Protected OEM Production' },
    },
    {
      code: 'TRACK 04',
      projectId: 'government',
      icon: Landmark,
      title: { ar: 'الجهات الحكومية ومقاولو المناقصات', en: 'Government Entities & Tender Contractors' },
      subtitle: {
        ar: 'توريد مؤسسي منضبط يلتزم بكراسة الشروط وجداول الكميات (BOQ) والشهادات المعتمدة والجدول الزمني.',
        en: 'Disciplined institutional B2G procurement engineered for strict RFP/BOQ specifications, lab certificates, and binding timelines.',
      },
      highlights: {
        ar: [
          'مطابقة دقيقة لكراسة الشروط الفنية وعروض أسعار رسمية منظّمة',
          'إصدار كامل شهادات المطابقة (SABER / SASO / ECAS / CE / COC)',
          'فحص ميداني موثّق وتقارير جاهزة للتقديم أمام لجان الاستلام',
        ],
        en: [
          'Strict technical RFP/BOQ compliance with structured formal quotations',
          'Full conformity documentation (SABER, SASO, ECAS, CE, COC, Origin)',
          'Audit-ready pre-shipment QC dossiers built for institutional handovers',
        ],
      },
      links: [
        { path: '/services/government-tenders', ar: 'التوريد الحكومي والمناقصات', en: 'Government Tenders' },
        { path: '/services/certificates-customs-payments', ar: 'الشهادات والجمارك', en: 'Certificates & Customs' },
      ],
      cta: { ar: 'أرسل كراسة الشروط للدراسة', en: 'Submit Tender BOQ for Review' },
    },
  ];

  return (
    <main className="pb-20 bg-white overflow-x-clip">
      <div className="bg-midnight pt-24 sm:pt-28 xl:pt-32 pb-12 sm:pb-16 xl:pb-20">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero */}
          <section className="grid grid-cols-1 xl:grid-cols-12 gap-8 xl:gap-12 items-center">
            <div className="xl:col-span-6 space-y-5">
              <Breadcrumbs
                lang={lang}
                items={[{ label: isRtl ? 'لمن نعمل' : 'Who We Serve' }]}
                onNavigate={onNavigate}
                tone="dark"
              />
              <div className="ch-pill-dark">
                <Layers className="w-3.5 h-3.5" />
                <span>
                  {isRtl
                    ? 'أربعة مسارات عمل · للصفقات والمشاريع الجادة'
                    : 'Four Dedicated Tracks · Serious Deals & Projects'}
                </span>
              </div>
              <h1 className="text-[30px] sm:text-4xl xl:text-[46px] font-bold text-white leading-[1.15] text-balance">
                {isRtl ? (
                  <>
                    مكتب مشتريات واحد في الصين،{' '}
                    <span className="text-mint">بأربعة مسارات متخصصة</span>
                  </>
                ) : (
                  <>
                    One Private China Purchasing Office,{' '}
                    <span className="text-mint">Four Specialized Tracks</span>
                  </>
                )}
              </h1>
              <p className="text-base text-white/80 leading-[1.8]">
                {isRtl
                  ? 'سواء كنت تاجر جملة، مقاولاً يجهّز مشروعاً سكنياً، صاحب علامة تجارية خاصة OEM، أو مورّد مناقصات حكومية — نُخصّص لك آلية فحص وتعاقد وشحن تناسب طبيعة مشروعك بسرية كاملة.'
                  : 'Whether you are a wholesale distributor, villa contractor, private-label OEM founder, or B2G tender supplier—our Guangzhou team aligns factory audits, QC, certificates, and shipping to your exact model.'}
              </p>
            </div>

            <div className="xl:col-span-6">
              <div className="rounded-[28px] xl:rounded-[34px] overflow-hidden border border-white/10 card-shadow bg-white/5">
                <img loading="lazy" decoding="async"
                  src={ASSETS.fourTracks}
                  alt={
                    isRtl
                      ? 'أربعة مسارات استيراد متخصصة من الصين عبر مكتب حول العالم'
                      : 'Four specialized China sourcing tracks connected through Around Global Guangzhou'
                  }
                  className="w-full h-full object-cover aspect-[3/2]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </section>
        </div>
      </div>

      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 space-y-14 sm:space-y-18">
        {/* 4 Deep Persona Cards */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {personas.map((p) => {
            const Icon = p.icon;
            return (
              <article
                key={p.code}
                className="rounded-[28px] border border-hair bg-white p-6 sm:p-8 flex flex-col justify-between gap-6 hover:border-navy/40 hover:shadow-xl transition-[border-color,box-shadow]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-tint text-accent font-latin text-xs font-semibold">
                      <Icon className="w-3.5 h-3.5" />
                      <span>{p.code}</span>
                    </span>
                    <span className="text-xs font-semibold text-meta">
                      {isRtl ? 'ميثاق سرية NDA' : 'Default NDA'}
                    </span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-bold text-navy leading-snug">
                    {p.title[lang]}
                  </h2>
                  <p className="text-base sm:text-sm text-ink leading-relaxed">{p.subtitle[lang]}</p>

                  <ul className="space-y-2.5 pt-1">
                    {p.highlights[lang].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-ink">
                        <CheckCircle2 className="w-4 h-4 text-verified shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3 pt-4 border-t border-hair">
                  <div className="flex flex-wrap gap-2">
                    {p.links.map((lnk) => (
                      <a
                        key={lnk.path}
                        href={lang === 'en' ? `/en${lnk.path}` : lnk.path}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(lnk.path);
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-fog hover:bg-hair text-navy text-xs font-semibold transition-colors border border-hair hover:border-navy"
                      >
                        <span>{lnk[lang]}</span>
                        <ForwardIcon className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenModal({ projectId: p.projectId, source: `who_we_serve_${p.projectId}` })
                    }
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-white border border-edge text-navy hover:border-navy hover:bg-fog text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>{p.cta[lang]}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </section>
      </div>
    </main>
  );
};

/* ============================================================================
   3. CONFIDENTIALITY & FINANCIAL SAFETY PAGE (/confidentiality & /en/confidentiality)
   ============================================================================ */
export const ConfidentialityPage: React.FC<TrustPageProps> = ({
  lang,
  onNavigate,
  onOpenModal,
}) => {
  const isRtl = lang === 'ar';
  const ForwardIcon = isRtl ? ArrowLeft : ArrowRight;
  const [vaultLocked, setVaultLocked] = useState(true);
  const [openFaq, setOpenFaq] = useState<number>(0);

  const redactedRows = [
    {
      label: { ar: 'اسم العميل والشركة المستوردة', en: 'Client & Importing Company Name' },
      lockedText: { ar: 'محجوب بميثاق NDA تلقائياً', en: 'REDACTED · DEFAULT NDA' },
      unlockedPreview: { ar: 'عميل جملة / مشروع خاص — مجهّل 100%', en: 'Commercial Importer — 100% Anonymized' },
    },
    {
      label: { ar: 'اسم المصنع الفعلي وعنوان خط الإنتاج', en: 'Verified Factory Name & Production Line' },
      lockedText: { ar: 'سري حصرياً للعميل', en: 'CONFIDENTIAL · CLIENT-EXCLUSIVE' },
      unlockedPreview: { ar: 'مصنع موثّق في فوشان / جوانزو', en: 'Audited Factory in Foshan / Guangzhou' },
    },
    {
      label: { ar: 'أسعار الوحدة والقوالب والتصاميم الخاصة OEM', en: 'Unit Pricing, Molds & OEM Blueprints' },
      lockedText: { ar: 'محمي بعقد NNN/NDA', en: 'PROTECTED · NNN/NDA CONTRACT' },
      unlockedPreview: { ar: 'لا يُشارك أبداً مع أي منافس', en: 'Never Shared With Any Competitor' },
    },
  ];

  const pillars = [
    {
      icon: Lock,
      title: { ar: '1. اتفاقية عدم إفشاء تلقائية (NDA)', en: '1. Default NDA Protection' },
      desc: {
        ar: 'تبدأ سرية صفقتك من أول رسالة واتساب، ونوقّع اتفاقية عدم إفشاء رسمية (NDA/NNN) عند الطلب لحماية منتجاتك ومورّديك وقوالب التصنيع الخاصة بك.',
        en: 'Confidentiality begins with your very first WhatsApp message, backed by formal bilateral NDA/NNN agreements protecting your products, suppliers, and OEM tooling.',
      },
    },
    {
      icon: EyeOff,
      title: { ar: '2. صفر نشر لأسماء العملاء أو شعاراتهم', en: '2. Zero Client or Factory Disclosure' },
      desc: {
        ar: 'لا نستخدم أسماء عملائنا أو شعاراتهم أو صور منتجاتهم الخاصة في أي حملات تسويقية أو معروضات — جميع ملفات أعمالنا مجهّلة الهوية بالكامل.',
        en: 'We never display client names, logos, or proprietary product photography in marketing materials—every published case dossier is strictly anonymized.',
      },
    },
    {
      icon: Landmark,
      title: { ar: '3. حساب الشركة البنكي الرسمي فقط', en: '3. Official Corporate Bank Account Only' },
      desc: {
        ar: 'نستقبل المدفوعات والحوالات التجارية حصراً عبر الحساب البنكي الرسمي لشركة حول العالم للاستيراد والتصدير وبموجب فواتير رسمية — ولا نقبل أو نطلب التحويل لحسابات شخصية أبداً.',
        en: 'Commercial payments are accepted exclusively via Around Global’s official corporate bank account against formal invoices—never personal or informal accounts.',
      },
    },
    {
      icon: Video,
      title: { ar: '4. تحقّق مرئي مباشر من مكتب جوانزو', en: '4. Live Video Verification from Guangzhou' },
      desc: {
        ar: 'قبل أي التزام أو تحويل، يمكنك جدولة مكالمة فيديو مباشرة معنا من داخل مكتبنا أو مستودع التجميع في جوانزو لتطمئن على وجودنا الميداني وفريقنا.',
        en: 'Before any commitment or transfer, schedule a live video walkthrough of our Guangzhou office and consolidation warehouse to verify our on-ground team.',
      },
    },
  ];

  const faqs = [
    {
      q: {
        ar: 'لماذا لا تعرضون أسماء وشعارات عملائكم مثل بقية الشركات؟',
        en: 'Why don’t you publish client names or logos like typical agencies?',
      },
      a: {
        ar: 'لأن سر نجاح التاجر في السوق العربي هو سرية مصادره ومورّديه وأسعار شرائه. حماية هويتك وهوية مصانعك هي الميزة التنافسية الأولى التي يثق بنا عملاؤنا لأجلها منذ 2022.',
        en: 'Because an importer’s competitive moat depends on keeping verified factories and sourcing strategies private. Protecting client and supplier identities is the core reason 1,000+ traders trust us.',
      },
    },
    {
      q: {
        ar: 'كيف أتحقق من أن الحساب البنكي رسمي وتابع للشركة؟',
        en: 'How can I verify that payment instructions belong to your official corporate account?',
      },
      a: {
        ar: 'تصدر بيانات التحويل حصراً على مطبوعات وفواتير الشركة الرسمية المطابقة لاسم شركة حول العالم للاستيراد والتصدير، ويمكن تأكيدها صوتياً ومرئياً مباشرة عبر مكالمة فيديو من مكتب جوانزو.',
        en: 'Bank coordinates are issued strictly on official Around Global corporate invoices matching our registered legal entity and can be confirmed live on video with our Guangzhou desk.',
      },
    },
  ];

  return (
    <main className="bg-white overflow-x-clip">
      {/* Signature Deep-Navy Confidentiality Vault Hero */}
      <section className="bg-midnight pt-24 sm:pt-28 xl:pt-32 pb-16 sm:pb-20 text-white relative overflow-hidden">
        <img loading="lazy" decoding="async"
          src={ASSETS.markMint}
          alt=""
          aria-hidden="true"
          className="hidden sm:block pointer-events-none select-none absolute -bottom-24 -end-24 w-[320px] h-[320px] object-contain opacity-[0.06]"
          referrerPolicy="no-referrer"
        />

        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
          <Breadcrumbs
            lang={lang}
            items={[{ label: isRtl ? 'السرية والأمان' : 'Confidentiality & Safety' }]}
            onNavigate={onNavigate}
            tone="dark"
          />

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 xl:gap-12 items-center">
            <div className="xl:col-span-6 space-y-5">
              <div className="ch-pill-dark">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>
                  {isRtl
                    ? 'ميثاق السرية والأمان المالي · NDA تلقائي'
                    : 'Confidentiality Vault & Financial Safety · Default NDA'}
                </span>
              </div>

              <h1 className="text-[30px] sm:text-4xl xl:text-[46px] font-bold leading-[1.15] text-balance">
                {isRtl ? (
                  <>
                    صفقتك ومورّدوك{' '}
                    <span className="text-mint">سرّ بيننا — وأموالك محمية</span>
                  </>
                ) : (
                  <>
                    Your Deal & Suppliers{' '}
                    <span className="text-mint">Stay Private — Funds Protected</span>
                  </>
                )}
              </h1>

              <p className="text-base text-white/80 leading-[1.8]">
                {isRtl
                  ? 'نعمل كمكتبك الخاص في جوانزو لا كوسيط يبيع بيانات السوق: حماية كاملة لمورّديك وقوالبك، وتحويلات محصورة في حساب الشركة البنكي الرسمي فقط، مع تحقق مرئي مباشر قبل أي التزام.'
                  : 'We operate strictly as your private Guangzhou office—locking down your supplier identities and OEM molds, accepting payments only via our official corporate bank account, and offering live office video verification.'}
              </p>

              {/* Interactive Animated Redaction Card */}
              <div className="rounded-[24px] bg-white/[0.07] backdrop-blur-md border border-white/15 p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-mint">
                    <Lock className="w-3.5 h-3.5" />
                    <span>
                      {isRtl
                        ? 'محاكاة حماية ملف صفقتك (NDA Vault)'
                        : 'Deal Dossier Redaction Protocol (NDA Vault)'}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setVaultLocked((v) => !v)}
                    className="px-3 py-1 rounded-full border border-white/25 hover:bg-white/10 text-xs font-semibold text-white transition-colors cursor-pointer"
                  >
                    {vaultLocked
                      ? isRtl
                        ? 'معاينة ما نشاركه للعلن'
                        : 'Preview Public Anonymization'
                      : isRtl
                        ? 'إعادة قفل الحجب (NDA)'
                        : 'Re-Lock NDA Redaction'}
                  </button>
                </div>

                <div className="space-y-3">
                  {redactedRows.map((row, i) => (
                    <div
                      key={i}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl bg-midnight/75 border border-white/10 px-4 py-3"
                    >
                      <span className="text-xs font-semibold text-white/80">{row.label[lang]}</span>
                      <span
                        className={`inline-flex items-center justify-center px-3 py-1 rounded-lg text-xs font-semibold transition-colors duration-300 ${
                          vaultLocked
                            ? 'bg-mint text-midnight'
                            : 'bg-white/10 text-mint'
                        }`}
                      >
                        {vaultLocked ? row.lockedText[lang] : row.unlockedPreview[lang]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="xl:col-span-6">
              <div className="rounded-[28px] xl:rounded-[34px] overflow-hidden border border-white/10 shadow-2xl bg-midnight">
                <img loading="lazy" decoding="async"
                  src={ASSETS.securityVault}
                  alt={isRtl ? 'خزينة السرية والأمان المالي في حول العالم' : 'Around Global confidentiality and financial safety vault'}
                  className="w-full h-full object-cover aspect-[16/10]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Ironclad Pillars + FAQ */}
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-16">
        <section className="space-y-8">
          <div className="space-y-2 max-w-[760px]">
            <p className="text-xs font-semibold text-accent">
              {isRtl ? 'أربع ركائز غير قابلة للتنازل' : 'FOUR IRONCLAD PILLARS'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy">
              {isRtl
                ? 'كيف نحمي سرية تجارتك وأموالك عملياً على أرض الصين؟'
                : 'How We Safeguard Your Commercial Privacy & Funds in Practice'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="rounded-[26px] border border-hair bg-fog/75 p-6 sm:p-7 space-y-3"
                >
                  <div className="w-11 h-11 rounded-2xl bg-verified-tint text-verified flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-navy">
                    {pillar.title[lang]}
                  </h3>
                  <p className="text-base sm:text-sm text-ink leading-[1.8]">{pillar.desc[lang]}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* FAQ & Privacy Link */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-2xl font-bold text-navy">
              {isRtl ? 'أسئلة شائعة حول السرية والتحويلات' : 'Confidentiality & Payment Safety FAQ'}
            </h2>
            <div className="space-y-3">
              {faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-2xl border border-hair bg-white overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-start font-semibold text-base text-navy cursor-pointer"
                    >
                      <span>{item.q[lang]}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-accent shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-sm text-ink leading-relaxed border-t border-hair/70 pt-3">
                        {item.a[lang]}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-[26px] bg-verified-tint border border-mint p-6 sm:p-7 space-y-4">
            <h3 className="text-lg font-semibold text-navy">
              {isRtl ? 'اطلب مكالمة فيديو مباشرة من مكتب جوانزو' : 'Book a Live Video Call from Guangzhou'}
            </h3>
            <p className="text-base sm:text-sm text-ink leading-relaxed">
              {isRtl
                ? 'تواصل معنا الآن لجدولة مكالمة مرئية من مكتبنا ومستودعنا أو لطلب توقيع اتفاقية سرية NDA قبل مشاركة تفاصيل صفقتك.'
                : 'Message our desk to schedule a live office walkthrough or execute a formal NDA before sharing your product drawings.'}
            </p>
            <div className="flex flex-col gap-2.5">
              <a
                href={buildWhatsAppUrl({
                  lang,
                  notes: isRtl
                    ? 'أرغب بجدولة مكالمة فيديو مباشرة من مكتب جوانزو / توقيع NDA'
                    : 'Requesting a live Guangzhou office video verification / NDA',
                  source: 'confidentiality_page',
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-action hover:bg-action-hover text-on-action text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>{isRtl ? 'تواصل عبر واتساب الآن' : 'Message on WhatsApp'}</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('/privacy-policy')}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white border border-edge text-navy hover:border-navy hover:bg-fog text-xs font-semibold transition-colors cursor-pointer"
              >
                <span>{isRtl ? 'اقرأ سياسة الخصوصية الكاملة' : 'Read Full Privacy Policy'}</span>
                <ForwardIcon className="w-3.5 h-3.5 shrink-0" />
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};
