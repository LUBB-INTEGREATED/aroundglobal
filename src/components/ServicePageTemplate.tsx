import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Building2,
  Check,
  CheckCircle2,
  FolderLock,
  Lock,
  Mail,
  MessageCircle,
  Plane,
  ShieldCheck,
} from 'lucide-react';
import { Breadcrumbs } from './Breadcrumbs.tsx';
import { buildWhatsAppUrl, CONTACT } from '../data/assets.ts';
import { TenderForm } from './LeadForms.tsx';
import { DOSSIERS, type Lang } from '../data/content.ts';
import { getPillarGuideBySlug, type PillarGuide } from '../data/guides.ts';
import {
  GOV_TENDER_COMMITMENTS,
  VILLA_CHECKLIST_CATEGORIES,
  type FullServicePage,
} from '../data/services.ts';

interface ServicePageTemplateProps {
  service: FullServicePage;
  lang: Lang;
  onNavigate: (basePath: string, hash?: string) => void;
  onOpenModal: (preset?: { projectId?: string; notes?: string; source?: string }) => void;
}

export const ServicePageTemplate: React.FC<ServicePageTemplateProps> = ({
  service,
  lang,
  onNavigate,
  onOpenModal,
}) => {
  const isRtl = lang === 'ar';
  const ForwardIcon = isRtl ? ArrowLeft : ArrowRight;
  const BackIcon = isRtl ? ArrowRight : ArrowLeft;

  // Interactive Villa Room & Materials Checklist state (for Flagship Villa page)
  const [selectedVillaCats, setSelectedVillaCats] = useState<string[]>([
    'porcelain-marble',
    'doors-windows',
    'sanitary-kitchens',
  ]);
  const [activeVillaCat, setActiveVillaCat] = useState<string>(VILLA_CHECKLIST_CATEGORIES[0].id);

  const toggleVillaCat = (id: string) => {
    setSelectedVillaCats((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const relatedGuides = service.relatedGuideSlugs
    .map((slug) => getPillarGuideBySlug(slug))
    .filter((g): g is PillarGuide => Boolean(g));

  const relatedDossier =
    DOSSIERS.find((d) => d.id === service.relatedDossierId) || DOSSIERS[0];

  const selectedVillaSummary = VILLA_CHECKLIST_CATEGORIES.filter((c) =>
    selectedVillaCats.includes(c.id)
  )
    .map((c) => c.title[lang])
    .join(' + ');

  const primaryWhatsAppHref = buildWhatsAppUrl({
    lang,
    projectType: service.title[lang],
    notes: service.isVillaFlagship && selectedVillaSummary
      ? isRtl
        ? `البنود المختارة للفيلا: ${selectedVillaSummary}`
        : `Selected Villa Categories: ${selectedVillaSummary}`
      : undefined,
    source: `service_${service.slug}`,
  });

  return (
    <main className="pb-20 bg-white overflow-x-clip">
      <div className="bg-navy pt-24 sm:pt-28 xl:pt-32 pb-12 sm:pb-16 xl:pb-20">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          {/* Breadcrumb Bar */}
          <Breadcrumbs
            lang={lang}
            items={[
              { label: isRtl ? 'الخدمات' : 'Services', path: '/services' },
              { label: service.title[lang] },
            ]}
            onNavigate={onNavigate}
            tone="dark"
          />

          {/* Hero Split */}
          <section className="grid grid-cols-1 xl:grid-cols-12 gap-8 xl:gap-12 items-center">
            <div className="xl:col-span-6 space-y-5">
              <div className="ch-pill-dark">
                <span>
                  {service.badge
                    ? service.badge[lang]
                    : isRtl
                      ? `الخدمة ${service.code} · مكتب جوانزو`
                      : `Service ${service.code} · Guangzhou Office`}
                </span>
              </div>

              <h1 className="text-[30px] sm:text-4xl xl:text-[44px] font-bold text-white leading-[1.16] text-balance">
                {service.title[lang]}
              </h1>

              <p className="text-base sm:text-lg font-semibold text-mint leading-snug">
                {service.subtitle[lang]}
              </p>

              <p className="text-base text-white/80 leading-[1.8]">
                {service.heroLead[lang]}
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-2">
                {service.isGovTender ? (
                  <a
                    href="#tender-form"
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-action hover:bg-action-hover text-on-action text-sm font-semibold transition-colors pill-shadow text-center"
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    <span>{isRtl ? 'أرسل كراسة الشروط' : 'Send tender documents'}</span>
                    <ForwardIcon className="w-4 h-4 shrink-0" />
                  </a>
                ) : (
                  <a
                    href={primaryWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-action hover:bg-action-hover text-on-action text-sm font-semibold transition-colors pill-shadow text-center"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>{service.ctaLabel[lang]}</span>
                    <ForwardIcon className="w-4 h-4 shrink-0" />
                  </a>
                )}

                {service.isGovTender ? (
                  <a
                    href={primaryWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-full border border-white/25 text-white hover:bg-white/10 text-sm font-semibold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>{isRtl ? 'أو تواصل عبر واتساب' : 'Or contact us on WhatsApp'}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onNavigate('/tools/import-readiness-calculator')}
                    className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-full border border-white/25 text-white hover:bg-white/10 text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>
                      {isRtl ? 'احسب جاهزية شحنتك' : 'Open Readiness Planner'}
                    </span>
                    <ForwardIcon className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            <div className="xl:col-span-6">
              <div className="rounded-[28px] xl:rounded-[36px] overflow-hidden border border-white/10 card-shadow bg-white/5">
                <img loading="lazy" decoding="async"
                  src={service.image}
                  alt={service.title[lang]}
                  className="w-full h-full object-cover aspect-[16/10]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </section>
        </div>
      </div>

      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 space-y-14 sm:space-y-20">
        {service.isGovTender && (
          <section id="tender-form" className="scroll-mt-28 grid grid-cols-1 xl:grid-cols-12 gap-6 xl:gap-10 rounded-[28px] bg-fog border border-hair p-5 sm:p-8 xl:p-10">
            <div className="xl:col-span-4 space-y-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-navy leading-tight text-balance">
                {isRtl ? 'أرسل كراسة الشروط للدراسة والعرض الرسمي' : 'Send your tender documents for a formal offer'}
              </h2>
              <p className="text-base text-ink leading-[1.8]">
                {isRtl
                  ? 'ارفع الكراسة والمواصفات. تصل مباشرة إلى بريدنا الرسمي ونرد في نفس اليوم.'
                  : 'Upload the documents and specifications. They go straight to our official email and we reply the same day.'}
              </p>
            </div>
            <div className="xl:col-span-8 rounded-2xl bg-white border border-hair p-5 sm:p-6">
              <TenderForm lang={lang} />
            </div>
          </section>
        )}

        {/* 3 Key Highlights */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {service.highlights.map((h, idx) => (
            <div
              key={idx}
              className="rounded-[24px] bg-fog border border-hair p-6 space-y-2.5"
            >
              <span className="font-latin text-xs font-semibold text-accent">0{idx + 1}</span>
              <h2 className="text-lg font-semibold text-navy leading-snug">
                {h.title[lang]}
              </h2>
              <p className="text-base sm:text-sm text-ink leading-relaxed">{h.desc[lang]}</p>
            </div>
          ))}
        </section>

        {/* SPECIAL MODULE A: Flagship Villa Room & Materials Checklist + In-Person vs Remote Comparison */}
        {service.isVillaFlagship && (
          <section className="space-y-10">
            {/* Interactive Villa Room & Materials Checklist */}
            <div className="rounded-[28px] xl:rounded-[36px] bg-fog border border-hair p-5 sm:p-8 xl:p-10 space-y-6">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                <div className="space-y-2 max-w-[680px]">
                  <div className="ch-pill">
                    <span>
                      {isRtl
                        ? 'قائمة مواد وغرف الفيلا التفاعلية'
                        : 'Interactive Villa Room & Materials Checklist'}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-navy">
                    {isRtl
                      ? 'حدّد بنود بيتك التي تريد توريدها في الحاوية'
                      : 'Select the Villa Categories for Your Inspected Container'}
                  </h2>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-accent">
                  {isRtl
                    ? `تم تحديد ${selectedVillaCats.length} من 5 بنود رئيسية`
                    : `${selectedVillaCats.length} of 5 major categories selected`}
                </p>
              </div>

              {/* Selectable Category Tabs + Checkboxes */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-5 space-y-2.5">
                  {VILLA_CHECKLIST_CATEGORIES.map((cat) => {
                    const checked = selectedVillaCats.includes(cat.id);
                    const viewing = activeVillaCat === cat.id;
                    return (
                      <div
                        key={cat.id}
                        className={`rounded-2xl border p-3.5 sm:p-4 flex items-center justify-between gap-3 transition-colors ${
                          viewing
                            ? 'bg-white border-navy shadow-sm'
                            : 'bg-white/75 border-hair hover:border-navy/40'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setActiveVillaCat(cat.id)}
                          className="flex-1 text-start text-sm font-semibold text-navy cursor-pointer"
                        >
                          {cat.title[lang]}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            toggleVillaCat(cat.id);
                            setActiveVillaCat(cat.id);
                          }}
                          aria-label={cat.title[lang]}
                          aria-pressed={checked}
                          className={`w-7 h-7 rounded-lg flex items-center justify-center border transition-colors shrink-0 cursor-pointer ${
                            checked
                              ? 'bg-navy border-navy text-white'
                              : 'bg-fog border-line text-transparent'
                          }`}
                        >
                          <Check className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Active Category Detailed Material Items */}
                <div className="lg:col-span-7 rounded-[24px] bg-white border border-hair p-5 sm:p-7 space-y-5">
                  {(() => {
                    const current =
                      VILLA_CHECKLIST_CATEGORIES.find((c) => c.id === activeVillaCat) ||
                      VILLA_CHECKLIST_CATEGORIES[0];
                    return (
                      <>
                        <h3 className="text-lg sm:text-xl font-bold text-navy">
                          {current.title[lang]}
                        </h3>
                        <ul className="space-y-3">
                          {current.items[lang].map((item, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2.5 text-sm sm:text-[15px] text-ink"
                            >
                              <CheckCircle2 className="w-5 h-5 text-verified shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="pt-4 border-t border-hair flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <p className="text-xs font-semibold text-meta">
                            {isRtl
                              ? 'تُضاف البنود المختارة تلقائياً إلى رسالة واتساب عند الإرسال'
                              : 'Selected categories auto-populate into your WhatsApp brief'}
                          </p>
                          <a
                            href={primaryWhatsAppHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-action hover:bg-action-hover text-on-action text-xs sm:text-sm font-semibold transition-colors shrink-0"
                          >
                            <span>{service.ctaLabel[lang]}</span>
                            <ForwardIcon className="w-4 h-4" />
                          </a>
                        </div>
                      </>
                    );
                  })()}
                </div>
              </div>
            </div>

            {/* In-Person Foshan Visit vs. Remote AutoCAD/PDF Comparison Card */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="rounded-[28px] border border-hair bg-white p-6 sm:p-8 space-y-4">
                <div className="w-11 h-11 rounded-2xl bg-accent-tint text-accent flex items-center justify-center">
                  <Plane className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-navy">
                  {isRtl
                    ? 'الخيار الأول: زيارتك الشخصية لمصانع فوشان وجوانزو'
                    : 'Option 1: In-Person Visit to Foshan & Guangzhou Factories'}
                </h3>
                <p className="text-base sm:text-sm text-ink leading-relaxed">
                  {isRtl
                    ? 'نرتّب خطاب الدعوة والاستقبال والمواصلات، ونرافقك بمختص عربي-صيني في أكبر مدن ومعارض مواد البناء والأثاث في فوشان لاختيار الخامات بيدك، ثم نتولى المتابعة والفحص والتجميع والشحن بعد عودتك.'
                    : 'We arrange invitation letters, pickup, and private transport—accompanying you through Foshan’s top building-materials and furniture factories so you choose finishes firsthand, while we execute QC and shipping after you fly home.'}
                </p>
                <ul className="space-y-2 text-sm font-semibold text-navy pt-1">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-verified shrink-0" />
                    <span>{isRtl ? 'معاينة الخامات والأقمشة والرخام مباشرة' : 'Touch and compare stone, fabrics & finishes live'}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-verified shrink-0" />
                    <span>{isRtl ? 'تفاوض فوري بالصينية داخل المصنع' : 'Native Mandarin negotiation on the factory floor'}</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-[28px] border-2 border-navy/40 bg-fog p-6 sm:p-8 space-y-4">
                <div className="w-11 h-11 rounded-2xl bg-navy text-white flex items-center justify-center">
                  <Building2 className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-navy">
                  {isRtl
                    ? 'الخيار الثاني: التوريد الكامل عن بُعد من مخططات AutoCAD / PDF'
                    : 'Option 2: 100% Remote Sourcing from Your AutoCAD / PDF Plans'}
                </h3>
                <p className="text-base sm:text-sm text-ink leading-relaxed">
                  {isRtl
                    ? 'أرسل مخططات فيلتك وجدول الكميات (BOQ) من مكتبك أو بيتك؛ نقوم بالبحث في فوشان، تصوير الخيارات بالفيديو عالي الدقة، شحن عيّنات الخامات إليك للاعتماد، ثم التصنيع والفحص والتجميع في حاوية واحدة.'
                    : 'Send your villa drawings and BOQ from home—we shortlist Foshan factories, send HD video walkthroughs and physical swatches for sign-off, then oversee production, QC, and single-container shipping.'}
                </p>
                <ul className="space-y-2 text-sm font-semibold text-navy pt-1">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-verified shrink-0" />
                    <span>{isRtl ? 'توفير وقت السفر والتنقل مع نفس دقة الفحص' : 'Zero travel time with identical on-site inspection rigor'}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-verified shrink-0" />
                    <span>{isRtl ? 'عيّنات فعلية وفيديوهات حية قبل التصنيع' : 'Physical material swatches & live factory video sign-off'}</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>
        )}

        {/* SPECIAL MODULE B: Formal B2G 6-Point Commitments Grid for Government Tenders */}
        {service.isGovTender && (
          <section className="rounded-[28px] xl:rounded-[36px] bg-navy text-white p-6 sm:p-10 space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="space-y-2.5 max-w-[700px]">
                <div className="ch-pill-dark">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>
                    {isRtl
                      ? 'التزامات التوريد المؤسسي والحكومي (B2G)'
                      : 'Institutional & Government Tender Commitments (B2G)'}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold leading-snug">
                  {isRtl
                    ? 'ستة التزامات رسمية تحمي المقاول والجهة المالكة في كل مناقصة'
                    : 'Six Binding Commitments Protecting Prime Contractors & Public Entities'}
                </h2>
              </div>
              <a
                href={`mailto:${CONTACT.email}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/18 text-xs sm:text-sm font-latin font-semibold text-mint self-start lg:self-end"
                dir="ltr"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>{CONTACT.email}</span>
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
              {GOV_TENDER_COMMITMENTS.map((item) => (
                <div
                  key={item.code}
                  className="rounded-2xl bg-white/[0.06] border border-white/12 p-5 space-y-2"
                >
                  <span className="font-latin text-xs font-semibold text-mint">{item.code}</span>
                  <h3 className="text-base font-semibold text-white">{item.title[lang]}</h3>
                  <p className="text-base sm:text-sm text-white/80 leading-relaxed">{item.desc[lang]}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Execution Steps + What You Receive */}
        <section className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
          <div className="xl:col-span-7 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-navy">
              {isRtl ? 'آلية العمل خطوة بخطوة في جوانزو' : 'Step-by-Step Execution in Guangzhou'}
            </h2>
            <div className="space-y-3.5">
              {service.steps.map((step) => (
                <div
                  key={step.code}
                  className="rounded-2xl border border-hair bg-white p-5 flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-accent-tint text-accent font-latin text-sm font-semibold flex items-center justify-center shrink-0">
                    {step.code}
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-semibold text-navy">{step.title[lang]}</h3>
                    <p className="text-base sm:text-sm text-ink leading-relaxed">{step.desc[lang]}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="xl:col-span-5 rounded-[28px] bg-fog border border-hair p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-accent">
                {isRtl ? 'المخرجات والوثائق الرسمية' : 'Official Deliverables'}
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-navy">
                {isRtl ? 'ماذا تستلم بيدك في هذه الخدمة؟' : 'What You Receive in Hand'}
              </h2>
            </div>

            <ul className="space-y-3.5">
              {service.deliverables[lang].map((d, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm font-semibold text-navy">
                  <CheckCircle2 className="w-5 h-5 text-verified shrink-0 mt-0.5" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-hair space-y-3">
              <button
                type="button"
                onClick={() =>
                  onOpenModal({
                    projectId: service.whatsappProjectId,
                    notes: service.title[lang],
                    source: `service_deliverables_${service.slug}`,
                  })
                }
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-action hover:bg-action-hover text-on-action text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>{service.ctaLabel[lang]}</span>
                <ForwardIcon className="w-4 h-4" />
              </button>
              <p className="text-xs text-meta text-center">
                {isRtl
                  ? 'للصفقات والمشاريع الجادة · صفر عمولات خفية'
                  : 'For serious deals & projects · Zero hidden kickbacks'}
              </p>
            </div>
          </div>
        </section>

        {/* Mandatory Internal SEO Linking Block: Confidentiality Vault + 1 Anonymized Dossier + 3 Relevant Guides */}
        <section className="space-y-8 pt-6 border-t border-hair">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Confidentiality Vault Internal Link */}
            <div className="lg:col-span-5 rounded-[26px] bg-gradient-to-br from-navy to-midnight text-white p-6 sm:p-7 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-mint">
                  <Lock className="w-4 h-4" />
                  <span>{isRtl ? 'ميثاق السرية والأمان المالي' : 'Confidentiality & Financial Safety Vault'}</span>
                </div>
                <h3 className="text-xl font-bold leading-snug">
                  {isRtl
                    ? 'صفقتك ومورّدوك محميون تلقائياً بميثاق NDA'
                    : 'Your Deal & Factories Stay Protected Under Default NDA'}
                </h3>
                <p className="text-base sm:text-sm text-white/80 leading-relaxed">
                  {isRtl
                    ? 'لا ننشر أسماء عملائنا ولا نشارك مصانعهم، وتتم جميع التحويلات عبر حساب الشركة الرسمي فقط مع تحقق مرئي مباشر من مكتب جوانزو.'
                    : 'We never disclose client identities or verified factories, route payments strictly through our corporate account, and welcome live Guangzhou video calls.'}
                </p>
              </div>
              <a
                href={lang === 'en' ? '/en/confidentiality' : '/confidentiality'}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/confidentiality');
                }}
                className="inline-flex items-center gap-2 text-sm font-semibold text-white underline-offset-4 hover:underline"
              >
                <span>{isRtl ? 'اقرأ ميثاق السرية والأمان المالي' : 'Read Our Confidentiality Charter'}</span>
                <ForwardIcon className="w-4 h-4" />
              </a>
            </div>

            {/* 1 Anonymized Case Dossier Internal Link */}
            <div className="lg:col-span-7 rounded-[26px] border border-hair bg-fog overflow-hidden grid grid-cols-1 sm:grid-cols-12">
              <div className="sm:col-span-5 h-48 sm:h-auto bg-navy">
                <img loading="lazy" decoding="async"
                  src={relatedDossier.image}
                  alt={relatedDossier.title[lang]}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-verified-deep">
                    <FolderLock className="w-3.5 h-3.5" />
                    <span>
                      {relatedDossier.tag[lang]} · {relatedDossier.status[lang]}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-navy">
                    {relatedDossier.title[lang]}
                  </h3>
                  <p className="text-base sm:text-sm text-ink leading-relaxed">
                    {relatedDossier.summary[lang]}
                  </p>
                </div>
                <a
                  href={lang === 'en' ? '/en/case-studies' : '/case-studies'}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/case-studies');
                  }}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-navy underline-offset-4 hover:underline"
                >
                  <span>{isRtl ? 'استعراض جميع ملفات الشحن المفتوحة' : 'View All Open Shipping Dossiers'}</span>
                  <ForwardIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* 3 Relevant Field Guides */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-navy">
              {isRtl ? 'أدلة ميدانية مرتبطة بهذه الخدمة' : 'Relevant Field Guides from Guangzhou'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedGuides.map((g) => (
                <a
                  key={g.slug}
                  href={lang === 'en' ? `/en/guides/${g.slug}` : `/guides/${g.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/guides/${g.slug}`);
                  }}
                  className="group rounded-2xl border border-hair bg-white p-5 flex flex-col justify-between gap-3 hover:border-navy/40 hover:shadow-md transition-[border-color,box-shadow]"
                >
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-accent">
                      {g.categoryLabel[lang]} · {g.readTime[lang]}
                    </p>
                    <h4 className="text-base font-semibold text-navy underline-offset-4 group-hover:underline leading-snug">
                      {g.title[lang]}
                    </h4>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy">
                    <BookOpen className="w-3.5 h-3.5 text-accent" />
                    <span>{isRtl ? 'اقرأ الدليل' : 'Read Guide'}</span>
                    <ForwardIcon className="w-3.5 h-3.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy underline-offset-4 hover:underline cursor-pointer"
            >
              <BackIcon className="w-4 h-4" />
              <span>{isRtl ? 'العودة إلى مركز الخدمات (9 خدمات)' : 'Back to All 9 Services'}</span>
            </button>
          </div>
        </section>
      </div>
    </main>
  );
};
