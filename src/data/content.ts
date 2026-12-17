import { ASSETS } from './assets.ts';

export type Lang = 'ar' | 'en';

export interface GuideArticle {
  slug: string;
  category: { ar: string; en: string };
  readTime: { ar: string; en: string };
  title: { ar: string; en: string };
  excerpt: { ar: string; en: string };
  image: string;
  keyTakeaways: { ar: string[]; en: string[] };
  sections: Array<{
    heading: { ar: string; en: string };
    body: { ar: string; en: string };
  }>;
}

export interface ServiceItem {
  slug: string;
  code: string;
  title: { ar: string; en: string };
  subtitle: { ar: string; en: string };
  summary: { ar: string; en: string };
  deliverables: { ar: string[]; en: string[] };
  image: string;
}

export const CERTIFICATES = [
  'SABER',
  'SASO',
  'G-Mark',
  'ECAS',
  'CE',
  'COC',
  'Certificate of Origin',
] as const;

export const PROJECT_TYPES: Array<{ id: string; ar: string; en: string }> = [
  {
    id: 'home-building',
    ar: 'مواد بناء وتأثيث فيلا',
    en: 'Villa Building Materials & Furnishing',
  },
  {
    id: 'wholesale',
    ar: 'بضاعة تجارة جملة',
    en: 'Wholesale & Distribution Goods',
  },
  {
    id: 'oem',
    ar: 'تصنيع بعلامة خاصة OEM',
    en: 'Private-Label Manufacturing (OEM)',
  },
  {
    id: 'tender',
    ar: 'توريد مناقصة حكومية',
    en: 'Government & Enterprise Tender',
  },
  {
    id: 'canton',
    ar: 'مرافقة معرض كانتون والمصانع',
    en: 'Canton Fair & Factory Accompaniment',
  },
];

export const DESTINATIONS: Array<{ id: string; ar: string; en: string }> = [
  {
    id: 'ksa',
    ar: 'السعودية (جدة · الدمام · الرياض)',
    en: 'Saudi Arabia (Jeddah · Dammam · Riyadh)',
  },
  {
    id: 'uae',
    ar: 'الإمارات (جبل علي · خليفة · دبي)',
    en: 'UAE (Jebel Ali · Khalifa · Dubai)',
  },
  {
    id: 'yemen',
    ar: 'اليمن (عدن · الحديدة · المكلا)',
    en: 'Yemen (Aden · Hodeidah · Mukalla)',
  },
  {
    id: 'maghreb',
    ar: 'المغرب والجزائر (الدار البيضاء · طنجة · الجزائر)',
    en: 'Morocco & Algeria (Casablanca · Tangier · Algiers)',
  },
];

export const INSPECTION_TABS = [
  {
    id: 'dimensions',
    label: { ar: '1. المقاسات والخامات', en: '1. Specs & Materials' },
    score: '99.4%',
    status: { ar: 'مطابق للعيّنة · 99.4%', en: 'Matches Sample · 99.4%' },
    metrics: [
      {
        label: {
          ar: 'مطابقة السماكة والأبعاد للعيّنة المرجعية',
          en: 'Thickness & Dimensional Match vs. Golden Sample',
        },
        value: 100,
      },
      {
        label: {
          ar: 'توحّد درجة اللون والسطح (Batch Shade Uniformity)',
          en: 'Batch Color Shade & Surface Finish Uniformity',
        },
        value: 99.2,
      },
      {
        label: {
          ar: 'اختبار الكثافة ومقاومة الخدش والرطوبة',
          en: 'Density, Scratch & Moisture Resistance Verification',
        },
        value: 99.0,
      },
    ],
  },
  {
    id: 'function',
    label: { ar: '2. اختبار التشغيل', en: '2. Functional Testing' },
    score: '99.6%',
    status: { ar: 'اجتياز الفحص التشغيلي · 99.6%', en: 'Functional Pass · 99.6%' },
    metrics: [
      {
        label: {
          ar: 'اختبار الجهد والتردد الكهربائي (220V / 60Hz للخليج)',
          en: 'Electrical Load & Frequency Test (220V / 60Hz GCC)',
        },
        value: 100,
      },
      {
        label: {
          ar: 'اختبار التحمل والضغط الميكانيكي للدفعة الإنتاجية',
          en: 'Mechanical Endurance & Pressure Stress Check',
        },
        value: 99.4,
      },
      {
        label: {
          ar: 'مطابقة الملحقات والكتالوجات واللواصق التقنية',
          en: 'Accessories, Manuals & Spec Plate Verification',
        },
        value: 99.5,
      },
    ],
  },
  {
    id: 'packaging',
    label: { ar: '3. التغليف والباركود', en: '3. Packaging & Barcode' },
    score: '100%',
    status: { ar: 'تغليف تصديري معتمد · 100%', en: 'Export-Grade Pack · 100%' },
    metrics: [
      {
        label: {
          ar: 'سماكة كرتون التصدير (5-Ply) وحماية الزوايا والخشب',
          en: '5-Ply Export Carton Strength & Corner Protection',
        },
        value: 100,
      },
      {
        label: {
          ar: 'مطابقة الباركود وعلامات الشحن وبلد المنشأ (Made in China)',
          en: 'Barcode, Shipping Marks & Origin Labeling Compliance',
        },
        value: 100,
      },
      {
        label: {
          ar: 'اختبار السقوط ومقاومة الرطوبة داخل الحاوية البحرية',
          en: 'Drop-Test & Maritime Humidity Desiccant Check',
        },
        value: 99.8,
      },
    ],
  },
  {
    id: 'sealing',
    label: { ar: '4. ختم الحاوية', en: '4. Container Sealing' },
    score: '100%',
    status: { ar: 'إشراف تحميل وختم موثّق · 100%', en: 'Loading & Seal Verified · 100%' },
    metrics: [
      {
        label: {
          ar: 'فحص نظافة وجفاف أرضية الحاوية قبل التحميل (40ft HQ)',
          en: '40ft HQ Container Dryness & Integrity Inspection',
        },
        value: 100,
      },
      {
        label: {
          ar: 'مطابقة العدد الفعلي للكرتون مع قائمة التعبئة (Packing List)',
          en: 'Actual Carton Count vs. Packing List Reconciliation',
        },
        value: 100,
      },
      {
        label: {
          ar: 'توثيق رقم القفل الجمركي بالصور والفيديو قبل الإغلاق',
          en: 'Customs Bolt Seal Photo & Video Documentation',
        },
        value: 100,
      },
    ],
  },
] as const;

export const VILLA_ZONES = [
  {
    id: 1,
    pin: '1',
    // coordinates (% on isometric_home_container.jpg)
    x: 73,
    y: 52,
    chip: { ar: '1. المجلس والأرضيات', en: '1. Majlis & Flooring' },
    title: { ar: 'المجلس والأثاث والإنارة المعمارية', en: 'Majlis, Bespoke Furniture & Lighting' },
    summary: {
      ar: 'كنب ومجالس تفصيل من فوشان، طاولات رخام طبيعي، ثريات وإنارة مخفية، وستائر فندقية مطابقة لمخطط المصمم الداخلي.',
      en: 'Custom Foshan majlis seating, natural marble tables, architectural lighting, and drapery tailored to your interior plans.',
    },
    containerNote: { ar: 'تغليف فوم وإطارات خشبية مضادة للكسر', en: 'Foam-wrapped & wooden-crated against transit damage' },
  },
  {
    id: 2,
    pin: '2',
    x: 64,
    y: 41,
    chip: { ar: '2. بورسلان ورخام', en: '2. Porcelain & Marble' },
    title: { ar: 'البورسلان والرخام والأبواب الخشبية', en: 'Porcelain Slabs, Marble & Wood Doors' },
    summary: {
      ar: 'ألواح بورسلان مقاسات كبيرة، رخام مقصوص حسب المخطط، وأبواب خشب WPC وسنديان مع الكوالين والمفصلات الإيطالية والمحلية.',
      en: 'Large-format porcelain slabs, cut-to-plan marble, and WPC / solid oak doors complete with hardware and hinges.',
    },
    containerNote: { ar: 'فحص توحّد الدرجة اللونية (Shade & Caliber) قبل التحميل', en: 'Batch shade & caliber verification before loading' },
  },
  {
    id: 3,
    pin: '3',
    x: 59,
    y: 35,
    chip: { ar: '3. أطقم صحية ومطابخ', en: '3. Sanitary & Kitchens' },
    title: { ar: 'الأطقم الصحية والرخام والمطابخ الألمنيوم', en: 'Sanitaryware, Vanities & Kitchens' },
    summary: {
      ar: 'مغاسل رخام معلّقة، خلاطات نحاس مطفي، شاورات زجاج مقسّى، وخزائن مطابخ مقاومة للرطوبة مع شهادات المطابقة الخليجية.',
      en: 'Floating marble vanities, brushed brass mixers, tempered glass showers, and moisture-resistant cabinetry with GCC certificates.',
    },
    containerNote: { ar: 'اختبار ضغط المياه وصمامات الأمان قبل التغليف', en: 'Water pressure & valve testing prior to export packing' },
  },
  {
    id: 4,
    pin: 4,
    x: 27,
    y: 47,
    chip: { ar: '4. هندسة تحميل الحاوية', en: '4. Engineered Container Load' },
    title: { ar: 'التجميع والفحص والتحميل الهندسي في حاوية واحدة', en: 'Consolidation & Engineered Single-Container Load' },
    summary: {
      ar: 'نستقبل مشترياتك من 8 إلى 15 مصنعاً في مستودعنا المركزي بجوانزو، نعيد فحصها وتوزيع الأوزان الثقيلة (البورسلان) والزجاج والأثاث بأمان كامل.',
      en: 'We receive goods from 8–15 Foshan & Guangzhou factories at our warehouse, re-inspect every batch, and balance heavy slabs with delicate furniture.',
    },
    containerNote: { ar: 'مشروع فيلا كاملة · حاوية إلى حاويتين 40ft HQ', en: 'Full Villa Project · 1 to 2 × 40ft HQ Containers' },
  },
] as const;

export const EXTRA_VILLA_CHIP = {
  ar: '5. أبواب ونوافذ وستائر',
  en: '5. Doors, Windows & Drapery',
};

export const MARKETS_ENGINE = [
  {
    id: 'ksa',
    label: { ar: 'المملكة العربية السعودية', en: 'Saudi Arabia' },
    shortLabel: { ar: 'السعودية', en: 'Saudi Arabia' },
    ports: {
      ar: 'جدة الإسلامي · الملك عبدالعزيز بالدمام · الميناء الجاف بالرياض',
      en: 'Jeddah Islamic Port · King Abdulaziz Port (Dammam) · Riyadh Dry Port',
    },
    certificates: {
      ar: 'شهادة سابر (PCoC & SCoC) · SASO · G-Mark · شهادة المنشأ · كفاءة الطاقة',
      en: 'SABER (PCoC & SCoC) · SASO · G-Mark · Certificate of Origin · Energy Efficiency',
    },
    modes: {
      ar: 'حاويات كاملة (FCL 20/40HQ) · شحن جزئي (LCL) · شحن جوي سريع · تسليم DDP',
      en: 'Full Container (FCL 20/40HQ) · Consolidated (LCL) · Express Air · DDP Door Delivery',
    },
    clearance: {
      ar: 'مطابقة رموز HS Code وإصدار شهادات الإرسالية قبل إبحار السفينة لتفادي أي أرضيات أو إيقاف جمركي.',
      en: 'Pre-sailing HS Code classification and shipment conformity issuance to prevent port detention or demurrage.',
    },
  },
  {
    id: 'uae',
    label: { ar: 'الإمارات العربية المتحدة', en: 'United Arab Emirates' },
    shortLabel: { ar: 'الإمارات', en: 'UAE' },
    ports: {
      ar: 'ميناء جبل علي · ميناء خليفة (أبوظبي) · مطار دبي ومطار الشارقة',
      en: 'Jebel Ali Port · Khalifa Port (Abu Dhabi) · Dubai & Sharjah Cargo Airports',
    },
    certificates: {
      ar: 'شهادة المطابقة الإماراتية (ECAS) · علامة الجودة (EQM) · شهادة المنشأ المصدّقة',
      en: 'Emirates Conformity Assessment (ECAS) · EQM Quality Mark · Attested Certificate of Origin',
    },
    modes: {
      ar: 'حاويات كاملة (FCL) · شحن جزئي أسبوعي من جوانزو · شحن جوي · إعادة تصدير',
      en: 'Full Container (FCL) · Weekly Guangzhou LCL · Air Freight · Free-Zone Re-Export',
    },
    clearance: {
      ar: 'تجهيز فواتير تجارية وقوائم تعبئة متوافقة مع جمارك دبي وموانئ المنطقة الحرة لتسريع الفسح.',
      en: 'Commercial invoices and packing lists aligned with Dubai Customs and Free Zone requirements for rapid release.',
    },
  },
  {
    id: 'yemen',
    label: { ar: 'اليمن', en: 'Yemen' },
    shortLabel: { ar: 'اليمن', en: 'Yemen' },
    ports: {
      ar: 'ميناء عدن · ميناء الحديدة · ميناء المكلا',
      en: 'Port of Aden · Port of Hodeidah · Port of Mukalla',
    },
    certificates: {
      ar: 'شهادة الفحص الميداني قبل الشحن · شهادة المنشأ · قوائم التعبئة والفواتير المعتمدة',
      en: 'Pre-Shipment Field Inspection Report · Certificate of Origin · Certified Packing Lists',
    },
    modes: {
      ar: 'حاويات كاملة (FCL 20/40HQ) · تجميع متعدد المصانع في جوانزو · خطوط ملاحية منتظمة',
      en: 'Full Container (FCL 20/40HQ) · Multi-Factory Guangzhou Consolidation · Reliable Carrier Lines',
    },
    clearance: {
      ar: 'اختيار خطوط ملاحية موثوقة ومستندات شحن دقيقة وتنسيق مباشر مع مخلصك الجمركي في ميناء الوصول.',
      en: 'Vetted maritime carriers, exact bill-of-lading documentation, and direct coordination with your local clearing broker.',
    },
  },
  {
    id: 'maghreb',
    label: { ar: 'المغرب والجزائر', en: 'Morocco & Algeria' },
    shortLabel: { ar: 'المغرب والجزائر', en: 'Morocco & Algeria' },
    ports: {
      ar: 'ميناء الدار البيضاء · طنجة المتوسط · ميناء الجزائر · وهران',
      en: 'Port of Casablanca · Tanger-Med · Port of Algiers · Port of Oran',
    },
    certificates: {
      ar: 'شهادة المطابقة (COC) · معايير CE الأوروبية · شهادة المنشأ · مستندات الاعتماد البنكي (LC)',
      en: 'Certificate of Conformity (COC) · European CE Standards · Certificate of Origin · LC Bank Docs',
    },
    modes: {
      ar: 'حاويات بحرية (FCL) · شحن جزئي (LCL) · شحن جوي للعيّنات والقطع الحساسة',
      en: 'Ocean FCL · Consolidated LCL · Priority Air Cargo for Samples & Precision Goods',
    },
    clearance: {
      ar: 'مراجعة دقيقة للمطابقة القياسية والوثائق البنكية قبل الشحن لضمان فسح سلس في موانئ شمال أفريقيا.',
      en: 'Strict pre-shipment review of technical standards and bank documentation for smooth North African customs release.',
    },
  },
] as const;

export const DOSSIERS = [
  {
    id: 'AG-114',
    tag: { ar: 'ملف #AG-114', en: 'Dossier #AG-114' },
    status: { ar: 'تم الفحص والتسليم', en: 'Inspected & Delivered' },
    title: {
      ar: 'تأثيث وتشطيب مجمع 3 فلل سكنية',
      en: 'Full Finishing & Furnishing of a 3-Villa Compound',
    },
    meta: {
      ar: 'الرياض · 4 حاويات 40ft HQ · 44 يوماً من الاعتماد حتى الوصول',
      en: 'Riyadh · 4 × 40ft HQ Containers · 44 Days from Sign-Off to Arrival',
    },
    summary: {
      ar: 'توريد بورسلان مقاسات كبيرة، أبواب خشب، أطقم صحية، وأثاث ومجالس تفصيل من 11 مصنعاً في فوشان وجوانزو. أثناء الفحص الميداني تم اكتشاف تفاوت في درجة لون دفعة بورسلان واستبدالها بالكامل قبل التحميل مع إصدار جميع شهادات سابر.',
      en: 'Sourced large-format porcelain, oak doors, sanitaryware, and custom majlis furniture across 11 factories in Foshan and Guangzhou. Field QC caught a porcelain batch shade mismatch and replaced it in full before loading, complete with SABER certificates.',
    },
    image: ASSETS.villaInterior,
    metrics: [
      { label: { ar: 'المصانع المجمّعة', en: 'Factories Consolidated' }, value: '11' },
      { label: { ar: 'الحاويات المشحونة', en: 'Containers Shipped' }, value: '4 × 40ft' },
      { label: { ar: 'العيوب المرفوضة قبل الشحن', en: 'Defects Caught Pre-Ship' }, value: '100%' },
    ],
  },
  {
    id: 'AG-209',
    tag: { ar: 'ملف #AG-209', en: 'Dossier #AG-209' },
    status: { ar: 'تم الفحص والتسليم', en: 'Inspected & Delivered' },
    title: {
      ar: 'تجميع بضائع جملة من 6 مصانع',
      en: 'Multi-Factory Wholesale Consolidation (6 Factories)',
    },
    meta: {
      ar: 'جبل علي، دبي · حاويتان 40ft HQ · 32 يوماً',
      en: 'Jebel Ali, Dubai · 2 × 40ft HQ Containers · 32 Days',
    },
    summary: {
      ar: 'استبعدنا شركتين وسيطتين غير مرخّصتين ووصلنا للمصانع الفعلية مباشرة، ثم جمعنا الأصناف في مستودعنا المركزي بجوانزو وأعدنا فحص التعبئة والباركود وشحنّاها في حاويتين محكمتين مع شهادة ECAS.',
      en: 'Filtered out two unlicensed trading middlemen to contract directly with real production lines, consolidated all SKUs at our Guangzhou hub, verified barcode packaging, and shipped two sealed containers with ECAS compliance.',
    },
    image: ASSETS.portBlueHour,
    metrics: [
      { label: { ar: 'وسطاء تم استبعادهم', en: 'Middlemen Filtered' }, value: '2' },
      { label: { ar: 'الحاويات المشحونة', en: 'Containers Shipped' }, value: '2 × 40ft' },
      { label: { ar: 'نسبة المطابقة النهائية', en: 'Final QC Conformity' }, value: '99.6%' },
    ],
  },
  {
    id: 'CANTON',
    tag: { ar: 'معرض كانتون · جوانزو', en: 'Canton Fair · Guangzhou' },
    status: { ar: 'خدمة ميدانية', en: 'On-the-Ground Service' },
    title: {
      ar: 'مرافقة التجار في معرض كانتون والمصانع',
      en: 'Canton Fair & Factory Floor Accompaniment',
    },
    meta: {
      ar: 'جوانزو وفوشان · خطوات من قاعات المعرض · مترجمون تجاريون',
      en: 'Guangzhou & Foshan · Steps from the Fair · Commercial Translators',
    },
    summary: {
      ar: 'نرتّب خطاب الدعوة والفنادق والمواصلات، ونرافقك بمترجمين عرب وصينيين يفهمون التفاوض والمواصفات الفنية — وبعد عودتك لبلدك نُكمل التعاقد والفحص والشحن من مكتبنا دون أن تترك صفقتك بلا متابعة.',
      en: 'We arrange official invitation letters, hotels, and transport, accompanying you with bilingual negotiators who understand technical specs — and after you fly home, our office handles contracting, QC, and shipping end-to-end.',
    },
    image: ASSETS.inspectorTiles,
    metrics: [
      { label: { ar: 'لغات الفريق', en: 'Team Languages' }, value: 'AR · ZH · EN' },
      { label: { ar: 'الموقع', en: 'Office Base' }, value: 'Guangzhou' },
      { label: { ar: 'المتابعة بعد السفر', en: 'Post-Trip Execution' }, value: 'A → Z' },
    ],
  },
] as const;

export const GUIDES: GuideArticle[] = [
  {
    slug: 'real-factory-vs-middleman-china',
    category: { ar: 'التحقق من المورّدين', en: 'Supplier Verification' },
    readTime: { ar: '5 دقائق قراءة', en: '5 min read' },
    title: {
      ar: 'كيف تفرّق بين المصنع الحقيقي والشركة الوسيطة في الصين في 30 ثانية؟',
      en: 'How to Tell a Real Chinese Factory from a Middleman in 30 Seconds',
    },
    excerpt: {
      ar: 'أربع إشارات عملية في الرخصة التجارية الصينية، نطاق النشاط، وموقع المصنع تكشف لك الوسيط قبل تحويل أي عربون.',
      en: 'Four practical checks on the Chinese business license, registered scope, and factory footprint that reveal middlemen before any deposit.',
    },
    image: ASSETS.inspectorTiles,
    keyTakeaways: {
      ar: [
        'افحص حقل «نطاق النشاط التجاري» (Business Scope) في الرخصة الصينية: المصنع يذكر كلمة تصنيع/إنتاج صراحةً وليس «تجارة واستيراد وتصدير» فقط.',
        'قارن عنوان المصنع: العناوين داخل أبراج المكاتب بوسط المدينة تعني شركة وساطة وليست خط إنتاج فعلياً.',
        'اطلب فحصاً ميدانياً أو اتصال فيديو حي من خط الإنتاج مع مطابقة اسم الشركة على اللوحة الخارجية والفاتورة.',
      ],
      en: [
        'Inspect the Chinese Business License scope: real manufacturers list production/manufacturing explicitly, not solely trading and import/export.',
        'Check the registered address: downtown office tower suites signal trading companies rather than active production floors.',
        'Require an on-site verification visit or live production-line walkthrough matching the legal entity name on the proforma invoice.',
      ],
    },
    sections: [
      {
        heading: {
          ar: '1. قراءة اسم الشركة ونطاقها في السجل الرسمي الصيني',
          en: '1. Reading the Legal Entity Name & Official Registry Scope',
        },
        body: {
          ar: 'في النظام الصيني، يحتوي الاسم المسجّل للجهة القانونية على دلالات واضحة (مثل Manufacturing أو Industrial أو Technology مقابل Trading أو Import & Export). في مكتب حول العالم بجوانزو، لا نكتفي بما يرسله البائع عبر منصات البيع؛ بل نتحقق من رقم السجل الائتماني الموحد (USCC) ورأس المال المسجل وسجل القضايا التجارية قبل أي خطوة.',
          en: 'In China’s corporate registry, entity naming and Unified Social Credit Code (USCC) records reveal whether a company operates manufacturing machinery or acts purely as a trading intermediary. Our Guangzhou team audits the official registry record and litigation history before requesting samples.',
        },
      },
      {
        heading: {
          ar: '2. فخ «الصور الجاهزة» وكتالوجات متعددة القطاعات',
          en: '2. The Multi-Category Catalog Red Flag',
        },
        body: {
          ar: 'المصنع الحقيقي في الصين شديد التخصص في مادة أو تقنية واحدة (مثل أبواب WPC أو خلاطات النحاس أو بورسلان مقاسات محددة). عندما يعرض عليك مورّد كل شيء من الأثاث إلى الإنارة إلى السيراميك في كتالوج واحد، فأنت أمام وسيط يضيف هامشه دون سيطرة حقيقية على جودة خط الإنتاج.',
          en: 'Real Chinese factories are deeply specialized in one material or production process. When a single supplier claims to manufacture marble, lighting, sofas, and sanitaryware under one roof, they are sourcing externally without quality control over the actual factory floor.',
        },
      },
      {
        heading: {
          ar: '3. الزيارة الميدانية ومطابقة الحساب البنكي الرسمي',
          en: '3. Physical Factory Audit & Corporate Bank Verification',
        },
        body: {
          ar: 'الضمان الحاسم هو وجود فريقك على أرض المصنع: فحص خطوط الإنتاج، ومستودع المواد الخام، وفريق ضبط الجودة الداخلي، ومطابقة الحساب البنكي التجاري مع اسم المصنع القانوني. هذا ما يمنحك سعر المصنع الحقيقي ويلغي مفاجآت التأخير والتلاعب بالخامات.',
          en: 'The decisive safeguard is having your own representative walk the production floor, verify raw material inventory, and confirm that the corporate bank account matches the legal manufacturer—eliminating hidden middleman markups and specification drift.',
        },
      },
    ],
  },
  {
    slug: 'saber-certificate-guide-china-imports',
    category: { ar: 'الجمارك والمطابقة', en: 'Customs & Compliance' },
    readTime: { ar: '6 دقائق قراءة', en: '6 min read' },
    title: {
      ar: 'دليل شهادة سابر (SABER) للاستيراد من الصين: 5 أخطاء توقف حاويتك',
      en: 'SABER Certificate Guide for China Imports: 5 Mistakes That Halt Containers',
    },
    excerpt: {
      ar: 'الفرق العملي بين شهادة المطابقة للمنتج (PCoC) وشهادة الإرسالية (SCoC)، ولماذا يجب تجهيز الاختبارات قبل تحميل الحاوية.',
      en: 'The practical difference between PCoC and SCoC, and why pre-sailing testing prevents costly port detention in Saudi Arabia.',
    },
    image: ASSETS.portBlueHour,
    keyTakeaways: {
      ar: [
        'التحقق المبكر من رمز النظام المنسّق (HS Code) يحدد ما إذا كان المنتج خاضعاً للوائح الفنية (PCoC) أم إقرار ذاتي فقط.',
        'إصدار شهادة الإرسالية (SCoC) مرتبط بالفاتورة التجارية وبوليصة الشحن ويجب إنجازه قبل وصول الباخرة للميناء.',
        'غياب علامة بلد المنشأ المحفورة أو المطبوعة بشكل غير قابل للإزالة (Made in China) سبب متكرر لإيقاف الحاويات.',
      ],
      en: [
        'Early HS Code verification determines whether goods require full PCoC technical regulation testing or a supplier self-declaration.',
        'Shipment Conformity (SCoC) is tied directly to the commercial invoice and must be issued before vessel arrival.',
        'Missing permanent country-of-origin markings (Made in China) on products and outer cartons is a top cause of customs holds.',
      ],
    },
    sections: [
      {
        heading: {
          ar: '1. لا تنتظر حتى تغادر الباخرة ميناء جوانزو',
          en: '1. Never Wait Until the Vessel Sails from Guangzhou',
        },
        body: {
          ar: 'أكثر الأخطاء شيوعاً بين المستوردين هو التعاقد والشحن أولاً ثم محاولة استخراج شهادة سابر أثناء وجود الحاوية في البحر. بعض المنتجات مثل الأدوات الكهربائية والصحية والإنارة ومواد البناء تتطلب تقارير اختبار مخبرية (Test Reports) أو شهادة G-Mark قبل إصدار PCoC.',
          en: 'The most expensive mistake importers make is shipping first and applying for SABER while the vessel is already at sea. Electrical, lighting, sanitaryware, and construction goods frequently require lab test reports or G-Mark certification before PCoC approval.',
        },
      },
      {
        heading: {
          ar: '2. مطابقة البيانات بين الفاتورة والباركود والكراتين',
          en: '2. Zero Discrepancy Across Invoice, Barcode & Cartons',
        },
        body: {
          ar: 'أي اختلاف بسيط بين اسم الطراز (Model Number) أو بلد المنشأ أو الكمية في شهادة الإرسالية (SCoC) وبين الملصق الفعلي على الكرتون يعرّض الحاوية للفحص المطوّل والأرضيات. فريقنا في جوانزو يراجع الملصقات قبل إغلاق أبواب الحاوية ويصدر الشهادات بالتنسيق مع جهات التقويم المعتمدة.',
          en: 'Any mismatch in model numbers, quantities, or origin marks between the SCoC certificate and physical carton labels triggers customs inspection and demurrage. Our Guangzhou inspectors audit every label before container sealing.',
        },
      },
    ],
  },
  {
    slug: 'register-trademark-in-china-before-oem',
    category: { ar: 'التصنيع الخاص OEM', en: 'Private Label (OEM)' },
    readTime: { ar: '4 دقائق قراءة', en: '4 min read' },
    title: {
      ar: 'لماذا يجب أن تسجّل علامتك التجارية داخل الصين قبل بدء التصنيع؟',
      en: 'Why You Should Protect Your Brand in China Before Starting OEM Production',
    },
    excerpt: {
      ar: 'كيف تحمي علامتك التجارية وقوالبك الخاصة (Molds) من النسخ أو احتجاز الشحنات في الجمارك الصينية وفق نظام الأسبقية بالتسجيل.',
      en: 'How China’s first-to-file trademark rule affects private-label importers and how to safeguard custom molds and packaging.',
    },
    image: ASSETS.securityVault,
    keyTakeaways: {
      ar: [
        'الصين تعمل بنظام «الأسبقية للتسجيل» (First-to-File)؛ تسجيل علامتك في بلدك لا يحميها تلقائياً داخل الصين.',
        'يجب توثيق ملكية القوالب الخاصة (Molds) والتصاميم في عقد التصنيع باللغة الصينية مع بند عدم إفشاء (NNN Agreement).',
        'سرية المورّد والتصميم تمنع تسريب منتجك للمنافسين في نفس السوق.',
      ],
      en: [
        'China operates under a strict first-to-file trademark regime; domestic registration in your home market does not protect you in China.',
        'Custom molds, tooling ownership, and non-disclosure / non-use / non-circumvention (NNN) clauses must be binding in Chinese.',
        'Strict supplier confidentiality prevents your private-label product from leaking to competing buyers in your region.',
      ],
    },
    sections: [
      {
        heading: {
          ar: '1. قاعدة الأسبقية في التسجيل داخل الصين',
          en: '1. Understanding China’s First-to-File Rule',
        },
        body: {
          ar: 'كثير من أصحاب العلامات العربية يفاجؤون بأن طرفاً ثالثاً سجّل اسمهم التجاري داخل الصين بعد نجاح منتجهم، مما قد يعرّض الشحنات التصديرية للمنع في الجمارك الصينية. البدء بتوثيق العقد وحماية العلامة منذ أول طلبية OEM يحمي استثمارك على المدى الطويل.',
          en: 'Many growing brands discover too late that a third party registered their trademark in China, risking export customs seizures. Binding bilingual manufacturing contracts and early IP protection safeguard your brand from day one.',
        },
      },
      {
        heading: {
          ar: '2. التزام حول العالم بالسرية التامة للعلامات الخاصة',
          en: '2. Around Global’s Confidentiality Vault for OEM Clients',
        },
        body: {
          ar: 'في حول العالم، لا نعرض اسم عملائنا ولا علاماتهم التجارية ولا نشارك صور منتجاتهم الخاصة في أي قنوات عامة. عقدك مع المصنع يوثّق ملكية القوالب والمواصفات ويضمن عدم بيع التصميم نفسه لأي طرف آخر.',
          en: 'At Around Global, we never disclose client identities, OEM brand names, or custom packaging photos. Every OEM production run is backed by strict NDA protection and controlled inspection protocols.',
        },
      },
    ],
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    slug: 'factory-sourcing-verification',
    code: '01',
    title: { ar: 'البحث والتحقق الميداني من المصانع', en: 'Factory Sourcing & On-Site Verification' },
    subtitle: { ar: 'نصل إلى خط الإنتاج الحقيقي ونستبعد الوسطاء', en: 'Direct to real production floors—zero middlemen' },
    summary: {
      ar: 'نبحث لك في أقطاب الصناعة الصينية (جوانزو، فوشان، إيوو، شينزين) عن المصانع المباشرة، نتحقق من الرخصة التجارية الرسمية ونزور خط الإنتاج قبل دفع أي عربون.',
      en: 'We source direct factories across Guangzhou, Foshan, Yiwu, and Shenzhen, verifying official business licenses and auditing production lines before any deposit is wired.',
    },
    deliverables: {
      ar: ['جدول مقارنة فني وسعري لـ 3 إلى 5 مصانع موثّقة', 'تقرير تحقق من الرخصة التجارية الصينية', 'جمع وفحص العيّنات المرجعية قبل التعاقد'],
      en: ['Side-by-side comparison of 3–5 vetted direct factories', 'Official Chinese corporate registry & license verification', 'Golden sample procurement and technical evaluation'],
    },
    image: ASSETS.comparisonSplit,
  },
  {
    slug: 'pre-shipment-inspection',
    code: '02',
    title: { ar: 'بوابة الفحص الميداني قبل الشحن (QC)', en: 'Pre-Shipment Field Inspection (QC)' },
    subtitle: { ar: 'نفتح الصناديق ونطابق العيّنة قطعةً بقطعة', en: 'Every batch opened and verified against your golden sample' },
    summary: {
      ar: 'لا تُحوَّل الدفعة النهائية للمصنع إلا بعد زيارة مفتشينا الميدانيين، واختبار المقاسات والخامات والتشغيل والتغليف، وإرسال تقرير PDF مصوّر يتضمن أكثر من 50 صورة ومقطع فيديو.',
      en: 'Final factory balances are never released until our inspectors verify dimensions, finish, functionality, and export packing—delivering a 50+ photo & video inspection report.',
    },
    deliverables: {
      ar: ['تقرير فحص ميداني PDF مفصّل (+50 صورة عالية الدقة)', 'مقاطع فيديو حية لاختبارات التشغيل والسماكة', 'الإشراف على التحميل وتوثيق ختم الحاوية الجمركي'],
      en: ['Detailed PDF inspection dossier (50+ high-res photos)', 'Live video verification of functional and material tests', 'Container loading supervision & bolt-seal documentation'],
    },
    image: ASSETS.inspectionLab,
  },
  {
    slug: 'villa-building-materials',
    code: '03',
    title: { ar: 'كل مواد بيتك في حاوية واحدة مفحوصة', en: 'Build & Furnish Your Home in One Container' },
    subtitle: { ar: 'للفيلا والمشاريع السكنية والمصممين الداخليين', en: 'Turnkey sourcing for villas, compounds & interior designers' },
    summary: {
      ar: 'من البورسلان والرخام والأبواب إلى الأطقم الصحية والمطابخ والإنارة والأثاث والستائر. نستلم مخططاتك (PDF / AutoCAD) أو نرافقك في فوشان وجوانزو، ونجمع كل شيء في حاوية مفحوصة.',
      en: 'From large-format porcelain, marble, and doors to sanitaryware, kitchens, lighting, and custom furniture. Send your PDF/AutoCAD plans or visit Foshan & Guangzhou with our team.',
    },
    deliverables: {
      ar: ['تسعير ومقارنة جدول الكميات (BOQ) مباشرة من مصانع فوشان', 'فحص توحّد الدرجة اللونية والمقاسات لكل غرفة', 'تجميع وهندسة تحميل الحاوية مع شهادات سابر والمطابقة'],
      en: ['BOQ pricing directly from Foshan & Guangzhou manufacturers', 'Room-by-room shade, finish, and specification matching', 'Consolidated loading with SABER / GCC conformity certificates'],
    },
    image: ASSETS.homeContainer,
  },
  {
    slug: 'warehouse-consolidation-shipping',
    code: '04',
    title: { ar: 'مستودع التجميع المركزي والشحن والجمارك', en: 'Guangzhou Consolidation Warehouse & Shipping' },
    subtitle: { ar: 'اشترِ من 10 مصانع، واشحن في حاوية واحدة', en: 'Buy from 10 factories, ship in 1 engineered container' },
    summary: {
      ar: 'نستقبل بضائعك من عدة مدن صينية في مستودعنا المركزي بجوانزو، نعيد فحصها وتدعيم تغليفها، ونصدر شهادات SABER / SASO / ECAS / COC قبل الشحن البحري (FCL/LCL) أو الجوي حتى ميناء بلدك.',
      en: 'Receive orders from multiple Chinese cities at our Guangzhou consolidation hub, reinforce export packing, issue SABER/ECAS/COC certificates, and ship FCL, LCL, Air, or DDP.',
    },
    deliverables: {
      ar: ['استلام وتجميع وفحص بضائع متعددة المصانع في جوانزو', 'إصدار شهادات المطابقة والجمارك قبل إبحار الباخرة', 'شحن بحري (FCL/LCL) وجوي وتنسيق التخليص حتى مستودعك'],
      en: ['Multi-factory receiving, QC, and consolidation in Guangzhou', 'Pre-sailing SABER, SASO, G-Mark, ECAS, CE & COC issuance', 'Ocean FCL/LCL, air cargo, and destination customs coordination'],
    },
    image: ASSETS.warehouseHub,
  },
  {
    slug: 'oem-private-label',
    code: '05',
    title: { ar: 'التصنيع بعلامتك الخاصة (OEM / ODM)', en: 'Private-Label Manufacturing (OEM / ODM)' },
    subtitle: { ar: 'حماية القوالب، التغليف الاحترافي، وسرية كاملة', en: 'Custom tooling, retail packaging & strict NDA protection' },
    summary: {
      ar: 'ندير تصنيع منتجاتك بعلامتك التجارية الخاصة من تطوير العيّنة وتصميم العبوة والباركود حتى التعاقد الرسمي بضمان السرية (NDA) والفحص الدقيق لكل دفعة.',
      en: 'We manage your private-label production from prototype tooling and retail packaging to bilingual NDA contracting and batch-level quality assurance.',
    },
    deliverables: {
      ar: ['عقود تصنيع تحمي ملكية القوالب والسرية التجارية (NDA)', 'إشراف على الطباعة والباركود وتغليف التجزئة', 'فحص جودة صارم ومطابقة لوائح الأسواق الخليجية والأوروبية'],
      en: ['Bilingual manufacturing contracts with NDA & mold ownership', 'Packaging, barcode, and retail print supervision', 'Strict QC aligned with GCC and European regulations'],
    },
    image: ASSETS.securityVault,
  },
  {
    slug: 'canton-fair-accompaniment',
    code: '06',
    title: { ar: 'مرافقة معرض كانتون وزيارات المصانع', en: 'Canton Fair & Factory Visit Accompaniment' },
    subtitle: { ar: 'مكتبنا على بُعد خطوات من قاعات معرض كانتون', en: 'Our Guangzhou office is minutes from the Canton Fair complex' },
    summary: {
      ar: 'نستقبلك في جوانزو ونوفر خطابات الدعوة والترتيبات اللوجستية ومترجمين تجاريين عرب وصينيين يفاوضون لصالحك داخل المعرض والمصانع، ثم ننفّذ كامل الصفقات بعد عودتك.',
      en: 'We welcome you in Guangzhou with invitation letters, logistics, and Arabic-Chinese commercial negotiators at the fair and factories—then execute every order after you return home.',
    },
    deliverables: {
      ar: ['ترتيب خطابات الدعوة والاستقبال وجدولة زيارات المصانع', 'مرافق ومترجم تجاري متخصص يفاوض في صفك', 'متابعة التنفيذ والفحص والشحن الكامل بعد عودتك'],
      en: ['Invitation letters, airport pickup & curated factory itineraries', 'Dedicated Arabic-Chinese commercial negotiator on your side', 'Full post-visit contracting, QC & container shipping'],
    },
    image: ASSETS.journeyPath,
  },
];

export const FAQS = [
  {
    q: {
      ar: 'كيف تُحتسب أتعاب حول العالم؟ وهل توجد عمولات خفية من المصانع؟',
      en: 'How are Around Global’s fees structured? Are there hidden factory kickbacks?',
    },
    a: {
      ar: 'نعمل بنظام شفاف تماماً يتم الاتفاق عليه كتابياً قبل بدء التنفيذ بناءً على حجم الصفقة ونطاق العمل (بحث، فحص، تجميع، شحن). نلتزم بسياسة «صفر عمولات خفية من المصانع»؛ مصلحتنا الوحيدة هي الحصول لك على أفضل سعر وجودة حقيقية.',
      en: 'Our engagement terms are agreed transparently in writing before work begins, tailored to your deal volume and scope (sourcing, QC, consolidation, shipping). We enforce a strict zero-hidden-kickback policy—we sit solely on your side of the table.',
    },
  },
  {
    q: {
      ar: 'ما نوع الصفقات والمشاريع التي تستقبلونها؟',
      en: 'What types of deals and projects do you handle?',
    },
    a: {
      ar: 'نخدم الصفقات والمشاريع الجادة: تجّار الجملة والموزعين، المقاولين وأصحاب الفلل لتوريد كامل مواد البناء والتأثيث، أصحاب العلامات التجارية الخاصة (OEM)، وشركات التوريد والمناقصات الحكومية.',
      en: 'We serve serious commercial deals and projects: wholesale traders and distributors, contractors and villa owners sourcing full building & furnishing materials, private-label (OEM) brands, and government tender suppliers.',
    },
  },
  {
    q: {
      ar: 'كيف أضمن أمان تحويلاتي المالية عند التعامل مع المصانع في الصين؟',
      en: 'How do you guarantee financial safety when paying factories in China?',
    },
    a: {
      ar: 'جميع التحويلات تتم حصراً عبر الحساب البنكي الرسمي للشركة (لا نتعامل أبداً بحسابات شخصية)، وبموجب عقود رسمية واضحة. ولا نُطلق الدفعة النهائية لأي مصنع إلا بعد صدور تقرير الفحص الميداني المصوّر وموافقتك الصريحة عليه.',
      en: 'All payments flow exclusively through our official corporate company bank account—never personal accounts—backed by formal contracts. Final balances are never released to a factory until our photo-documented inspection report passes and receives your approval.',
    },
  },
  {
    q: {
      ar: 'كيف أتحقق من وجود مكتبكم الفعلي في جوانزو قبل البدء؟',
      en: 'How can I verify your physical office in Guangzhou before starting?',
    },
    a: {
      ar: 'نرحّب بك عبر اتصال فيديو مباشر من داخل مكتبنا أو مستودع التجميع في جوانزو للتعرّف على الفريق والاطلاع على نماذج تقارير الفحص، كما يمكنك زيارتنا شخصياً في أي وقت خلال زيارتك لمعرض كانتون أو المصانع.',
      en: 'We welcome a live video call directly from our Guangzhou office or consolidation warehouse to meet our team and review sample inspection dossiers—and you are always welcome to visit us in person near the Canton Fair.',
    },
  },
  {
    q: {
      ar: 'هل تضمنون سرية المورّدين وتفاصيل صفقتي وعدم مشاركتها مع منافسين؟',
      en: 'Do you guarantee the confidentiality of my suppliers and deal details?',
    },
    a: {
      ar: 'السرية هي الميزة التنافسية الأولى في حول العالم. نلتزم تلقائياً بميثاق عدم الإفشاء (NDA)، ولا ننشر أسماء عملائنا أو شعاراتهم أو صور منتجاتهم الخاصة، ولا نكشف مصادر توريدك لأي طرف آخر.',
      en: 'Confidentiality is our #1 principle. Every client relationship is protected by default NDA standards. We never publish client names, logos, or OEM product photos, and your verified factories remain strictly private.',
    },
  },
] as const;

export const UI_COPY = {
  ar: {
    brandName: 'حول العالم للاستيراد والتصدير',
    brandShort: 'حول العالم',
    tagline: 'انتشار عالمي، وأثر محلي',
    promise: 'مكتب مشترياتك الخاص في الصين — صفقتك ومورّدوك سرّ بيننا',
    nav: {
      home: 'الرئيسية',
      journey: 'رحلة الصفقة',
      inspection: 'بوابة الفحص',
      villa: 'كل مواد بيتك',
      ports: 'الموانئ وسابر',
      vault: 'السرية والأمان',
      guides: 'الأدلة',
      cta: 'ابدأ صفقتك الآن',
      langSwitch: 'EN',
      guangzhou: 'جوانزو',
    },
    ch01: {
      eyebrow: 'الفصل 01 · مكتب مشترياتك الخاص في جوانزو منذ 2022',
      h1Line1: 'استورد أي منتج.',
      h1Line2: 'بأمان تام.',
      sub: 'شريك واحد على أرض المصنع في الصين: نتحقق من المورّد، ونفحص البضاعة قطعةً بقطعة قبل الشحن، ونوصلها إلى مستودعك — وصفقتك ومورّدوك سرّ بيننا.',
      subShort: 'نتحقق من المورّد ونفحص بضاعتك في الصين قبل الشحن.',
      field1Label: 'نوع البضاعة أو المشروع',
      field2Label: 'ميناء أو مدينة الوصول',
      submitAria: 'ابدأ صفقتك عبر واتساب',
      stats: [
        { value: 1000, prefix: '+', suffix: '', label: 'عميل وتاجر منذ التأسيس' },
        { value: 370, prefix: '+', suffix: '', label: 'حاوية مشحونة ومفحوصة' },
        { value: 100, prefix: '', suffix: '%', label: 'سرية تامة للموردين والصفقات' },
      ],
      badge1Title: 'بوابة الفحص الميداني · جوانزو',
      badge1Sub: 'تقرير مصوّر قبل تحميل الحاوية',
      badge2Title: 'حاوية 40ft HQ جاهزة للشحن',
      badge2Sub: 'جوانزو ← جدة · دبي · عدن · الدار البيضاء',
      certsTitle: 'نُصدر شهادات المطابقة والجمارك قبل شحن الحاوية',
    },
    ch02: {
      pill: 'الفصل 02 · لماذا تخسر الصفقات قبل أن تبحر السفينة؟',
      h2Start: 'ثلاث خسائر تقع في الصين، ',
      h2Accent: 'ونمنعها قبل أي تحويل',
      toggleProtected: 'مع مكتبك في حول العالم',
      toggleAlone: 'استيراد عن بُعد بدون مكتب',
      imgBadgeGood: 'مصنع موثّق وبضاعة مفحوصة',
      imgBadgeBad: 'طلب عشوائي بدون فحص ميداني',
      riskLabel: 'الخطر عند الاستيراد وحدك',
      protectLabel: 'حمايتنا في جوانزو',
      cards: [
        {
          riskTitle: 'وسيط يدّعي أنه مصنع',
          riskDesc: 'شركات وساطة تبيعك بصور مصانع غيرها وتضيف هوامش خفية وتختفي عند أول عيب تصنيعي.',
          protectTitle: 'تحقّق رسمي وزيارة للمصنع',
          protectDesc: 'نفحص الرخصة التجارية الصينية وخط الإنتاج على أرض الواقع قبل تحويل أي عربون.',
        },
        {
          riskTitle: 'فخ العيّنة الممتازة والإنتاج الرديء',
          riskDesc: 'تصلك عيّنة ممتازة، ثم يُصنّع الإنتاج التجاري بخامة أرخص وتكتشف الكارثة بعد فتح الحاوية.',
          protectTitle: 'لا دفعة نهائية قبل تقرير الفحص',
          protectDesc: 'نحتجز الدفعة النهائية حتى يصدر تقرير فحص ميداني (+50 صورة وفيديو) يثبت مطابقة العيّنة.',
        },
        {
          riskTitle: 'حاوية موقوفة في الجمارك',
          riskDesc: 'أخطاء في رموز HS Code أو نقص شهادات سابر والمطابقة تكلّفك أرضيات وغرامات باهظة بالميناء.',
          protectTitle: 'إصدار سابر والشهادات قبل الإبحار',
          protectDesc: 'نختبر البضاعة ونُصدر شهادات SABER وSASO وECAS وCOC قبل إغلاق الحاوية وإبحار الباخرة.',
        },
      ],
    },
    ch03: {
      pill: 'الفصل 03 · المسار الكامل من الألف إلى الياء',
      h2Start: 'رحلة صفقتك مع ',
      h2Accent: 'حول العالم',
      sub: 'أربع محطات موثّقة على أرض الواقع في جوانزو — تعرف في كل خطوة ما الذي يحدث وما الذي تستلمه بيدك.',
      deliverLabel: 'تستلم:',
      stations: [
        {
          step: 'المحطة 01 · الدراسة والعيّنات',
          title: 'البحث والتحقق من المصانع',
          desc: 'فرز المصانع الحقيقية، مقارنة الأسعار والمواصفات، وطلب العيّنات المرجعية وفحصها.',
          deliverable: 'جدول مقارنة + عيّنة',
        },
        {
          step: 'المحطة 02 · التعاقد والإنتاج',
          title: 'متابعة التصنيع على أرض المصنع',
          desc: 'تعاقد رسمي يحفظ حقوقك ومواصفاتك، وزيارات متابعة أثناء الإنتاج لضبط الجودة والجدول الزمني.',
          deliverable: 'عقد مصنعي + صور الإنتاج',
        },
        {
          step: 'المحطة 03 · الفحص والشهادات',
          title: 'فحص الجودة وإصدار سابر',
          desc: 'فحص ميداني قطعةً بقطعة ومطابقة العيّنة، ثم إصدار شهادات المطابقة والجمارك قبل التحميل.',
          deliverable: 'تقرير فحص PDF + سابر',
        },
        {
          step: 'المحطة 04 · الشحن والتسليم',
          title: 'شحن آمن حتى مستودعك',
          desc: 'تجميع البضائع في مستودعنا بجوانزو، إشراف على التحميل وختم الحاوية، ومتابعة الشحن حتى التسليم.',
          deliverable: 'بوليصة الشحن + التسليم',
        },
      ],
    },
    ch04: {
      pill: 'الفصل 04 · داخل بوابة الفحص الميداني',
      h2Start: 'نفتح كل صندوق ',
      h2Accent: 'قبل أن تُغلق الحاوية',
      sub: 'كل شحنة تمر عبر قائمة فحص هندسية صارمة على أرض المصنع أو في مستودعنا المركزي بجوانزو قبل الموافقة على الدفعة النهائية.',
      widgetTitle: 'نموذج تقرير فحص ميداني · #QC-2048',
      attachments: 'المرفقات: 54 صورة عالية الدقة · 3 مقاطع فيديو من المصنع',
      cta: 'اطلب فحص شحنتك',
      labCaption: 'مختبر وبوابة الفحص الميداني — مطابقة الأبعاد واللون والتغليف',
    },
    ch05: {
      pill: 'الفصل 05 · الخدمة الأبرز لأصحاب الفلل والمشاريع',
      h2Start: 'كل مواد بيتك، ',
      h2Accent: 'في حاوية واحدة مفحوصة',
      sub: 'نرافقك شخصياً في مصانع فوشان وجوانزو، أو ننفّذ لك كامل التوريد عن بُعد من مخططاتك (PDF / AutoCAD) — بورسلان، رخام، أبواب، أطقم صحية، مطابخ، إنارة، أثاث وستائر في حاوية واحدة موحّدة ومفحوصة.',
      cta: 'أرسل مخطط بيتك (PDF / AutoCAD) على واتساب',
      badgeTitle: 'مشروع فيلا كاملة · حاويتان 40ft HQ',
      pinHint: 'اضغط على الأرقام (1–4) على المجسّم لاستعراض ما نُورّده ونفحصه في كل نطاق',
    },
    ch06_07: {
      pill: 'الفصل 06 و 07 · مسارات مخصّصة ومستودع التجميع',
      h2Start: 'أربعة مسارات عمل، ',
      h2Accent: 'ومستودع واحد يجمع بضائعك',
      sub: 'للصفقات والمشاريع الجادة — لكل فئة مسار تعاقد وفحص وشحن مصمّم على مقاس طبيعة عملها.',
      tracks: [
        {
          code: 'المسار 01',
          title: 'تجّار الجملة والموزعون',
          desc: 'توريد مستمر من المصانع المباشرة، فحص جودة لكل دفعة، وتجميع أصناف متعددة لحماية هامش ربحك وتفادي توقف المخزون.',
          cta: 'ابدأ صفقة جملة',
          projectId: 'wholesale',
        },
        {
          code: 'المسار 02',
          title: 'المقاولون وأصحاب الفلل',
          desc: 'تسعير وتوريد جداول الكميات (BOQ) ومواد التشطيب والتأثيث الفندقي والسكني من فوشان وجوانزو في حاويات مفحوصة.',
          cta: 'أرسل جدول الكميات',
          projectId: 'home-building',
        },
        {
          code: 'المسار 03',
          title: 'العلامات التجارية (OEM)',
          desc: 'تصنيع بعلامتك الخاصة، تطوير القوالب والعبوات والباركود، وحماية كاملة لسرية المصنع والتصميم بموجب NDA.',
          cta: 'صنّع بعلامتك الخاصة',
          projectId: 'oem',
        },
        {
          code: 'المسار 04',
          title: 'المناقصات والتوريد الحكومي',
          desc: 'مطابقة دقيقة لكراسات الشروط الفنية، تقارير اختبار معتمدة، والتزام صارم بجداول التسليم والضمانات البنكية.',
          cta: 'أرسل كراسة الشروط',
          projectId: 'tender',
        },
      ],
      whEyebrow: 'مستودع التجميع المركزي · جوانزو',
      whTitle: 'اشترِ من 10 مصانع، واشحن في حاوية واحدة',
      whDesc: 'بدلاً من شحن طلبات متفرقة بتكاليف مضاعفة ومخاطر تلف عالية، نستقبل جميع مشترياتك من مختلف المدن الصينية في مستودعنا بجوانزو، نعيد فحصها وتغليفها هندسياً وتحميلها في حاوية واحدة (FCL أو LCL) موثّقة بالصور والفيديو.',
      whPoints: [
        'استلام وتفريغ مجدول من عدة مصانع',
        'إعادة فحص وتدعيم التغليف التصديري',
        'هندسة توزيع الأوزان داخل الحاوية',
        'شحن بحري (FCL/LCL) أو جوي مباشر',
      ],
      whCta: 'استعرض جميع الخدمات',
    },
    ch08: {
      pill: 'الفصل 08 · محرك الموانئ والشهادات الجمركية',
      h2Start: 'من ميناء جوانزو ',
      h2Accent: 'إلى ميناء بلدك مباشرة',
      sub: 'اختر سوقك المستهدف للاطلاع على الموانئ المعتمدة، الشهادات الإلزامية التي نصدرها قبل الإبحار، وخيارات الشحن المتاحة.',
      boxPorts: 'الموانئ الرئيسية المعتمدة',
      boxCerts: 'الشهادات الإلزامية التي نصدرها',
      boxModes: 'خيارات الشحن المتاحة',
      boxClearance: 'التخليص والتسليم',
    },
    ch09: {
      pill: 'الفصل 09 · ميثاق السرية والأمان المالي',
      h2Start: 'صفقتك ومورّدوك ',
      h2Accent: 'سرّ بيننا',
      sub: 'نحن مكتب مشترياتك الخاص في الصين — لا ننشر أسماء عملائنا، لا نكشف مصانعك لمنافسين، ولا نمرّر ريالاً واحداً إلا عبر حساب الشركة الرسمي وبعد الفحص.',
      redactHeader: 'ملف صفقة محمي · تشفير السرية التلقائي (NDA)',
      redactActive: 'محمي ومُخفى بالكامل',
      redactRows: [
        { label: 'اسم العميل والشركة المستوردة', hiddenText: 'شركة العميل المستوردة — الرياض / دبي' },
        { label: 'اسم المصنع الفعلي وعنوان خط الإنتاج', hiddenText: 'المصنع المعتمد — فوشان، قوانغدونغ' },
        { label: 'سعر الوحدة والقوالب الخاصة OEM', hiddenText: 'التسعير الحصري والمواصفات والقوالب' },
      ],
      pillars: [
        {
          title: 'اتفاقية سرية (NDA)',
          desc: 'التزام تعاقدي تلقائي بعدم إفشاء هوية العميل أو المورّدين أو التصاميم الخاصة لأي طرف ثالث.',
        },
        {
          title: 'حساب الشركة الرسمي فقط',
          desc: 'جميع التحويلات المالية تتم عبر الحساب البنكي التجاري الرسمي لشركة حول العالم — لا حسابات شخصية أبداً.',
        },
        {
          title: 'تحقّق مرئي مباشر',
          desc: 'اتصال فيديو حي من مكتبنا ومستودعنا في جوانزو قبل البدء لتتحقق بنفسك من الفريق والمقر.',
        },
      ],
    },
    ch10_11: {
      pill: 'الفصل 10 و 11 · ملفات شحن مفتوحة ومرافقة معرض كانتون',
      h2Start: 'نماذج حقيقية من أرض الميدان، ',
      h2Accent: 'دون كشف هوية العميل',
      sub: 'الأرقام والتفاصيل التشغيلية حقيقية؛ أسماء العملاء والعلامات التجارية محجوبة التزاماً بميثاق السرية.',
      ctaDossier: 'ناقش مشروعاً مشابهاً',
      allCases: 'تصفّح ملفات الأعمال',
    },
    ch12_13: {
      pillGuides: 'الفصل 12 · أدلة الميدان من جوانزو',
      h2GuidesStart: 'معرفة عملية ',
      h2GuidesAccent: 'تحمي رأس مالك في الصين',
      readGuide: 'اقرأ الدليل الكامل',
      pillFaq: 'الفصل 13 · إجابات صريحة قبل أن نبدأ',
      h2FaqStart: 'أسئلة يطرحها ',
      h2FaqAccent: 'كل تاجر وصاحب مشروع',
    },
    ch14: {
      eyebrow: 'الفصل 14 · مكتب الصفقات في جوانزو',
      h2Start: 'جاهز لتوريد صفقتك القادمة ',
      h2Accent: 'بأمان وسرية تامة؟',
      sub: 'اختر نوع مشروعك بضغطة واحدة وأرسل ملخّص طلبك مباشرة إلى فريقنا العربي في جوانزو عبر واتساب — للصفقات والمشاريع الجادة.',
      selectPrompt: '1. اختر نوع المشروع أو البضاعة:',
      destPrompt: '2. حدّد بلد أو ميناء الوصول:',
      cta: 'إرسال الطلب إلى فريق جوانزو عبر واتساب',
      directBoxTitle: 'التواصل المباشر مع مكتب جوانزو',
      directBoxHours: 'فريق عربي · صيني · إنجليزي — على مقربة من معرض كانتون',
      ceoLine: 'بإشراف المدير التنفيذي: عبدالله الشريحي',
      footerRights: 'جميع الحقوق محفوظة © 2022–2026 حول العالم للاستيراد والتصدير (Around Global). جوانزو، الصين.',
      footerCols: {
        services: 'الخدمات الأساسية',
        company: 'عن حول العالم',
        guides: 'أدلة الاستيراد',
      },
    },
    modal: {
      title: 'ابدأ صفقتك مع فريق جوانزو',
      sub: 'أكمل هذه الخطوات السريعة لنُجهّز لك رسالة منظّمة على واتساب ونردّ عليك بخطة العمل والمستندات المطلوبة.',
      projectLabel: 'نوع المشروع أو البضاعة',
      destLabel: 'بلد / ميناء الوصول',
      notesLabel: 'وصف مختصر للبضاعة أو الكمية التقديرية (اختياري)',
      notesPlaceholder: 'مثال: مواد تشطيب فيلا بمساحة 600م²، أو حاوية جملة لأصناف محددة...',
      submitBtn: 'فتح المحادثة على واتساب الآن',
      copyBtn: 'نسخ نص الطلب',
      copied: 'تم النسخ!',
      confidentialNote: 'جميع بياناتك ومخططاتك محمية بميثاق السرية التامة (NDA).',
      validationError: 'يرجى اختيار نوع المشروع وبلد الوصول للمتابعة.',
    },
  },
  en: {
    brandName: 'Around Global Trading Co.',
    brandShort: 'Around Global',
    tagline: 'Global Reach. Local Impact.',
    promise: 'Your private purchasing office in China — your deal and your suppliers stay between us.',
    nav: {
      home: 'Home',
      journey: 'Deal Journey',
      inspection: 'QC Portal',
      villa: 'Home Container',
      ports: 'Ports & SABER',
      vault: 'Confidentiality',
      guides: 'Guides',
      cta: 'Start Your Deal',
      langSwitch: 'عربي',
      guangzhou: 'Guangzhou',
    },
    ch01: {
      eyebrow: 'Chapter 01 · Your Private Purchasing Office in Guangzhou Since 2022',
      h1Line1: 'Import Any Product.',
      h1Line2: 'With Total Safety.',
      sub: 'One partner on the factory floor in China: we verify real manufacturers, inspect your goods piece by piece before shipping, and deliver to your warehouse — while your deal and suppliers stay strictly between us.',
      subShort: 'We verify your supplier and inspect your goods in China before shipping.',
      field1Label: 'Goods or Project Type',
      field2Label: 'Destination Port / Country',
      submitAria: 'Start your deal on WhatsApp',
      stats: [
        { value: 1000, prefix: '+', suffix: '', label: 'Clients & Traders Served' },
        { value: 370, prefix: '+', suffix: '', label: 'Containers Inspected & Shipped' },
        { value: 100, prefix: '', suffix: '%', label: 'Supplier & Deal Confidentiality' },
      ],
      badge1Title: 'Field QC Portal · Guangzhou',
      badge1Sub: 'Photo dossier before container load',
      badge2Title: '40ft HQ Ready for Dispatch',
      badge2Sub: 'Guangzhou → Jeddah · Dubai · Aden · Casablanca',
      certsTitle: 'We issue customs & conformity certificates before the container sails',
    },
    ch02: {
      pill: 'Chapter 02 · Why Deals Fail Before the Ship Even Sails',
      h2Start: 'Three losses that happen in China — ',
      h2Accent: 'prevented before any wire',
      toggleProtected: 'With Around Global Office',
      toggleAlone: 'Importing Alone Remotely',
      imgBadgeGood: 'Verified Factory & Inspected Goods',
      imgBadgeBad: 'Unverified Order Without Field QC',
      riskLabel: 'Risk When Importing Alone',
      protectLabel: 'Our Guangzhou Protection',
      cards: [
        {
          riskTitle: 'A Middleman Claiming to Be a Factory',
          riskDesc: 'Unlicensed brokers send photos of other plants, stack hidden margins, and vanish when defects appear.',
          protectTitle: 'Official License Audit & Factory Visit',
          protectDesc: 'We verify the Chinese business license and walk the actual production line before any deposit.',
        },
        {
          riskTitle: 'Golden Sample vs. Substandard Mass Run',
          riskDesc: 'The sample arrives flawless, yet mass production uses cheaper materials discovered only at your port.',
          protectTitle: 'Zero Final Payment Before Field QC',
          protectDesc: 'Final balance stays locked until our 50+ photo & video inspection proves full sample conformity.',
        },
        {
          riskTitle: 'Container Detained at Destination Customs',
          riskDesc: 'Wrong HS Codes or missing SABER/conformity certificates cause steep port storage fees and delays.',
          protectTitle: 'SABER & Certificates Issued Pre-Sailing',
          protectDesc: 'We complete lab testing and issue SABER, SASO, ECAS, and COC certificates before vessel departure.',
        },
      ],
    },
    ch03: {
      pill: 'Chapter 03 · End-to-End Protected Pathway',
      h2Start: 'Your Deal Journey with ',
      h2Accent: 'Around Global',
      sub: 'Four verified stations on the ground in Guangzhou — clear visibility on what happens and what you receive at every stage.',
      deliverLabel: 'You Receive:',
      stations: [
        {
          step: 'Station 01 · Research & Samples',
          title: 'Factory Sourcing & Verification',
          desc: 'Filtering real direct factories, benchmarking quotes and specs, and auditing reference samples.',
          deliverable: 'Comparison Sheet + Sample',
        },
        {
          step: 'Station 02 · Contracting & Production',
          title: 'On-Site Production Follow-Up',
          desc: 'Bilingual factory contracts locking specs and timelines, with live mid-production factory visits.',
          deliverable: 'Factory Contract + Live Photos',
        },
        {
          step: 'Station 03 · Inspection & Certificates',
          title: 'Quality Inspection & SABER',
          desc: 'Piece-by-piece pre-shipment QC against your golden sample plus mandatory customs certificates.',
          deliverable: 'PDF QC Report + SABER',
        },
        {
          step: 'Station 04 · Shipping & Delivery',
          title: 'Safe Delivery to Your Warehouse',
          desc: 'Multi-factory consolidation in Guangzhou, supervised container sealing, and end-to-end freight.',
          deliverable: 'Bill of Lading + Delivery',
        },
      ],
    },
    ch04: {
      pill: 'Chapter 04 · Inside the Field Inspection Portal',
      h2Start: 'We Open Every Carton ',
      h2Accent: 'Before the Container Seals',
      sub: 'Every order passes an engineering-grade inspection checklist on the factory floor or inside our Guangzhou hub prior to final payment.',
      widgetTitle: 'Field Inspection Report Sample · #QC-2048',
      attachments: 'Attachments: 54 High-Res Photos · 3 Factory Floor Videos',
      cta: 'Book Your Shipment Inspection',
      labCaption: 'Field Inspection Lab — Dimensional, Shade & Packaging Verification',
    },
    ch05: {
      pill: 'Chapter 05 · Flagship Experience for Villas & Projects',
      h2Start: 'Build & Furnish Your Home ',
      h2Accent: 'in One Inspected Container',
      sub: 'Walk Foshan and Guangzhou showrooms with our specialists, or send us your AutoCAD/PDF plans remotely — porcelain, marble, doors, sanitaryware, kitchens, lighting, furniture, and drapery consolidated and verified.',
      cta: 'Send Your Villa Plan (PDF / AutoCAD) on WhatsApp',
      badgeTitle: 'Full Villa Project · 2 × 40ft HQ Containers',
      pinHint: 'Click pins (1–4) on the 3D cutaway to inspect what we source & verify in each zone',
    },
    ch06_07: {
      pill: 'Chapters 06 & 07 · Tailored Tracks & Consolidation Hub',
      h2Start: 'Four Tailored Tracks, ',
      h2Accent: 'One Central Guangzhou Hub',
      sub: 'For serious deals and projects — each client track follows dedicated contracting, inspection, and freight protocols.',
      tracks: [
        {
          code: 'Track 01',
          title: 'Wholesale Traders & Distributors',
          desc: 'Direct-factory replenishment, batch-level QC, and multi-SKU consolidation protecting your margins and stock flow.',
          cta: 'Start a Wholesale Deal',
          projectId: 'wholesale',
        },
        {
          code: 'Track 02',
          title: 'Contractors & Villa Owners',
          desc: 'BOQ pricing and turnkey sourcing of finishing materials and bespoke furniture from Foshan & Guangzhou.',
          cta: 'Send Your BOQ',
          projectId: 'home-building',
        },
        {
          code: 'Track 03',
          title: 'Private-Label Brands (OEM)',
          desc: 'Custom tooling, retail packaging, barcode compliance, and strict NDA protection for your brand and factories.',
          cta: 'Manufacture Your Brand',
          projectId: 'oem',
        },
        {
          code: 'Track 04',
          title: 'Government & Enterprise Tenders',
          desc: 'Exact technical tender compliance, accredited lab certifications, and strict delivery schedule discipline.',
          cta: 'Send Tender Specs',
          projectId: 'tender',
        },
      ],
      whEyebrow: 'Central Consolidation Warehouse · Guangzhou',
      whTitle: 'Buy from 10 Factories, Ship in 1 Container',
      whDesc: 'Instead of paying for fragmented shipments with high breakage risk, we receive goods from across China at our Guangzhou warehouse, re-inspect, reinforce export crating, and engineer-load one unified container (FCL or LCL).',
      whPoints: [
        'Scheduled receiving from multiple factories',
        'Secondary QC & export packaging reinforcement',
        'Engineered weight-balanced container loading',
        'Ocean FCL/LCL or express air dispatch',
      ],
      whCta: 'Explore All Services',
    },
    ch08: {
      pill: 'Chapter 08 · Customs, Ports & Certificates Engine',
      h2Start: 'From Guangzhou Port ',
      h2Accent: 'Direct to Your Destination Port',
      sub: 'Select your destination market to view supported ports, mandatory pre-sailing certificates, and shipping options.',
      boxPorts: 'Primary Destination Ports',
      boxCerts: 'Mandatory Certificates We Issue',
      boxModes: 'Available Shipping Modes',
      boxClearance: 'Clearance & Delivery Protocol',
    },
    ch09: {
      pill: 'Chapter 09 · Confidentiality & Financial Safety Vault',
      h2Start: 'Your Deal & Suppliers ',
      h2Accent: 'Stay Strictly Between Us',
      sub: 'We are your private purchasing office in China — we never publish client names, never expose your factories to competitors, and move funds strictly via our official company bank account after inspection.',
      redactHeader: 'Protected Deal Dossier · Automatic NDA Redaction',
      redactActive: 'Sealed & Redacted',
      redactRows: [
        { label: 'Client Name & Importing Company', hiddenText: 'Importing Client Entity — Riyadh / Dubai' },
        { label: 'Verified Factory & Production Line Address', hiddenText: 'Direct Manufacturer — Foshan, Guangdong' },
        { label: 'Unit Pricing & Private OEM Tooling', hiddenText: 'Exclusive Pricing, Specs & Molds' },
      ],
      pillars: [
        {
          title: 'Default NDA Protection',
          desc: 'Automatic contractual non-disclosure covering your company identity, verified factories, and custom designs.',
        },
        {
          title: 'Official Company Account Only',
          desc: 'All transfers run strictly through Around Global’s registered corporate bank account — never personal accounts.',
        },
        {
          title: 'Live Video Verification',
          desc: 'Schedule a live video walkthrough of our Guangzhou office and warehouse before you commit a single dollar.',
        },
      ],
    },
    ch10_11: {
      pill: 'Chapters 10 & 11 · Open Shipping Dossiers & Canton Fair',
      h2Start: 'Real Execution on the Ground, ',
      h2Accent: 'With Client Identities Protected',
      sub: 'Operational numbers and inspection outcomes are real; client names and private brands remain redacted under our confidentiality charter.',
      ctaDossier: 'Discuss a Similar Project',
      allCases: 'View Case Dossiers',
    },
    ch12_13: {
      pillGuides: 'Chapter 12 · Field Intelligence from Guangzhou',
      h2GuidesStart: 'Practical Guides That ',
      h2GuidesAccent: 'Protect Your Capital in China',
      readGuide: 'Read Full Guide',
      pillFaq: 'Chapter 13 · Straight Answers Before We Start',
      h2FaqStart: 'Questions Every ',
      h2FaqAccent: 'Serious Importer Asks',
    },
    ch14: {
      eyebrow: 'Chapter 14 · Guangzhou Deal Desk',
      h2Start: 'Ready to Source Your Next Shipment ',
      h2Accent: 'Safely & Confidentially?',
      sub: 'Select your project track in one click and send a structured brief directly to our bilingual team in Guangzhou via WhatsApp — for serious deals and projects.',
      selectPrompt: '1. Select your project or goods type:',
      destPrompt: '2. Choose your destination country / port:',
      cta: 'Send Brief to Guangzhou Team on WhatsApp',
      directBoxTitle: 'Direct Line to Our Guangzhou Office',
      directBoxHours: 'Arabic · Chinese · English Team — Minutes from the Canton Fair',
      ceoLine: 'Led by CEO: Abdullah Alsharhi',
      footerRights: '© 2022–2026 Around Global Trading Co. · Guangzhou, China. All rights reserved.',
      footerCols: {
        services: 'Core Services',
        company: 'Around Global',
        guides: 'Field Guides',
      },
    },
    modal: {
      title: 'Start Your Deal with Guangzhou Team',
      sub: 'Select your project details to generate a structured WhatsApp brief for our sourcing specialists.',
      projectLabel: 'Project or Goods Type',
      destLabel: 'Destination Port / Country',
      notesLabel: 'Brief specs or estimated container volume (optional)',
      notesPlaceholder: 'e.g., 600 sqm villa finishing BOQ, or wholesale 40ft container...',
      submitBtn: 'Open WhatsApp Brief Now',
      copyBtn: 'Copy Brief Text',
      copied: 'Copied!',
      confidentialNote: 'All plans, BOQs, and supplier inquiries are protected by default NDA.',
      validationError: 'Please select both a project type and destination to continue.',
    },
  },
} as const;
