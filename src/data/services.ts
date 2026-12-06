import { ASSETS } from './assets.ts';

export type ServiceCategory = 'sourcing' | 'logistics' | 'flagship' | 'protection';

export interface ServiceStep {
  code: string;
  title: { ar: string; en: string };
  desc: { ar: string; en: string };
}

export interface FullServicePage {
  slug: string;
  code: string;
  category: ServiceCategory;
  badge?: { ar: string; en: string };
  title: { ar: string; en: string };
  subtitle: { ar: string; en: string };
  heroLead: { ar: string; en: string };
  seoTitle: { ar: string; en: string };
  seoDesc: { ar: string; en: string };
  image: string;
  ctaLabel: { ar: string; en: string };
  whatsappProjectId: string;
  highlights: Array<{
    title: { ar: string; en: string };
    desc: { ar: string; en: string };
  }>;
  steps: ServiceStep[];
  deliverables: { ar: string[]; en: string[] };
  relatedGuideSlugs: [string, string, string];
  relatedDossierId: 'AG-114' | 'AG-209' | 'CANTON';
  isVillaFlagship?: boolean;
  isGovTender?: boolean;
}

export const SERVICE_CATEGORIES: Array<{ id: 'all' | ServiceCategory; ar: string; en: string }> = [
  { id: 'all', ar: 'جميع الخدمات (9)', en: 'All Services (9)' },
  { id: 'sourcing', ar: 'البحث والفحص الميداني', en: 'Sourcing & Field QC' },
  { id: 'logistics', ar: 'الشحن والشهادات والجمارك', en: 'Logistics & Certificates' },
  { id: 'flagship', ar: 'الفلل والمشاريع الحكومية', en: 'Villas & Gov Tenders' },
  { id: 'protection', ar: 'العلامات OEM ومعرض كانتون', en: 'OEM Brands & Canton Fair' },
];

export const SERVICE_NAV_LABELS: Record<string, { ar: string; en: string }> = {
  'one-stop-solution': { ar: 'الحل المتكامل', en: 'One-Stop Solution' },
  'sourcing-verification': { ar: 'البحث والتحقق من المصانع', en: 'Factory Sourcing & Verification' },
  'quality-inspection': { ar: 'الفحص ومراقبة الجودة', en: 'Quality Inspection' },
  'shipping-logistics': { ar: 'الشحن والتجميع والتخزين', en: 'Shipping & Consolidation' },
  'certificates-customs-payments': { ar: 'الشهادات والجمارك والدفع', en: 'Certificates, Customs & Payments' },
  'brand-registration-china': { ar: 'تسجيل البراند في الصين', en: 'Brand Registration (OEM)' },
  'canton-fair-china-services': { ar: 'مرافقة معرض كانتون', en: 'Canton Fair Services' },
  'build-your-home-from-china': { ar: 'كل مواد بيتك في حاوية واحدة', en: 'Build Your Home in One Container' },
  'government-tenders': { ar: 'التوريد الحكومي والمناقصات', en: 'Government Tenders' },
};

export const VILLA_CHECKLIST_CATEGORIES = [
  {
    id: 'porcelain-marble',
    title: { ar: 'البورسلان والرخام والأرضيات', en: 'Porcelain Slabs, Marble & Flooring' },
    items: {
      ar: [
        'ألواح بورسلان مقاسات كبيرة (120×240 / 80×160)',
        'رخام طبيعي مقصوص حسب مخطط الأرضيات والدرج',
        'باركيه مقاوم للماء (SPC) وتكسيات الجدران',
        'فحص توحّد الدرجة اللونية (Shade & Caliber) لكل غرفة',
      ],
      en: [
        'Large-format porcelain slabs (120×240 / 80×160)',
        'Cut-to-plan natural marble for floors and staircases',
        'Waterproof SPC flooring and architectural wall cladding',
        'Room-by-room batch shade and caliber verification',
      ],
    },
  },
  {
    id: 'doors-windows',
    title: { ar: 'الأبواب الخشبية ونوافذ الألمنيوم', en: 'Wood Doors & Aluminum Windows' },
    items: {
      ar: [
        'أبواب WPC وأبواب سنديان وقشرة طبيعية بتصاميم خاصة',
        'نوافذ ألمنيوم دبل جلاس عازل للحرارة والصوت (Thermal Break)',
        'أبواب مداخل رئيسية فاخرة من الحديد المشغول والألمنيوم المصبوب',
        'كوالين ومفصلات ومقابض مطابقة لارتفاعات المخطط الهندسي',
      ],
      en: [
        'Custom-height WPC, solid oak, and natural veneer doors',
        'Thermal-break double-glazed aluminum windows & sliders',
        'Statement cast-aluminum and steel main villa entrance doors',
        'Heavy-duty architectural hinges, locks & matte hardware',
      ],
    },
  },
  {
    id: 'sanitary-kitchens',
    title: { ar: 'الأطقم الصحية والمطابخ والخزائن', en: 'Sanitaryware, Kitchens & Wardrobes' },
    items: {
      ar: [
        'مغاسل رخام معلّقة، مراحيض معلّقة، وبانيوهات مستقلة',
        'خلاطات وشاورات نحاس مطفي وأسود وذهبي مطفي باختبار ضغط المياه',
        'مطابخ ألمنيوم وألواح مقاومة للرطوبة مع أسطح كوارتز',
        'خزائن ملابس (Walk-in Closets) مصمّمة بدقة على مقاسات الغرف',
      ],
      en: [
        'Floating marble vanities, wall-hung WCs & freestanding tubs',
        'Brushed brass & matte mixers tested for pressure and seals',
        'Moisture-resistant aluminum kitchens with quartz countertops',
        'Custom walk-in wardrobes engineered to room dimensions',
      ],
    },
  },
  {
    id: 'lighting',
    title: { ar: 'الإنارة المعمارية والثريات والمفاتيح', en: 'Architectural Lighting & Chandeliers' },
    items: {
      ar: [
        'ثريات كريستال ومودرن للمجالس والمداخل ذات الأسقف المرتفعة',
        'إنارة مغناطيسية (Magnetic Track) وسبوت لايت مانع للتوهّج',
        'إنارة خارجية للواجهات والحدائق مقاومة للغبار والحرارة (IP65)',
        'مطابقة الجهد والتردد الخليجي (220V / 60Hz) وشهادات سابر',
      ],
      en: [
        'Double-height entrance & majlis architectural chandeliers',
        'Anti-glare recessed spotlights & magnetic track systems',
        'IP65 weather-sealed facade and landscape lighting',
        'GCC voltage/frequency compliance (220V / 60Hz) & SABER',
      ],
    },
  },
  {
    id: 'furniture-curtains',
    title: { ar: 'الأثاث والمجالس والستائر الفندقية', en: 'Furniture, Majlis & Hotel Drapery' },
    items: {
      ar: [
        'مجالس عربية ومودرن وكنب تفصيل من مصانع فوشان مباشرة',
        'طاولات طعام رخام، غرف نوم رئيسية، وقطع ضيافة فندقية',
        'ستائر بلاك أوت وشيفون مع محركات كهربائية ذكية',
        'تغليف فوم وأقفاص خشبية لحماية الزجاج والرخام داخل الحاوية',
      ],
      en: [
        'Custom majlis seating and sofas direct from Foshan factories',
        'Marble dining tables, master bedroom suites & accent pieces',
        'Blackout & sheer hotel drapery with motorized smart tracks',
        'Foam wrapping & timber crating for glass and stone transit',
      ],
    },
  },
] as const;

export const GOV_TENDER_COMMITMENTS = [
  {
    code: '01',
    title: { ar: 'مطابقة كراسة الشروط الفنية', en: 'Exact Tender Specification Compliance' },
    desc: {
      ar: 'مراجعة بنداً ببند لجميع المواصفات الفنية والمقاييس المعتمدة في كراسة الشروط قبل ترشيح المصنع المورّد.',
      en: 'Line-by-line technical audit of every BOQ item and mandatory standard before factory shortlisting.',
    },
  },
  {
    code: '02',
    title: { ar: 'عروض أسعار رسمية ومستندات تأهيل', en: 'Formal Quotations & Technical Dossiers' },
    desc: {
      ar: 'تجهيز عروض فنية وتجارية منظّمة مع كتالوجات المصانع وشهادات الجودة ISO وتفاصيل المنشأ لتسهيل الترسية.',
      en: 'Structured commercial/technical proposals complete with factory catalogs, ISO credentials, and origin data.',
    },
  },
  {
    code: '03',
    title: { ar: 'شهادات المطابقة والاختبارات المخبرية', en: 'Conformity Certificates & Lab Tests' },
    desc: {
      ar: 'استخراج شهادات SABER وSASO وG-Mark وECAS وCE وCOC وتقارير المختبرات المعتمدة قبل شحن أي دفعة.',
      en: 'Pre-sailing issuance of SABER, SASO, G-Mark, ECAS, CE, COC, and accredited laboratory test reports.',
    },
  },
  {
    code: '04',
    title: { ar: 'فحص ميداني وتوثيق قبل الشحن', en: 'Pre-Shipment Inspection & Audit Trail' },
    desc: {
      ar: 'تقارير فحص هندسية مصوّرة (+50 صورة وفيديو) من خط الإنتاج مع إشراف كامل على التحميل وختم الحاوية.',
      en: 'Photo-and-video field QC dossiers (50+ images) from the production floor plus supervised container sealing.',
    },
  },
  {
    code: '05',
    title: { ar: 'التزام صارم بالجدول الزمني والتوريد', en: 'Binding Production & Delivery Schedules' },
    desc: {
      ar: 'عقود مصنعية ملزمة بمواعيد تسليم ومتابعة أسبوعية ميدانية لمنع أي غرامات تأخير على المقاول الرئيسي.',
      en: 'Enforceable bilingual factory timelines with weekly floor checks to shield prime contractors from delay penalties.',
    },
  },
  {
    code: '06',
    title: { ar: 'ملف تخليص جمركي كامل وسرية تامة', en: 'Complete Clearance Pack & NDA Confidentiality' },
    desc: {
      ar: 'فواتير تجارية مصدّقة، قوائم تعبئة دقيقة، شهادات منشأ، وحماية كاملة لسرية المقاول والمورّدين.',
      en: 'Attested commercial invoices, precise packing lists, origin certificates, and strict NDA confidentiality.',
    },
  },
] as const;

export const FULL_SERVICES: FullServicePage[] = [
  {
    slug: 'one-stop-solution',
    code: '01',
    category: 'sourcing',
    title: {
      ar: 'الحل المتكامل للاستيراد من الصين (من الألف إلى الياء)',
      en: 'One-Stop China Sourcing Solution (A to Z)',
    },
    subtitle: {
      ar: 'مكتب مشترياتك الخاص في قوانغجو يدير الصفقة بالكامل في 6 خطوات موثّقة',
      en: 'Your private purchasing office in Guangzhou managing the entire deal in 6 verified steps',
    },
    heroLead: {
      ar: 'بدلاً من تشتيت وقتك ورأس مالك بين وسطاء متعددين وشركات شحن منفصلة، يجمع لك مكتب حول العالم في قوانغجو كامل رحلة الصفقة تحت سقف واحد: من التحقق من المصنع والعيّنات إلى التعاقد ومتابعة الإنتاج والفحص الميداني وشهادات المطابقة حتى وصول الحاوية لمستودعك — للصفقات والمشاريع الجادة وبسرية تامة.',
      en: 'Instead of juggling unverified brokers and fragmented freight forwarders, Around Global runs your entire China supply chain under one roof in Guangzhou—from factory verification and golden samples to contracting, QC, conformity certificates, and warehouse delivery for serious deals and projects.',
    },
    seoTitle: {
      ar: 'الحل المتكامل للاستيراد من الصين من الألف إلى الياء | حول العالم قوانغجو',
      en: 'One-Stop China Sourcing & Import Solution (A to Z) | Around Global',
    },
    seoDesc: {
      ar: 'مكتب مشترياتك الخاص في قوانغجو يدير صفقتك في الصين بالكامل: تحقق من المصانع، عيّنات، تعاقد، فحص قبل الشحن، شهادات سابر وشحن آمن بسرية تامة.',
      en: 'End-to-end private purchasing office in Guangzhou: direct factory verification, contracting, piece-by-piece QC, SABER certificates & consolidated shipping.',
    },
    image: ASSETS.journeyPath,
    ctaLabel: {
      ar: 'ابدأ صفقتك المتكاملة عبر واتساب',
      en: 'Start Your End-to-End Deal on WhatsApp',
    },
    whatsappProjectId: 'wholesale',
    highlights: [
      {
        title: { ar: 'نقطة مسؤولية واحدة في قوانغجو', en: 'Single Point of Accountability in Guangzhou' },
        desc: {
          ar: 'فريق عربي وصيني وإنجليزي يتابع المورّد والمستودع والميناء دون فجوات تواصل أو تبادل لوم.',
          en: 'One trilingual team overseeing factory, warehouse, and port with zero handoff gaps.',
        },
      },
      {
        title: { ar: 'صفر عمولات خفية من المصانع', en: 'Zero Hidden Factory Kickbacks' },
        desc: {
          ar: 'نتفاوض بصفّك وننقل لك السعر الفعلي للمصنع بوضوح كامل ووفق اتفاق مكتوب مسبقاً.',
          en: 'We negotiate strictly on your side with transparent, written terms agreed upfront.',
        },
      },
      {
        title: { ar: 'سرية مطلقة للمورّدين والصفقات', en: '100% Deal & Supplier Confidentiality' },
        desc: {
          ar: 'مصانعك المعتمدة وتفاصيل بضاعتك لا تُكشف لأي عميل آخر ولا تُنشر في أي منصة.',
          en: 'Your vetted factories and product specifications stay strictly confidential under default NDA.',
        },
      },
    ],
    steps: [
      {
        code: '01',
        title: { ar: 'دراسة الطلب والتحقق من المصانع', en: 'Specification Study & Factory Verification' },
        desc: {
          ar: 'استبعاد الوسطاء، فحص الرخص التجارية الصينية، ومقارنة 3 إلى 5 مصانع مباشرة.',
          en: 'Filtering out middlemen, auditing Chinese licenses, and benchmarking 3–5 real factories.',
        },
      },
      {
        code: '02',
        title: { ar: 'جمع وفحص العيّنات المرجعية', en: 'Golden Sample Collection & Evaluation' },
        desc: {
          ar: 'مطابقة الخامات والأبعاد والوظيفة واعتماد العيّنة المرجعية قبل التعاقد.',
          en: 'Testing material grade, dimensions, and function to lock your golden reference sample.',
        },
      },
      {
        code: '03',
        title: { ar: 'التعاقد الرسمي والدفع الآمن', en: 'Official Contracting & Safe Payment' },
        desc: {
          ar: 'صياغة عقد ثنائي اللغة يحفظ المواصفات والمواعيد وتحويل العربون عبر حساب الشركة الرسمي.',
          en: 'Bilingual factory contract locking specs and lead times, funded via official company account.',
        },
      },
      {
        code: '04',
        title: { ar: 'متابعة التصنيع على أرض المصنع', en: 'Mid-Production Factory Follow-Up' },
        desc: {
          ar: 'زيارات ميدانية أثناء الإنتاج للتأكد من الالتزام بالخامات والجدول الزمني.',
          en: 'On-site factory checks during mass production to eliminate drift and delays.',
        },
      },
      {
        code: '05',
        title: { ar: 'الفحص قبل الشحن وإصدار الشهادات', en: 'Pre-Shipment QC & Conformity Certificates' },
        desc: {
          ar: 'تقرير فحص مصوّر (+50 صورة) قبل الدفعة النهائية، وإصدار SABER / ECAS / COC.',
          en: '50+ photo inspection dossier before final balance plus SABER / ECAS / COC issuance.',
        },
      },
      {
        code: '06',
        title: { ar: 'تجميع المستودع والشحن حتى مستودعك', en: 'Warehouse Consolidation & Delivery' },
        desc: {
          ar: 'تجميع متعدد المصانع في قوانغجو، إشراف التحميل وختم الحاوية، وشحن بحري/جوي حتى الوصول.',
          en: 'Multi-factory consolidation in Guangzhou, supervised container sealing, and freight to destination.',
        },
      },
    ],
    deliverables: {
      ar: [
        'جدول مقارنة فني وسعري مباشر من المصانع الموثّقة',
        'عقد تصنيع رسمي باللغتين الصينية والإنجليزية',
        'تقرير فحص ميداني PDF مصوّر (+50 صورة وفيديو)',
        'شهادات المطابقة (SABER / ECAS / COC) وبوليصة الشحن الكاملة',
      ],
      en: [
        'Side-by-side direct factory quotation and spec matrix',
        'Binding bilingual manufacturing and delivery contract',
        '50+ photo & video pre-shipment field inspection PDF',
        'Conformity certificates (SABER / ECAS / COC) & full shipping docs',
      ],
    },
    relatedGuideSlugs: [
      '7-costly-mistakes-importing-from-china',
      'factory-vs-trading-company-china',
      'fob-cif-ddp-fcl-lcl-explained-arab-importers',
    ],
    relatedDossierId: 'AG-209',
  },
  {
    slug: 'sourcing-verification',
    code: '02',
    category: 'sourcing',
    title: {
      ar: 'البحث والتحقق الميداني من المصانع والموردين',
      en: 'Direct Factory Sourcing & Supplier Verification',
    },
    subtitle: {
      ar: 'نفرّق بين المصنع الحقيقي والوسيط قبل تحويل أي عربون',
      en: 'Real manufacturer vs. middleman auditing before any deposit is wired',
    },
    heroLead: {
      ar: 'أكثر من نصف الخسائر في الاستيراد من الصين تبدأ بالتعامل مع وسيط يقدّم نفسه كمصنع. فريقنا في قوانغجو وفوشان وإيوو يتحقق من السجل الرسمي الصيني (USCC)، يزور خط الإنتاج ميدانياً، ويفحص العيّنات المرجعية لتتعاقد مع المصنع الحقيقي مباشرة.',
      en: 'Most China sourcing losses begin when an importer wires a deposit to a broker posing as a factory. Our ground team across Guangzhou, Foshan, and Yiwu audits official Chinese business registries, walks the actual production line, and verifies golden samples first.',
    },
    seoTitle: {
      ar: 'البحث والتحقق من المصانع الحقيقية في الصين | حول العالم قوانغجو',
      en: 'China Factory Sourcing & Supplier Verification Audit | Around Global',
    },
    seoDesc: {
      ar: 'التحقق من الرخصة التجارية الصينية، زيارة خطوط الإنتاج، استبعاد الوسطاء، ومقارنة العيّنات من المصانع المباشرة في الصين قبل دفع أي عربون.',
      en: 'Chinese business license audits, on-site factory visits, middleman filtering, and verified golden sample procurement before wiring any deposit.',
    },
    image: ASSETS.comparisonSplit,
    ctaLabel: {
      ar: 'اطلب التحقق من موردك أو البحث عن مصنع',
      en: 'Verify a Supplier or Source Direct Factories',
    },
    whatsappProjectId: 'wholesale',
    highlights: [
      {
        title: { ar: 'تدقيق السجل الرسمي الصيني (USCC)', en: 'Official Chinese Registry Audit (USCC)' },
        desc: {
          ar: 'فحص نطاق النشاط التصنيعي، رأس المال المسجّل، وتاريخ القضايا التجارية قبل التفاوض.',
          en: 'Verifying manufacturing scope, registered capital, and commercial litigation history.',
        },
      },
      {
        title: { ar: 'زيارة ميدانية لخط الإنتاج', en: 'Physical Production-Floor Walk' },
        desc: {
          ar: 'التأكد من وجود الآلات والعمالة ومخزون المواد الخام ومطابقة الحساب البنكي القانوني.',
          en: 'Confirming active machinery, raw material stock, and matching legal corporate bank details.',
        },
      },
      {
        title: { ar: 'تجميع ومقارنة العيّنات في قوانغجو', en: 'Consolidated Sample Audit in Guangzhou' },
        desc: {
          ar: 'نجمع عيّنات عدة مصانع في مكتبنا ونقارن الجودة ونرسل لك الأفضل في طرد واحد.',
          en: 'We collect competing factory samples at our office, compare build quality, and courier the best.',
        },
      },
    ],
    steps: [
      {
        code: '01',
        title: { ar: 'استلام المواصفات أو روابط الموردين', en: 'Receive Your Specs or Supplier Links' },
        desc: {
          ar: 'سواء كان لديك مورد تريد فحصه أو منتج تبحث عن مصنعه المباشر، نبدأ التحليل الفني فوراً.',
          en: 'Whether auditing an existing contact or sourcing fresh factories, we launch technical screening immediately.',
        },
      },
      {
        code: '02',
        title: { ar: 'التحقق القانوني وفرز المصانع المباشرة', en: 'Legal Screening & Direct Factory Shortlist' },
        desc: {
          ar: 'استبعاد شركات الوساطة وحصر المصانع المتخصصة فعلياً في خط منتجك.',
          en: 'Eliminating trading companies and shortlisting specialized manufacturers for your category.',
        },
      },
      {
        code: '03',
        title: { ar: 'الزيارة الميدانية والتفاوض بالصينية', en: 'On-Site Visit & Native Negotiation' },
        desc: {
          ar: 'فحص المصنع بالصور والفيديو الحي والتفاوض المباشر على الشروط والمواصفات.',
          en: 'Live photo/video factory verification and direct Mandarin commercial negotiation.',
        },
      },
      {
        code: '04',
        title: { ar: 'اعتماد العيّنة المرجعية والختم', en: 'Golden Sample Sign-Off & Seal' },
        desc: {
          ar: 'الاحتفاظ بنسخة مختومة من العيّنة المرجعية في مكتب قوانغجو لمطابقة الإنتاج عليها لاحقاً.',
          en: 'Retaining a sealed reference sample in our Guangzhou office to benchmark future mass production.',
        },
      },
    ],
    deliverables: {
      ar: [
        'تقرير تحقق من الرخصة التجارية والسجل الرسمي الصيني',
        'جدول مقارنة مفصّل لـ 3 إلى 5 مصانع حقيقية',
        'صور وفيديوهات حية من خط الإنتاج ومستودع المصنع',
        'عيّنات مرجعية مفحوصة ومختومة قبل التعاقد',
      ],
      en: [
        'Official Chinese business license and registry audit report',
        'Detailed comparison sheet of 3–5 verified direct manufacturers',
        'Live photos and walkthrough video from the factory floor',
        'Inspected and sealed golden reference samples before contracting',
      ],
    },
    relatedGuideSlugs: [
      'factory-vs-trading-company-china',
      '7-costly-mistakes-importing-from-china',
      'pre-shipment-inspection-china-checklist',
    ],
    relatedDossierId: 'AG-209',
  },
  {
    slug: 'quality-inspection',
    code: '03',
    category: 'sourcing',
    title: {
      ar: 'الفحص الميداني ومراقبة الجودة قبل الشحن (QC)',
      en: 'Pre-Shipment Field Inspection & Quality Control (QC)',
    },
    subtitle: {
      ar: 'نفتح الصناديق ونطابق العيّنة قطعةً بقطعة قبل إطلاق الدفعة النهائية',
      en: 'Cartons opened and checked against your golden sample before final payment is released',
    },
    heroLead: {
      ar: 'فخ «العيّنة الممتازة والإنتاج الرديء» ينتهي عندما يكون لك مفتش ميداني على أرض المصنع. نرافق إنتاجك منذ البداية ونُجري فحصاً دقيقاً للمقاسات والخامات والتشغيل والتغليف والباركود، ونرسل لك تقريراً مصوّراً (+50 صورة وفيديو) قبل الموافقة على الدفعة النهائية وإغلاق الحاوية.',
      en: 'The classic trap of a flawless sample followed by a substandard mass run ends when your own QC engineers inspect the factory floor. We verify dimensions, finish, electrical/functional performance, and export packing—delivering a 50+ photo & video report before any final balance is paid.',
    },
    seoTitle: {
      ar: 'فحص الجودة ومراقبة البضائع قبل الشحن في الصين | حول العالم',
      en: 'Pre-Shipment Quality Inspection (QC) in China | Around Global',
    },
    seoDesc: {
      ar: 'فحص ميداني في مصانع الصين: تدقيق المصنع، متابعة الإنتاج، تقرير فحص +50 صورة وفيديو قبل الدفعة النهائية، والإشراف على تحميل وختم الحاوية.',
      en: 'On-site China factory audits, mid-production checks, 50+ photo & video pre-shipment QC reports before final payment, and container loading supervision.',
    },
    image: ASSETS.inspectionLab,
    ctaLabel: {
      ar: 'احجز فحصاً ميدانياً لشحنتك الآن',
      en: 'Book a Pre-Shipment Inspection Now',
    },
    whatsappProjectId: 'wholesale',
    highlights: [
      {
        title: { ar: 'فحص الأبعاد والخامات واللون', en: 'Dimensions, Material & Batch Shade Check' },
        desc: {
          ar: 'مطابقة السماكة والوزن وتوحّد اللون (مثل البورسلان والرخام والأثاث) أمام العيّنة المرجعية.',
          en: 'Checking thickness, weight, and batch color uniformity directly against your golden sample.',
        },
      },
      {
        title: { ar: 'اختبارات التشغيل والجهد الخليجي', en: 'Functional & GCC Voltage Testing' },
        desc: {
          ar: 'التأكد من الأداء التشغيلي ومطابقة الجهد والتردد (220V / 60Hz) والملحقات التقنية.',
          en: 'Verifying live operation, 220V / 60Hz compliance, accessories, and technical spec plates.',
        },
      },
      {
        title: { ar: 'إشراف تحميل الحاوية وختم القفل', en: 'Container Loading & Bolt-Seal Verification' },
        desc: {
          ar: 'فحص جفاف الحاوية، مطابقة عدد الكراتين لقائمة التعبئة، وتوثيق رقم الختم الجمركي بالصور.',
          en: 'Inspecting container integrity, reconciling carton counts, and photographing the customs seal.',
        },
      },
    ],
    steps: [
      {
        code: '01',
        title: { ar: 'تدقيق المصنع قبل التصنيع', en: 'Pre-Production Factory Readiness Audit' },
        desc: {
          ar: 'فحص الخامات المورّدة لخط الإنتاج ومطابقتها للعقد قبل قص أو تشكيل أول قطعة.',
          en: 'Inspecting raw materials and tooling before the production run begins.',
        },
      },
      {
        code: '02',
        title: { ar: 'فحص منتصف الإنتاج (DUPRO)', en: 'During-Production Check (DUPRO)' },
        desc: {
          ar: 'اكتشاف أي انحراف في المقاس أو التشطيب مبكراً وتصحيحه قبل اكتمال الكمية.',
          en: 'Catching dimensional or finish defects early while corrective action is fast.',
        },
      },
      {
        code: '03',
        title: { ar: 'الفحص النهائي قبل الشحن (PSI)', en: 'Final Pre-Shipment Inspection (PSI)' },
        desc: {
          ar: 'سحب عينات عشوائية وفق معايير AQL وفتح الكراتين واختبار التغليف والباركود وبلد المنشأ.',
          en: 'AQL random sampling, carton opening, drop-test check, barcode and Made-in-China audit.',
        },
      },
      {
        code: '04',
        title: { ar: 'تقرير القرار (قبول / تعديل) وختم الحاوية', en: 'Pass/Rework Verdict & Container Seal' },
        desc: {
          ar: 'تستلم التقرير الكامل لتعتمد إطلاق الدفعة النهائية، ثم نشرف على التحميل حتى إغلاق الباب.',
          en: 'You review the full dossier to authorize final balance release, followed by supervised loading.',
        },
      },
    ],
    deliverables: {
      ar: [
        'تقرير فحص ميداني PDF مفصّل (+50 صورة عالية الدقة)',
        '3 إلى 5 مقاطع فيديو حية لاختبارات التشغيل والقياسات',
        'قائمة بالملاحظات والتعديلات المطلوبة وإعادة الفحص عند الحاجة',
        'توثيق مصوّر لتحميل الحاوية ورقم الختم الجمركي',
      ],
      en: [
        'Structured PDF field inspection dossier (50+ high-res photos)',
        '3–5 live factory videos showing functional and dimensional checks',
        'Defect log with mandatory factory rework verification if needed',
        'Container loading sequence photos and customs bolt-seal proof',
      ],
    },
    relatedGuideSlugs: [
      'pre-shipment-inspection-china-checklist',
      'factory-vs-trading-company-china',
      '7-costly-mistakes-importing-from-china',
    ],
    relatedDossierId: 'AG-114',
  },
  {
    slug: 'shipping-logistics',
    code: '04',
    category: 'logistics',
    title: {
      ar: 'الشحن والتجميع والتخزين المركزي في قوانغجو',
      en: 'Guangzhou Consolidation Warehouse & Global Shipping',
    },
    subtitle: {
      ar: 'اشترِ من 10 مصانع، وجمّعها وافحصها واشحنها في حاوية واحدة (FCL / LCL / Air / DDP)',
      en: 'Buy from 10 factories, inspect, repack, and ship in one engineered container (FCL / LCL / Air / DDP)',
    },
    heroLead: {
      ar: 'مستودعنا المركزي في قوانغجو هو نقطة التجميع الذكية لكل مشترياتك من مختلف المدن الصينية. نستلم البضائع من عدة مصانع، نفحص سلامة الكراتين، نُدعّم التغليف التصديري للقطع القابلة للكسر، ونهندس توزيع الأوزان داخل الحاوية مع خيارات شحن بحري (FCL/LCL) وجوي وسريع بنظام FOB أو CIF أو DDP.',
      en: 'Our central Guangzhou hub consolidates orders from factories across China into one safe shipment. We receive every delivery, re-inspect cartons, reinforce export crating for fragile slabs or glass, and engineer weight-balanced loading across FCL, LCL, Air, Express, FOB, CIF, and DDP.',
    },
    seoTitle: {
      ar: 'مستودع التجميع والشحن البحري والجوي من قوانغجو | حول العالم',
      en: 'Guangzhou Warehouse Consolidation & FCL/LCL/Air Shipping | Around Global',
    },
    seoDesc: {
      ar: 'تجميع البضائع من عدة مصانع صينية في مستودع قوانغجو، إعادة التغليف، والشحن البحري (FCL/LCL) والجوي والسريع بشروط FOB وCIF وDDP.',
      en: 'Multi-factory consolidation at our Guangzhou warehouse, reinforced export packing, and FCL, LCL, Air, Express shipping on FOB, CIF, or DDP terms.',
    },
    image: ASSETS.warehouseHub,
    ctaLabel: {
      ar: 'خطّط لتجميع وشحن حاويتك من قوانغجو',
      en: 'Plan Your Guangzhou Consolidation & Shipment',
    },
    whatsappProjectId: 'wholesale',
    highlights: [
      {
        title: { ar: 'تجميع من عدة مدن ومصانع', en: 'Multi-City, Multi-Factory Consolidation' },
        desc: {
          ar: 'استلام منظّم من فوشان وإيوو وشينزين وقوانغجو مع جرد فوري وإشعارك فور وصول كل شحنة.',
          en: 'Scheduled receiving from Foshan, Yiwu, Shenzhen, and Guangzhou with instant inventory sign-in.',
        },
      },
      {
        title: { ar: 'تدعيم التغليف وهندسة التحميل', en: 'Export Repacking & Load Engineering' },
        desc: {
          ar: 'أقفاص خشبية للرخام والزجاج وتوزيع متوازن للأحمال الثقيلة والخفيفة لمنع الكسر في البحر.',
          en: 'Timber crating for glass/stone and weight-balanced stowage eliminating maritime breakage.',
        },
      },
      {
        title: { ar: 'مرونة كاملة في أنماط الشحن', en: 'Full Shipping Mode Flexibility' },
        desc: {
          ar: 'حاويات كاملة 20ft/40ft HQ، شحن جزئي LCL، شحن جوي وسريع، وخيارات FOB / CIF / DDP.',
          en: '20ft & 40ft HQ FCL, LCL consolidation, air cargo, express courier, and FOB / CIF / DDP.',
        },
      },
    ],
    steps: [
      {
        code: '01',
        title: { ar: 'استلام وجرد الشحنات في مستودع قوانغجو', en: 'Receiving & Intake Audit in Guangzhou' },
        desc: {
          ar: 'فحص العدد والوزن والحجم الفعلي (CBM) فور وصول شاحنات المصانع إلى مستودعنا.',
          en: 'Verifying carton count, gross weight, and exact CBM as factory trucks unload at our bay.',
        },
      },
      {
        code: '02',
        title: { ar: 'تدعيم التغليف وتوحيد علامات الشحن', en: 'Export Reinforcement & Unified Shipping Marks' },
        desc: {
          ar: 'توحيد ملصقات الكراتين والباركود وإضافة الحماية الخشبية والماصة للرطوبة للرحلات البحرية.',
          en: 'Standardizing carton labels, adding moisture desiccants, and crating delicate items.',
        },
      },
      {
        code: '03',
        title: { ar: 'حجز الخط الملاحي وإصدار المستندات الموحدة', en: 'Carrier Booking & Unified Documentation' },
        desc: {
          ar: 'دمج فواتير وقوائم تعبئة المصانع في ملف تصدير وجمركة موحّد يسهل التخليص في بلدك.',
          en: 'Consolidating supplier invoices and packing lists into one clean export/customs dossier.',
        },
      },
      {
        code: '04',
        title: { ar: 'إشراف التحميل والمتابعة حتى التسليم', en: 'Supervised Loading & Transit Tracking' },
        desc: {
          ar: 'توثيق مراحل التحميل بالصور والفيديو ومتابعة الباخرة حتى الفسح والتسليم.',
          en: 'Photo/video loading log and proactive vessel tracking through destination port release.',
        },
      },
    ],
    deliverables: {
      ar: [
        'تقرير استلام وجرد فعلي (CBM والوزن) من مستودع قوانغجو',
        'قائمة تعبئة وفاتورة تجارية موحّدة لجميع المصانع',
        'صور وفيديو هندسة التحميل ورقم القفل الجمركي',
        'بوليصة الشحن البحرية أو الجوية (B/L أو AWB) وتتبع الرحلة',
      ],
      en: [
        'Guangzhou warehouse receiving report with exact CBM & weight',
        'Unified commercial invoice & packing list across all factories',
        'Container loading photo/video log and customs bolt seal proof',
        'Ocean Bill of Lading (B/L) or Air Waybill (AWB) with live tracking',
      ],
    },
    relatedGuideSlugs: [
      'fob-cif-ddp-fcl-lcl-explained-arab-importers',
      'saber-certificate-china-import-mistakes',
      'pre-shipment-inspection-china-checklist',
    ],
    relatedDossierId: 'AG-209',
  },
  {
    slug: 'certificates-customs-payments',
    code: '05',
    category: 'logistics',
    title: {
      ar: 'شهادات المطابقة وسابر والتخليص ودفع الموردين بأمان',
      en: 'Conformity Certificates (SABER/ECAS), Customs & Safe Supplier Payments',
    },
    subtitle: {
      ar: 'نُصدر الشهادات قبل إبحار الباخرة ونُمرّر مدفوعاتك حصراً عبر حساب الشركة الرسمي',
      en: 'Certificates issued pre-sailing & supplier payments routed strictly via our official corporate account',
    },
    heroLead: {
      ar: 'توقّف الحاوية في الجمارك أو تحويل دفعة إلى حساب غير موثّق هما أخطر عقبتين أمام التاجر. نُصنّف رموز HS Code بدقة، ونُصدر شهادات SABER وSASO وG-Mark وECAS وCE وFCC وRoHS وFDA وCOC وشهادة المنشأ قبل الإبحار، ونتولى دفع الموردين في الصين بمستندات رسمية وحماية مالية كاملة.',
      en: 'Port detention and unsafe supplier wires are two of the costliest risks in China trade. We audit HS Codes early, issue SABER, SASO, G-Mark, ECAS, CE, FCC, RoHS, FDA, COC, and Certificates of Origin pre-sailing, and settle verified factories strictly through our registered corporate bank account.',
    },
    seoTitle: {
      ar: 'إصدار شهادات سابر والمطابقة ودفع الموردين في الصين بأمان | حول العالم',
      en: 'SABER, SASO, ECAS, COC Certificates & Safe China Payments | Around Global',
    },
    seoDesc: {
      ar: 'إصدار شهادات سابر PCoC وSCoC وSASO وG-Mark وECAS وCE وCOC قبل الشحن، مع سداد الموردين في الصين حصراً عبر حساب الشركة الرسمي.',
      en: 'Pre-sailing SABER (PCoC/SCoC), SASO, G-Mark, ECAS, CE, FCC, RoHS, FDA & COC certification plus safe corporate bank supplier settlement in China.',
    },
    image: ASSETS.seaAirRoutes,
    ctaLabel: {
      ar: 'استفسر عن شهادات منتجك وتأمين الدفع',
      en: 'Check Required Certificates & Safe Payment',
    },
    whatsappProjectId: 'wholesale',
    highlights: [
      {
        title: { ar: 'تغطية شاملة لشهادات الأسواق العربية والعالمية', en: 'Full Arab & International Compliance Suite' },
        desc: {
          ar: 'SABER (PCoC & SCoC)، SASO، G-Mark، ECAS، EQM، CE، FCC، RoHS، FDA، COC، وشهادة المنشأ.',
          en: 'SABER (PCoC & SCoC), SASO, G-Mark, ECAS, EQM, CE, FCC, RoHS, FDA, COC & Certificate of Origin.',
        },
      },
      {
        title: { ar: 'سداد الموردين عبر حساب الشركة الرسمي فقط', en: 'Official Corporate Bank Settlement Only' },
        desc: {
          ar: 'لا حسابات شخصية أبداً؛ كل دفعة للمصنع موثّقة بعقد رسمي ولا تُطلق الدفعة الأخيرة إلا بعد الفحص.',
          en: 'Zero personal accounts; every factory payout is contract-backed and final balance awaits QC pass.',
        },
      },
      {
        title: { ar: 'تدقيق استباقي لرموز HS Code وبلد المنشأ', en: 'Proactive HS Code & Origin Label Audit' },
        desc: {
          ar: 'نراجع الملصقات الدائمة (Made in China) وتوافق الفاتورة مع الشهادات قبل إغلاق الحاوية.',
          en: 'Checking permanent country-of-origin markings and invoice alignment before container sealing.',
        },
      },
    ],
    steps: [
      {
        code: '01',
        title: { ar: 'تصنيف HS Code وتحديد اللوائح الفنية', en: 'HS Code Classification & Regulation Check' },
        desc: {
          ar: 'معرفة الشهادات والاختبارات المخبرية المطلوبة لكل صنف قبل بدء الإنتاج.',
          en: 'Mapping exact technical regulations and lab tests per SKU prior to production.',
        },
      },
      {
        code: '02',
        title: { ar: 'التنسيق مع المختبرات وجهات التقويم المعتمدة', en: 'Accredited Lab Testing & PCoC Issuance' },
        desc: {
          ar: 'إجراء الاختبارات المطلوبة في الصين واستخراج شهادات المطابقة للمنتجات (PCoC / ECAS / CE).',
          en: 'Managing Chinese lab testing and obtaining product conformity approvals.',
        },
      },
      {
        code: '03',
        title: { ar: 'تنظيم الدفعات الآمنة للمصانع باليوان أو الدولار', en: 'Protected Multi-Factory Payment Settlement' },
        desc: {
          ar: 'إدارة دفعاتك لمصانع متعددة بحوالة واحدة منظمة وإيصالات رسمية موثقة.',
          en: 'Settling multiple Chinese suppliers via controlled, receipt-backed corporate disbursements.',
        },
      },
      {
        code: '04',
        title: { ar: 'إصدار شهادة الإرسالية (SCoC) وشهادة المنشأ', en: 'SCoC, COC & Certificate of Origin Release' },
        desc: {
          ar: 'استكمال كامل ملف التخليص الجمركي وإرساله لك ولمخلّصك قبل وصول السفينة.',
          en: 'Delivering the complete customs clearance dossier before your vessel reaches port.',
        },
      },
    ],
    deliverables: {
      ar: [
        'جدول رموز HS Code والشهادات الإلزامية لكل صنف في الشحنة',
        'شهادات المطابقة والإرسالية المعتمدة (SABER / ECAS / COC / CE)',
        'شهادة المنشأ المصدّقة والفاتورة التجارية وقائمة التعبئة الدقيقة',
        'إيصالات رسمية موثقة لجميع التحويلات والدفعات للمصانع',
      ],
      en: [
        'Per-SKU HS Code and mandatory compliance checklist',
        'Issued conformity & shipment certificates (SABER / ECAS / COC / CE)',
        'Attested Certificate of Origin, commercial invoice & packing list',
        'Official corporate payment receipts for every supplier disbursement',
      ],
    },
    relatedGuideSlugs: [
      'saber-certificate-china-import-mistakes',
      'fob-cif-ddp-fcl-lcl-explained-arab-importers',
      '7-costly-mistakes-importing-from-china',
    ],
    relatedDossierId: 'AG-209',
  },
  {
    slug: 'brand-registration-china',
    code: '06',
    category: 'protection',
    title: {
      ar: 'تسجيل وحماية العلامة التجارية في الصين والتصنيع الخاص (OEM)',
      en: 'China Trademark Protection & Private-Label Manufacturing (OEM)',
    },
    subtitle: {
      ar: 'احمِ علامتك وقوالبك وفق نظام الأسبقية الصيني وصنّع منتجك بسرية مطلقة',
      en: 'Protect your mark under China’s first-to-file system & manufacture OEM under strict NDA',
    },
    heroLead: {
      ar: 'الصين تعمل بنظام «الأسبقية في التسجيل» (First-to-File)؛ تسجيل علامتك في بلدك لا يحمي شحناتك من النسخ أو الاحتجاز في الجمارك الصينية. نساعدك على تسجيل وحماية علامتك داخل الصين، وصياغة عقود عدم إفشاء وعدم نسخ (NNN/NDA) تحمي قوالبك الخاصة، مع إدارة تصنيع وتغليف علامتك التجارية (OEM) من العيّنة حتى الحاوية.',
      en: 'China operates strictly under a first-to-file trademark regime—home-market registration will not stop third-party squatting or export customs holds. We coordinate China trademark protection, enforceable bilingual NNN/NDA mold-ownership contracts, and full private-label OEM manufacturing and packaging.',
    },
    seoTitle: {
      ar: 'تسجيل العلامة التجارية في الصين والتصنيع بعلامة خاصة OEM | حول العالم',
      en: 'China Trademark Registration & Private-Label OEM Sourcing | Around Global',
    },
    seoDesc: {
      ar: 'حماية العلامة التجارية في الصين قبل التصنيع، عقود NNN/NDA لحماية القوالب والتصاميم، وتصنيع وتغليف منتجات OEM بسرية تامة عبر مكتب قوانغجو.',
      en: 'Protect your brand under China’s first-to-file rule, enforce NNN/NDA mold ownership contracts, and run private-label OEM production safely from Guangzhou.',
    },
    image: ASSETS.brandOem,
    ctaLabel: {
      ar: 'ابدأ حماية وتصنيع علامتك الخاصة (OEM)',
      en: 'Protect & Manufacture Your Private Brand (OEM)',
    },
    whatsappProjectId: 'oem',
    highlights: [
      {
        title: { ar: 'تسجيل وحماية العلامة داخل الصين', en: 'China First-to-File Trademark Protection' },
        desc: {
          ar: 'فحص الفئات الصينية الفرعية والتقديم الرسمي لحماية اسمك وشعارك من التسجيل المسبق.',
          en: 'Searching Chinese subclasses and filing official protection before factories see your artwork.',
        },
      },
      {
        title: { ar: 'عقود NNN/NDA وملكية القوالب الخاصة', en: 'Binding NNN/NDA & Tooling Ownership' },
        desc: {
          ar: 'عقود بالصينية تمنع المصنع من بيع تصميمك أو استخدام قوالبك (Molds) لأي منافس.',
          en: 'Enforceable Chinese contracts preventing factories from copying or reselling your custom molds.',
        },
      },
      {
        title: { ar: 'إشراف كامل على التغليف والباركود', en: 'Retail Packaging, Print & Barcode Supervision' },
        desc: {
          ar: 'مطابقة ألوان الطباعة (Pantone)، التغليف الفاخر، والباركود ومتطلبات التجزئة الخليجية.',
          en: 'Auditing Pantone color accuracy, retail box quality, barcodes, and GCC labeling standards.',
        },
      },
    ],
    steps: [
      {
        code: '01',
        title: { ar: 'فحص العلامة وتحديد فئات الحماية في الصين', en: 'Trademark Search & China Subclass Filing' },
        desc: {
          ar: 'التأكد من خلو العلامة وتأمين ملف التسجيل داخل الصين بالتوازي مع تطوير المنتج.',
          en: 'Clearing trademark availability and initiating China protection alongside product development.',
        },
      },
      {
        code: '02',
        title: { ar: 'توقيع اتفاقية NNN/NDA وتطوير العيّنة OEM', en: 'NNN/NDA Execution & OEM Prototype' },
        desc: {
          ar: 'حماية التصاميم والرسومات الهندسية وتصنيع القالب والعيّنة الأولى وفق مواصفاتك.',
          en: 'Locking IP terms prior to tooling and approving the first customized OEM prototype.',
        },
      },
      {
        code: '03',
        title: { ar: 'اعتماد العبوة والطباعة والباركود', en: 'Packaging Proof & Barcode Sign-Off' },
        desc: {
          ar: 'مراجعة عينات الطباعة الفعلية واللغة العربية/الإنجليزية على العبوة قبل الإنتاج التجاري.',
          en: 'Checking physical print proofs and bilingual Arabic/English packaging before mass run.',
        },
      },
      {
        code: '04',
        title: { ar: 'الفحص الدقيق والشحن بسرية تامة', en: 'Batch QC & Confidential Dispatch' },
        desc: {
          ar: 'فحص جودة صارم للدفعة مع حظر تام لنشر أي صور أو بيانات لعلامتك التجارية.',
          en: 'Strict batch QC with zero public exposure of your brand name, product, or factory.',
        },
      },
    ],
    deliverables: {
      ar: [
        'تقرير فحص وتنسيق ملف تسجيل العلامة التجارية داخل الصين',
        'عقد تصنيع OEM ثنائي اللغة يتضمن بنود NNN/NDA وملكية القوالب',
        'فحص عينات المنتج والعبوة التصديرية والباركود قبل الطباعة الجماعية',
        'تقرير فحص ميداني مصوّر قبل الشحن وإصدار الشهادات اللازمة',
      ],
      en: [
        'China trademark search report and official filing coordination',
        'Bilingual OEM contract with NNN/NDA and custom mold ownership',
        'Pre-production product, retail packaging & barcode proof audit',
        'Full pre-shipment QC dossier and market conformity certificates',
      ],
    },
    relatedGuideSlugs: [
      'register-trademark-in-china-first',
      'factory-vs-trading-company-china',
      'pre-shipment-inspection-china-checklist',
    ],
    relatedDossierId: 'AG-209',
  },
  {
    slug: 'canton-fair-china-services',
    code: '07',
    category: 'protection',
    title: {
      ar: 'مرافقة معرض كانتون والخدمات الميدانية في الصين',
      en: 'Canton Fair Accompaniment & On-the-Ground China Services',
    },
    subtitle: {
      ar: 'مكتبنا على بُعد خطوات من معرض كانتون — استقبال، ترجمة تفاوضية، زيارات مصانع، ومتابعة بعد عودتك',
      en: 'Minutes from the Canton Fair — welcome, technical negotiators, factory tours & full post-visit execution',
    },
    heroLead: {
      ar: 'زيارتك لمعرض كانتون أو مصانع فوشان وقوانغجو تصبح أكثر إنتاجية وأماناً عندما يرافقك فريق يتقن العربية والصينية والإنجليزية ويفهم تفاصيل التفاوض والمواصفات الصناعية. نرتّب خطاب الدعوة والاستقبال والفندق وجدول المصانع، وبعد عودتك لبلدك نُكمل التعاقد والفحص والشحن من مكتبنا دون انقطاع.',
      en: 'Your Canton Fair or Foshan factory trip delivers far stronger outcomes when accompanied by Arabic-Chinese-English negotiators who understand technical specs and pricing. We coordinate invitation letters, airport pickup, hotels, and factory tours—then execute contracting, QC, and shipping after you fly home.',
    },
    seoTitle: {
      ar: 'مرافقة معرض كانتون والترجمة التجارية وزيارات المصانع في قوانغجو | حول العالم',
      en: 'Canton Fair Accompaniment, Translators & Factory Visits in Guangzhou | Around Global',
    },
    seoDesc: {
      ar: 'استقبال المطار، خطابات الدعوة، مترجمون تجاريون عرب وصينيون في معرض كانتون ومصانع فوشان وقوانغجو، مع متابعة الفحص والشحن بعد عودتك.',
      en: 'Official invitation letters, airport welcome, Arabic-Chinese commercial interpreters at the Canton Fair & Foshan factories, plus full post-trip execution.',
    },
    image: ASSETS.cantonFair,
    ctaLabel: {
      ar: 'احجز مرافقة معرض كانتون وزيارات المصانع',
      en: 'Book Canton Fair & Factory Accompaniment',
    },
    whatsappProjectId: 'canton',
    highlights: [
      {
        title: { ar: 'مترجم تفاوضي يفهم التجارة والصناعة', en: 'Commercial Negotiators—Not Just Translators' },
        desc: {
          ar: 'فريقنا يفاوض بصفّك، يكتشف الوسطاء داخل المعرض، ويوثّق كل مواصفة وسعر في محضر منظم.',
          en: 'Our specialists negotiate on your side, spot trading booths instantly, and log every spec cleanly.',
        },
      },
      {
        title: { ar: 'ترتيب لوجستي متكامل في قوانغجو وفوشان', en: 'Seamless Guangzhou & Foshan Logistics' },
        desc: {
          ar: 'خطابات دعوة رسمية، استقبال من مطار قوانغجو، ترشيح الفنادق، ومواصلات خاصة بين المصانع.',
          en: 'Invitation letters, Guangzhou airport pickup, hotel curation, and private factory transfers.',
        },
      },
      {
        title: { ar: 'متابعة كاملة بعد عودتك إلى بلدك', en: 'Full Post-Trip Execution After You Fly Home' },
        desc: {
          ar: 'لا تنتهي الرحلة عند المطار؛ نستكمل العيّنات والعقود والفحص وتجميع الحاوية حتى مستودعك.',
          en: 'Your trip doesn’t stop at departure—we execute samples, contracts, QC, and container shipping.',
        },
      },
    ],
    steps: [
      {
        code: '01',
        title: { ar: 'قبل السفر: الدعوة وجدولة المصانع المستهدفة', en: 'Pre-Arrival: Invitation & Curated Itinerary' },
        desc: {
          ar: 'تجهيز خطاب الدعوة، وحجز الفندق، وإعداد جدول زيارات لأقوى المصانع في قطاعك.',
          en: 'Arranging invitation letters, hotels, and pre-vetted factory appointments matching your sector.',
        },
      },
      {
        code: '02',
        title: { ar: 'الاستقبال في قوانغجو والبدء الميداني', en: 'Guangzhou Arrival & Fair Navigation' },
        desc: {
          ar: 'استقبال في المطار ومرافقة يومية في قاعات معرض كانتون وأسواق الجملة ومصانع فوشان.',
          en: 'Airport pickup and daily accompaniment across Canton Fair halls and Foshan factory clusters.',
        },
      },
      {
        code: '03',
        title: { ar: 'توثيق العروض وفرز العيّنات في مكتبنا', en: 'Quote Logging & Sample Consolidation' },
        desc: {
          ar: 'تنظيم جميع الكتالوجات والأسعار والعيّنات في ملف واحد واضح لمقارنتها واتخاذ القرار.',
          en: 'Structuring every booth quote, spec sheet, and sample into a clear decision matrix.',
        },
      },
      {
        code: '04',
        title: { ar: 'التنفيذ والشحن الكامل بعد مغادرتك', en: 'End-to-End Post-Visit Execution' },
        desc: {
          ar: 'إدارة التعاقد والإنتاج والفحص الميداني والتجميع والشحن حتى وصول بضاعتك.',
          en: 'Handling contracting, production checks, QC, consolidation, and freight to your port.',
        },
      },
    ],
    deliverables: {
      ar: [
        'خطاب دعوة رسمي وخطة زيارة يومية للمعرض والمصانع',
        'مرافق ومترجم تجاري متخصص (عربي · صيني · إنجليزي)',
        'ملف مقارنات منظّم لكل المصانع والعروض والعيّنات المختارة',
        'استمرار التنفيذ الميداني والفحص والشحن من مكتب قوانغجو',
      ],
      en: [
        'Official invitation letter & structured daily fair/factory schedule',
        'Dedicated trilingual commercial negotiator (Arabic · Chinese · English)',
        'Organized comparison dossier of all visited factories and quotes',
        'Full post-trip contracting, QC & container dispatch from Guangzhou',
      ],
    },
    relatedGuideSlugs: [
      'canton-fair-guangzhou-arab-traders-guide',
      'factory-vs-trading-company-china',
      'import-villa-materials-foshan-china-checklist',
    ],
    relatedDossierId: 'CANTON',
  },
  {
    slug: 'build-your-home-from-china',
    code: '08',
    category: 'flagship',
    badge: { ar: 'الخدمة الأبرز ★ للفلل والمشاريع السكنية', en: 'Flagship Service ★ Villas & Residences' },
    title: {
      ar: 'كل مواد بيتك وتأثيثه في حاوية واحدة مفحوصة',
      en: 'Build & Furnish Your Home from China in One Inspected Container',
    },
    subtitle: {
      ar: 'من البورسلان والرخام والأبواب إلى الأطقم الصحية والمطابخ والإنارة والأثاث — سواء بحضورك في فوشان أو عن بُعد من مخططاتك',
      en: 'Porcelain, marble, doors, sanitaryware, kitchens, lighting & furniture — in person in Foshan or remotely from your plans',
    },
    heroLead: {
      ar: 'صمّمنا هذه الخدمة الرائدة خصيصاً لأصحاب الفلل والمشاريع السكنية والمصممين الداخليين في السعودية والإمارات والخليج. نختصر عليك التشتت بين عشرات المعارض والمصانع في فوشان وقوانغجو، ونفحص كل قطعة ومقاس ودرجة لون، ثم نجمع كل مواد تشطيب وتأثيث بيتك في حاوية واحدة أو حاويتين مفحوصتين ومجهّزتين بشهادات سابر والمطابقة.',
      en: 'Built specifically for Gulf villa owners, residential developers, and interior designers. We replace months of fragmented showroom hunting across Foshan and Guangzhou with one unified sourcing, shade-checking, and engineered consolidation workflow—packing your entire villa into one or two verified containers complete with SABER certificates.',
    },
    seoTitle: {
      ar: 'كل مواد بيتك وتأثيث الفيلا من الصين في حاوية واحدة | حول العالم',
      en: 'Build & Furnish Your Villa from China in One Container | Around Global',
    },
    seoDesc: {
      ar: 'توريد وفحص وتجميع كامل مواد بناء وتأثيث الفلل من فوشان وقوانغجو في حاوية واحدة: بورسلان، رخام، أبواب، أطقم صحية، مطابخ، إنارة، وأثاث مع شهادات سابر.',
      en: 'Turnkey villa materials & furnishing from Foshan & Guangzhou in one inspected container: porcelain, marble, doors, sanitaryware, kitchens, lighting & furniture.',
    },
    image: ASSETS.homeContainer,
    ctaLabel: {
      ar: 'أرسل مخطط بيتك (PDF / AutoCAD) على واتساب',
      en: 'Send Your Villa Plan (PDF / AutoCAD) on WhatsApp',
    },
    whatsappProjectId: 'home-building',
    highlights: [
      {
        title: { ar: 'فحص توحّد الدرجة اللونية والمقاسات', en: 'Strict Batch Shade & Dimension Matching' },
        desc: {
          ar: 'نفحص البورسلان والرخام والأبواب والخشبيات قطعة بقطعة لمنع أي تفاوت لوني في الموقع.',
          en: 'Inspecting porcelain lots, marble veins, and wood door dimensions so everything installs seamlessly.',
        },
      },
      {
        title: { ar: 'حضورياً في فوشان أو عن بُعد بمخططك', en: 'In-Person Foshan Tour or Remote AutoCAD Sourcing' },
        desc: {
          ar: 'سواء زرت الصين بنفسك أو أرسلت مخططات PDF / AutoCAD، فريقنا ينفّذ بنفس الدقة.',
          en: 'Walk Foshan factories alongside us or manage 100% remotely using your PDF / AutoCAD plans.',
        },
      },
      {
        title: { ar: 'تغليف فندقي وهندسة تحميل مانعة للكسر', en: 'Zero-Breakage Engineered Container Stowage' },
        desc: {
          ar: 'توزيع هندسي لألواح البورسلان والزجاج مع الأثاث في حاوية 40ft HQ موثّقة بالصور والفيديو.',
          en: 'Balanced heavy-slab and delicate-furniture loading inside 40ft HQ containers with full video log.',
        },
      },
    ],
    steps: [
      {
        code: '01',
        title: { ar: 'دراسة المخطط وجدول الكميات (BOQ)', en: 'AutoCAD / PDF Plan & BOQ Review' },
        desc: {
          ar: 'تحليل مساحات الغرف والمواصفات المطلوبة وحساب عدد الحاويات التقديري والجدول الزمني.',
          en: 'Reviewing room layouts, finishes, estimated container volume, and target delivery window.',
        },
      },
      {
        code: '02',
        title: { ar: 'ترشيح المصانع والعيّنات أو الجولة في فوشان', en: 'Foshan Factory Curation & Sample Approval' },
        desc: {
          ar: 'عرض خيارات متعددة مع عيّنات خامات وأقمشة ورخام مصوّرة أو مشحونة إليك للاعتماد.',
          en: 'Curated factory quotes with photographed or couriered material/fabric/stone swatches.',
        },
      },
      {
        code: '03',
        title: { ar: 'التصنيع والفحص الميداني لكل بند', en: 'Supervised Production & Per-Item Field QC' },
        desc: {
          ar: 'فحص كل مصنع على حدة ورفض أي قطعة لا تطابق المخطط قبل نقلها لمستودع التجميع.',
          en: 'Inspecting every factory batch and replacing any mismatch before warehouse intake.',
        },
      },
      {
        code: '04',
        title: { ar: 'التجميع وإصدار سابر والشحن لباب المشروع', en: 'Consolidation, SABER & Delivery to Site' },
        desc: {
          ar: 'تجميع كل بنود الفيلا في حاوية واحدة محكمة مع جميع شهادات المطابقة حتى الوصول.',
          en: 'Unified villa container loading with full SABER / GCC certificates to your destination port.',
        },
      },
    ],
    deliverables: {
      ar: [
        'جدول تسعير ومطابقة كامل لبنود الفيلا حسب مخططك (BOQ)',
        'تقرير فحص مصوّر لكل صنف (بورسلان، أبواب، صحي، مطابخ، أثاث)',
        'تجميع وتغليف خشبي وهندسة تحميل داخل حاوية واحدة في قوانغجو',
        'شهادات SABER / SASO / ECAS وشهادة المنشأ وبوليصة الشحن',
      ],
      en: [
        'Room-by-room villa BOQ pricing and factory spec sheet',
        'Photo-documented QC dossier per category (porcelain, doors, sanitary, furniture)',
        'Reinforced timber crating & engineered single-container load in Guangzhou',
        'SABER / SASO / ECAS certificates, origin docs & ocean Bill of Lading',
      ],
    },
    relatedGuideSlugs: [
      'import-villa-materials-foshan-china-checklist',
      'saber-certificate-china-import-mistakes',
      'pre-shipment-inspection-china-checklist',
    ],
    relatedDossierId: 'AG-114',
    isVillaFlagship: true,
  },
  {
    slug: 'government-tenders',
    code: '09',
    category: 'flagship',
    badge: { ar: 'مسار مؤسسي ★ B2G والمناقصات', en: 'Institutional B2G ★ Tenders & Projects' },
    title: {
      ar: 'التوريد للمشاريع الحكومية والمناقصات الكبرى',
      en: 'Government Tenders & Institutional B2G Supply',
    },
    subtitle: {
      ar: 'ذراع توريد ميدانية للمقاولين والجهات الحكومية: مدارس، مستشفيات، بلديات، ومشاريع بنية تحتية',
      en: 'Trusted China procurement partner for prime contractors & public-sector entities: schools, hospitals, municipalities & infrastructure',
    },
    heroLead: {
      ar: 'المناقصات والمشاريع المؤسسية لا تحتمل أي تهاون في المواصفات أو المواعيد أو الوثائق الرسمية. نعمل كذراع توريد وفحص موثوقة في الصين لشركات المقاولات ومورّدي الجهات الحكومية لتوريد تجهيزات المدارس والمستشفيات والإنارة البلدية ومواد البنية التحتية وفق كراسات الشروط الفنية وبالتزام كامل بالمواعيد والشهادات.',
      en: 'Government tenders and institutional projects leave zero room for specification drift, missing certificates, or late shipments. Around Global serves prime contractors and public-sector suppliers in sourcing school, hospital, municipal lighting, and infrastructure equipment from audited Chinese manufacturers under binding schedules.',
    },
    seoTitle: {
      ar: 'التوريد من الصين للمشاريع الحكومية والمناقصات (B2G) | حول العالم',
      en: 'China Sourcing for Government Tenders & Institutional B2G Projects | Around Global',
    },
    seoDesc: {
      ar: 'توريد وفحص مطابق لكراسات الشروط الفنية للمناقصات الحكومية والمدارس والمستشفيات والبلديات مع عروض رسمية وشهادات مطابقة والتزام بالمواعيد.',
      en: 'Tender-compliant China sourcing for government projects, schools, hospitals & municipalities: formal quotations, lab certificates, field QC & binding schedules.',
    },
    image: ASSETS.govTenders,
    ctaLabel: {
      ar: 'أرسل كراسة الشروط للدراسة والعرض الرسمي',
      en: 'Send Tender Specs for Formal Study & Quote',
    },
    whatsappProjectId: 'tender',
    highlights: [
      {
        title: { ar: 'تجهيزات المدارس والجامعات والمستشفيات', en: 'Schools, Universities & Healthcare Fit-Outs' },
        desc: {
          ar: 'أثاث تعليمي ومختبرات وتجهيزات طبية غير دوائية وإنارة وتجهيزات مرافق بمعايير معتمدة.',
          en: 'Educational furniture, lab fit-outs, hospital facility equipment & certified lighting.',
        },
      },
      {
        title: { ar: 'المشاريع البلدية والإنارة والبنية التحتية', en: 'Municipal Lighting & Infrastructure Supply' },
        desc: {
          ar: 'أعمدة وإنارة طرق بالطاقة الشمسية والكهرباء، وتجهيزات الحدائق والمرافق العامة.',
          en: 'Solar and grid municipal streetlighting, public park fixtures, and civil supply items.',
        },
      },
      {
        title: { ar: 'توثيق رسمي ومراسلات معتمدة للمناقصات', en: 'Formal Institutional Documentation & Email Desk' },
        desc: {
          ar: 'ملفات فنية كاملة، شهادات مصنعية، والتواصل الرسمي المباشر عبر البريد المؤسسي للشركة.',
          en: 'Complete technical submittals, factory certifications, and direct corporate email coordination.',
        },
      },
    ],
    steps: [
      {
        code: '01',
        title: { ar: 'استلام كراسة الشروط وجدول الكميات (RFP / BOQ)', en: 'RFP / Technical Tender Specification Review' },
        desc: {
          ar: 'تحليل البنود الفنية والمقاييس الإلزامية والشهادات المطلوبة لكل بند في المناقصة.',
          en: 'Auditing every technical clause, performance standard, and required certification.',
        },
      },
      {
        code: '02',
        title: { ar: 'تأهيل المصانع وإصدار العرض الفني والتجاري', en: 'Factory Qualification & Formal Submittal' },
        desc: {
          ar: 'اختيار مصانع معتمدة (ISO) وتقديم عرض رسمي ومستندات تأهيل فنية وعيّنات عند الطلب.',
          en: 'Shortlisting ISO-audited factories and delivering formal quotes, datasheets, and samples.',
        },
      },
      {
        code: '03',
        title: { ar: 'التعاقد المقيّد بالجدول الزمني والفحص المرحلي', en: 'Milestone-Bound Production & Stage QC' },
        desc: {
          ar: 'توقيع عقود تصنيع ملزمة ومتابعة أسبوعية واختبارات جودة مخبرية وميدانية.',
          en: 'Enforcing binding delivery schedules with weekly floor audits and lab testing.',
        },
      },
      {
        code: '04',
        title: { ar: 'التصدير وملف التخليص الجمركي الكامل', en: 'Certified Export & Full Clearance Pack' },
        desc: {
          ar: 'تسليم كامل الشهادات والفواتير المصدّقة وبوالص الشحن لتسهيل الفسح والتسليم للجهة المالكة.',
          en: 'Supplying attested invoices, conformity certificates, and B/L for rapid handover.',
        },
      },
    ],
    deliverables: {
      ar: [
        'دراسة مطابقة فنية لبنود كراسة الشروط وجدول الكميات',
        'عرض رسمي منظّم مع ملفات المصانع الفنية وشهادات الجودة',
        'شهادات المطابقة الإلزامية (SABER / SASO / ECAS / CE / COC)',
        'تقرير فحص ميداني مصوّر وملف تخليص جمركي كامل',
      ],
      en: [
        'Line-by-line technical compliance review against RFP / BOQ',
        'Formal institutional quotation with factory datasheets & ISO credentials',
        'Mandatory conformity certificates (SABER / SASO / ECAS / CE / COC)',
        'Pre-shipment inspection dossier & complete customs documentation pack',
      ],
    },
    relatedGuideSlugs: [
      'saber-certificate-china-import-mistakes',
      'pre-shipment-inspection-china-checklist',
      'factory-vs-trading-company-china',
    ],
    relatedDossierId: 'AG-114',
    isGovTender: true,
  },
];

export function getFullServiceBySlug(slug: string): FullServicePage | undefined {
  return FULL_SERVICES.find((s) => s.slug === slug);
}
