import { ASSETS, CONTACT } from '../data/assets.ts';
import { FAQS, GUIDES, SERVICES_LIST, type Lang } from '../data/content.ts';

export interface RouteSeo {
  lang: Lang;
  dir: 'rtl' | 'ltr';
  title: string;
  description: string;
  canonicalPath: string;
  arPath: string;
  enPath: string;
  ogImage: string;
  jsonLd: Array<Record<string, unknown>>;
}

export function getLangFromPath(pathname: string): Lang {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'ar';
}

export function stripLangPrefix(pathname: string): string {
  if (pathname === '/en' || pathname === '/en/') return '/';
  if (pathname.startsWith('/en/')) return pathname.slice(3) || '/';
  return pathname || '/';
}

export function localizePath(basePath: string, lang: Lang): string {
  const clean = basePath === '/' ? '' : basePath.replace(/\/+$/, '');
  if (lang === 'en') {
    return clean ? `/en${clean}` : '/en';
  }
  return clean || '/';
}

export function getRouteSeo(pathname: string, baseUrl: string): RouteSeo {
  const origin = (baseUrl || CONTACT.website).replace(/\/+$/, '');
  const lang = getLangFromPath(pathname);
  const basePath = stripLangPrefix(pathname);
  const dir: 'rtl' | 'ltr' = lang === 'ar' ? 'rtl' : 'ltr';
  const arPath = localizePath(basePath, 'ar');
  const enPath = localizePath(basePath, 'en');
  const canonicalPath = lang === 'en' ? enPath : arPath;

  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Around Global Import & Export',
    alternateName: 'حول العالم للاستيراد والتصدير',
    url: origin,
    logo: `${origin}${ASSETS.logoNavy}`,
    foundingDate: '2022',
    founder: {
      '@type': 'Person',
      name: CONTACT.ceoEn,
      alternateName: CONTACT.ceoAr,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: CONTACT.phoneDisplay,
      email: CONTACT.email,
      contactType: 'sales',
      availableLanguage: ['Arabic', 'Chinese', 'English'],
      areaServed: ['SA', 'AE', 'YE', 'MA', 'DZ'],
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Guangzhou',
      addressRegion: 'Guangdong',
      addressCountry: 'CN',
    },
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: lang === 'ar' ? 'حول العالم للاستيراد والتصدير — مكتب المشتريات الخاص في الصين' : 'Around Global — Private Purchasing & China Sourcing Office',
    url: `${origin}${canonicalPath}`,
    image: `${origin}${ASSETS.heroClean}`,
    telephone: CONTACT.phoneDisplay,
    email: CONTACT.email,
    areaServed: ['Saudi Arabia', 'United Arab Emirates', 'Yemen', 'Morocco', 'Algeria'],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Guangzhou',
      addressRegion: 'Guangdong',
      addressCountry: 'CN',
    },
  };

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: lang === 'ar' ? 'رحلة صفقة الاستيراد المحمية من قوانغجو إلى مستودعك' : 'How to Import Safely from Guangzhou to Your Warehouse',
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: lang === 'ar' ? 'البحث والتحقق من المصانع والعيّنات' : 'Factory Sourcing, Verification & Golden Samples',
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: lang === 'ar' ? 'التعاقد الرسمي ومتابعة الإنتاج' : 'Official Contracting & On-Site Production Follow-Up',
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: lang === 'ar' ? 'الفحص الميداني قبل الشحن وإصدار سابر' : 'Pre-Shipment Field Inspection & SABER/Conformity Certificates',
      },
      {
        '@type': 'HowToStep',
        position: 4,
        name: lang === 'ar' ? 'تجميع المستودع والشحن الآمن والتسليم' : 'Guangzhou Warehouse Consolidation & Container Delivery',
      },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q[lang],
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a[lang],
      },
    })),
  };

  const breadcrumbHome = {
    '@type': 'ListItem',
    position: 1,
    name: lang === 'ar' ? 'الرئيسية' : 'Home',
    item: `${origin}${localizePath('/', lang)}`,
  };

  // Match Guide detail
  if (basePath.startsWith('/guides/')) {
    const slug = basePath.replace('/guides/', '');
    const guide = GUIDES.find((g) => g.slug === slug);
    if (guide) {
      return {
        lang,
        dir,
        title: `${guide.title[lang]} | Around Global`,
        description: guide.excerpt[lang],
        canonicalPath,
        arPath,
        enPath,
        ogImage: `${origin}${guide.image}`,
        jsonLd: [
          orgSchema,
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: guide.title[lang],
            description: guide.excerpt[lang],
            image: `${origin}${guide.image}`,
            author: { '@type': 'Organization', name: 'Around Global Import & Export' },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              breadcrumbHome,
              {
                '@type': 'ListItem',
                position: 2,
                name: guide.title[lang],
                item: `${origin}${canonicalPath}`,
              },
            ],
          },
        ],
      };
    }
  }

  // Match Service detail
  if (basePath.startsWith('/services/')) {
    const slug = basePath.replace('/services/', '');
    const svc = SERVICES_LIST.find((s) => s.slug === slug);
    if (svc) {
      return {
        lang,
        dir,
        title: `${svc.title[lang]} | Around Global`,
        description: svc.summary[lang],
        canonicalPath,
        arPath,
        enPath,
        ogImage: `${origin}${svc.image}`,
        jsonLd: [
          orgSchema,
          serviceSchema,
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              breadcrumbHome,
              {
                '@type': 'ListItem',
                position: 2,
                name: svc.title[lang],
                item: `${origin}${canonicalPath}`,
              },
            ],
          },
        ],
      };
    }
  }

  const pageMeta: Record<string, { titleAr: string; descAr: string; titleEn: string; descEn: string; img?: string }> = {
    '/': {
      titleAr: 'حول العالم للاستيراد والتصدير — مكتب مشترياتك الخاص في الصين (قوانغجو)',
      descAr: 'استورد من الصين بأمان تام منذ 2022: تحقق ميداني من المصانع، فحص قبل الشحن، شهادات سابر والمطابقة، تجميع الحاويات في قوانغجو بسرية تامة.',
      titleEn: 'Around Global — Your Private Purchasing & China Sourcing Office in Guangzhou',
      descEn: 'Import from China safely since 2022: factory verification, piece-by-piece pre-shipment QC, SABER & conformity certificates, warehouse consolidation & NDA confidentiality.',
      img: ASSETS.heroClean,
    },
    '/services': {
      titleAr: 'خدمات الاستيراد والفحص والشحن من الصين | حول العالم',
      descAr: 'اكتشف خدماتنا الكاملة في قوانغجو: البحث عن المصانع، بوابة الفحص الميداني، كل مواد بيتك في حاوية، التجميع المركزي، التصنيع OEM ومرافقة معرض كانتون.',
      titleEn: 'China Sourcing, Pre-Shipment QC & Shipping Services | Around Global',
      descEn: 'End-to-end Guangzhou purchasing office services: direct factory verification, field QC, villa container sourcing, warehouse consolidation, OEM & Canton Fair support.',
      img: ASSETS.warehouseHub,
    },
    '/how-we-work': {
      titleAr: 'كيف نعمل — رحلة صفقة محمية من قوانغجو إلى مستودعك | حول العالم',
      descAr: 'تعرف على المحطات الأربع لحماية صفقتك في الصين: البحث والتحقق، التعاقد ومتابعة الإنتاج، الفحص الميداني وسابر، والتجميع والشحن الآمن.',
      titleEn: 'How We Work — Anatomy of a Protected China Import Deal | Around Global',
      descEn: 'Walk through our 4-station Guangzhou process: factory audits, production oversight, pre-shipment QC & SABER certification, and consolidated shipping.',
      img: ASSETS.journeyPath,
    },
    '/who-we-serve': {
      titleAr: 'لمن نعمل؟ أربعة مسارات للصفقات والمشاريع الجادة | حول العالم',
      descAr: 'مسارات مخصصة لتجار الجملة، المقاولين وأصحاب الفلل، العلامات التجارية الخاصة OEM، وموردي المناقصات الحكومية.',
      titleEn: 'Who We Serve — Four Tracks for Serious Importers | Around Global',
      descEn: 'Tailored China sourcing workflows for wholesale traders, contractors & villa owners, private-label OEM brands, and government tenders.',
      img: ASSETS.homeContainer,
    },
    '/confidentiality': {
      titleAr: 'ميثاق السرية والأمان المالي (NDA) | حول العالم',
      descAr: 'صفقتك ومورّدوك سرّ بيننا: اتفاقية عدم إفشاء تلقائية، تحويلات عبر حساب الشركة الرسمي فقط، وتحقق مرئي مباشر من مكتب قوانغجو.',
      titleEn: 'Confidentiality Vault & Financial Safety (NDA) | Around Global',
      descEn: 'Your deal and verified factories stay private: default NDA protection, official corporate bank transfers only, and live Guangzhou video verification.',
      img: ASSETS.securityVault,
    },
    '/case-studies': {
      titleAr: 'ملفات شحن مفتوحة ونماذج أعمال ميدانية | حول العالم',
      descAr: 'نماذج حقيقية لصفقات فحص وتجميع وشحن من قوانغجو إلى الرياض ودبي مع حماية كاملة لهوية العملاء.',
      titleEn: 'Open Shipping Dossiers & Anonymized Case Studies | Around Global',
      descEn: 'Verified multi-factory consolidation and villa furnishing dossiers shipped from Guangzhou to Riyadh and Dubai with strict client anonymity.',
      img: ASSETS.villaInterior,
    },
    '/about': {
      titleAr: 'عن حول العالم للاستيراد والتصدير — مكتبنا في قوانغجو منذ 2022',
      descAr: 'تأسست حول العالم عام 2022 في قوانغجو بإشراف عبدالله الشريحي لخدمة أكثر من 1,000 عميل وتاجر وشحن أكثر من 370 حاوية مفحوصة.',
      titleEn: 'About Around Global — Founded in Guangzhou Since 2022',
      descEn: 'Founded in 2022 in Guangzhou and led by CEO Abdullah Alsharhi, serving 1,000+ traders and 370+ inspected containers with a trilingual team.',
      img: ASSETS.portBlueHour,
    },
    '/contact': {
      titleAr: 'تواصل مع مكتب قوانغجو وابدأ صفقتك | حول العالم',
      descAr: 'تواصل مباشرة عبر واتساب +86 189 8894 9887 أو البريد الإلكتروني لبدء فحص أو توريد صفقتك القادمة من الصين.',
      titleEn: 'Contact Our Guangzhou Purchasing Office | Around Global',
      descEn: 'Reach our Arabic, Chinese, and English sourcing desk in Guangzhou on WhatsApp +86 189 8894 9887 or email to launch your shipment.',
      img: ASSETS.seaAirRoutes,
    },
  };

  const matched = pageMeta[basePath] || pageMeta['/'];

  return {
    lang,
    dir,
    title: lang === 'ar' ? matched.titleAr : matched.titleEn,
    description: lang === 'ar' ? matched.descAr : matched.descEn,
    canonicalPath,
    arPath,
    enPath,
    ogImage: `${origin}${matched.img || ASSETS.heroClean}`,
    jsonLd: [
      orgSchema,
      serviceSchema,
      ...(basePath === '/' || basePath === '/how-we-work' ? [howToSchema] : []),
      ...(basePath === '/' ? [faqSchema] : []),
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement:
          basePath === '/'
            ? [breadcrumbHome]
            : [
                breadcrumbHome,
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: lang === 'ar' ? matched.titleAr : matched.titleEn,
                  item: `${origin}${canonicalPath}`,
                },
              ],
      },
    ],
  };
}

export function renderSeoHeadTags(seo: RouteSeo, baseUrl: string): string {
  const origin = (baseUrl || CONTACT.website).replace(/\/+$/, '');
  const escapeAttr = (str: string) =>
    str
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

  const jsonLdScripts = seo.jsonLd
    .map((schema) => `<script type="application/ld+json">${JSON.stringify(schema)}</script>`)
    .join('\n    ');

  return [
    `<title>${escapeAttr(seo.title)}</title>`,
    `<meta name="description" content="${escapeAttr(seo.description)}" />`,
    `<link rel="canonical" href="${escapeAttr(`${origin}${seo.canonicalPath}`)}" />`,
    `<link rel="alternate" hreflang="ar" href="${escapeAttr(`${origin}${seo.arPath}`)}" />`,
    `<link rel="alternate" hreflang="en" href="${escapeAttr(`${origin}${seo.enPath}`)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${escapeAttr(`${origin}${seo.arPath}`)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Around Global — حول العالم للاستيراد والتصدير" />`,
    `<meta property="og:locale" content="${seo.lang === 'ar' ? 'ar_SA' : 'en_US'}" />`,
    `<meta property="og:title" content="${escapeAttr(seo.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(seo.description)}" />`,
    `<meta property="og:url" content="${escapeAttr(`${origin}${seo.canonicalPath}`)}" />`,
    `<meta property="og:image" content="${escapeAttr(seo.ogImage)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(seo.description)}" />`,
    `<meta name="twitter:image" content="${escapeAttr(seo.ogImage)}" />`,
    jsonLdScripts,
  ].join('\n    ');
}
