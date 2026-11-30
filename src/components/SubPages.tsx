import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { ASSETS, buildWhatsAppUrl, CONTACT } from '../data/assets.ts';
import {
  DOSSIERS,
  GUIDES,
  SERVICES_LIST,
  UI_COPY,
  type Lang,
} from '../data/content.ts';

interface SubPagesProps {
  basePath: string;
  lang: Lang;
  onNavigate: (path: string, hash?: string) => void;
  onOpenModal: (preset?: { projectId?: string; notes?: string; source?: string }) => void;
}

export const SubPages: React.FC<SubPagesProps> = ({
  basePath,
  lang,
  onNavigate,
  onOpenModal,
}) => {
  const isRtl = lang === 'ar';
  const BackIcon = isRtl ? ArrowRight : ArrowLeft;
  const ForwardIcon = isRtl ? ArrowLeft : ArrowRight;

  const backLabel = isRtl ? 'العودة إلى الرئيسية (14 فصلاً)' : 'Back to 14-Chapter Home';

  const BackLink = () => (
    <button
      type="button"
      onClick={() => onNavigate('/')}
      className="inline-flex items-center gap-2 text-sm font-bold text-[#0E7C86] hover:text-[#0B2D61] transition-colors cursor-pointer mb-6"
    >
      <BackIcon className="w-4 h-4" />
      <span>{backLabel}</span>
    </button>
  );

  // 1. Guide Detail Page (/guides/:slug)
  if (basePath.startsWith('/guides/')) {
    const slug = basePath.replace('/guides/', '');
    const guide = GUIDES.find((g) => g.slug === slug) || GUIDES[0];

    return (
      <main className="pt-32 pb-20 bg-white">
        <article className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <BackLink />

          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold text-[#7A8699]">
              <span className="text-[#0E7C86]">{guide.category[lang]}</span>
              <span aria-hidden="true">·</span>
              <span>{guide.readTime[lang]}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-[#0B2D61] leading-[1.2] text-balance">
              {guide.title[lang]}
            </h1>
            <p className="text-base sm:text-lg text-[#3D4654] leading-relaxed">
              {guide.excerpt[lang]}
            </p>
          </div>

          <div className="rounded-[32px] overflow-hidden border border-[#E3E8EE] card-shadow aspect-[16/9]">
            <img
              src={guide.image}
              alt={guide.title[lang]}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Key Takeaways */}
          <div className="rounded-[24px] bg-[#F4F6F9] border border-[#E3E8EE] p-6 sm:p-8 space-y-4">
            <h2 className="text-lg font-extrabold text-[#0B2D61]">
              {isRtl ? 'الخلاصة العملية من مكتب قوانغجو' : 'Key Field Takeaways from Guangzhou'}
            </h2>
            <ul className="space-y-3">
              {guide.keyTakeaways[lang].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-[#3D4654]">
                  <CheckCircle2 className="w-5 h-5 text-[#0E7C86] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Article Sections */}
          <div className="space-y-8 pt-2">
            {guide.sections.map((sec, idx) => (
              <section key={idx} className="space-y-3">
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B2D61]">
                  {sec.heading[lang]}
                </h2>
                <p className="text-base text-[#3D4654] leading-[1.85]">{sec.body[lang]}</p>
              </section>
            ))}
          </div>

          {/* CTA Card */}
          <div className="rounded-[28px] bg-[#0B2D61] text-white p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-2 max-w-[520px]">
              <h3 className="text-xl font-extrabold">
                {isRtl
                  ? 'تريد منا فحص موردك أو تجهيز شهادات صفقتك؟'
                  : 'Need Our Guangzhou Team to Audit Your Supplier or Certificates?'}
              </h3>
              <p className="text-sm text-white/80">
                {isRtl
                  ? 'تواصل معنا مباشرة عبر واتساب بسرية تامة — للصفقات والمشاريع الجادة.'
                  : 'Message our trilingual Guangzhou desk directly on WhatsApp under default NDA.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onOpenModal({ notes: guide.title[lang], source: `guide_${guide.slug}` })
              }
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#0E7C86] hover:bg-[#0A5C6B] text-white text-sm font-bold shrink-0 cursor-pointer"
            >
              <span>{isRtl ? 'ابدأ صفقتك الآن' : 'Start Your Deal'}</span>
              <ForwardIcon className="w-4 h-4" />
            </button>
          </div>
        </article>
      </main>
    );
  }

  // 2. Service Detail Page (/services/:slug)
  if (basePath.startsWith('/services/')) {
    const slug = basePath.replace('/services/', '');
    const svc = SERVICES_LIST.find((s) => s.slug === slug) || SERVICES_LIST[0];

    return (
      <main className="pt-32 pb-20 bg-white">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <BackLink />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="ch-pill">
                <span>
                  {isRtl ? `خدمة ${svc.code} · قوانغجو` : `Service ${svc.code} · Guangzhou`}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-[#0B2D61] leading-[1.18]">
                {svc.title[lang]}
              </h1>
              <p className="text-lg font-bold text-[#0E7C86]">{svc.subtitle[lang]}</p>
              <p className="text-base text-[#3D4654] leading-[1.8]">{svc.summary[lang]}</p>
              <div className="rounded-2xl bg-[#F4F6F9] border border-[#E3E8EE] p-5 space-y-3">
                <p className="text-xs font-extrabold text-[#0B2D61]">
                  {isRtl ? 'ماذا تستلم ضمن هذه الخدمة:' : 'What You Receive:'}
                </p>
                {svc.deliverables[lang].map((d, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-sm font-semibold text-[#3D4654]">
                    <CheckCircle2 className="w-4 h-4 text-[#0E7C86] shrink-0 mt-0.5" />
                    <span>{d}</span>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onOpenModal({ notes: svc.title[lang], source: `service_${svc.slug}` })}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#0B2D61] hover:bg-[#0E7C86] text-white text-sm font-bold transition-colors cursor-pointer"
              >
                <span>{isRtl ? 'اطلب هذه الخدمة عبر واتساب' : 'Request This Service on WhatsApp'}</span>
                <ForwardIcon className="w-4 h-4" />
              </button>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-[32px] overflow-hidden border border-[#E3E8EE] card-shadow">
                <img
                  src={svc.image}
                  alt={svc.title[lang]}
                  className="w-full h-full object-cover aspect-[16/11]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  // 3. Services Index (/services)
  if (basePath === '/services') {
    return (
      <main className="pt-32 pb-20 bg-white">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <BackLink />
            <div className="ch-pill mb-4">
              <span>{isRtl ? 'خدمات مكتب المشتريات الخاص في الصين' : 'Private China Purchasing Office Services'}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-black text-[#0B2D61] leading-[1.15]">
              {isRtl ? 'كل ما تحتاجه الصفقة المحمية من الألف إلى الياء' : 'Everything a Protected China Deal Requires, A to Z'}
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_LIST.map((svc) => (
              <article
                key={svc.slug}
                className="rounded-[28px] border border-[#E3E8EE] bg-white overflow-hidden flex flex-col justify-between hover:shadow-xl transition-shadow"
              >
                <div>
                  <div className="h-48 overflow-hidden bg-[#F4F6F9]">
                    <img
                      src={svc.image}
                      alt={svc.title[lang]}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-6 space-y-2.5">
                    <span className="font-latin text-xs font-bold text-[#0E7C86]">{svc.code}</span>
                    <h2 className="text-xl font-extrabold text-[#0B2D61]">{svc.title[lang]}</h2>
                    <p className="text-sm text-[#3D4654] leading-relaxed">{svc.summary[lang]}</p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/services/${svc.slug}`)}
                    className="inline-flex items-center gap-2 text-sm font-extrabold text-[#0E7C86] hover:text-[#0B2D61] cursor-pointer"
                  >
                    <span>{isRtl ? 'تفاصيل الخدمة' : 'Service Details'}</span>
                    <ForwardIcon className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
    );
  }

  // 4. Case Studies (/case-studies)
  if (basePath === '/case-studies') {
    return (
      <main className="pt-32 pb-20 bg-white">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div>
            <BackLink />
            <div className="ch-pill mb-4">
              <span>{isRtl ? 'ملفات شحن مفتوحة (دون كشف هوية العميل)' : 'Open Shipping Dossiers (Client-Anonymized)'}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-[#0B2D61]">
              {isRtl ? 'نماذج حقيقية من أرض الميدان في قوانغجو' : 'Real Ground Execution Out of Guangzhou'}
            </h1>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {DOSSIERS.map((d) => (
              <div key={d.id} className="rounded-[28px] border border-[#E3E8EE] overflow-hidden bg-white flex flex-col justify-between">
                <div>
                  <img src={d.image} alt={d.title[lang]} className="w-full h-52 object-cover" referrerPolicy="no-referrer" />
                  <div className="p-6 space-y-3">
                    <p className="text-xs font-bold text-[#0E7C86]">{d.tag[lang]} · {d.status[lang]}</p>
                    <h2 className="text-xl font-extrabold text-[#0B2D61]">{d.title[lang]}</h2>
                    <p className="text-xs font-bold text-[#7A8699]">{d.meta[lang]}</p>
                    <p className="text-sm text-[#3D4654] leading-relaxed">{d.summary[lang]}</p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() => onOpenModal({ notes: d.title[lang], source: `case_${d.id}` })}
                    className="w-full py-3 rounded-full bg-[#0B2D61] hover:bg-[#0E7C86] text-white text-sm font-bold cursor-pointer transition-colors"
                  >
                    {isRtl ? 'ناقش مشروعاً مشابهاً' : 'Discuss a Similar Project'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    );
  }

  // 5. About (/about) & Contact (/contact) & Confidentiality / How-we-work / Who-we-serve fallback
  const isContact = basePath === '/contact';
  const copy = UI_COPY[lang];

  return (
    <main className="pt-32 pb-20 bg-white">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <BackLink />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="ch-pill">
              <span>
                {isContact
                  ? isRtl
                    ? 'تواصل مباشر مع قوانغجو'
                    : 'Direct Guangzhou Contact'
                  : isRtl
                    ? 'منذ 2022 · قوانغجو، الصين'
                    : 'Founded 2022 · Guangzhou, China'}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-[#0B2D61] leading-[1.18]">
              {isContact
                ? isRtl
                  ? 'تواصل مع مكتب مشترياتك الخاص في الصين'
                  : 'Connect with Your Private Purchasing Office in China'
                : copy.brandName}
            </h1>
            <p className="text-base text-[#3D4654] leading-[1.8]">
              {isRtl
                ? `تأسست حول العالم للاستيراد والتصدير عام 2022 في مدينة قوانغجو (على مقربة من معرض كانتون) بإشراف المدير التنفيذي ${CONTACT.ceoAr} لتكون الذراع الميدانية الموثوقة للتجّار والمشاريع العربية في الصين. خدمنا أكثر من 1,000 عميل وتاجر وشحنا وفحصنا أكثر من 370 حاوية بفريق يتحدث العربية والصينية والإنجليزية، وبسرية تامة للمورّدين والصفقات.`
                : `Founded in 2022 in Guangzhou (minutes from the Canton Fair) and led by CEO ${CONTACT.ceoEn}, Around Global serves as a private on-the-ground purchasing office for serious Arab traders and projects. Our trilingual Arabic-Chinese-English team has served 1,000+ clients and inspected 370+ containers under 100% supplier confidentiality.`}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <a
                href={buildWhatsAppUrl({ lang, source: 'about_contact_page' })}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 rounded-2xl border border-[#E3E8EE] bg-[#F4F6F9] hover:border-[#0E7C86] transition-colors"
              >
                <Phone className="w-5 h-5 text-[#0E7C86] shrink-0" />
                <div>
                  <p className="text-xs font-bold text-[#7A8699]">WhatsApp / WeChat</p>
                  <p className="font-latin text-sm font-bold text-[#0B2D61]" dir="ltr">
                    {CONTACT.phoneDisplay}
                  </p>
                </div>
              </a>
              <a
                href={`mailto:${CONTACT.email}`}
                className="flex items-center gap-3 p-4 rounded-2xl border border-[#E3E8EE] bg-[#F4F6F9] hover:border-[#0E7C86] transition-colors"
              >
                <Mail className="w-5 h-5 text-[#0E7C86] shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#7A8699]">Email</p>
                  <p className="font-latin text-sm font-bold text-[#0B2D61] truncate" dir="ltr">
                    {CONTACT.email}
                  </p>
                </div>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenModal({ source: 'subpage_cta' })}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#0E7C86] hover:bg-[#0A5C6B] text-white text-sm font-bold cursor-pointer transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{isRtl ? 'ابدأ صفقتك الآن' : 'Start Your Deal Now'}</span>
              </button>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#7A8699]">
                <Lock className="w-4 h-4 text-[#0E7C86]" />
                <span>{isRtl ? 'ميثاق سرية تلقائي NDA' : 'Default NDA Confidentiality'}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[32px] overflow-hidden border border-[#E3E8EE] card-shadow">
              <img
                src={ASSETS.portBlueHour}
                alt="Guangzhou Port"
                className="w-full h-full object-cover aspect-[4/5]"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="mt-3 flex items-center justify-center gap-2 text-xs font-bold text-[#7A8699]">
              <MapPin className="w-4 h-4 text-[#0E7C86]" />
              <span>{isRtl ? 'قوانغجو، مقاطعة قوانغدونغ، الصين' : 'Guangzhou, Guangdong Province, China'}</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
