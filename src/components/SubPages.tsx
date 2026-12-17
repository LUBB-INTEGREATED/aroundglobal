import { QuoteForm } from './LeadForms.tsx';
import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Compass,
  Eye,
  Home,
  Layers,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  QrCode,
  Send,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { ASSETS, buildWhatsAppUrl, CONTACT } from '../data/assets.ts';
import { DESTINATIONS, PROJECT_TYPES, UI_COPY, type Lang } from '../data/content.ts';
import { Breadcrumbs } from './Breadcrumbs.tsx';

interface SubPagesProps {
  basePath: string;
  lang: Lang;
  onNavigate: (path: string, hash?: string) => void;
  onOpenModal: (preset?: { projectId?: string; notes?: string; source?: string }) => void;
}

type DossierFilter = 'all' | 'villa' | 'wholesale' | 'oem' | 'technical';

interface ArchiveDossier {
  id: string;
  category: Exclude<DossierFilter, 'all'>;
  projectId: string;
  image: string;
  tag: { ar: string; en: string };
  status: { ar: string; en: string };
  title: { ar: string; en: string };
  meta: { ar: string; en: string };
  summary: { ar: string; en: string };
  metrics: Array<{ value: string; label: { ar: string; en: string } }>;
}

const ARCHIVE_DOSSIERS: ArchiveDossier[] = [
  {
    id: 'AG-114',
    category: 'villa',
    projectId: 'home-building',
    image: ASSETS.villaInterior,
    tag: { ar: 'ملف #AG-114', en: 'Dossier #AG-114' },
    status: { ar: 'تم الفحص والتسليم', en: 'Inspected & Delivered' },
    title: {
      ar: 'تأثيث وتشطيب مجمع 3 فلل سكنية — الرياض',
      en: '3-Villa Residential Compound Finishing — Riyadh',
    },
    meta: {
      ar: 'السعودية · 4 حاويات 40ft HQ · فوشان وجوانزو',
      en: 'Saudi Arabia · 4× 40ft HQ Containers · Foshan & Guangzhou',
    },
    summary: {
      ar: 'تم رصد اختلاف درجة لونية في دفعة البورسلان داخل مصنع فوشان واستبدالها بالكامل قبل التحميل، مع إصدار شهادات سابر (PCoC & SCoC) وتوحيد التغليف الخشبي.',
      en: 'Caught and replaced a mismatched porcelain shade batch in Foshan prior to loading, completed pre-sailing SABER (PCoC/SCoC) certification, and crated fragile items.',
    },
    metrics: [
      { value: '4× 40ft', label: { ar: 'حاويات HQ', en: 'Containers' } },
      { value: '44d', label: { ar: 'من الطلب للوصول', en: 'Total Lead Time' } },
      { value: 'SABER', label: { ar: 'مطابقة مكتملة', en: 'Cleared' } },
    ],
  },
  {
    id: 'AG-209',
    category: 'wholesale',
    projectId: 'wholesale',
    image: ASSETS.warehouseHub,
    tag: { ar: 'ملف #AG-209', en: 'Dossier #AG-209' },
    status: { ar: 'تم الفحص والتسليم', en: 'Inspected & Delivered' },
    title: {
      ar: 'تجميع بضائع جملة من 6 مصانع — جبل علي، دبي',
      en: '6-Factory Wholesale Consolidation — Jebel Ali, Dubai',
    },
    meta: {
      ar: 'الإمارات · حاويتان 40ft · تجميع مستودع جوانزو',
      en: 'UAE · 2× 40ft Containers · Guangzhou Hub Consolidation',
    },
    summary: {
      ar: 'استبعدنا شركتين وسيطتين بعد فحص التراخيص الصينية، وجمعنا الإنتاج الفعلي من 6 مصانع في مستودعنا المركزي بجوانزو مع فحص مصوّر وشهادة ECAS.',
      en: 'Filtered out two trading middlemen during USCC license audits, consolidated output from 6 real factories at our Guangzhou warehouse, and cleared ECAS requirements.',
    },
    metrics: [
      { value: '6', label: { ar: 'مصانع موثّقة', en: 'Audited Factories' } },
      { value: '32d', label: { ar: 'مدة التنفيذ', en: 'Turnaround' } },
      { value: 'ECAS', label: { ar: 'فسح جبل علي', en: 'Jebel Ali Ready' } },
    ],
  },
  {
    id: 'AG-305',
    category: 'oem',
    projectId: 'oem',
    image: ASSETS.brandOem,
    tag: { ar: 'ملف #AG-305', en: 'Dossier #AG-305' },
    status: { ar: 'تم التسجيل والشحن', en: 'Registered & Shipped' },
    title: {
      ar: 'إطلاق علامة تجارية خاصة (OEM) وحماية البراند — جدة',
      en: 'Private-Label OEM Launch & China Trademark — Jeddah',
    },
    meta: {
      ar: 'السعودية · حاوية 40ft HQ · تسجيل علامة + NNN',
      en: 'Saudi Arabia · 1× 40ft HQ · First-to-File TM + NNN',
    },
    summary: {
      ar: 'بدأنا بفحص وتسجيل العلامة التجارية داخل الصين وتوقيع عقد NNN لحماية القالب الخاص، ثم إشراف ميداني على التغليف والباركود وشهادة سابر قبل الإبحار لميناء جدة.',
      en: 'Completed First-to-File trademark filing in China and signed enforceable NNN mold contracts before overseeing retail packaging, barcodes, and SABER clearance to Jeddah.',
    },
    metrics: [
      { value: 'OEM', label: { ar: 'قالب وتغليف خاص', en: 'Custom Tooling' } },
      { value: '48d', label: { ar: 'إنتاج وفحص وشحن', en: 'End-to-End' } },
      { value: '100%', label: { ar: 'حماية NDA/NNN', en: 'IP Protected' } },
    ],
  },
  {
    id: 'AG-412',
    category: 'wholesale',
    projectId: 'wholesale',
    image: ASSETS.gulfPortsHub,
    tag: { ar: 'ملف #AG-412', en: 'Dossier #AG-412' },
    status: { ar: 'تم الفحص والتسليم', en: 'Inspected & Delivered' },
    title: {
      ar: 'تجميع وشحن حاوية تجارية متعددة الأصناف — عدن',
      en: 'Multi-SKU Commercial Container Consolidation — Aden',
    },
    meta: {
      ar: 'اليمن · حاوية 40ft HQ · فحص ميداني وتدعيم كراتين',
      en: 'Yemen · 1× 40ft HQ · Field QC & Reinforced Packing',
    },
    summary: {
      ar: 'فحصنا كل بند قطعةً بقطعة في مستودع جوانزو مع تقرير مصوّر يتجاوز 60 صورة قبل إطلاق الدفعة النهائية، وتدعيم التعبئة لتحمّل النقل البحري عبر خط شحن موثوق إلى عدن.',
      en: 'Inspected every SKU at our Guangzhou hub with a 60+ photo report prior to balance release, reinforced export cartons, and booked a vetted ocean carrier into Aden.',
    },
    metrics: [
      { value: '1× 40ft', label: { ar: 'تجميع كامل', en: 'Consolidated FCL' } },
      { value: '36d', label: { ar: 'حتى ميناء عدن', en: 'To Aden Port' } },
      { value: '0%', label: { ar: 'تلف عند الوصول', en: 'Transit Damage' } },
    ],
  },
  {
    id: 'AG-508',
    category: 'technical',
    projectId: 'government',
    image: ASSETS.govTenders,
    tag: { ar: 'ملف #AG-508', en: 'Dossier #AG-508' },
    status: { ar: 'مطابق ومسلّم', en: 'Compliant & Cleared' },
    title: {
      ar: 'توريد معدات تقنية وتجهيزات مشروع — الدار البيضاء',
      en: 'Technical Equipment & Project Supply — Casablanca',
    },
    meta: {
      ar: 'المغرب · حاويتان 20ft · شهادات COC & CE',
      en: 'Morocco · 2× 20ft Containers · Accredited COC & CE',
    },
    summary: {
      ar: 'تحقّقنا من صحة تقارير الاختبار الأوروبية CE، وأجرينا الفحص الميداني والاختبار التشغيلي بحضور جهة التفتيش المعتمدة لإصدار شهادة COC قبل إبحار الشحنة للدار البيضاء.',
      en: 'Verified authentic CE lab reports, conducted functional factory testing with an accredited inspection body, and issued pre-sailing COC certificates for smooth Casablanca clearance.',
    },
    metrics: [
      { value: '2× 20ft', label: { ar: 'معدات تقنية', en: 'Heavy Equipment' } },
      { value: '52d', label: { ar: 'تصنيع ومطابقة', en: 'Full Cycle' } },
      { value: 'COC/CE', label: { ar: 'اعتماد جمركي', en: 'Verified' } },
    ],
  },
];

function formatGuangzhouClock(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Shanghai',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '14:30';
  }
}

export const SubPages: React.FC<SubPagesProps> = ({
  basePath,
  lang,
  onNavigate,
  onOpenModal,
}) => {
  const isRtl = lang === 'ar';
  const ForwardIcon = isRtl ? ArrowLeft : ArrowRight;

  // Case studies filter state
  const [dossierFilter, setDossierFilter] = useState<DossierFilter>('all');

  // Contact page live Guangzhou clock + fallback inquiry form state
  const [gzTime, setGzTime] = useState<string>('14:30');
  const [formName, setFormName] = useState('');
  const [formProject, setFormProject] = useState<string>(PROJECT_TYPES[0].id);
  const [formDest, setFormDest] = useState<string>(DESTINATIONS[0].id);
  const [formNotes, setFormNotes] = useState('');
  const [formReady, setFormReady] = useState(false);

  useEffect(() => {
    setGzTime(formatGuangzhouClock());
    const id = window.setInterval(() => setGzTime(formatGuangzhouClock()), 30000);
    return () => window.clearInterval(id);
  }, []);

  /* ==========================================================================
     1. CASE STUDIES (/case-studies & /en/case-studies) — 5 Filterable Dossiers
     ========================================================================== */
  if (basePath === '/case-studies') {
    const filterTabs: Array<{ id: DossierFilter; ar: string; en: string }> = [
      { id: 'all', ar: 'جميع الملفات (5)', en: 'All Dossiers (5)' },
      { id: 'villa', ar: 'فلل ومواد بناء', en: 'Villas & Materials' },
      { id: 'wholesale', ar: 'تجارة جملة وتجميع', en: 'Wholesale & Hub' },
      { id: 'oem', ar: 'علامات خاصة OEM', en: 'OEM & Trademark' },
      { id: 'technical', ar: 'معدات ومشاريع', en: 'Technical & Projects' },
    ];

    const visibleDossiers =
      dossierFilter === 'all'
        ? ARCHIVE_DOSSIERS
        : ARCHIVE_DOSSIERS.filter((d) => d.category === dossierFilter);

    return (
      <main className="pb-20 bg-white overflow-x-clip">
        <div className="bg-midnight pt-24 sm:pt-28 lg:pt-32 pb-12 sm:pb-16 lg:pb-20">
          <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8">
            {/* Hero with newly generated 3D Case Dossiers render */}
            <section className="grid grid-cols-1 xl:grid-cols-12 gap-8 xl:gap-12 items-center">
              <div className="xl:col-span-6 space-y-4">
                <Breadcrumbs
                  lang={lang}
                  items={[{ label: isRtl ? 'من أعمالنا' : 'Case Studies' }]}
                  onNavigate={onNavigate}
                  tone="dark"
                />
                <div className="ch-pill-dark">
                  <Lock className="w-3.5 h-3.5" />
                  <span>
                    {isRtl
                      ? 'ملفات شحن مجهّلة الهوية · حماية NDA 100%'
                      : 'Anonymized Shipping Dossiers · 100% NDA Protected'}
                  </span>
                </div>
                <h1 className="text-[30px] sm:text-4xl xl:text-[44px] font-bold text-white leading-[1.15] text-balance">
                  {isRtl ? (
                    <>
                      نماذج حقيقية من أرض الميدان في{' '}
                      <span className="text-mint">جوانزو وفوشان</span>
                    </>
                  ) : (
                    <>
                      Real Ground Execution Out of{' '}
                      <span className="text-mint">Guangzhou & Foshan</span>
                    </>
                  )}
                </h1>
                <p className="text-base text-white/80 leading-[1.8]">
                  {isRtl
                    ? 'احتراماً لميثاق السرية (NDA)، لا ننشر أبداً أسماء عملائنا أو شعاراتهم أو مصانعهم، ونشارك فقط الأرقام التشغيلية ونماذج الفحص والتجميع والشهادات الموثّقة.'
                    : 'In strict compliance with our NDA vault, we never publish client names, logos, or factories—sharing only verified operational execution, QC outcomes, and container consolidation dossiers.'}
                </p>
              </div>

              <div className="xl:col-span-6">
                <div className="rounded-[28px] xl:rounded-[34px] overflow-hidden border border-white/10 card-shadow bg-white/5">
                  <img loading="lazy" decoding="async"
                    src={ASSETS.caseDossiers}
                    alt={
                      isRtl
                        ? 'أرشيف ملفات الشحن المفحوصة والمجهّلة في حول العالم'
                        : '3D archive of sealed anonymized Around Global shipping dossiers and inspected containers'
                    }
                    className="w-full h-full object-cover aspect-[3/2]"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </section>
          </div>
        </div>

        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 space-y-12">
          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2" role="tablist">
            {filterTabs.map((tab) => {
              const active = dossierFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setDossierFilter(tab.id)}
                  className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer border ${
                    active
                      ? 'bg-navy text-white border-navy shadow-sm'
                      : 'bg-white text-navy border-edge hover:border-navy'
                  }`}
                >
                  {tab[lang]}
                </button>
              );
            })}
          </div>

          {/* 5 Anonymized Deal Dossiers Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {visibleDossiers.map((d) => (
              <article
                key={d.id}
                className="rounded-[28px] border border-hair overflow-hidden bg-white flex flex-col justify-between hover:shadow-xl hover:border-navy/40 transition-[border-color,box-shadow]"
              >
                <div>
                  <div className="relative aspect-[16/10] bg-fog overflow-hidden">
                    <img loading="lazy" decoding="async"
                      src={d.image}
                      alt={d.title[lang]}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute top-3.5 start-3.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm border border-hair text-xs font-semibold text-navy">
                      {d.tag[lang]} · <span className="text-verified-deep">{d.status[lang]}</span>
                    </span>
                  </div>
                  <div className="p-6 space-y-2.5">
                    <h2 className="text-lg sm:text-xl font-bold text-navy leading-snug">
                      {d.title[lang]}
                    </h2>
                    <p className="text-xs font-semibold text-meta">{d.meta[lang]}</p>
                    <p className="text-base sm:text-sm text-ink leading-relaxed">{d.summary[lang]}</p>
                  </div>
                </div>
                <div className="px-6 pb-6 space-y-4">
                  <div className="grid grid-cols-3 gap-2 rounded-2xl bg-fog p-3 border border-hair">
                    {d.metrics.map((m, idx) => (
                      <div key={idx} className="text-center min-w-0">
                        <p className="font-latin text-xs sm:text-sm font-semibold text-navy truncate" dir="ltr">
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
                    onClick={() =>
                      onOpenModal({
                        projectId: d.projectId,
                        notes: d.title[lang],
                        source: `case_${d.id}`,
                      })
                    }
                    className="w-full py-3 rounded-full bg-white border border-edge text-navy hover:border-navy hover:bg-fog text-sm font-semibold cursor-pointer transition-colors"
                  >
                    {isRtl ? 'ناقش مشروعاً مشابهاً' : 'Discuss a Similar Project'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
    );
  }

  /* ==========================================================================
     2. PRIVACY POLICY (/privacy-policy & /en/privacy-policy)
     ========================================================================== */
  if (basePath === '/privacy-policy') {
    const policySections = [
      {
        title: {
          ar: '1. مبدأ السرية التجارية المطلق (NDA)',
          en: '1. Absolute Commercial Confidentiality (Default NDA)',
        },
        body: {
          ar: 'تلتزم شركة حول العالم للاستيراد والتصدير (جوانزو) بحماية كافة بيانات عملائها ومخططاتهم الهندسية وعيناتهم وأسماء مورّديهم ومصانعهم في الصين بسرية تامة. لا ننشر أبداً أسماء عملائنا أو شعاراتهم أو صور منتجاتهم الخاصة في أي مادة تسويقية أو لطرف ثالث.',
          en: 'Around Global Trading Co. (Guangzhou) protects every client’s identity, architectural drawings, golden samples, and Chinese factory lists under strict default confidentiality. We never publish client names, logos, or proprietary product imagery to third parties.',
        },
      },
      {
        title: {
          ar: '2. البيانات التي نجمعها والغرض منها',
          en: '2. Information We Collect & Purpose',
        },
        body: {
          ar: 'عند تواصلك معنا عبر واتساب أو البريد الإلكتروني أو استخدام حاسبة جاهزية الشحنة، نستخدم تفاصيل مشروعك (نوع البضاعة، بلد وميناء الوصول، والمواصفات الفنية) حصراً لإعداد خطة الفحص والشهادات الجمركية والتوريد من جوانزو. لا نبيع ولا نؤجّر بيانات التواصل لأي جهة إعلانية.',
          en: 'When you contact our Guangzhou desk via WhatsApp, email, or the Import Readiness Planner, we use your project specifications (goods category, destination port, compliance needs) solely to prepare sourcing, inspection, and shipping coordination. We never sell or share contact data with advertisers.',
        },
      },
      {
        title: {
          ar: '3. سياسة الأمان المالي والحوالات الرسمية',
          en: '3. Financial Safety & Official Bank Account Policy',
        },
        body: {
          ar: 'نستقبل المدفوعات والحوالات التجارية عبر الحساب البنكي الرسمي لشركة حول العالم للاستيراد والتصدير فقط، وبموجب فواتير ومستندات رسمية واضحة. لا نطلب مطلقاً تحويل أي مبالغ إلى حسابات شخصية أو أطراف غير رسمية.',
          en: 'Commercial payments are accepted exclusively through the official corporate bank account of Around Global Trading Co. under documented invoices. We never request transfers to personal or unverified third-party accounts.',
        },
      },
      {
        title: {
          ar: '4. الاحتفاظ بالملفات وحقوقك في الحذف',
          en: '4. File Retention & Your Deletion Rights',
        },
        body: {
          ar: 'يتم حفظ تقارير الفحص (#QC)، الفواتير، وشهادات المطابقة (سابر، ECAS، COC) بأمان لدعم شحناتك المتكررة والمطابقات الجمركية. يمكنك في أي وقت طلب حذف ملفاتك أو مراسلاتك بمراسلتنا على البريد الرسمي أدناه.',
          en: 'Pre-shipment QC dossiers, invoices, and conformity records (SABER, ECAS, COC) are securely archived to support repeat shipments and customs audits. You may request permanent deletion of your project files at any time via our official email below.',
        },
      },
    ];

    return (
      <main className="pt-24 sm:pt-28 lg:pt-32 pb-20 bg-white overflow-x-clip">
        <div className="max-w-[940px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-4">
            <Breadcrumbs
              lang={lang}
              items={[{ label: isRtl ? 'سياسة الخصوصية' : 'Privacy Policy' }]}
              onNavigate={onNavigate}
            />
            <div className="ch-pill">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>
                {isRtl
                  ? 'سياسة الخصوصية والسرية التجارية · آخر تحديث 2026'
                  : 'Privacy & Commercial Confidentiality Policy · Updated 2026'}
              </span>
            </div>
            <h1 className="text-[30px] sm:text-4xl lg:text-[44px] font-bold text-navy leading-[1.16]">
              {isRtl
                ? 'سياسة الخصوصية وحماية بيانات الصفقات'
                : 'Privacy Policy & Commercial Data Protection'}
            </h1>
            <p className="text-base text-ink leading-[1.8]">
              {isRtl
                ? 'في حول العالم للاستيراد والتصدير، الخصوصية ليست بنداً شكلياً بل أساس نموذج عملنا كمكتب مشترياتك الخاص في جوانزو منذ 2022.'
                : 'At Around Global Trading Co., privacy is not a formality—it is the core foundation of how we operate as your private purchasing office in Guangzhou since 2022.'}
            </p>
          </div>

          <div className="space-y-5">
            {policySections.map((sec, idx) => (
              <section
                key={idx}
                className="rounded-[24px] border border-hair bg-fog/75 p-5 sm:p-7 space-y-2.5"
              >
                <h2 className="text-lg sm:text-xl font-bold text-navy">
                  {sec.title[lang]}
                </h2>
                <p className="text-base text-ink leading-[1.85]">
                  {sec.body[lang]}
                </p>
              </section>
            ))}
          </div>

          <div className="rounded-[24px] bg-verified-tint border border-mint p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-base sm:text-sm font-semibold text-navy">
                {isRtl ? 'استفسارات الخصوصية واتفاقيات NDA:' : 'Privacy & NDA Inquiries:'}
              </p>
              <p className="font-latin text-xs sm:text-sm font-semibold text-verified-deep" dir="ltr">
                {CONTACT.email} · {CONTACT.phoneDisplay}
              </p>
            </div>
            <a
              href={lang === 'en' ? '/en/confidentiality' : '/confidentiality'}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/confidentiality');
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white border border-edge text-navy hover:border-navy hover:bg-fog text-xs sm:text-sm font-semibold transition-colors shrink-0"
            >
              <span>{isRtl ? 'استعرض ميثاق السرية والأمان' : 'View Confidentiality Vault'}</span>
              <ForwardIcon className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </div>
      </main>
    );
  }

  /* ==========================================================================
     3. ABOUT US (/about & /en/about) — Guangzhou HQ, CEO, Vision, Mission, Values
     ========================================================================== */
  if (basePath === '/about') {
    const copy = UI_COPY[lang];
    const proofStats = [
      { value: '+1,000', label: { ar: 'عميل وتاجر منذ التأسيس', en: 'Clients & Traders Served' } },
      { value: '+370', label: { ar: 'حاوية مفحوصة ومشحونة', en: 'Containers Inspected & Shipped' } },
      { value: '100%', label: { ar: 'سرية تامة للموردين (NDA)', en: 'Supplier Confidentiality' } },
      { value: '3', label: { ar: 'لغات: عربي · صيني · إنجليزي', en: 'Languages: AR · CN · EN' } },
    ];

    const values = [
      {
        title: { ar: 'مترابطون', en: 'Connected' },
        desc: {
          ar: 'جسر ميداني مباشر يربط المصانع الأصلية في جوانزو وفوشان بالتجّار والمشاريع العربية دون حلقات وساطة.',
          en: 'A direct on-ground bridge linking audited Guangzhou & Foshan factories with Arab traders and projects.',
        },
      },
      {
        title: { ar: 'مبتكرون', en: 'Innovative' },
        desc: {
          ar: 'تقارير فحص مصوّرة منظّمة، هندسة تجميع حاويات ذكية، وإدارة استباقية لشهادات سابر والجمارك قبل الإبحار.',
          en: 'Structured visual #QC dossiers, engineered container consolidation, and proactive pre-sailing customs compliance.',
        },
      },
      {
        title: { ar: 'موثوقون', en: 'Trusted' },
        desc: {
          ar: 'سرية مطلقة (NDA)، لا عمولات خفية من المصانع، وحصر كافة التحويلات في حساب الشركة البنكي الرسمي فقط.',
          en: 'Absolute NDA confidentiality, zero hidden factory commissions, and corporate-bank-only settlements.',
        },
      },
    ];

    return (
      <main className="pb-20 bg-white overflow-x-clip">
        <div className="bg-midnight pt-24 sm:pt-28 lg:pt-32 pb-12 sm:pb-16 lg:pb-20">
          <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8">
            <section className="grid grid-cols-1 xl:grid-cols-12 gap-8 xl:gap-12 items-center">
              <div className="xl:col-span-6 space-y-5">
                <Breadcrumbs
                  lang={lang}
                  items={[{ label: isRtl ? 'من نحن' : 'About Us' }]}
                  onNavigate={onNavigate}
                  tone="dark"
                />
                <div className="ch-pill-dark">
                  <span>
                    {isRtl
                      ? 'تأسست 2022 · المقر الرئيسي في جوانزو بالقرب من معرض كانتون'
                      : 'Founded 2022 · Guangzhou HQ Steps from the Canton Fair'}
                  </span>
                </div>
                <h1 className="text-[30px] sm:text-4xl xl:text-[44px] font-bold text-white leading-[1.15]">
                  {copy.brandName}
                </h1>
                <p className="text-base sm:text-lg font-semibold text-mint">
                  {isRtl
                    ? 'انتشار عالمي، وأثر محلي — مكتب مشترياتك الخاص في الصين'
                    : 'Global Reach. Local Impact. — Your Private Purchasing Office in China'}
                </p>
                <p className="text-base text-white/80 leading-[1.85]">
                  {isRtl
                    ? `تأسست حول العالم للاستيراد والتصدير عام 2022 في مدينة جوانزو (على بُعد دقائق من معرض كانتون الدولي) بإشراف المدير التنفيذي ${CONTACT.ceoAr} لتكون الذراع الميدانية الموثوقة للتجّار والمقاولين وأصحاب المشاريع الجادة في السعودية والإمارات واليمن والمغرب والجزائر. نعمل بفريق يتحدث العربية والصينية والإنجليزية لحماية صفقاتك من المصنع حتى مستودعك.`
                    : `Founded in 2022 in Guangzhou (minutes from the Canton Fair) and led by CEO ${CONTACT.ceoEn}, Around Global operates as a private on-the-ground purchasing office for serious traders, contractors, and institutional buyers across Saudi Arabia, the UAE, Yemen, Morocco, and Algeria—backed by a trilingual Arabic, Chinese, and English team.`}
                </p>

                <div className="rounded-2xl bg-white/[0.07] border border-white/10 px-5 py-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-white/70">
                      {isRtl ? 'المدير التنفيذي والمؤسس' : 'Chief Executive Officer'}
                    </p>
                    <p className="text-base font-semibold text-white">
                      {isRtl ? CONTACT.ceoAr : CONTACT.ceoEn}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-mint">
                    <MapPin className="w-4 h-4 shrink-0" />
                    <span>{isRtl ? 'جوانزو، الصين' : 'Guangzhou, China'}</span>
                  </span>
                </div>
              </div>

              <div className="xl:col-span-6">
                <div className="rounded-[28px] xl:rounded-[34px] overflow-hidden border border-white/10 card-shadow bg-white/5">
                  <img loading="lazy" decoding="async"
                    src={ASSETS.guangzhouOffice}
                    alt={
                      isRtl
                        ? 'مكتب حول العالم الخاص للمشتريات في جوانزو بالقرب من برج كانتون'
                        : 'Around Global private purchasing office in Guangzhou near Canton Tower'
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
          {/* Proof Numbers Strip */}
          <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {proofStats.map((stat, idx) => (
              <div
                key={idx}
                className="rounded-[24px] bg-fog border border-hair p-5 sm:p-6 text-center space-y-1.5"
              >
                <p className="font-latin text-3xl sm:text-4xl font-bold text-navy" dir="ltr">
                  {stat.value}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-ink">{stat.label[lang]}</p>
              </div>
            ))}
          </section>

          {/* Vision & Mission */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-[28px] border border-hair bg-white p-6 sm:p-8 space-y-3 card-shadow">
              <div className="w-11 h-11 rounded-2xl bg-accent-tint text-accent flex items-center justify-center">
                <Eye className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-navy">
                {isRtl ? 'رؤيتنا' : 'Our Vision'}
              </h2>
              <p className="text-base text-ink leading-[1.8]">
                {isRtl
                  ? 'أن نكون المرجع الأول والأكثر موثوقية للتاجر والمستثمر العربي في الصين — عبر تحويل الاستيراد من مخاطرة عن بُعد إلى عملية هندسية محمية وشفافة.'
                  : 'To be the premier private purchasing benchmark for Arab traders and investors in China—transforming cross-border sourcing from remote risk into an engineered, protected discipline.'}
              </p>
            </div>

            <div className="rounded-[28px] border border-hair bg-white p-6 sm:p-8 space-y-3 card-shadow">
              <div className="w-11 h-11 rounded-2xl bg-accent-tint text-accent flex items-center justify-center">
                <Target className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-navy">
                {isRtl ? 'رسالتنا' : 'Our Mission'}
              </h2>
              <p className="text-base text-ink leading-[1.8]">
                {isRtl
                  ? 'تمكين الشركات وأصحاب المشاريع من الوصول المباشر للمصانع الصينية الحقيقية، مع ضمان مطابقة الجودة والشهادات الجمركية وحماية سرية المورّدين والصفقات بنسبة 100%.'
                  : 'Empowering commercial buyers and project owners with direct access to audited Chinese factories while guaranteeing field-verified quality, pre-sailing customs compliance, and 100% supplier confidentiality.'}
              </p>
            </div>
          </section>

          {/* Core Values: مترابطون · مبتكرون · موثوقون */}
          <section className="rounded-[28px] xl:rounded-[34px] bg-navy text-white p-6 sm:p-9 space-y-7">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="ch-pill-dark">
                  <Award className="w-3.5 h-3.5" />
                  <span>{isRtl ? 'قيمنا الجوهرية' : 'CORE VALUES'}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold">
                  {isRtl ? 'مترابطون · مبتكرون · موثوقون' : 'Connected · Innovative · Trusted'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onOpenModal({ source: 'about_values_cta' })}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-action hover:bg-action-hover text-on-action text-sm font-semibold transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>{isRtl ? 'تواصل مع فريق جوانزو' : 'Connect with Guangzhou Team'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {values.map((v, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-white/[0.07] border border-white/12 p-5 space-y-2"
                >
                  <h3 className="text-lg font-semibold text-mint">{v.title[lang]}</h3>
                  <p className="text-base sm:text-sm text-white/80 leading-relaxed">{v.desc[lang]}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    );
  }

  /* ==========================================================================
     4. CONTACT US (/contact & /en/contact) — WhatsApp Desk, WeChat QR, Live Clock & Form
     ========================================================================== */
  if (basePath === '/contact') {
    const selectedProj = PROJECT_TYPES.find((p) => p.id === formProject) || PROJECT_TYPES[0];
    const selectedDst = DESTINATIONS.find((d) => d.id === formDest) || DESTINATIONS[0];

    const composedWaUrl = buildWhatsAppUrl({
      lang,
      projectType: selectedProj[lang],
      destination: selectedDst[lang],
      notes: [formName ? `${isRtl ? 'الاسم' : 'Name'}: ${formName}` : '', formNotes]
        .filter(Boolean)
        .join(' | '),
      source: 'contact_structured_form',
    });

    const mailSubject = encodeURIComponent(
      isRtl
        ? `طلب استيراد / فحص جديد — ${selectedProj.ar}`
        : `New China Sourcing / QC Inquiry — ${selectedProj.en}`
    );
    const mailBody = encodeURIComponent(
      [
        formName ? `${isRtl ? 'الاسم / الشركة' : 'Name / Company'}: ${formName}` : '',
        `${isRtl ? 'نوع المشروع' : 'Project Type'}: ${selectedProj[lang]}`,
        `${isRtl ? 'بلد / ميناء الوصول' : 'Destination'}: ${selectedDst[lang]}`,
        formNotes ? `${isRtl ? 'التفاصيل' : 'Details'}: ${formNotes}` : '',
      ]
        .filter(Boolean)
        .join('\n')
    );

    return (
      <main className="pt-24 sm:pt-28 lg:pt-32 pb-20 bg-white overflow-x-clip">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
          {/* Top Split: Direct Channels + 3D Guangzhou Office */}
          <section className="grid grid-cols-1 xl:grid-cols-12 gap-8 xl:gap-10 items-center">
            <div className="xl:col-span-6 space-y-5">
              <Breadcrumbs
                lang={lang}
                items={[{ label: isRtl ? 'تواصل معنا' : 'Contact Us' }]}
                onNavigate={onNavigate}
              />
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="ch-pill">
                  <span>{isRtl ? 'مكتب جوانزو المباشر' : 'Direct Guangzhou Deal Desk'}</span>
                </span>
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-fog border border-hair text-xs font-semibold text-navy font-latin tabular-nums"
                  dir="ltr"
                  suppressHydrationWarning
                >
                  <Clock className="w-3.5 h-3.5 text-accent" />
                  <span>Guangzhou UTC+8 · {gzTime}</span>
                </span>
              </div>

              <h1 className="text-[30px] sm:text-4xl xl:text-[44px] font-bold text-navy leading-[1.16] text-balance">
                {isRtl ? (
                  <>
                    تواصل مباشرة مع{' '}
                    <span className="text-accent">مكتب مشترياتك في الصين</span>
                  </>
                ) : (
                  <>
                    Connect Directly with{' '}
                    <span className="text-accent">Your Guangzhou Desk</span>
                  </>
                )}
              </h1>

              <p className="text-base text-ink leading-[1.8]">
                {isRtl
                  ? 'أسرع طريقة لبدء صفقتك هي عبر واتساب المباشر مع فريقنا العربي في جوانزو — أو عبر البريد الرسمي لإرسال كراسات الشروط والمخططات الهندسية.'
                  : 'The fastest way to kick off a sourcing or QC brief is WhatsApp with our Arabic/English desk in Guangzhou—or official email for formal BOQs and AutoCAD drawings.'}
              </p>

              {/* Direct Contact Cards (WhatsApp + Email) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <a
                  href={buildWhatsAppUrl({ lang, source: 'contact_direct_whatsapp' })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 p-4 rounded-2xl border border-transparent bg-action hover:bg-action-hover transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-navy text-white flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-on-action">
                      {isRtl ? 'واتساب · هاتف · وي شات' : 'WhatsApp · Phone · WeChat'}
                    </p>
                    <p className="font-latin text-sm font-semibold text-navy" dir="ltr">
                      {CONTACT.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${CONTACT.email}`}
                  className="flex items-center gap-3.5 p-4 rounded-2xl border border-hair bg-fog hover:border-navy transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-navy text-white flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-meta">
                      {isRtl ? 'البريد الرسمي' : 'Official Email'}
                    </p>
                    <p className="font-latin text-xs sm:text-sm font-semibold text-navy truncate" dir="ltr">
                      {CONTACT.email}
                    </p>
                  </div>
                </a>
              </div>

              {/* Official Payment Safety Seal */}
              <div className="rounded-2xl bg-navy text-white px-4 py-3.5 flex items-start gap-2.5 text-xs sm:text-sm font-semibold">
                <CheckCircle2 className="w-4 h-4 text-mint shrink-0 mt-0.5" />
                <span>
                  {isRtl
                    ? 'نستقبل المدفوعات على حساب الشركة البنكي الرسمي فقط — ولا نطلب أي تحويلات لحسابات شخصية.'
                    : 'Payments are accepted strictly via Around Global’s official corporate bank account only—never personal accounts.'}
                </span>
              </div>
            </div>

            <div className="xl:col-span-6 space-y-4">
              <div className="rounded-[28px] xl:rounded-[34px] overflow-hidden border border-hair card-shadow bg-fog">
                <img loading="lazy" decoding="async"
                  src={ASSETS.guangzhouOffice}
                  alt={isRtl ? 'مكتب حول العالم في جوانزو' : 'Around Global Guangzhou Office'}
                  className="w-full h-full object-cover aspect-[3/2]"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 px-2 text-xs font-semibold text-meta">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-accent" />
                  <span>
                    {isRtl
                      ? 'جوانزو، مقاطعة قوانغدونغ، الصين (بالقرب من معرض كانتون)'
                      : 'Guangzhou, Guangdong, China (Canton Fair District)'}
                  </span>
                </span>
                <span>{isRtl ? 'السبت – الخميس · 09:00 – 19:00 UTC+8' : 'Sat–Thu · 09:00–19:00 UTC+8'}</span>
              </div>
            </div>
          </section>

          {/* Bottom Grid: Structured Fallback Inquiry Form + WeChat QR Card */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8 items-start">
            {/* Structured Inquiry Form */}
            <div className="lg:col-span-8 rounded-[28px] bg-fog border border-hair p-6 sm:p-8 space-y-5">
              <div className="space-y-1.5">
                <h2 className="text-xl sm:text-2xl font-bold text-navy">
                  {isRtl ? 'اطلب عرض سعر' : 'Request a quote'}
                </h2>
                <p className="text-base text-ink">
                  {isRtl
                    ? 'املأ النموذج القصير، وبعد الإرسال يفتح واتساب بإجاباتك وتصلنا نسخة على البريد الرسمي.'
                    : 'Fill in the short form. WhatsApp opens with your answers and a copy reaches our official email.'}
                </p>
              </div>

              <QuoteForm lang={lang} />
            </div>

            {/* WeChat QR & Office Verification Card */}
            <div data-track-view="wechat_qr_view" className="lg:col-span-4 rounded-[28px] bg-white border border-hair card-shadow p-6 sm:p-7 space-y-5">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-accent-tint text-accent flex items-center justify-center shrink-0">
                  <QrCode className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-accent">WeChat · جوانزو</p>
                  <h3 className="text-base font-semibold text-navy">
                    {isRtl ? 'التواصل عبر وي شات (WeChat)' : 'Connect on WeChat'}
                  </h3>
                </div>
              </div>

              {/* Clean Brand-Locked Architectural QR Visual */}
              <div className="rounded-2xl bg-fog border border-hair p-5 flex flex-col items-center gap-3 text-center">
                <div className="w-36 h-36 rounded-2xl bg-white p-3 border border-hair flex items-center justify-center">
                  <svg
                    viewBox="0 0 100 100"
                    className="w-full h-full text-navy"
                    aria-label="Around Global WeChat Contact Code"
                  >
                    <rect x="4" y="4" width="28" height="28" rx="4" fill="none" stroke="currentColor" strokeWidth="6" />
                    <rect x="12" y="12" width="12" height="12" rx="2" fill="currentColor" />
                    <rect x="68" y="4" width="28" height="28" rx="4" fill="none" stroke="currentColor" strokeWidth="6" />
                    <rect x="76" y="12" width="12" height="12" rx="2" fill="currentColor" />
                    <rect x="4" y="68" width="28" height="28" rx="4" fill="none" stroke="currentColor" strokeWidth="6" />
                    <rect x="12" y="76" width="12" height="12" rx="2" fill="currentColor" />
                    <rect x="42" y="10" width="8" height="8" fill="currentColor" />
                    <rect x="54" y="10" width="6" height="14" fill="currentColor" />
                    <rect x="42" y="24" width="12" height="8" fill="currentColor" />
                    <rect x="10" y="42" width="14" height="8" fill="currentColor" />
                    <rect x="30" y="42" width="16" height="16" rx="3" fill="currentColor" />
                    <rect x="52" y="42" width="12" height="8" fill="currentColor" />
                    <rect x="70" y="42" width="20" height="8" fill="currentColor" />
                    <rect x="52" y="56" width="16" height="10" fill="currentColor" />
                    <rect x="74" y="56" width="16" height="14" fill="currentColor" />
                    <rect x="42" y="72" width="14" height="20" fill="currentColor" />
                    <rect x="62" y="76" width="12" height="16" fill="currentColor" />
                    <rect x="80" y="78" width="12" height="14" fill="currentColor" />
                  </svg>
                </div>
                <div className="space-y-0.5">
                  <p className="text-xs font-semibold text-meta">
                    {isRtl ? 'ابحث برقم المكتب الرسمي على WeChat:' : 'Add official desk number on WeChat:'}
                  </p>
                  <p className="font-latin text-sm font-semibold text-navy" dir="ltr">
                    {CONTACT.phoneDisplay}
                  </p>
                </div>
              </div>

              <div className="space-y-2 text-xs text-ink leading-relaxed">
                <p className="flex items-center gap-2 font-semibold text-navy">
                  <Lock className="w-3.5 h-3.5 text-verified shrink-0" />
                  <span>{isRtl ? 'ميثاق سرية NDA تلقائي من أول رسالة' : 'Default NDA from first contact'}</span>
                </p>
                <p>
                  {isRtl
                    ? 'يمكنك طلب مكالمة فيديو مباشرة من داخل مكتبنا في جوانزو قبل بدء أي إجراءات.'
                    : 'Request a live video call from our Guangzhou office before starting any order.'}
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>
    );
  }

  /* ==========================================================================
     5. BRANDED 404 FALLBACK PAGE (for any unrecognized URL or /404)
     ========================================================================== */
  return (
    <main className="pt-28 sm:pt-32 lg:pt-36 pb-24 bg-fog overflow-x-clip">
      <div className="max-w-[760px] mx-auto px-4 sm:px-6 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-hair text-xs font-semibold text-accent">
          <Compass className="w-4 h-4" />
          <span className="font-latin" dir="ltr">
            404 · Route Not Found
          </span>
        </div>

        <h1 className="text-[32px] sm:text-5xl font-bold text-navy leading-[1.16] text-balance">
          {isRtl
            ? 'عذراً، هذه الصفحة غير موجودة في مسار الشحن'
            : 'This Page Could Not Be Located'}
        </h1>

        <p className="text-base text-ink max-w-[560px] mx-auto leading-relaxed">
          {isRtl
            ? 'ربما تغيّر الرابط أو كُتب بشكل غير صحيح. يمكنك العودة للرئيسية، أو استعراض خدماتنا التسع في جوانزو، أو التواصل مباشرة عبر واتساب.'
            : 'The link may have moved or been mistyped. Return to our 14-chapter home page, browse all 9 Guangzhou services, or message our desk directly on WhatsApp.'}
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={lang === 'en' ? '/en' : '/'}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white border border-edge text-navy hover:border-navy hover:bg-fog text-sm font-semibold transition-colors"
          >
            <Home className="w-4 h-4 shrink-0" />
            <span>{isRtl ? 'العودة إلى الرئيسية' : 'Back to Home'}</span>
          </a>

          <a
            href={lang === 'en' ? '/en/services' : '/services'}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/services');
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white border border-edge text-navy hover:border-navy hover:bg-fog text-sm font-semibold transition-colors"
          >
            <Layers className="w-4 h-4 text-accent shrink-0" />
            <span>{isRtl ? 'تصفّح جميع الخدمات' : 'Explore All Services'}</span>
          </a>

          <a
            href={buildWhatsAppUrl({ lang, source: 'page_404' })}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-action hover:bg-action-hover text-on-action text-sm font-semibold transition-colors"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>{isRtl ? 'تواصل عبر واتساب' : 'WhatsApp Guangzhou'}</span>
          </a>
        </div>
      </div>
    </main>
  );
};
