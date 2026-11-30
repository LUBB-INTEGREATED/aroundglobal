import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { ASSETS, buildWhatsAppUrl, CONTACT } from '../data/assets.ts';
import {
  DESTINATIONS,
  GUIDES,
  PROJECT_TYPES,
  SERVICES_LIST,
  UI_COPY,
  type Lang,
} from '../data/content.ts';

interface DealDeskFooterProps {
  lang: Lang;
  onNavigate: (basePath: string, hash?: string) => void;
}

export const DealDeskFooter: React.FC<DealDeskFooterProps> = ({ lang, onNavigate }) => {
  const copy = UI_COPY[lang];
  const c14 = copy.ch14;
  const isRtl = lang === 'ar';
  const [selectedProjectId, setSelectedProjectId] = useState<string>(PROJECT_TYPES[0].id);
  const [selectedDestId, setSelectedDestId] = useState<string>(DESTINATIONS[0].id);
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const selectedProject =
    PROJECT_TYPES.find((p) => p.id === selectedProjectId) || PROJECT_TYPES[0];
  const selectedDest = DESTINATIONS.find((d) => d.id === selectedDestId) || DESTINATIONS[0];

  const waHref = buildWhatsAppUrl({
    lang,
    projectType: selectedProject[lang],
    destination: selectedDest[lang],
    source: 'chapter14_deal_desk',
  });

  return (
    <div className="bg-[#061938] text-white overflow-x-clip">
      {/* Chapter 14: Interactive Deal Desk Configurator */}
      <section id="chapter-14" className="bg-[#F4F6F9] pt-4 pb-16 sm:pb-20 xl:pb-24 px-4 sm:px-6 lg:px-8">
        <div
          className="max-w-[1260px] mx-auto rounded-[28px] xl:rounded-[36px] overflow-hidden card-shadow relative p-5 sm:p-8 xl:p-14"
          style={{
            background: 'linear-gradient(135deg, #0B2D61 0%, #061938 100%)',
          }}
        >
          {/* Decorative Mint Mark */}
          <img
            src={ASSETS.markMint}
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute -bottom-16 -start-16 w-[240px] sm:w-[300px] h-[240px] sm:h-[300px] object-contain opacity-[0.06]"
            referrerPolicy="no-referrer"
          />

          <div className="relative z-10 grid grid-cols-1 xl:grid-cols-12 gap-8 xl:gap-10 items-center">
            {/* Interactive Project Chip Selector */}
            <div className="xl:col-span-7 space-y-5 sm:space-y-6 min-w-0">
              <div className="ch-pill-dark">
                <span>{c14.eyebrow}</span>
              </div>

              <h2 className="text-[28px] sm:text-4xl xl:text-[42px] font-black leading-[1.18] text-balance">
                {c14.h2Start}
                <span className="text-[#8ED1CE]">{c14.h2Accent}</span>
              </h2>

              <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-[600px]">
                {c14.sub}
              </p>

              {/* Step 1: Project Chips */}
              <div className="space-y-2.5">
                <p className="text-xs font-bold text-[#8ED1CE]">{c14.selectPrompt}</p>
                <div className="flex flex-wrap gap-2">
                  {PROJECT_TYPES.map((item) => {
                    const active = item.id === selectedProjectId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedProjectId(item.id)}
                        className={`inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-150 cursor-pointer border ${
                          active
                            ? 'bg-[#0E7C86] text-white border-[#8ED1CE] shadow-md'
                            : 'bg-white/8 text-white/88 border-white/15 hover:bg-white/15'
                        }`}
                      >
                        {active && <Check className="w-3.5 h-3.5 text-[#8ED1CE] shrink-0" />}
                        <span>{item[lang]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Destination Selector */}
              <div className="space-y-2.5">
                <p className="text-xs font-bold text-[#8ED1CE]">{c14.destPrompt}</p>
                <div className="flex flex-wrap gap-2">
                  {DESTINATIONS.map((d) => {
                    const active = d.id === selectedDestId;
                    return (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => setSelectedDestId(d.id)}
                        className={`px-3 sm:px-3.5 py-2 rounded-full text-[11.5px] sm:text-xs font-bold transition-colors cursor-pointer border text-start ${
                          active
                            ? 'bg-white text-[#0B2D61] border-white'
                            : 'bg-white/6 text-white/80 border-white/15 hover:bg-white/12'
                        }`}
                      >
                        {d[lang]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Direct Pre-filled WhatsApp Button */}
              <div className="pt-1">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 sm:gap-3 px-5 sm:px-7 py-4 rounded-full bg-[#0E7C86] hover:bg-[#0A5C6B] text-white text-sm sm:text-base font-extrabold transition-all duration-150 shadow-lg hover:scale-[1.01] text-center"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" />
                  <span>{c14.cta}</span>
                  <ArrowIcon className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </div>

            {/* Frosted Glass Guangzhou Contact Box */}
            <div className="xl:col-span-5 min-w-0">
              <div className="rounded-[24px] xl:rounded-[28px] bg-white/[0.08] backdrop-blur-md border border-white/15 p-5 sm:p-7 xl:p-8 space-y-5 sm:space-y-6">
                <div className="space-y-1.5">
                  <p className="text-xs font-bold text-[#8ED1CE]">{c14.directBoxTitle}</p>
                  <p className="text-xs sm:text-sm text-white/80">{c14.directBoxHours}</p>
                </div>

                <div className="space-y-4 border-y border-white/12 py-5">
                  <a
                    href={`https://wa.me/${CONTACT.whatsappDigits}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 text-white hover:text-[#8ED1CE] transition-colors min-w-0"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#0E7C86]/35 text-[#8ED1CE] flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] text-white/65">
                        {lang === 'ar' ? 'واتساب · هاتف · وي شات' : 'WhatsApp · Phone · WeChat'}
                      </p>
                      <p className="font-latin text-sm sm:text-base font-bold" dir="ltr">
                        {CONTACT.phoneDisplay}
                      </p>
                    </div>
                  </a>

                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="flex items-center gap-3.5 text-white hover:text-[#8ED1CE] transition-colors min-w-0"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#0E7C86]/35 text-[#8ED1CE] flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] text-white/65">
                        {lang === 'ar' ? 'البريد الرسمي' : 'Official Email'}
                      </p>
                      <p className="font-latin text-xs sm:text-sm font-semibold break-all sm:break-normal" dir="ltr">
                        {CONTACT.email}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-center gap-3.5 text-white min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-[#0E7C86]/35 text-[#8ED1CE] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] text-white/65">
                        {lang === 'ar' ? 'المقر والمستودع المركزي' : 'Office & Consolidation Hub'}
                      </p>
                      <p className="text-xs sm:text-sm font-bold">
                        {lang === 'ar'
                          ? 'قوانغجو، الصين · Guangzhou, China'
                          : 'Guangzhou, China (Canton Fair District)'}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="text-xs font-semibold text-[#8ED1CE]">{c14.ceoLine}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Midnight Footer */}
      <footer className="bg-[#061938] border-t border-white/10">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 space-y-10 sm:space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-8 sm:gap-10">
            {/* Brand Column */}
            <div className="xl:col-span-4 space-y-3.5 sm:space-y-4">
              <a
                href={lang === 'en' ? '/en' : '/'}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/', 'chapter-01');
                }}
                className="inline-flex items-center gap-3"
              >
                <img
                  src={ASSETS.markWhite}
                  alt="Around Global Mark"
                  className="h-8 sm:h-9 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
                <img
                  src={ASSETS.wordmarkWhite}
                  alt="Around Global"
                  className="h-6 sm:h-7 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </a>
              <p className="text-sm font-bold text-[#8ED1CE]">{copy.tagline}</p>
              <p className="text-sm text-white/72 leading-relaxed">{copy.promise}</p>
              <p className="font-latin text-xs text-white/55" dir="ltr">
                {CONTACT.websiteDisplay} · Est. 2022
              </p>
            </div>

            {/* Services Links */}
            <div className="xl:col-span-3 space-y-3">
              <h3 className="text-sm font-extrabold text-white">{c14.footerCols.services}</h3>
              <ul className="space-y-2.5 text-sm text-white/70">
                {SERVICES_LIST.slice(0, 5).map((svc) => (
                  <li key={svc.slug}>
                    <a
                      href={
                        lang === 'en' ? `/en/services/${svc.slug}` : `/services/${svc.slug}`
                      }
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/services/${svc.slug}`);
                      }}
                      className="hover:text-[#8ED1CE] transition-colors"
                    >
                      {svc.title[lang]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Links */}
            <div className="xl:col-span-2 space-y-3">
              <h3 className="text-sm font-extrabold text-white">{c14.footerCols.company}</h3>
              <ul className="space-y-2.5 text-sm text-white/70">
                {[
                  { path: '/how-we-work', ar: 'كيف نعمل', en: 'How We Work' },
                  { path: '/who-we-serve', ar: 'لمن نعمل', en: 'Who We Serve' },
                  { path: '/confidentiality', ar: 'السرية والأمان', en: 'Confidentiality' },
                  { path: '/case-studies', ar: 'ملفات الأعمال', en: 'Case Dossiers' },
                  { path: '/about', ar: 'عن حول العالم', en: 'About Us' },
                  { path: '/contact', ar: 'تواصل معنا', en: 'Contact' },
                ].map((link) => (
                  <li key={link.path}>
                    <a
                      href={lang === 'en' ? `/en${link.path}` : link.path}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(link.path);
                      }}
                      className="hover:text-[#8ED1CE] transition-colors"
                    >
                      {link[lang]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Guides Links */}
            <div className="xl:col-span-3 space-y-3">
              <h3 className="text-sm font-extrabold text-white">{c14.footerCols.guides}</h3>
              <ul className="space-y-2.5 text-sm text-white/70">
                {GUIDES.map((g) => (
                  <li key={g.slug}>
                    <a
                      href={lang === 'en' ? `/en/guides/${g.slug}` : `/guides/${g.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/guides/${g.slug}`);
                      }}
                      className="hover:text-[#8ED1CE] transition-colors leading-snug block"
                    >
                      {g.title[lang]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55 text-center sm:text-start">
            <p>{c14.footerRights}</p>
            <div className="flex items-center gap-4 font-latin" dir="ltr">
              <a href="/sitemap.xml" className="hover:text-[#8ED1CE] transition-colors">
                sitemap.xml
              </a>
              <span aria-hidden="true">·</span>
              <a href="/llms.txt" className="hover:text-[#8ED1CE] transition-colors">
                llms.txt
              </a>
              <span aria-hidden="true">·</span>
              <a href="/robots.txt" className="hover:text-[#8ED1CE] transition-colors">
                robots.txt
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
