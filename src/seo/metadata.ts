import { ASSETS, CONTACT } from '../data/assets.ts';
import { FAQS, type Lang } from '../data/content.ts';
import { getPillarGuideBySlug } from '../data/guides.ts';
import { getMarketBySlug } from '../data/markets.ts';
import { getFullServiceBySlug } from '../data/services.ts';
import { COMPANY_TYPE_LABEL, supplierName, type PageData } from '../lib/suppliers.ts';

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
  isNotFound?: boolean;
  /** Page renders but must not be indexed (e.g. the supplier fallback shell). */
  noindex?: boolean;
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

export function getRouteSeo(pathname: string, baseUrl: string, data?: PageData): RouteSeo {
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
    name: 'Around Global Trading Co.',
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
    name: lang === 'ar' ? 'رحلة صفقة الاستيراد المحمية من جوانزو إلى مستودعك' : 'How to Import Safely from Guangzhou to Your Warehouse',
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

  // Match Pillar Guide detail (8 editorial guides with Article + FAQPage + BreadcrumbList JSON-LD)
  if (basePath.startsWith('/guides/')) {
    const slug = basePath.replace('/guides/', '');
    const guide = getPillarGuideBySlug(slug);
    if (guide) {
      const canonicalGuideBase = `/guides/${guide.slug}`;
      const guideArPath = localizePath(canonicalGuideBase, 'ar');
      const guideEnPath = localizePath(canonicalGuideBase, 'en');
      const guideCanonicalPath = lang === 'en' ? guideEnPath : guideArPath;

      return {
        lang,
        dir,
        title: guide.seoTitle[lang],
        description: guide.seoDesc[lang],
        canonicalPath: guideCanonicalPath,
        arPath: guideArPath,
        enPath: guideEnPath,
        ogImage: `${origin}${guide.image}`,
        jsonLd: [
          orgSchema,
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: guide.title[lang],
            description: guide.seoDesc[lang],
            image: `${origin}${guide.image}`,
            datePublished: guide.publishedDate,
            author: { '@type': 'Organization', name: 'Around Global Trading Co.' },
            publisher: {
              '@type': 'Organization',
              name: 'Around Global Trading Co.',
              logo: { '@type': 'ImageObject', url: `${origin}${ASSETS.logoNavy}` },
            },
            mainEntityOfPage: `${origin}${guideCanonicalPath}`,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: guide.faqs.map((item) => ({
              '@type': 'Question',
              name: item.q[lang],
              acceptedAnswer: {
                '@type': 'Answer',
                text: item.a[lang],
              },
            })),
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              breadcrumbHome,
              {
                '@type': 'ListItem',
                position: 2,
                name: lang === 'ar' ? 'مركز الأدلة الميدانية' : 'Field Intelligence Guides',
                item: `${origin}${localizePath('/guides', lang)}`,
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: guide.title[lang],
                item: `${origin}${guideCanonicalPath}`,
              },
            ],
          },
        ],
      };
    }
  }

  // Match dedicated Service detail (9 specialized SEO pages)
  if (basePath.startsWith('/services/')) {
    const slug = basePath.replace('/services/', '');
    const svc = getFullServiceBySlug(slug);
    if (svc) {
      return {
        lang,
        dir,
        title: svc.seoTitle[lang],
        description: svc.seoDesc[lang],
        canonicalPath,
        arPath,
        enPath,
        ogImage: `${origin}${svc.image}`,
        jsonLd: [
          orgSchema,
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: svc.title[lang],
            description: svc.seoDesc[lang],
            url: `${origin}${canonicalPath}`,
            image: `${origin}${svc.image}`,
            provider: {
              '@type': 'Organization',
              name: 'Around Global Trading Co.',
              url: origin,
            },
            areaServed: ['Saudi Arabia', 'United Arab Emirates', 'Yemen', 'Morocco', 'Algeria'],
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              breadcrumbHome,
              {
                '@type': 'ListItem',
                position: 2,
                name: lang === 'ar' ? 'الخدمات' : 'Services',
                item: `${origin}${localizePath('/services', lang)}`,
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: svc.title[lang],
                item: `${origin}${canonicalPath}`,
              },
            ],
          },
        ],
      };
    }
  }

  // Match dedicated Market SEO pages (/markets/saudi-arabia, /uae, /yemen, /north-africa)
  if (basePath.startsWith('/markets/')) {
    const slug = basePath.replace('/markets/', '');
    const market = getMarketBySlug(slug);
    if (market) {
      return {
        lang,
        dir,
        title: market.seoTitle[lang],
        description: market.seoDesc[lang],
        canonicalPath,
        arPath,
        enPath,
        ogImage: `${origin}${market.primaryImage}`,
        jsonLd: [
          orgSchema,
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: market.title[lang],
            description: market.seoDesc[lang],
            url: `${origin}${canonicalPath}`,
            image: `${origin}${market.primaryImage}`,
            provider: {
              '@type': 'Organization',
              name: 'Around Global Trading Co.',
              url: origin,
            },
            areaServed: market.shortName.en,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              breadcrumbHome,
              {
                '@type': 'ListItem',
                position: 2,
                name: market.title[lang],
                item: `${origin}${canonicalPath}`,
              },
            ],
          },
        ],
      };
    }
  }

  // Supplier profile pages (/suppliers/<slug>); data comes from the build or SSR.
  if (basePath.startsWith('/suppliers/')) {
    const sup = data?.supplier;
    const dirCrumb = {
      '@type': 'ListItem',
      position: 2,
      name: lang === 'ar' ? 'دليل الموردين' : 'Supplier directory',
      item: `${origin}${localizePath('/suppliers', lang)}`,
    };
    if (!sup) {
      // Fallback shell for suppliers added after the last build: the page
      // loads the supplier in the browser, but the shell itself is not indexed.
      return {
        lang,
        dir,
        noindex: true,
        title: lang === 'ar' ? 'مورد صيني | دليل الموردين — حول العالم' : 'Chinese supplier | Supplier directory — Around Global',
        description:
          lang === 'ar'
            ? 'بيانات مورد صيني من دليل حول العالم، مع طلب عرض سعر أو فحص ميداني عبر فريقنا في جوانزو.'
            : 'A Chinese supplier from the Around Global directory, with quotes and site checks through our Guangzhou team.',
        canonicalPath,
        arPath,
        enPath,
        ogImage: `${origin}${ASSETS.cantonFair}`,
        jsonLd: [orgSchema],
      };
    }
    const name = supplierName(sup, lang);
    const where = sup.city ? sup.city[lang] : '';
    const what = sup.category ? sup.category[lang] : '';
    const products = (lang === 'ar' ? sup.productsAr : sup.productsEn) || '';
    const kind = sup.companyType ? COMPANY_TYPE_LABEL[sup.companyType][lang] : '';
    const title =
      lang === 'ar'
        ? `${name}${what ? ` — ${what}` : ''}${where ? ` من ${where}` : ''} | دليل الموردين`
        : `${name}${what ? ` — ${what}` : ''}${where ? ` from ${where}` : ''} | Supplier directory`;
    const description = (
      lang === 'ar'
        ? `${name}${kind ? `، ${kind}` : ''}${where ? ` في ${where}` : ''}${sup.foundedYear ? ` منذ ${sup.foundedYear}` : ''}.${products ? ` المنتجات: ${products}.` : ''} اطلب عرض سعر أو فحصاً ميدانياً عبر فريقنا في جوانزو.`
        : `${name}${kind ? `, ${kind.toLowerCase()}` : ''}${where ? ` in ${where}` : ''}${sup.foundedYear ? ` since ${sup.foundedYear}` : ''}.${products ? ` Products: ${products}.` : ''} Request a quote or a site check through our Guangzhou team.`
    ).slice(0, 300);
    return {
      lang,
      dir,
      title,
      description,
      canonicalPath,
      arPath,
      enPath,
      ogImage: sup.photo ? (sup.photo.startsWith('http') ? sup.photo : `${origin}${sup.photo}`) : `${origin}${ASSETS.cantonFair}`,
      jsonLd: [
        orgSchema,
        {
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: sup.nameEn,
          alternateName: [sup.nameAr, sup.nameZh].filter(Boolean),
          url: `${origin}${canonicalPath}`,
          ...(sup.foundedYear ? { foundingDate: String(sup.foundedYear) } : {}),
          ...(sup.city ? { address: { '@type': 'PostalAddress', addressLocality: sup.city.en, addressCountry: 'CN' } } : {}),
          ...(products ? { knowsAbout: products } : {}),
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: lang === 'ar' ? 'الرئيسية' : 'Home', item: `${origin}${localizePath('/', lang)}` },
            dirCrumb,
            { '@type': 'ListItem', position: 3, name, item: `${origin}${canonicalPath}` },
          ],
        },
      ],
    };
  }

  // Match Trade Intelligence & Tools Hub + All 6 Interactive Tools (/tools & /tools/*)
  const tradeToolPages: Record<
    string,
    {
      titleAr: string;
      descAr: string;
      titleEn: string;
      descEn: string;
      crumbAr: string;
      crumbEn: string;
      img: string;
      schemaType: 'WebApplication' | 'CollectionPage';
    }
  > = {
    '/tools': {
      titleAr: 'أدوات وأدلة التاجر للاستيراد من الصين (6 أدوات مجانية) | حول العالم',
      descAr: 'مركز بيانات التاجر من جوانزو: دليل مصانع معرض كانتون، تقويم المعارض الصينية بعناوين التاكسي الصينية، خريطة المدن الصناعية، حاسبة CBM، حاسبة الشهادات، ومنظّم رحلة العمل للصين.',
      titleEn: 'China Trade Intelligence & Importer Tools Hub (6 Free Tools) | Around Global',
      descEn: 'Free Guangzhou importer toolkit: Canton Fair verified factory finder, China exhibitions calendar with Chinese taxi addresses, industrial city hubs, CBM container calculator, readiness planner & trip planner.',
      crumbAr: 'أدوات وأدلة التاجر',
      crumbEn: 'Trade Tools & Directories',
      img: ASSETS.gulfPortsHub,
      schemaType: 'CollectionPage',
    },
    '/tools/china-exhibitions': {
      titleAr: 'دليل معارض الصين التجارية 2026 مع عناوين التاكسي بالصينية | حول العالم',
      descAr: 'تقويم أهم 14 معرضاً تجارياً وصناعياً في جوانزو وفوشان وشنغهاي وشينزين وإيوو ونينغبو مع المواعيد والقاعات وعنوان كل معرض بالصينية (中文) للنسخ بضغطة واحدة.',
      titleEn: 'China Trade Shows & Exhibitions Directory with Chinese Taxi Addresses | Around Global',
      descEn: 'Search 14 flagship China exhibitions across Guangzhou, Foshan, Shanghai, Shenzhen, Yiwu & Ningbo—complete with dates, venues, 1-click copy Chinese taxi addresses & interpreter booking.',
      crumbAr: 'دليل معارض الصين التجارية',
      crumbEn: 'China Exhibitions Directory',
      img: ASSETS.cantonFair,
      schemaType: 'WebApplication',
    },
    '/suppliers': {
      titleAr: 'دليل الموردين والمصانع الصينية — ابحث حسب المنتج والمدينة | حول العالم',
      descAr: 'ابحث في موردين ومصانع صينية حسب المنتج والمدينة ونوع الشركة، مع الموردين الذين زارهم فريقنا في جوانزو. اطلب عرض سعر أو فحصاً ميدانياً قبل الدفع.',
      titleEn: 'China Supplier & Factory Directory — Search by Product and City | Around Global',
      descEn: 'Search Chinese suppliers and factories by product, city and company type, including suppliers our Guangzhou team has visited. Request a quote or a site check before you pay.',
      crumbAr: 'دليل الموردين',
      crumbEn: 'Supplier directory',
      img: ASSETS.cantonFair,
      schemaType: 'CollectionPage',
    },
    '/tools/china-industrial-hubs': {
      titleAr: 'خريطة المدن الصناعية الصينية وقطاعات التصنيع (فوشان، جوانزو، شينزين، إيوو) | حول العالم',
      descAr: 'أين يُصنع منتجك فعلياً في الصين؟ دليل ميداني لأهم 8 مدن صناعية صينية، الأسواق المتخصصة، أقرب الموانئ، و6 قطاعات كبرى تشمل مواد البناء والطاقة الشمسية ومراكز البيانات وقطع الغيار.',
      titleEn: 'China Industrial Hubs & Manufacturing Sectors Map | Around Global',
      descEn: 'Interactive guide to China’s 8 key industrial clusters (Guangzhou, Foshan, Shenzhen, Guzhen, Shuitou, Yiwu, Ningbo, Shanghai), export ports, and 6 sourcing verticals.',
      crumbAr: 'خريطة المدن الصناعية الصينية',
      crumbEn: 'China Industrial Hubs Map',
      img: ASSETS.fourTracks,
      schemaType: 'CollectionPage',
    },
    '/tools/shipping-cbm-calculator': {
      titleAr: 'حاسبة الحجم CBM والحاوية (20ft / 40ft HQ) ومؤشر مسارات الشحن للخليج | حول العالم',
      descAr: 'احسب إجمالي الحجم CBM والوزن القائم والحجمي الجوي وحدّد أنسب حاوية لشحنتك من الصين مع تتبع أزمنة الإبحار من جوانزو إلى جدة والدمام وجبل علي وعدن والدار البيضاء.',
      titleEn: 'CBM Container Load Calculator & GCC Freight Corridors Tracker | Around Global',
      descEn: 'Multi-row CBM and container utilization calculator (LCL, 20ft GP, 40ft GP, 40ft HQ) plus active Guangzhou-to-Saudi, UAE, Yemen & North Africa ocean transit corridors.',
      crumbAr: 'حاسبة CBM ومسارات الشحن',
      crumbEn: 'CBM Calculator & Freight Lanes',
      img: ASSETS.seaAirRoutes,
      schemaType: 'WebApplication',
    },
    '/tools/china-trip-planner': {
      titleAr: 'منظّم رحلة العمل والزيارة الميدانية للصين (جوانزو وفوشان ومعرض كانتون) | حول العالم',
      descAr: 'خطّط لزيارتك التجارية إلى الصين: خطاب دعوة، استقبال مطار جوانزو، سيارة خاصة مع سائق، مترجم تجاري عربي صيني، ترشيح أحياء الفنادق، وتجميع العيّنات.',
      titleEn: 'China Business Trip & Field Support Planner (Guangzhou & Foshan) | Around Global',
      descEn: 'Configure your Guangzhou, Foshan & Canton Fair business trip: official invitation letter, airport pickup, private car & driver, bilingual interpreter, hotel zones & sample consolidation.',
      crumbAr: 'منظّم رحلة العمل للصين',
      crumbEn: 'China Business Trip Planner',
      img: ASSETS.guangzhouOffice,
      schemaType: 'WebApplication',
    },
    '/tools/import-readiness-calculator': {
      titleAr: 'حاسبة جاهزية الاستيراد من الصين — الشهادات وخط الشحن | حول العالم',
      descAr: 'أداة تفاعلية مجانية من مكتب جوانزو لتحديد الشهادات الجمركية المطلوبة (سابر، ECAS، COC)، نمط الحاوية الأنسب، والجدول الزمني التقديري لصفقتك قبل الشحن.',
      titleEn: 'China Import Readiness Calculator — Certificates & Container Plan | Around Global',
      descEn: 'Free interactive Guangzhou readiness tool to map mandatory certificates (SABER, ECAS, COC), recommended container mode, and estimated lead times before ordering.',
      crumbAr: 'حاسبة جاهزية الاستيراد',
      crumbEn: 'Import Readiness Calculator',
      img: ASSETS.readinessPlanner,
      schemaType: 'WebApplication',
    },
  };

  const matchedTool = tradeToolPages[basePath];
  if (matchedTool) {
    const tTitle = lang === 'ar' ? matchedTool.titleAr : matchedTool.titleEn;
    const tDesc = lang === 'ar' ? matchedTool.descAr : matchedTool.descEn;
    const breadcrumbList =
      basePath === '/tools'
        ? [
            breadcrumbHome,
            {
              '@type': 'ListItem',
              position: 2,
              name: lang === 'ar' ? matchedTool.crumbAr : matchedTool.crumbEn,
              item: `${origin}${canonicalPath}`,
            },
          ]
        : [
            breadcrumbHome,
            {
              '@type': 'ListItem',
              position: 2,
              name: lang === 'ar' ? 'أدوات وأدلة التاجر' : 'Trade Tools & Directories',
              item: `${origin}${localizePath('/tools', lang)}`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: lang === 'ar' ? matchedTool.crumbAr : matchedTool.crumbEn,
              item: `${origin}${canonicalPath}`,
            },
          ];

    return {
      lang,
      dir,
      title: tTitle,
      description: tDesc,
      canonicalPath,
      arPath,
      enPath,
      ogImage: `${origin}${matchedTool.img}`,
      jsonLd: [
        orgSchema,
        matchedTool.schemaType === 'WebApplication'
          ? {
              '@context': 'https://schema.org',
              '@type': 'WebApplication',
              name: tTitle,
              description: tDesc,
              url: `${origin}${canonicalPath}`,
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'All',
              image: `${origin}${matchedTool.img}`,
            }
          : {
              '@context': 'https://schema.org',
              '@type': 'CollectionPage',
              name: tTitle,
              description: tDesc,
              url: `${origin}${canonicalPath}`,
              image: `${origin}${matchedTool.img}`,
            },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbList,
        },
      ],
    };
  }

  const pageMeta: Record<string, { titleAr: string; descAr: string; titleEn: string; descEn: string; img?: string }> = {
    '/': {
      titleAr: 'حول العالم للاستيراد والتصدير — مكتب مشترياتك الخاص في الصين (جوانزو)',
      descAr: 'استورد من الصين بأمان تام منذ 2022: تحقق ميداني من المصانع، فحص قبل الشحن، شهادات سابر والمطابقة، تجميع الحاويات في جوانزو بسرية تامة.',
      titleEn: 'Around Global — Your Private Purchasing & China Sourcing Office in Guangzhou',
      descEn: 'Import from China safely since 2022: factory verification, piece-by-piece pre-shipment QC, SABER & conformity certificates, warehouse consolidation & NDA confidentiality.',
      img: ASSETS.heroClean,
    },
    '/services': {
      titleAr: 'جميع خدمات الاستيراد والفحص والشحن من الصين (9 خدمات) | حول العالم',
      descAr: 'اكتشف خدماتنا التسع في جوانزو: الحل الشامل، التحقق من المصانع، الفحص الميداني، الشحن والتجميع، شهادات سابر، العلامة الخاصة OEM، معرض كانتون، تجهيز الفلل، والمناقصات الحكومية.',
      titleEn: 'All 9 China Sourcing, QC, Villa & Tender Services | Around Global',
      descEn: 'Explore all 9 Guangzhou purchasing office services: one-stop sourcing, factory verification, field QC, consolidated shipping, SABER certificates, OEM trademark protection, Canton Fair, villa containers & government tenders.',
      img: ASSETS.warehouseHub,
    },
    '/how-we-work': {
      titleAr: 'كيف نعمل — رحلة صفقة محمية من جوانزو إلى مستودعك | حول العالم',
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
      img: ASSETS.fourTracks,
    },
    '/confidentiality': {
      titleAr: 'ميثاق السرية والأمان المالي (NDA) | حول العالم',
      descAr: 'صفقتك ومورّدوك سرّ بيننا: اتفاقية عدم إفشاء تلقائية، تحويلات عبر حساب الشركة الرسمي فقط، وتحقق مرئي مباشر من مكتب جوانزو.',
      titleEn: 'Confidentiality Vault & Financial Safety (NDA) | Around Global',
      descEn: 'Your deal and verified factories stay private: default NDA protection, official corporate bank transfers only, and live Guangzhou video verification.',
      img: ASSETS.securityVault,
    },
    '/case-studies': {
      titleAr: 'ملفات شحن مفتوحة ونماذج أعمال ميدانية | حول العالم',
      descAr: 'نماذج حقيقية لصفقات فحص وتجميع وشحن من جوانزو إلى الرياض ودبي وجدة وعدن والدار البيضاء مع حماية كاملة لهوية العملاء.',
      titleEn: 'Open Shipping Dossiers & Anonymized Case Studies | Around Global',
      descEn: 'Verified multi-factory consolidation, OEM, and villa furnishing dossiers shipped from Guangzhou to Riyadh, Dubai, Jeddah, Aden & Casablanca under strict NDA.',
      img: ASSETS.caseDossiers,
    },
    '/guides': {
      titleAr: 'مركز الأدلة الميدانية للاستيراد من الصين (8 أدلة شاملة) | حول العالم',
      descAr: 'أدلة عملية من جوانزو حول التحقق من المصانع، شهادة سابر، تسجيل العلامة OEM، تشطيب الفلل من فوشان، فحص الجودة، معرض كانتون، وشروط الشحن FOB وCIF وDDP.',
      titleEn: 'Field Intelligence SEO Hub — 8 China Import & Compliance Guides | Around Global',
      descEn: 'Practical Guangzhou playbooks covering factory audits, SABER certificates, China trademark protection, Foshan villa sourcing, pre-shipment QC, Canton Fair & Incoterms.',
      img: ASSETS.guideSaber,
    },
    '/privacy-policy': {
      titleAr: 'سياسة الخصوصية وحماية بيانات الصفقات (NDA) | حول العالم',
      descAr: 'تعرف على سياسة الخصوصية والسرية في حول العالم للاستيراد والتصدير: عدم إفشاء بيانات العملاء والموردين، وحصر المدفوعات في الحساب البنكي الرسمي للشركة.',
      titleEn: 'Privacy Policy & Commercial Confidentiality (NDA) | Around Global',
      descEn: 'Read Around Global’s privacy and confidentiality policy: strict client and supplier data protection, default NDA handling, and official corporate bank settlement only.',
      img: ASSETS.securityVault,
    },
    '/about': {
      titleAr: 'عن حول العالم للاستيراد والتصدير — مكتبنا في جوانزو منذ 2022',
      descAr: 'تأسست حول العالم عام 2022 في جوانزو بإشراف عبدالله الشريحي لخدمة أكثر من 1,000 عميل وتاجر وشحن أكثر من 370 حاوية مفحوصة.',
      titleEn: 'About Around Global — Founded in Guangzhou Since 2022',
      descEn: 'Founded in 2022 in Guangzhou and led by CEO Abdullah Alsharhi, serving 1,000+ traders and 370+ inspected containers with a trilingual team.',
      img: ASSETS.guangzhouOffice,
    },
    '/contact': {
      titleAr: 'تواصل مع مكتب جوانزو وابدأ صفقتك | حول العالم',
      descAr: 'تواصل مباشرة عبر واتساب +86 189 8894 9887 أو البريد الإلكتروني لبدء فحص أو توريد صفقتك القادمة من الصين.',
      titleEn: 'Contact Our Guangzhou Purchasing Office | Around Global',
      descEn: 'Reach our Arabic, Chinese, and English sourcing desk in Guangzhou on WhatsApp +86 189 8894 9887 or email to launch your shipment.',
      img: ASSETS.guangzhouOffice,
    },
  };

  const matched = pageMeta[basePath];

  if (!matched) {
    return {
      lang,
      dir,
      isNotFound: true,
      title:
        lang === 'ar'
          ? '404 — الصفحة غير موجودة | حول العالم للاستيراد والتصدير'
          : '404 — Page Not Found | Around Global Trading Co.',
      description:
        lang === 'ar'
          ? 'لم نجد الصفحة التي تبحث عنها. يمكنك العودة إلى الرئيسية، تصفح خدماتنا التسع في الصين، أو التواصل المباشر مع مكتبنا في جوانزو.'
          : 'The page you requested could not be found. Return to our Home page, browse all 9 China sourcing services, or message our Guangzhou desk.',
      canonicalPath,
      arPath,
      enPath,
      ogImage: `${origin}${ASSETS.heroClean}`,
      jsonLd: [orgSchema],
    };
  }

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
      ...(basePath === '/' || basePath === '/how-we-work' || basePath === '/confidentiality'
        ? [faqSchema]
        : []),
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
    // Escape "<" so text from the database can never close the script tag.
    .map((schema) => `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`)
    .join('\n    ');

  return [
    `<title>${escapeAttr(seo.title)}</title>`,
    `<meta name="description" content="${escapeAttr(seo.description)}" />`,
    ...(seo.isNotFound || seo.noindex ? [`<meta name="robots" content="noindex, follow" />`] : []),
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
