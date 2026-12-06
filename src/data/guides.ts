import { ASSETS } from './assets.ts';

export type GuideCategoryId =
  | 'sectors'
  | 'compliance'
  | 'field-stories'
  | 'canton'
  | 'mistakes';

export interface GuideTable {
  title: { ar: string; en: string };
  headers: { ar: string[]; en: string[] };
  rows: Array<{ ar: string[]; en: string[] }>;
}

export interface GuideFaq {
  q: { ar: string; en: string };
  a: { ar: string; en: string };
}

export interface PillarGuide {
  slug: string;
  code: string;
  categoryId: GuideCategoryId;
  categoryLabel: { ar: string; en: string };
  readTime: { ar: string; en: string };
  publishedDate: string;
  image: string;
  title: { ar: string; en: string };
  excerpt: { ar: string; en: string };
  seoTitle: { ar: string; en: string };
  seoDesc: { ar: string; en: string };
  quickAnswerTitle: { ar: string; en: string };
  quickAnswerBullets: { ar: string[]; en: string[] };
  introSections: Array<{
    heading: { ar: string; en: string };
    body: { ar: string; en: string };
  }>;
  comparisonTable: GuideTable;
  fieldNote: {
    title: { ar: string; en: string };
    body: { ar: string; en: string };
  };
  closingSections: Array<{
    heading: { ar: string; en: string };
    body: { ar: string; en: string };
  }>;
  midCta: {
    eyebrow: { ar: string; en: string };
    title: { ar: string; en: string };
    desc: { ar: string; en: string };
    buttonLabel: { ar: string; en: string };
    serviceSlug: string;
    whatsappProjectId: string;
  };
  faqs: GuideFaq[];
  relatedServiceSlug: string;
  relatedMarketSlug: string;
  relatedDossierId: 'AG-114' | 'AG-209' | 'CANTON';
  relatedGuideSlugs: [string, string];
  secondaryLink?: {
    path: string;
    label: { ar: string; en: string };
  };
}

export const GUIDE_CATEGORIES: Array<{
  id: 'all' | GuideCategoryId;
  ar: string;
  en: string;
}> = [
  { id: 'all', ar: 'الكل (8)', en: 'All Guides (8)' },
  { id: 'sectors', ar: 'أدلة القطاعات', en: 'Sector Guides' },
  { id: 'compliance', ar: 'الامتثال والشهادات', en: 'Compliance & Certificates' },
  { id: 'field-stories', ar: 'قصص من الميدان', en: 'Field Notes' },
  { id: 'canton', ar: 'معرض كانتون', en: 'Canton Fair' },
  { id: 'mistakes', ar: 'أخطاء الاستيراد', en: 'Import Mistakes' },
];

export const PILLAR_GUIDES: PillarGuide[] = [
  // 1. Factory vs Trading Company
  {
    slug: 'factory-vs-trading-company-china',
    code: 'G-01',
    categoryId: 'field-stories',
    categoryLabel: { ar: 'قصص من الميدان', en: 'Field Notes' },
    readTime: { ar: '5 دقائق قراءة', en: '5 min read' },
    publishedDate: '2026-02-18',
    image: ASSETS.comparisonSplit,
    title: {
      ar: 'كيف تفرّق بين المصنع الحقيقي والشركة الوسيطة في الصين في 30 ثانية؟',
      en: 'How to Tell a Real Chinese Factory from a Trading Middleman in 30 Seconds',
    },
    excerpt: {
      ar: 'دليل التحقق العملي من السجل التجاري الصيني (18 رقم)، العنوان الصناعي، ونطاق النشاط لتتجنّب الوسطاء قبل تحويل أي عربون.',
      en: 'A practical verification guide covering the 18-digit Chinese business license, industrial zoning, and production scope before wiring any deposit.',
    },
    seoTitle: {
      ar: 'كيف تفرّق بين المصنع الحقيقي والشركة الوسيطة في الصين | حول العالم',
      en: 'Real Factory vs Trading Company in China: 30-Second Audit | Around Global',
    },
    seoDesc: {
      ar: 'تعلّم كيف تفحص رخصة المصنع الصيني، اسم الشركة باللغة الصينية، وتطابق الحساب البنكي قبل التحويل لتشتري من المصدر الحقيقي في الصين.',
      en: 'Learn how to inspect Chinese business licenses, industrial addresses, and corporate bank accounts before paying so you buy directly from vetted factories.',
    },
    quickAnswerTitle: {
      ar: 'الخلاصة السريعة — اختبار الـ 30 ثانية',
      en: 'Quick Answer — The 30-Second Factory Test',
    },
    quickAnswerBullets: {
      ar: [
        'افحص الاسم الرسمي للشركة بالصينية في الرخصة: وجود كلمة «制造 / 实业» يشير غالباً إلى التصنيع، بينما «贸易 / 进出口» تعني شركة تجارية وسيطة.',
        'تحقق من عنوان المصنع: الطوابق العليا في أبراج المكاتب التجارية (Room 1204, Plaza) تعني مكتباً وسيطاً، بينما المصانع الحقيقية تقع في مناطق صناعية (Industrial Zone / Building).',
        'قارن كتالوج المنتجات: المصنع الحقيقي يتخصص في خط إنتاج واحد أو خطين متقاربين، أما من يعرض عشرات الفئات المتباينة فهو وسيط.',
        'لا تحوّل أي عربون إلا بعد مطابقة رقم السجل الموحّد (USCC) وزيارة خط الإنتاج ميدانياً أو عبر مكالمة فيديو حيّة من داخل الورشة.',
      ],
      en: [
        'Check the Chinese legal name on the business license: characters for manufacturing (制造/实业) indicate production, while trading/import-export (贸易/进出口) indicate a middleman.',
        'Verify the registered address: high-rise commercial office suites point to trading desks, whereas genuine factories sit in industrial parks or ground-floor workshops.',
        'Audit catalog focus: real factories specialize in one or two closely related tooling lines—not dozens of unrelated product categories.',
        'Never transfer a deposit before matching the 18-digit Unified Social Credit Code (USCC) and conducting an on-site or live workshop walkthrough.',
      ],
    },
    introSections: [
      {
        heading: {
          ar: 'لماذا يكلفك الوسيط المجهول أكثر مما تتوقع؟',
          en: 'Why an Unverified Middleman Costs More Than Just Margin',
        },
        body: {
          ar: 'المشكلة مع الشركة الوسيطة المتخفّية بصورة مصنع ليست في هامش الربح الإضافي فحسب، بل في فقدان السيطرة الكاملة على خط الإنتاج. عندما تطلب تعديلاً هندسياً أو تغييراً في سماكة الخامة أو مطابقة شهادة سابر، ينقل الوسيط طلبك عبر سلسلة أطراف دون إشراف مباشر، وغالباً ما يبدّل المصنع المنفّذ في الدفعة الثانية دون علمك.',
          en: 'The real danger of a trading company posing as a factory is losing production control. When you request material gauge adjustments, custom tooling, or SABER conformity documentation, an unverified middleman passes messages secondhand—and frequently switches sub-factories on repeat orders without telling you.',
        },
      },
      {
        heading: {
          ar: 'قراءة الرخصة التجارية الصينية (USCC) بخطوات عملية',
          en: 'Reading the Chinese Business License (USCC) Step by Step',
        },
        body: {
          ar: 'كل منشأة قانونية في الصين تحمل رمز ائتمان اجتماعي موحّد من 18 خانة. يتيح لنا هذا الرمز في مكتب قوانغجو مراجعة السجل الحكومي الرسمي (نظام NECIPS) خلال دقائق للتحقق من رأس المال، تاريخ التأسيس، القضايا القانونية، وما إذا كان بند «التصنيع والإنتاج» مدرجاً فعلياً ضمن نطاق النشاط المسموح به.',
          en: 'Every legal entity in China carries an 18-digit Unified Social Credit Code (USCC). From our Guangzhou office, we cross-check this code in China’s official corporate registry within minutes to verify incorporation date, legal disputes, and whether manufacturing is actually listed in their registered business scope.',
        },
      },
    ],
    comparisonTable: {
      title: {
        ar: 'جدول المقارنة السريعة: المصنع الحقيقي مقابل الشركة الوسيطة',
        en: 'Quick Comparison: Genuine Factory vs. Trading Middleman',
      },
      headers: {
        ar: ['معيار الفحص', 'المصنع الحقيقي', 'الشركة الوسيطة المتخفّية'],
        en: ['Audit Signal', 'Verified Factory', 'Disguised Trading Middleman'],
      },
      rows: [
        {
          ar: ['الاسم في الرخصة الصينية', 'يتضمن التصنيع أو الصناعة (制造 / 工业)', 'يتضمن التجارة أو الاستيراد والتصدير (贸易)'],
          en: ['Chinese License Name', 'Includes Manufacturing / Industrial (制造)', 'Includes Trading / Import-Export (贸易)'],
        },
        {
          ar: ['موقع المقر الرسمي', 'منطقة صناعية، هنغار أرضي، خطوط إنتاج ومستودع خامات', 'شقة أو مكتب في برج تجاري داخل وسط المدينة'],
          en: ['Registered Location', 'Industrial park, production bays & raw material store', 'Office suite inside a downtown commercial tower'],
        },
        {
          ar: ['تخصص المنتجات', 'خط إنتاج محدد ومتقارب التقنية والمواد', 'كتالوج متشعب يضم منتجات غير مترابطة'],
          en: ['Product Scope', 'Tightly focused on one machinery/material family', 'Broad catalog spanning unrelated categories'],
        },
        {
          ar: ['استلام الدفعة والتحويل', 'حساب شركة رسمي مطابق تماماً لاسم الرخصة', 'غالباً حسابات مختلفة أو حسابات شخصية/خارجية غير متطابقة'],
          en: ['Payment Account', 'Official corporate account matching license name', 'Mismatched third-party or personal accounts'],
        },
        {
          ar: ['زيارة خط الإنتاج', 'يرحّب بالزيارة الميدانية وتصوير خط الإنتاج فوراً', 'يؤجل الزيارة أو يعتذر بحجة سرية الورشة'],
          en: ['Factory Walkthrough', 'Welcomes on-site audits and live line video calls', 'Delays visits or cites excuses to block workshop entry'],
        },
      ],
    },
    fieldNote: {
      title: {
        ar: 'ملاحظة ميدانية حقيقية من قوانغجو',
        en: 'Real Field Note from Guangzhou',
      },
      body: {
        ar: 'في إحدى صفقات الإنارة المعمارية لعميل خليجي، أرسل المورّد صوراً احترافية لمصنع ضخم في فوشان. عند توجه مفتّشنا الميداني للعنوان المدوّن، تبيّن أن المبنى عبارة عن مكتب عرض صغير، وأن المصنع الفعلي يبعد ساعتين ويعمل بجودة أقل بكثير. إيقاف الصفقة قبل التحويل حمى كامل الشحنة وأوصلنا إلى المصنع الأصلي مباشرة.',
        en: 'During an architectural lighting sourcing brief for a Gulf buyer, the supplier sent glossy photos of a massive Foshan factory. When our Guangzhou field inspector drove to the listed address, it turned out to be a small showroom office outsourcing to a lower-grade workshop two hours away. Pausing before the deposit protected the entire shipment and led us straight to the true primary manufacturer.',
      },
    },
    closingSections: [
      {
        heading: {
          ar: 'متى يكون التعاون مع مكتب مشتريات خاص أفضل من التعامل الفردي؟',
          en: 'When Does a Private Purchasing Office Outperform Solo Sourcing?',
        },
        body: {
          ar: 'وجود مكتب مشتريات خاص يعمل لصالحك وحدك في قوانغجو يجمع لك أفضل ما في العالمين: الوصول المباشر إلى خطوط الإنتاج الحقيقية دون وسطاء، مع فحص قانوني وميداني ومالي موثّق بالصوت والصورة، وتجميع من عدة مصانع حقيقية في حاوية واحدة محمية بميثاق سرية تام.',
          en: 'Working through a private purchasing office in Guangzhou gives you the best of both worlds: direct access to audited primary factories, documented legal and on-site verification, and multi-factory consolidation into one container protected under strict NDA.',
        },
      },
    ],
    midCta: {
      eyebrow: { ar: 'تحقق ميداني قبل أي تحويل', en: 'On-Site Verification Before Any Transfer' },
      title: {
        ar: 'هل لديك مورد في الصين وتريد التأكد أنه مصنع حقيقي؟',
        en: 'Have a Chinese Supplier You Want Audited Before Paying?',
      },
      desc: {
        ar: 'فريقنا في قوانغجو يراجع الرخصة الصينية ويزور المصنع ميدانياً ويقدّم لك تقريراً موثقاً بالصور والفيديو — للصفقات والمشاريع الجادة.',
        en: 'Our Guangzhou team audits the Chinese license, visits the workshop in person, and delivers a photo & video verification dossier for serious deals.',
      },
      buttonLabel: { ar: 'اطلب خدمة البحث والتحقق من المصانع', en: 'Explore Sourcing & Verification' },
      serviceSlug: 'sourcing-verification',
      whatsappProjectId: 'wholesale',
    },
    faqs: [
      {
        q: {
          ar: 'هل وجود شارة "Verified Supplier" على المنصات يعني أنه مصنع حقيقي؟',
          en: 'Does an online "Verified Supplier" badge guarantee a real factory?',
        },
        a: {
          ar: 'لا دائماً؛ الكثير من الشركات التجارية تحصل على شارات توثيق بصفتها شركة مسجلة، وليس بالضرورة مالكة لخط الإنتاج. الفحص المباشر للرخصة والزيارة الميدانية هما الضمان الفعلي.',
          en: 'Not necessarily. Trading companies routinely hold verified platform badges as registered businesses without owning manufacturing lines. License verification and physical inspection are the only reliable proof.',
        },
      },
      {
        q: {
          ar: 'هل يمكنني طلب زيارة ميدانية لمصنع وجدته بنفسي؟',
          en: 'Can I request a field audit for a supplier I already found myself?',
        },
        a: {
          ar: 'نعم، ننفّذ زيارات تحقق مستقلة للمورّدين الذين تختارهم مع الحفاظ على سرية بياناتك ومورّديك بالكامل بموجب ميثاق السرية.',
          en: 'Yes. We run independent factory verification audits for suppliers you already shortlisted while keeping your commercial data and supplier list strictly confidential.',
        },
      },
      {
        q: {
          ar: 'هل تكشف حول العالم أسماء المصانع لعملاء آخرين؟',
          en: 'Does Around Global share verified factory details with other clients?',
        },
        a: {
          ar: 'مطلقاً. مبدأنا الأساسي منذ 2022 هو: صفقتك ومورّدوك سرّ بيننا، وتُدار ملفات كل عميل باستقلالية تامة.',
          en: 'Never. Our core rule since 2022 is strict confidentiality—your deal, specifications, and factory contacts remain exclusively yours.',
        },
      },
    ],
    relatedServiceSlug: 'sourcing-verification',
    relatedMarketSlug: 'saudi-arabia',
    relatedDossierId: 'AG-209',
    relatedGuideSlugs: [
      'pre-shipment-inspection-china-checklist',
      '7-costly-mistakes-importing-from-china',
    ],
  },

  // 2. SABER Certificate Mistakes
  {
    slug: 'saber-certificate-china-import-mistakes',
    code: 'G-02',
    categoryId: 'compliance',
    categoryLabel: { ar: 'الامتثال والشهادات', en: 'Compliance & Certificates' },
    readTime: { ar: '6 دقائق قراءة', en: '6 min read' },
    publishedDate: '2026-02-24',
    image: ASSETS.guideSaber,
    title: {
      ar: 'دليل شهادة سابر (SABER) للاستيراد من الصين: 5 أخطاء توقف حاويتك في الميناء',
      en: 'SABER Certificate Guide for China Imports: 5 Mistakes That Stall Containers at Port',
    },
    excerpt: {
      ar: 'الفرق الدقيق بين شهادة مطابقة المنتج (PCoC) وشهادة الإرسالية (SCoC) وكيف تتفادى أخطاء رمز HS Code وبلد المنشأ قبل الإبحار.',
      en: 'Understand the exact difference between Product (PCoC) and Shipment (SCoC) conformity certificates and avoid HS Code and Made-in-China labeling errors.',
    },
    seoTitle: {
      ar: 'دليل شهادة سابر (SABER) للاستيراد من الصين وتفادي أخطاء الميناء | حول العالم',
      en: 'SABER Certificate Guide (PCoC & SCoC) for China to Saudi Arabia | Around Global',
    },
    seoDesc: {
      ar: 'تجنب توقف حاويتك في جدة أو الدمام: دليل عملي لإصدار شهادات سابر PCoC وSCoC وSASO وG-Mark من قوانغجو قبل شحن البضاعة.',
      en: 'Prevent container holds in Jeddah or Dammam: a practical guide to issuing SABER PCoC, SCoC, SASO, and G-Mark approvals in Guangzhou before sailing.',
    },
    quickAnswerTitle: {
      ar: 'الخلاصة السريعة — قواعد سابر الذهبية قبل الشحن',
      en: 'Quick Answer — Golden SABER Rules Before Sailing',
    },
    quickAnswerBullets: {
      ar: [
        'شهادة سابر تنقسم لمرحلتين: شهادة مطابقة المنتج (PCoC) الصالحة لسنة، تليها شهادة مطابقة الإرسالية (SCoC) الخاصة بكل شحنة فاتورة.',
        'أصدر شهادة الإرسالية (SCoC) قبل إبحار السفينة من الصين وليس بعد وصولها إلى جدة أو الدمام لتفادي غرامات الأرضيات.',
        'طابق رمز التعرفة الجمركية (HS Code) بين الفاتورة التجارية وشهادة المنشأ ومنصة سابر بدقة حرفية.',
        'تأكد من طباعة عبارة «صنع في الصين / Made in China» بطريقة غير قابلة للإزالة على المنتج والكرتون قبل إغلاق الحاوية.',
      ],
      en: [
        'SABER runs in two stages: a Product Certificate of Conformity (PCoC) valid for one year, followed by a Shipment Certificate (SCoC) issued per commercial invoice.',
        'Always finalize SCoC before the vessel sails from China—never wait until arrival at Jeddah or Dammam ports.',
        'Keep the HS Code 100% identical across the commercial invoice, packing list, Certificate of Origin, and SABER portal.',
        'Verify permanent, non-removable "Made in China" origin markings on both the product body and outer export cartons before container sealing.',
      ],
    },
    introSections: [
      {
        heading: {
          ar: 'ما الفرق العملي بين PCoC و SCoC في منصة سابر؟',
          en: 'PCoC vs. SCoC: What Importers Must Complete in Sequence',
        },
        body: {
          ar: 'المنتجات الخاضعة للوائح الفنية السعودية تتطلب أولاً تسجيل المنتج وإصدار شهادة مطابقة المنتج (PCoC) عبر جهة تقويم مطابقة معتمدة بناءً على تقارير الاختبار والمواصفات القياسية (SASO / G-Mark). وبعد جهوزية الفاتورة النهائية ووزن الشحنة، تُصدر شهادة مطابقة الإرسالية (SCoC) لربط تلك الشحنة تحديداً ببيان الجمارك (فسح).',
          en: 'Regulated products entering Saudi Arabia require a Product Certificate of Conformity (PCoC) approved by an accredited Conformity Assessment Body based on lab test reports (SASO / G-Mark). Once the final commercial invoice and packing list are locked, the Shipment Certificate (SCoC) binds that exact consignment to Saudi customs clearance (Fasah).',
        },
      },
    ],
    comparisonTable: {
      title: {
        ar: 'الأخطاء الـ 5 الأكثر شيوعاً في سابر وكيف يعالجها مكتب قوانغجو',
        en: 'The 5 Most Costly SABER Mistakes & How Our Guangzhou Desk Prevents Them',
      },
      headers: {
        ar: ['الخطأ الشائع', 'الأثر في الميناء السعودي', 'الحل الوقائي قبل الإبحار'],
        en: ['Common Mistake', 'Port Impact in KSA', 'Pre-Sailing Prevention'],
      },
      rows: [
        {
          ar: ['1. استخدام رمز HS Code خاطئ', 'رفض البيان الجمركي وإعادة التقييم وتأخير الفسح', 'مراجعة كل صنف وربطه بالتعرفة المحدّثة مع المخلص'],
          en: ['1. Wrong HS Code Classification', 'Customs declaration rejection & clearance hold', 'Verify every SKU against current Saudi tariff schedules'],
        },
        {
          ar: ['2. ملصق بلد المنشأ قابل للإزالة', 'إيقاف الحاوية في الفحص الجمركي وإلزام بإعادة الترسيم', 'التحقق الميداني من الطباعة أو الحفر الثابت داخل المصنع'],
          en: ['2. Peel-Off Origin Stickers', 'Customs inspection hold & mandatory rework', 'Field-verify permanent engraved or printed origin marks'],
        },
        {
          ar: ['3. غياب علامة G-Mark للأجهزة الكهربائية', 'عدم قبول شهادة الإرسالية ومنع دخول الشحنة', 'فحص تقارير المختبر وعلامة G-Mark وبطاقة كفاءة الطاقة مبكراً'],
          en: ['3. Missing G-Mark on Electricals', 'SCoC blocked and cargo refused entry', 'Audit accredited lab reports, G-Mark & energy labels early'],
        },
        {
          ar: ['4. اختلاف الكميات أو الموديل في الفاتورة', 'تعارض بين شهادة SCoC وبوليصة الشحن', 'مطابقة الفاتورة النهائية مع تقرير العدّ الميداني قبل الإصدار'],
          en: ['4. Invoice Quantity/Model Mismatch', 'Conflict between SCoC and Bill of Lading', 'Lock final invoice directly against field count sheet'],
        },
        {
          ar: ['5. تأجيل إصدار سابر لما بعد الإبحار', 'تراكم رسوم الأرضيات وتأخر تسليم المشروع', 'إنجاز PCoC أثناء الإنتاج وإصدار SCoC فور إغلاق الحاوية'],
          en: ['5. Delaying SABER Until Arrival', 'Port demurrage charges & project schedule slips', 'Complete PCoC during production and SCoC at loading'],
        },
      ],
    },
    fieldNote: {
      title: {
        ar: 'ملاحظة ميدانية حقيقية من قوانغجو',
        en: 'Real Field Note from Guangzhou',
      },
      body: {
        ar: 'أثناء فحص شحنة أدوات صحية وخلاطات متجهة إلى ميناء الملك عبدالعزيز بالدمام، اكتشف فريقنا في المستودع أن المصنع نسي طباعة كفاءة ترشيد المياه وبلد المنشأ بالليزر على دفعة من الخلاطات. عالجنا الأمر داخل قوانغجو خلال 48 ساعة قبل الإبحار، فخرجت الحاوية من جمارك الدمام بسلاسة تامة دون أي إيقاف.',
        en: 'During warehouse inspection of sanitaryware mixers bound for King Abdulaziz Port in Dammam, our team caught that the factory had omitted laser-etched water efficiency and origin markings on one batch. We corrected the batch in Guangzhou within 48 hours prior to sailing, enabling smooth Dammam customs clearance with zero holds.',
      },
    },
    closingSections: [
      {
        heading: {
          ar: 'المنتجات غير الخاضعة للوائح الفنية: هل تحتاج سابر؟',
          en: 'Non-Regulated Products: Do They Still Need SABER?',
        },
        body: {
          ar: 'نعم، حتى السلع غير الخاضعة للوائح فنية خاصة تتطلب إصدار إقرار ذاتي من المستورد عبر منصة سابر ثم إصدار شهادة الإرسالية (SCoC) قبل وصول البضاعة. إغفال هذه الخطوة البسيطة يسبّب تأخيراً غير مبرر في الميناء.',
          en: 'Yes. Even non-regulated items require a Supplier/Importer Self-Declaration on SABER followed by a Shipment Certificate (SCoC) prior to arrival. Skipping this step causes avoidable delays at port release.',
        },
      },
    ],
    midCta: {
      eyebrow: { ar: 'شهادات جاهزة قبل إبحار السفينة', en: 'Certificates Ready Before Vessel Departure' },
      title: {
        ar: 'تحتاج تجهيز سابر (PCoC & SCoC) لشحنتك القادمة من الصين؟',
        en: 'Need SABER (PCoC & SCoC) Prepared for Your China Shipment?',
      },
      desc: {
        ar: 'نتولى مطابقة المواصفات والملصقات وإصدار سابر وSASO وشهادة المنشأ بالتوازي مع الفحص الميداني في قوانغجو.',
        en: 'We align product markings, test documentation, SABER, SASO, and Certificate of Origin alongside field QC in Guangzhou.',
      },
      buttonLabel: { ar: 'استكشف خدمة الشهادات والجمارك', en: 'Explore Certificates & Customs' },
      serviceSlug: 'certificates-customs-payments',
      whatsappProjectId: 'wholesale',
    },
    faqs: [
      {
        q: {
          ar: 'هل يمكن إصدار شهادة سابر بعد وصول الحاوية إلى الميناء؟',
          en: 'Can a SABER certificate be issued after the container arrives?',
        },
        a: {
          ar: 'الأصل النظامي هو إصدار شهادة الإرسالية قبل وصول البضاعة؛ التأخير يفتح باب الغرامات ورسوم الأرضيات أو إعادة التصدير في حال عدم مطابقة المنتج.',
          en: 'Regulations require shipment conformity prior to arrival; waiting until the container lands risks demurrage, penalties, or re-export if product markings fail.',
        },
      },
      {
        q: {
          ar: 'هل تشمل خدمتكم فحص بطاقة كفاءة الطاقة وعلامة G-Mark؟',
          en: 'Do you also verify Energy Efficiency labels and G-Mark?',
        },
        a: {
          ar: 'نعم، نراجع كافة المتطلبات الفنية المرتبطة بنوع السلعة (كفاءة الطاقة، G-Mark، SFDA للمستلزمات الخاضعة لها، ومطابقة التردد الكهربائي 60Hz).',
          en: 'Yes. We audit all product-specific compliance mandates including Energy Efficiency, G-Mark, SFDA where applicable, and Saudi 60Hz electrical specifications.',
        },
      },
      {
        q: {
          ar: 'كم تستغرق إجراءات سابر عادةً؟',
          en: 'When should we start SABER registration?',
        },
        a: {
          ar: 'نبدأ مراجعة HS Code ومتطلبات PCoC فور اعتماد العيّنة وأثناء فترة التصنيع حتى تكون الشهادة جاهزة تماماً قبل موعد التحميل دون تعطيل جدول الشحن.',
          en: 'We begin HS Code verification and PCoC documentation as soon as the golden sample is approved during manufacturing so certificates are ready before container loading.',
        },
      },
    ],
    relatedServiceSlug: 'certificates-customs-payments',
    relatedMarketSlug: 'saudi-arabia',
    relatedDossierId: 'AG-114',
    relatedGuideSlugs: [
      'pre-shipment-inspection-china-checklist',
      'fob-cif-ddp-fcl-lcl-explained-arab-importers',
    ],
    secondaryLink: {
      path: '/markets/saudi-arabia',
      label: { ar: 'دليل الاستيراد والشحن إلى السعودية', en: 'Saudi Arabia Import Guide' },
    },
  },

  // 3. Register Trademark in China First
  {
    slug: 'register-trademark-in-china-first',
    code: 'G-03',
    categoryId: 'compliance',
    categoryLabel: { ar: 'الامتثال والشهادات', en: 'Compliance & Certificates' },
    readTime: { ar: '5 دقائق قراءة', en: '5 min read' },
    publishedDate: '2026-03-02',
    image: ASSETS.brandOem,
    title: {
      ar: 'لماذا يجب أن تسجّل علامتك التجارية داخل الصين قبل بدء التصنيع؟ (قاعدة الأولوية)',
      en: 'Why You Must Register Your Trademark Inside China Before OEM Manufacturing (First-to-File Rule)',
    },
    excerpt: {
      ar: 'كيف تحمي علامتك الخاصة (OEM) من الاستحواذ القانوني داخل الصين ومنع احتجاز بضاعتك في الجمارك الصينية عند التصدير.',
      en: 'Protect your private-label (OEM) brand from trademark squatting in China and prevent customs export seizures under China’s strict First-to-File law.',
    },
    seoTitle: {
      ar: 'تسجيل العلامة التجارية في الصين قبل التصنيع OEM (قاعدة الأولوية) | حول العالم',
      en: 'Register Your Trademark in China Before OEM Production | Around Global',
    },
    seoDesc: {
      ar: 'تعرف على قاعدة الأسبق في التسجيل (First-to-File) في الصين ولماذا لا يحميك تسجيل العلامة في بلدك فقط عند التصنيع بعلامة خاصة OEM.',
      en: 'Understand China’s First-to-File trademark law, why home-country registration is not enough, and how to safeguard your OEM molds and packaging.',
    },
    quickAnswerTitle: {
      ar: 'الخلاصة السريعة — قاعدة الأسبق في التسجيل (First-to-File)',
      en: 'Quick Answer — China’s First-to-File Trademark Rule',
    },
    quickAnswerBullets: {
      ar: [
        'الصين تعمل بنظام «الأسبق في التسجيل» (First-to-File) وليس «الأسبق في الاستخدام»؛ تسجيل علامتك في الخليج أو بلدك لا يمنحك حماية تلقائية داخل الصين.',
        'إذا سبقك طرف آخر أو حتى مصنعك السابق لتسجيل اسمك في مكتب العلامات الصيني (CNIPA)، يحق له قانونياً إيقاف تصدير بضاعتك من الموانئ الصينية.',
        'وقّع اتفاقية NNN الصينية (عدم إفشاء، عدم استخدام، عدم التفاف) مع المصنع قبل إرسال ملفات التصميم أو تصنيع القوالب.',
        'ابدأ إيداع طلب العلامة داخل الصين وتسجيل الفئات الفرعية الصحيحة بالتوازي مع تطوير العيّنات الذهبية.',
      ],
      en: [
        'China enforces a strict First-to-File trademark regime—registering your brand in the Gulf or your home country does not automatically protect you inside China.',
        'If a competitor or former supplier registers your name with CNIPA first, they can legally block your own branded containers from leaving Chinese customs.',
        'Sign a China-enforceable NNN agreement (Non-Disclosure, Non-Use, Non-Circumvention) before sharing artwork or funding custom tooling.',
        'File your Chinese trademark application across the exact product subclasses while golden samples are in development.',
      ],
    },
    introSections: [
      {
        heading: {
          ar: 'ما الذي يحدث حين تنجح علامتك دون تسجيلها داخل الصين؟',
          en: 'What Happens When Your Brand Grows Without China Registration?',
        },
        body: {
          ar: 'كثير من أصحاب المتاجر والعلامات الخاصة يبدؤون التصنيع OEM في قوانغجو أو شينزين دون تسجيل العلامة داخل الصين، وبعد نجاح المنتج في السوق العربي يفاجؤون بأن جهة أخرى سجّلت العلامة في الصين وسجّلتها لدى الجمارك الصينية، ما يعرّض الشحنات للتوقيف ويجبر صاحب العلامة على تغيير الاسم أو الدخول في نزاعات طويلة.',
          en: 'Many private-label founders launch OEM production in Guangzhou or Shenzhen without filing locally in China. Once their product gains traction in Arab markets, they discover a third party registered their brand with Chinese authorities and customs—putting future export shipments at risk of detention.',
        },
      },
    ],
    comparisonTable: {
      title: {
        ar: 'مقارنة الحماية القانونية لمشاريع العلامة الخاصة (OEM)',
        en: 'OEM Brand Protection Comparison: Unprotected vs. China-Registered',
      },
      headers: {
        ar: ['بند الحماية', 'التصنيع دون تسجيل صيني', 'التصنيع المحمي عبر مكتب قوانغجو'],
        en: ['Protection Layer', 'Unregistered OEM Production', 'Protected via Guangzhou Office'],
      },
      rows: [
        {
          ar: ['ملكية الاسم في الصين (CNIPA)', 'مكشوفة لأي منافس أو مصنع يسبقك بالتقديم', 'مسجلة رسمياً باسمك في الفئات والفئات الفرعية الدقيقة'],
          en: ['China CNIPA Ownership', 'Exposed to bad-faith squatters or ex-suppliers', 'Officially filed under your name across exact subclasses'],
        },
        {
          ar: ['سرية المصنع والملفات (NNN)', 'اعتماد على رسائل دردشة غير ملزمة قانونياً', 'اتفاقية NNN باللغتين الصينية والإنجليزية وميثاق NDA'],
          en: ['Factory & Design Privacy (NNN)', 'Relies on informal chat messages', 'Bilingual China-enforceable NNN + Around Global NDA'],
        },
        {
          ar: ['ملكية القوالب (Molds)', 'قد يستخدم المصنع القالب لإنتاج بضاعة لمنافسك', 'عقد ملكية قوالب صريح وحصر الاستخدام بعلامتك فقط'],
          en: ['Custom Mold Ownership', 'Factory may reuse your tooling for competitors', 'Explicit mold ownership & exclusivity clause'],
        },
        {
          ar: ['التصدير من الجمارك الصينية', 'خطر إيقاف الشحنة عند وجود تسجيل متعارض', 'تصدير آمن بسجل ملكية فكرية موثق'],
          en: ['Chinese Export Customs', 'Risk of export detention on conflicting claims', 'Clean export clearance backed by registered IP'],
        },
      ],
    },
    fieldNote: {
      title: {
        ar: 'ملاحظة ميدانية حقيقية من قوانغجو',
        en: 'Real Field Note from Guangzhou',
      },
      body: {
        ar: 'قبل إطلاق خط تغليف مخصّص لعميل يبني علامة أجهزة منزلية خليجية، أجرينا فحص تشابه مبكر داخل سجل العلامات الصيني، واكتشفنا وجود علامة مشابهة في الفئة الفرعية نفسها. تعديل التصميم الصوتي والكتابي قبل طباعة القوالب والكراتين وفّر على العميل خسارة خط إنتاج كامل ومشكلة جمركية محققة.',
        en: 'Before launching custom packaging for a Gulf home-appliance brand, our pre-production trademark search in China uncovered a conflicting mark in the same subclass. Adjusting the mark before cutting molds and printing cartons saved the client an entire production run and guaranteed customs friction.',
      },
    },
    closingSections: [
      {
        heading: {
          ar: 'لا تنسَ الفئات الفرعية (Subclasses) والاسم الصيني الموازي',
          en: 'Don’t Overlook Chinese Subclasses & Parallel Chinese Naming',
        },
        body: {
          ar: 'يمتاز نظام العلامات الصيني بتقسيم كل فئة رئيسية إلى فئات فرعية دقيقة؛ كما يُنصح بتسجيل الاسم اللاتيني والعربي (إن استُخدم على العبوة) مع حماية شعارك البصري لضمان إغلاق كل ثغرات التقليد.',
          en: 'China divides every trademark class into strict subclasses. Filing both your Latin wordmark, logo artwork, and any Arabic script printed on packaging closes loopholes before your first container leaves port.',
        },
      },
    ],
    midCta: {
      eyebrow: { ar: 'حماية علامتك قبل طباعة أول كرتون', en: 'Protect Your Brand Before Printing Box #1' },
      title: {
        ar: 'تخطط للتصنيع بعلامتك الخاصة (OEM) في الصين؟',
        en: 'Launching a Private-Label (OEM) Product Line in China?',
      },
      desc: {
        ar: 'نساعدك في فحص وتسجيل علامتك داخل الصين، صياغة اتفاقيات NNN، وإدارة التغليف والفحص الميداني بسرية تامة.',
        en: 'We coordinate China trademark searches and filings, NNN contracts, custom packaging, and field QC under full NDA.',
      },
      buttonLabel: { ar: 'استكشف خدمة العلامة التجارية وOEM', en: 'Explore Brand & OEM Service' },
      serviceSlug: 'brand-registration-china',
      whatsappProjectId: 'private-label',
    },
    faqs: [
      {
        q: {
          ar: 'هل يكفي تسجيل علامتي التجارية في السعودية أو الإمارات؟',
          en: 'Is registering my trademark in Saudi Arabia or the UAE enough?',
        },
        a: {
          ar: 'لا، حماية العلامة التجارية إقليمية. تسجيلك في بلدك يحميك داخل سوقك المحلي، بينما التسجيل في الصين يحمي عملية التصنيع والتصدير من الموانئ الصينية.',
          en: 'No. Trademark protection is territorial. Home-country registration protects your local market, while China registration protects manufacturing and export clearance.',
        },
      },
      {
        q: {
          ar: 'هل أحتاج شركة مسجلة في الصين لتسجيل علامتي هناك؟',
          en: 'Do I need a Chinese company to register a trademark in China?',
        },
        a: {
          ar: 'لا، يمكن تسجيل العلامة التجارية في الصين باسم شركتك الأجنبية أو كمالك أجنبي عبر وكيل علامات معتمد وفق المستندات النظامية.',
          en: 'No. Foreign companies and brand owners can register trademarks in China directly through an authorized local filing agent.',
        },
      },
      {
        q: {
          ar: 'ما الفرق بين اتفاقية NDA العادية واتفاقية NNN الصينية؟',
          en: 'What is the difference between a standard NDA and a China NNN?',
        },
        a: {
          ar: 'اتفاقية NNN تضيف على عدم الإفشاء بندين حاسمين للمصانع الصينية: منع استخدام التصميم لإنتاج مشابه (Non-Use) ومنع التواصل مع عملائك أو تقليد منتجك (Non-Circumvention).',
          en: 'An NNN goes beyond Non-Disclosure by explicitly barring the factory from using your design for others (Non-Use) or bypassing you to sell your product (Non-Circumvention).',
        },
      },
    ],
    relatedServiceSlug: 'brand-registration-china',
    relatedMarketSlug: 'uae',
    relatedDossierId: 'AG-209',
    relatedGuideSlugs: [
      'factory-vs-trading-company-china',
      '7-costly-mistakes-importing-from-china',
    ],
    secondaryLink: {
      path: '/confidentiality',
      label: { ar: 'اطّلع على ميثاق السرية والأمان (NDA)', en: 'Read Our NDA & Financial Safety Vault' },
    },
  },

  // 4. Import Villa Materials from Foshan & Guangzhou Checklist
  {
    slug: 'import-villa-materials-foshan-china-checklist',
    code: 'G-04',
    categoryId: 'sectors',
    categoryLabel: { ar: 'أدلة القطاعات', en: 'Sector Guides' },
    readTime: { ar: '7 دقائق قراءة', en: '7 min read' },
    publishedDate: '2026-03-08',
    image: ASSETS.homeContainer,
    title: {
      ar: 'الدليل الشامل لتشطيب وتأثيث فيلتك من فوشان وقوانغجو في حاوية واحدة',
      en: 'Complete Checklist: Finishing & Furnishing Your Villa from Foshan & Guangzhou in One Container',
    },
    excerpt: {
      ar: 'خطة عملية لأصحاب الفلل والمقاولين: متى تبدأ، كيف ترتّب جدول التشطيبات من البورسلان والأبواب إلى المطابخ والأثاث، وكيف نجمعها في حاوية واحدة.',
      en: 'A practical roadmap for villa owners and contractors: ideal lead times, sourcing sequence from porcelain and doors to kitchens and furniture, and single-container consolidation.',
    },
    seoTitle: {
      ar: 'دليل استيراد مواد بناء وتأثيث الفيلا من فوشان وقوانغجو | حول العالم',
      en: 'Import Villa Building Materials & Furniture from Foshan China | Around Global',
    },
    seoDesc: {
      ar: 'دليل تشطيب وتأثيث الفلل من الصين (فوشان وقوانغجو): البورسلان، الرخام، الأبواب، الأدوات الصحية، الإنارة والأثاث في حاوية واحدة مفحوصة.',
      en: 'Step-by-step villa sourcing checklist from Foshan and Guangzhou: porcelain, marble, doors, sanitaryware, lighting, and furniture packed into one inspected container.',
    },
    quickAnswerTitle: {
      ar: 'الخلاصة السريعة — كيف تنجح حاوية الفيلا؟',
      en: 'Quick Answer — How to Execute a Seamless Villa Container',
    },
    quickAnswerBullets: {
      ar: [
        'ابدأ التخطيط قبل مرحلة اللياسة والبلاط بشهرين إلى ثلاثة أشهر لتتوافق مواعيد التصنيع والشحن مع جدول الموقع دون تأخير.',
        'قسّم طلبك إلى 5 مجموعات مترابطة (الأرضيات والرخام، الأبواب والنوافذ، الصحي والمطابخ، الإنارة والبيت الذكي، الأثاث) مع ترقيم كل غرفة في المخطط.',
        'لا تشحن من كل مصنع منفرداً؛ جمّع كل المشتريات في مستودعنا بقوانغجو مع فحص الدرجة اللونية (Shade) والمقاسات قبل التحميل.',
        'يمكنك الزيارة شخصياً إلى فوشان وقوانغجو برفقتنا، أو تنفيذ كامل الطلب عن بُعد عبر مخططات AutoCAD/PDF وشحن العيّنات الحقيقية إلى بابك.',
      ],
      en: [
        'Start sourcing 2–3 months ahead of tiling and interior finishing so production and ocean transit stay perfectly aligned with site milestones.',
        'Organize items into 5 coordinated categories (Flooring/Marble, Doors/Windows, Sanitary/Kitchens, Lighting/Smart Home, Furniture) tagged by room code.',
        'Consolidate all Foshan and Guangzhou factory orders in our central warehouse with batch shade and dimension checks before container loading.',
        'Choose between a guided Foshan sourcing trip with our team or 100% remote procurement from your AutoCAD/PDF plans with couriered physical samples.',
      ],
    },
    introSections: [
      {
        heading: {
          ar: 'لماذا فوشان وقوانغجو هما المركز الأول لتشطيب الفلل؟',
          en: 'Why Foshan & Guangzhou Are the Global Epicenter for Villa Finishing',
        },
        body: {
          ar: 'تقع مدينة فوشان على بُعد أقل من ساعة من مكتبنا في قوانغجو، وتضم أكبر مجمعات صناعة البورسلان والرخام والأبواب والأثاث والمطابخ والأدوات الصحية في العالم. القرب الجغرافي يتيح لفريقنا زيارة عدة مصانع ومعارض في يوم واحد، وفحص كل قطعة داخل مستودعنا المركزي قبل شحنها مباشرة إلى ميناء بلدك.',
          en: 'Less than an hour from our Guangzhou headquarters, Foshan houses the world’s largest industrial clusters for porcelain slabs, natural marble, custom doors, kitchens, sanitaryware, and luxury furniture. Our proximity allows us to visit multiple factories in a single day and inspect every crate inside our consolidation hub before dispatch.',
        },
      },
    ],
    comparisonTable: {
      title: {
        ar: 'قائمة فحص حاوية الفيلا حسب مراحل التشطيب والتغليف',
        en: 'Villa Container Sourcing & Packaging Checklist by Category',
      },
      headers: {
        ar: ['الفئة', 'الأصناف الرئيسية', 'نقطة الفحص الحاسمة في قوانغجو'],
        en: ['Category', 'Core Villa Items', 'Critical Guangzhou QC Checkpoint'],
      },
      rows: [
        {
          ar: ['1. الأرضيات والرخام', 'ألواح بورسلان (120×240)، رخام الدرج، باركيه SPC', 'توحّد رقم الطبخة والدرجة اللونية (Batch & Shade) + قواعد خشبية مقوّاة'],
          en: ['1. Flooring & Marble', 'Large-format porcelain slabs, staircase marble, SPC', 'Uniform batch shade/caliber + reinforced A-frame wood crating'],
        },
        {
          ar: ['2. الأبواب والنوافذ', 'أبواب خشب WPC، أبواب مداخل أمنية، ألمنيوم عازل', 'مطابقة المقاسات بالمليمتر، اتجاه الفتح، وسماكة الزجاج المزدوج'],
          en: ['2. Doors & Windows', 'WPC interior doors, main security doors, thermal aluminum', 'Millimeter opening tolerances, swing direction & double-glazing seal'],
        },
        {
          ar: ['3. الصحي والمطابخ', 'خزائن مطابخ مخصّصة، خلاطات مخفية، مغاسل ومراحيض', 'اختبار ضغط الخلاطات وتوافق السباكة وتصنيع المطابخ حسب المخطط'],
          en: ['3. Sanitary & Kitchens', 'Custom cabinetry, concealed mixers, basins & WC sets', 'Mixer pressure testing, plumbing thread fit & exact plan sizing'],
        },
        {
          ar: ['4. الإنارة والبيت الذكي', 'سبوت لايت مضاد للتوهج، ثريات، مفاتيح ذكية', 'توافق الجهد والتردد (220V / 60Hz أو 50Hz) وشهادات سابر/G-Mark'],
          en: ['4. Lighting & Smart Home', 'Anti-glare spotlights, chandeliers, smart switches', 'Voltage/frequency compliance (220V 60Hz/50Hz) & SABER/G-Mark'],
        },
        {
          ar: ['5. الأثاث والستائر', 'مجالس، غرف نوم، طاولات طعام، ستائر فندقية', 'فحص القماش والتنجيد وجودة المفصلات والتغليف المقاوم للرطوبة'],
          en: ['5. Furniture & Curtains', 'Majlis seating, bedrooms, dining sets, hotel drapery', 'Upholstery fabric check, hardware finish & moisture-barrier wrapping'],
        },
      ],
    },
    fieldNote: {
      title: {
        ar: 'ملاحظة ميدانية حقيقية من قوانغجو',
        en: 'Real Field Note from Guangzhou',
      },
      body: {
        ar: 'في ملف شحن لفيلا سكنية بالرياض (ملف #AG-114)، جمعنا مواد التشطيب والأبواب والإنارة والأثاث من 11 مصنعاً مختلفاً في فوشان وقوانغجو، وأعدنا ترقيم كل صندوق باسم الغرفة (المجلس، المطبخ، الجناح الرئيسي) مع تحميل المواد الثقيلة كالبورسلان في أرضية الحاوية والأثاث في الجزء العلوي المحمي، فوصلت الحاوية سليمة بنسبة 100% وسهُل توزيعها في الموقع خلال ساعات.',
        en: 'For a private Riyadh villa shipment (Dossier #AG-114), we consolidated finishes, doors, lighting, and furniture from 11 factories across Foshan and Guangzhou. Every crate was relabeled by room name (Majlis, Kitchen, Master Suite), with heavy porcelain braced at the container base and upholstered furniture suspended cleanly on top—arriving 100% intact for effortless room-by-room site unloading.',
      },
    },
    closingSections: [
      {
        heading: {
          ar: 'الزيارة الشخصية إلى فوشان أم الشراء عن بُعد؟',
          en: 'Visiting Foshan in Person vs. Ordering Remotely',
        },
        body: {
          ar: 'إذا رغبت بالحضور إلى الصين، نرتّب جدولك في فوشان وقوانغجو ونرافقك بالمترجمين المتخصصين لإنهاء اختياراتك في 4 إلى 6 أيام مركّزة. وإذا كان وقتك لا يسمح بالسفر، نعمل مباشرة على مخططاتك الهندسية، نرسل لك فيديوهات عالية الدقة وعيّنات أقمشة وبورسلان ورخام عبر البريد السريع، ولا نبدأ التصنيع إلا بعد اعتمادك الصريح.',
          en: 'If you prefer visiting China, we plan a focused 4–6 day itinerary across vetted Foshan showrooms with Arabic-Chinese specialists. If you cannot travel, we work directly from your architectural plans, send HD inspection videos and physical stone/fabric samples by courier, and never launch production without your sign-off.',
        },
      },
    ],
    midCta: {
      eyebrow: { ar: 'خدمتنا الرائدة لأصحاب الفلل والمقاولين', en: 'Our Flagship Villa & Contractor Service' },
      title: {
        ar: 'جاهز لتجهيز قائمة غرف فيلتك في حاوية واحدة محمية؟',
        en: 'Ready to Map Your Villa Rooms Into One Inspected Container?',
      },
      desc: {
        ar: 'أرسل مخططك (PDF / AutoCAD) أو افتح قائمة الفحص التفاعلية في صفحة خدمة بناء بيتك من الصين.',
        en: 'Share your PDF/AutoCAD plans or use our interactive room checklist on our Build Your Home from China service page.',
      },
      buttonLabel: { ar: 'افتح خدمة كل مواد بيتك في حاوية', en: 'Open Build Your Home Service' },
      serviceSlug: 'build-your-home-from-china',
      whatsappProjectId: 'home-building',
    },
    faqs: [
      {
        q: {
          ar: 'هل يمكن تجميع البورسلان والأبواب والأثاث معاً في حاوية واحدة؟',
          en: 'Can porcelain, doors, lighting, and furniture travel safely in one container?',
        },
        a: {
          ar: 'نعم، بشرط التغليف الخشبي المدعّم وتوزيع الأوزان هندسياً داخل المستودع المركزي مع إشراف مباشر على التحميل وتوثيقه بالفيديو.',
          en: 'Yes—when packed in reinforced export wood crates with engineered weight distribution and supervised loading inside our Guangzhou consolidation warehouse.',
        },
      },
      {
        q: {
          ar: 'هل تصلح الخدمة لبناء فيلا شخصية واحدة أم للمشاريع الكبيرة فقط؟',
          en: 'Is this service available for a single private villa or only large developments?',
        },
        a: {
          ar: 'مناسبة تماماً لملاك الفلل الجادين والمقاولين والمطورين، حيث تجمع تجهيزات الفيلا الكاملة أو التشطيبات الأساسية في حاوية واحدة أو أكثر حسب مساحة المشروع.',
          en: 'It is built for serious private villa owners as well as contractors and developers—consolidating a single villa’s complete finishing package into one or more containers.',
        },
      },
      {
        q: {
          ar: 'ماذا لو اختلفت درجة لون قطعة رخام أو إنارة عن العيّنة المعتمدة؟',
          en: 'What happens if a marble slab or light fixture differs from the approved sample?',
        },
        a: {
          ar: 'نكتشف ذلك أثناء الفحص الميداني في قوانغجو قبل دفع الرصيد النهائي للمصنع، ونُلزم المصنع بالاستبدال الفوري قبل الشحن.',
          en: 'We catch discrepancies during our Guangzhou field inspection before releasing final factory balance and require immediate replacement prior to container loading.',
        },
      },
    ],
    relatedServiceSlug: 'build-your-home-from-china',
    relatedMarketSlug: 'saudi-arabia',
    relatedDossierId: 'AG-114',
    relatedGuideSlugs: [
      'pre-shipment-inspection-china-checklist',
      'saber-certificate-china-import-mistakes',
    ],
  },

  // 5. Pre-Shipment Inspection Checklist
  {
    slug: 'pre-shipment-inspection-china-checklist',
    code: 'G-05',
    categoryId: 'field-stories',
    categoryLabel: { ar: 'قصص من الميدان', en: 'Field Notes' },
    readTime: { ar: '6 دقائق قراءة', en: '6 min read' },
    publishedDate: '2026-03-14',
    image: ASSETS.inspectionLab,
    title: {
      ar: 'كيف تفحص بضاعتك في الصين قبل دفع الرصيد النهائي؟ (نموذج التقرير الميداني)',
      en: 'How to Inspect Your Goods in China Before Paying Final Balance (Field Report Blueprint)',
    },
    excerpt: {
      ar: 'القاعدة الذهبية لحماية رأس مالك: لا تدفع رصيد المصنع النهائي قبل استلام تقرير الفحص الميداني بالصور والفيديو واختبار التشغيل والوزن.',
      en: 'The golden rule of capital protection: never wire final factory balance before receiving a photo-and-video field QC dossier verifying specs, counts, and stress tests.',
    },
    seoTitle: {
      ar: 'فحص البضائع في الصين قبل الشحن ودفع الرصيد (نموذج التقرير) | حول العالم',
      en: 'Pre-Shipment Inspection Checklist in China Before Final Payment | Around Global',
    },
    seoDesc: {
      ar: 'تعرّف على بنود تقرير الفحص الميداني قبل الشحن في الصين (#QC): مطابقة العيّنة الذهبية، العدّ الفعلي، اختبار التشغيل، وسلامة التغليف وإشراف التحميل.',
      en: 'Explore every checkpoint in a professional Guangzhou pre-shipment QC report: golden sample match, piece count, functional testing, export packaging & loading supervision.',
    },
    quickAnswerTitle: {
      ar: 'الخلاصة السريعة — مراحل الفحص الميداني المعتمدة',
      en: 'Quick Answer — The 4 Mandatory Pre-Shipment QC Gates',
    },
    quickAnswerBullets: {
      ar: [
        'احتفظ بـ «العيّنة الذهبية» (Golden Sample) مختومة في مكتب قوانغجو لتكون المرجع الوحيد عند فحص الإنتاج النهائي.',
        'انفّذ الفحص الميداني عند اكتمال 80%–100% من الإنتاج وتعبئة البضاعة، وقبل تحويل آخر دفعة (عادة 70%) للمصنع.',
        'يغطي التقرير الميداني 6 محاور: الكمية الفعلية، الأبعاد والوزن، اختبار التشغيل، المظهر واللون، التغليف وملصقات المنشأ، وصور الكراتين المفتوحة.',
        'أغلق الحلقة بـ «إشراف تحميل الحاوية» مع توثيق رقم القفل الجمركي (Container Seal) بالفيديو حتى لحظة إغلاق الباب.',
      ],
      en: [
        'Seal a signed Golden Sample at our Guangzhou office as the indisputable physical benchmark during final production inspection.',
        'Run on-site QC when 80%–100% of production is packed—strictly before releasing the final factory balance.',
        'Require 6 documented checks: exact piece count, dimensions/weight, functional operation, finish/color consistency, export cartons/origin marks, and random carton unboxings.',
        'Close the loop with supervised container loading and video confirmation of the numbered container seal.',
      ],
    },
    introSections: [
      {
        heading: {
          ar: 'لماذا لا تكفي صور المصنع لإثبات جاهزية البضاعة؟',
          en: 'Why Factory-Sent Photos Never Replace Independent Field QC',
        },
        body: {
          ar: 'الصور التي يرسلها المصنع عبر واتساب أو وي شات تُلتقط غالباً لأفضل كرتونين في المقدمة بزاوية محددة، ولا تكشف عيوب التغليف الداخلي، ولا اختلاف السماكة، ولا نقص القطع في بقية الكراتين. لحظة استلام الرصيد النهائي هي اللحظة التي ينتهي فيها نفوذك التفاوضي؛ لذلك يُعدّ الفحص الميداني المستقل خط الدفاع الأول عن صفقتك.',
          en: 'Photos sent by suppliers over chat almost always showcase the cleanest two cartons from a flattering angle—hiding thin inner packaging, finish flaws, or shortages deeper in the pallet. Once the final balance leaves your bank, your leverage disappears; independent pre-shipment QC is your strongest financial safeguard.',
        },
      },
    ],
    comparisonTable: {
      title: {
        ar: 'نموذج بنود التقرير الميداني قبل الشحن (#QC-Dossier)',
        en: 'Inside Our Pre-Shipment Field Inspection Report (#QC-Dossier)',
      },
      headers: {
        ar: ['بند الفحص الميداني', 'ما الذي يتحقق منه مفتّش حول العالم؟', 'المخرج الذي تستلمه'],
        en: ['Inspection Gate', 'What Around Global Inspectors Verify', 'Deliverable You Receive'],
      },
      rows: [
        {
          ar: ['1. العدّ والكميات', 'مطابقة عدد الكراتين والقطع الفعلية مع قائمة التعبئة', 'جدول جرد دقيق مع صور الصفوف المرقّمة'],
          en: ['1. Quantity & Carton Count', 'Actual cartons & inner units vs. packing list', 'Signed count sheet + numbered pallet photos'],
        },
        {
          ar: ['2. مطابقة العيّنة الذهبية', 'مقارنة الخامة واللون والسماكة بالعيّنة المعتمدة', 'صور مقارنة جنباً إلى جنب (Side-by-Side)'],
          en: ['2. Golden Sample Match', 'Material gauge, shade & finish vs. sealed sample', 'Side-by-side macro comparison photos'],
        },
        {
          ar: ['3. القياسات والوزن', 'قياس الأبعاد بالمليمتر والوزن الصافي والقائم', 'لقطات الميزان والقياس المباشر بالملليمتر'],
          en: ['3. Dimensions & Weight', 'Millimeter tolerances, net & gross carton weight', 'Live caliper, tape measure & scale readings'],
        },
        {
          ar: ['4. اختبار التشغيل والتحمّل', 'تشغيل فعلي للقطع الكهربائية واختبار السقوط والتثبيت', 'مقاطع فيديو قصيرة لاختبار التشغيل الحي'],
          en: ['4. Functional & Stress Test', 'Live power-on tests, fitment & carton drop tests', 'Short uncut HD operational test videos'],
        },
        {
          ar: ['5. الملصقات والامتثال', 'عبارة بلد المنشأ، الباركود، شروط سابر وG-Mark', 'تأكيد جاهزية الامتثال الجمركي قبل الشحن'],
          en: ['5. Markings & Compliance', 'Permanent origin marks, barcodes, SABER/G-Mark', 'Pre-sailing customs compliance sign-off'],
        },
        {
          ar: ['6. إشراف التحميل والقفل', 'توزيع الوزن داخل الحاوية وإغلاق القفل المرقّم', 'صور فارغة/نصف ممتلئة/ممتلئة + رقم القفل'],
          en: ['6. Loading & Seal Supervision', 'Weight balance, bracing & numbered bolt seal', 'Empty/half/full container photos + seal video'],
        },
      ],
    },
    fieldNote: {
      title: {
        ar: 'ملاحظة ميدانية حقيقية من قوانغجو',
        en: 'Real Field Note from Guangzhou',
      },
      body: {
        ar: 'خلال فحص شحنة قطع إلكترونية لتاجر جملة (ملف #QC-2048)، أظهر اختبار التشغيل العشوائي أن 6% من الدفعة تحتوي على محوّلات بتردد غير متوافق مع السوق المستهدف. أوقفنا صرف الدفعة النهائية فوراً، فقام المصنع باستبدال كامل الدفعة المعيبة وإعادة الفحص مجاناً قبل الشحن.',
        en: 'During a wholesale electronics inspection (#QC-2048), random live bench testing uncovered 6% of units packed with mismatched frequency adapters. By holding final balance immediately, the factory replaced the entire affected batch and passed re-inspection before container loading.',
      },
    },
    closingSections: [
      {
        heading: {
          ar: 'ماذا لو كشف التقرير ملاحظات أو عيوباً؟',
          en: 'What Happens When Inspection Uncovers Defects?',
        },
        body: {
          ar: 'نُصدر لك تقريراً واضحاً بحالة «توقف للإصلاح» مع توثيق كل عيب. يتواصل فريقنا الناطق بالصينية مباشرة مع إدارة المصنع لإلزامهم بالاستبدال أو إعادة التغليف، ولا نوافق على صرف الرصيد النهائي أو نقل البضاعة إلى مستودع التجميع إلا بعد اجتياز إعادة الفحص.',
          en: 'We issue an immediate "Hold for Rework" report documenting every defect. Our Mandarin-speaking team negotiates directly with factory management for replacement or repacking, and final balance is only approved once re-inspection passes.',
        },
      },
    ],
    midCta: {
      eyebrow: { ar: 'عينك الميدانية داخل المصنع', en: 'Your Eyes Inside the Factory' },
      title: {
        ar: 'بضاعتك جاهزة في الصين وتريد فحصاً مستقلاً قبل الدفع؟',
        en: 'Goods Ready in China and Need Independent QC Before Paying?',
      },
      desc: {
        ar: 'نرسل مفتّشنا الميداني إلى المصنع أو نستلم البضاعة في مستودعنا بقوانغجو لفحصها قطعة بقطعة وتوثيقها بالصور والفيديو.',
        en: 'We dispatch our field inspector to the factory or check cargo inside our Guangzhou hub with full photo and video proof.',
      },
      buttonLabel: { ar: 'افتح خدمة فحص الجودة قبل الشحن', en: 'Open Quality Inspection Service' },
      serviceSlug: 'quality-inspection',
      whatsappProjectId: 'wholesale',
    },
    faqs: [
      {
        q: {
          ar: 'هل يمكن حجز خدمة الفحص الميداني فقط حتى لو اشتريت من مورّدي الخاص؟',
          en: 'Can I book pre-shipment inspection even if I sourced the supplier myself?',
        },
        a: {
          ar: 'نعم، نوفر فحصاً مستقلاً لأي شحنة جادة في قوانغجو وفوشان والمناطق الصناعية الصينية مع التزام كامل بالسرية وعدم مشاركة بيانات موردك.',
          en: 'Yes. We conduct standalone pre-shipment inspections for serious commercial orders across Guangzhou, Foshan, and major industrial hubs under strict NDA.',
        },
      },
      {
        q: {
          ar: 'كم من الوقت يستغرق استلام تقرير الفحص بعد الزيارة؟',
          en: 'How fast do I receive the inspection dossier after the visit?',
        },
        a: {
          ar: 'يُرسل التقرير الكامل مصحوباً بالصور والفيديوهات وملاحظات المفتّش عادةً في نفس اليوم أو خلال 24 ساعة كحد أقصى.',
          en: 'You receive the complete visual inspection dossier, measurements, and test clips typically the same day or within 24 hours.',
        },
      },
      {
        q: {
          ar: 'هل يمكنني الحضور عبر مكالمة فيديو مباشرة أثناء الفحص؟',
          en: 'Can I join a live video call during the inspection?',
        },
        a: {
          ar: 'بكل تأكيد؛ نتيح الاتصال المرئي المباشر من داخل المصنع أو مستودع قوانغجو لتشاهد بضاعتك بنفسك قبل إغلاق الكراتين.',
          en: 'Absolutely. We support live video walkthroughs directly from the factory floor or our Guangzhou warehouse before cartons are sealed.',
        },
      },
    ],
    relatedServiceSlug: 'quality-inspection',
    relatedMarketSlug: 'uae',
    relatedDossierId: 'AG-209',
    relatedGuideSlugs: [
      'factory-vs-trading-company-china',
      'saber-certificate-china-import-mistakes',
    ],
  },

  // 6. Canton Fair Arab Traders Guide
  {
    slug: 'canton-fair-guangzhou-arab-traders-guide',
    code: 'G-06',
    categoryId: 'canton',
    categoryLabel: { ar: 'معرض كانتون', en: 'Canton Fair' },
    readTime: { ar: '6 دقائق قراءة', en: '6 min read' },
    publishedDate: '2026-03-20',
    image: ASSETS.cantonFair,
    title: {
      ar: 'دليل التاجر العربي لمعرض كانتون في قوانغجو: المراحل، التحضير، والتفاوض الذكي',
      en: 'Arab Trader’s Complete Guide to the Canton Fair in Guangzhou: Phases, Prep & Negotiation',
    },
    excerpt: {
      ar: 'كيف تستثمر زيارتك لمعرض كانتون (أبريل وأكتوبر) دون تشتّت: توزيع المراحل الثلاث، زيارات المصانع بعد المعرض، وكيف يتابع مكتبنا طلباتك بعد عودتك.',
      en: 'Maximize your April or October Canton Fair trip without overwhelm: the 3 exhibition phases, post-fair factory visits, and how our Guangzhou desk follows through after you fly home.',
    },
    seoTitle: {
      ar: 'دليل معرض كانتون في قوانغجو للتاجر العربي: المراحل والمرافقة | حول العالم',
      en: 'Canton Fair Guangzhou Guide for Arab Importers & Traders | Around Global',
    },
    seoDesc: {
      ar: 'كل ما تحتاجه قبل السفر إلى معرض كانتون في قوانغجو: المراحل الثلاث، التسجيل، المرافقة والترجمة التجارية، وزيارة المصانع الحقيقية ومتابعة الشحن.',
      en: 'Plan your Canton Fair Guangzhou visit: all 3 phases, buyer badge prep, trilingual trade interpretation, factory verification visits & post-fair consolidation.',
    },
    quickAnswerTitle: {
      ar: 'الخلاصة السريعة — خطة معرض كانتون الذكية',
      en: 'Quick Answer — The Smart Canton Fair Playbook',
    },
    quickAnswerBullets: {
      ar: [
        'يُقام معرض كانتون مرتين سنوياً (منتصف أبريل ومنتصف أكتوبر) في قوانغجو، وينقسم إلى 3 مراحل متخصصة — اختر المرحلة المطابقة لقطاعك فقط.',
        'لا توقّع عقداً نهائياً داخل الجناح؛ استخدم المعرض لجمع العيّنات والفرز الأولي، ثم خصّص يومين لزيارة المصانع المرشّحة فعلياً.',
        'الترجمة التجارية المتخصصة تصنع فارقاً ضخماً في التفاوض على شروط الإنتاج والجودة ومواصفات السوق العربي مقارنة بالمترجم العام.',
        'أخطر مرحلة هي ما بعد عودتك إلى بلدك: وجود مكتبنا في قوانغجو على بُعد دقائق من المعرض يضمن متابعة العيّنات والتصنيع والفحص والشحن حتى باب مستودعك.',
      ],
      en: [
        'The Canton Fair runs twice yearly (mid-April and mid-October) in Guangzhou across 3 specialized phases—book only the phase matching your sector.',
        'Never finalize a contract inside an exhibition booth; shortlist suppliers on the floor, then dedicate 2 days to auditing top factories in person.',
        'Commercial trade interpreters who understand manufacturing specs and Gulf compliance negotiate far better terms than casual tourist translators.',
        'The real work starts after you fly home: our Guangzhou office—minutes from the fair—manages golden samples, production, field QC, and shipping end-to-end.',
      ],
    },
    introSections: [
      {
        heading: {
          ar: 'كيف تختار المرحلة الصحيحة في معرض كانتون؟',
          en: 'Choosing the Right Canton Fair Phase for Your Industry',
        },
        body: {
          ar: 'معرض كانتون ضخم للغاية ولا يمكن تغطيته عشوائياً. معرفة جدول المراحل الثلاث بدقة يوفر عليك أياماً من السفر والإقامة ويضعك مباشرة أمام المصانع المناسبة لخط تجارتك أو مشروعك الإنشائي.',
          en: 'The Canton Fair is vast and rewards focused preparation. Matching your travel dates to the exact exhibition phase saves hotel days and puts you directly in front of relevant industrial clusters.',
        },
      },
    ],
    comparisonTable: {
      title: {
        ar: 'جدول مراحل معرض كانتون الثلاث في قوانغجو',
        en: 'The 3 Canton Fair Phases in Guangzhou at a Glance',
      },
      headers: {
        ar: ['المرحلة', 'التوقيت التقريبي (أبريل / أكتوبر)', 'القطاعات الرئيسية'],
        en: ['Phase', 'Typical Dates (Apr / Oct)', 'Core Product Sectors'],
      },
      rows: [
        {
          ar: ['المرحلة الأولى (Phase 1)', '15 – 19 أبريل | 15 – 19 أكتوبر', 'الإلكترونيات، الأجهزة المنزلية، الإنارة، المعدات الصناعية، الطاقة الشمسية، قطع السيارات'],
          en: ['Phase 1', 'Apr 15–19 | Oct 15–19', 'Electronics, home appliances, lighting, machinery, solar & energy, auto parts'],
        },
        {
          ar: ['المرحلة الثانية (Phase 2)', '23 – 27 أبريل | 23 – 27 أكتوبر', 'مواد البناء والتشطيب، الأدوات الصحية، الأثاث، الديكور المنزلي، أدوات المطبخ والهدايا'],
          en: ['Phase 2', 'Apr 23–27 | Oct 23–27', 'Building materials, sanitaryware, furniture, home decor, kitchenware & gifts'],
        },
        {
          ar: ['المرحلة الثالثة (Phase 3)', '1 – 5 مايو | 31 أكتوبر – 4 نوفمبر', 'الملابس والمنسوجات، الأحذية والحقائب، المستلزمات الطبية والرياضية، ألعاب الأطفال'],
          en: ['Phase 3', 'May 1–5 | Oct 31–Nov 4', 'Apparel, textiles, footwear & bags, medical & health products, toys & sports'],
        },
      ],
    },
    fieldNote: {
      title: {
        ar: 'ملاحظة ميدانية حقيقية من قوانغجو',
        en: 'Real Field Note from Guangzhou',
      },
      body: {
        ar: 'مكتبنا يقع في قلب قوانغجو على بُعد دقائق من قاعات معرض كانتون. في كل موسم نستقبل تجاراً ومقاولين عرباً يجمعون عشرات الكتالوجات والعيّنات في المعرض ثم يسلموننا الملف الكامل قبل السفر، فنقوم بفرز المصانع الحقيقية عن الوسطاء، وزيارتها في فوشان وشينزين ودونغقوان، وتوحيد شحناتهم في حاويات مفحوصة.',
        en: 'Our Guangzhou office sits minutes from the Canton Fair Pazhou complex. Every season, Arab traders and contractors hand us their fair catalogs and collected samples before flying home—we filter true factories from booth-renting brokers, audit them across Foshan, Shenzhen, and Dongguan, and consolidate their orders into inspected containers.',
      },
    },
    closingSections: [
      {
        heading: {
          ar: 'لا تستطيع السفر هذا الموسم؟ نزور المعرض بالنيابة عنك',
          en: 'Cannot Travel This Season? We Walk the Fair on Your Behalf',
        },
        body: {
          ar: 'إذا تعذّر سفرك إلى قوانغجو، يمكن لفريقنا زيارة أجنحة قطاعك المحدد داخل معرض كانتون، تصوير المنتجات والعيّنات بالفيديو المباشر، تجميع عروض المصانع، ومقارنة المواصفات لك دون أن تغادر مكتبك.',
          en: 'If your schedule keeps you home, our Guangzhou specialists walk your target halls inside the Canton Fair, shoot live booth demos, gather verified factory quotations, and courier shortlisted samples straight to you.',
        },
      },
    ],
    midCta: {
      eyebrow: { ar: 'مكتبنا على بُعد دقائق من معرض كانتون', en: 'Minutes from the Canton Fair Complex' },
      title: {
        ar: 'تخطط لحضور معرض كانتون القادم أو تريد تمثيلاً ميدانياً؟',
        en: 'Planning Your Next Canton Fair Visit or Remote Representation?',
      },
      desc: {
        ar: 'نوفر الاستقبال والترجمة التجارية، جولات المصانع في فوشان وقوانغجو، ومتابعة كل طلباتك بعد المعرض حتى وصول الحاوية.',
        en: 'We handle reception, commercial interpretation, Foshan/Guangzhou factory tours, and complete post-fair order follow-up.',
      },
      buttonLabel: { ar: 'افتح خدمة مرافقة معرض كانتون', en: 'Open Canton Fair Service' },
      serviceSlug: 'canton-fair-china-services',
      whatsappProjectId: 'canton',
    },
    faqs: [
      {
        q: {
          ar: 'متى يجب حجز المرافقة والترجمة لمعرض كانتون؟',
          en: 'How early should I book Canton Fair accompaniment?',
        },
        a: {
          ar: 'يُفضل التنسيق قبل موعد المعرض بـ 3 إلى 4 أسابيع على الأقل لتجهيز قائمة المصانع المستهدفة وتثبيت جدول الزيارات الميدانية والفنادق.',
          en: 'We recommend booking at least 3–4 weeks ahead so we can pre-map target halls, book factory audits, and reserve a dedicated specialist.',
        },
      },
      {
        q: {
          ar: 'هل كل العارضين داخل معرض كانتون مصانع حقيقية؟',
          en: 'Are all exhibitors inside the Canton Fair direct factories?',
        },
        a: {
          ar: 'لا؛ يضم المعرض مصانع كبرى كما يضم شركات تجارية وتصديرية كثيرة. لذلك نساعدك في فرز الرخص وزيارة خطوط الإنتاج بعد المعرض.',
          en: 'No. Alongside major factories, many booths belong to trading companies. We help you filter licenses and audit real workshops post-fair.',
        },
      },
      {
        q: {
          ar: 'هل يمكن حفظ العيّنات التي أجمعها في المعرض داخل مكتبكم؟',
          en: 'Can I leave my collected fair samples at your Guangzhou office?',
        },
        a: {
          ar: 'نعم، نوفر حفظ العيّنات الذهبية وتجميعها وشحنها جواً إلى بلدك أو الاحتفاظ بها كمرجع للفحص عند بدء الإنتاج.',
          en: 'Yes. We store, catalog, and air-ship your samples—or keep them sealed as golden reference samples for production QC.',
        },
      },
    ],
    relatedServiceSlug: 'canton-fair-china-services',
    relatedMarketSlug: 'uae',
    relatedDossierId: 'CANTON',
    relatedGuideSlugs: [
      'factory-vs-trading-company-china',
      'import-villa-materials-foshan-china-checklist',
    ],
  },

  // 7. FOB vs CIF vs DDP & FCL vs LCL
  {
    slug: 'fob-cif-ddp-fcl-lcl-explained-arab-importers',
    code: 'G-07',
    categoryId: 'sectors',
    categoryLabel: { ar: 'أدلة القطاعات', en: 'Sector Guides' },
    readTime: { ar: '6 دقائق قراءة', en: '6 min read' },
    publishedDate: '2026-03-26',
    image: ASSETS.guideIncoterms,
    title: {
      ar: 'الفرق بين FOB و CIF و DDP وشحن FCL مقابل LCL: أي خيار يناسب صفقتك؟',
      en: 'FOB vs. CIF vs. DDP & FCL vs. LCL Explained for Arab Importers: Which Fits Your Deal?',
    },
    excerpt: {
      ar: 'دليل واضح بلا مصطلحات معقّدة لمصطلحات التجارة الدولية (Incoterms) وأنماط الحاويات حتى لا تفاجأ برسوم ميناء مخفية عند وصول بضاعتك.',
      en: 'A plain-language breakdown of Incoterms and container modes so you pick the cleanest shipping structure and avoid surprise destination port charges.',
    },
    seoTitle: {
      ar: 'الفرق بين FOB و CIF و DDP وشحن FCL و LCL من الصين | حول العالم',
      en: 'FOB vs CIF vs DDP & FCL vs LCL Shipping from China | Around Global',
    },
    seoDesc: {
      ar: 'تعرّف على الفرق العملي بين شروط الشحن FOB وCIF وDDP ومقارنة الحاوية الكاملة FCL مع الشحن الجزئي LCL عند الاستيراد من الصين.',
      en: 'Compare FOB, CIF, and DDP shipping terms plus Full Container (FCL) vs Consolidated (LCL) ocean freight when importing from Guangzhou, China.',
    },
    quickAnswerTitle: {
      ar: 'الخلاصة السريعة — أي شرط شحن تختار؟',
      en: 'Quick Answer — Which Shipping Term Fits Your Order?',
    },
    quickAnswerBullets: {
      ar: [
        'FOB (التسليم على ظهر السفينة في الصين): الخيار الأكثر شفافية وتحكماً للتاجر لأنه يمنحك ومكتبك في قوانغجو سيطرة كاملة على خط الملاحة وتفاصيل البوليصة.',
        'CIF (التكلفة والتأمين والشحن للميناء): قد يبدو مريحاً ظاهرياً، لكنه يعرّضك أحياناً لرسوم تفريغ ومناولة مرتفعة ومفاجئة في ميناء الوصول إذا اختار المصنع وكيلاً عشوائياً.',
        'DDP (التسليم خالص الجمارك حتى بابك): مثالي للمشاريع والفلل والشحنات التي تريد فيها راحة البال مع تسليم شامل عبر مسارات معتمدة.',
        'FCL (حاوية كاملة 20ft / 40ft HQ) أفضل للأمان والسرعة وتوحيد البضاعة، بينما LCL (شحن جزئي) مناسب للشحنات الصغيرة أو التجريبية.',
      ],
      en: [
        'FOB (Free On Board in China): The most transparent, controllable option for traders—your Guangzhou office controls the ocean carrier, schedule, and Bill of Lading.',
        'CIF (Cost, Insurance & Freight): Often looks convenient upfront but can expose buyers to inflated surprise destination port fees when factories pick unknown freight agents.',
        'DDP (Delivered Duty Paid): Ideal for villa containers or buyers wanting turnkey door-to-door clearance on eligible lanes.',
        'FCL (Full 20ft/40HQ Container) delivers maximum cargo security and direct transit, while LCL (Consolidated) suits smaller trial volumes.',
      ],
    },
    introSections: [
      {
        heading: {
          ar: 'لماذا يفضّل المستورد المحترف فهم شروط الشحن قبل التعاقد؟',
          en: 'Why Experienced Importers Lock Shipping Terms Before Signing',
        },
        body: {
          ar: 'مصطلح الشحن (Incoterm) يحدد نقطتين مصيريتين في صفقتك: من يدفع تكلفة كل مرحلة، ومتى تنتقل مسؤولية سلامة البضاعة من المصنع إليك. الخطأ الشائع هو التركيز على سعر المصنع فقط وترك اختيار شرط الشحن لآخر لحظة، مما يؤدي إلى رسوم غير متوقعة في الميناء.',
          en: 'Your Incoterm defines two critical boundaries: who pays for each transit leg, and the exact moment cargo risk transfers from factory to buyer. Leaving shipping terms as an afterthought is one of the fastest ways to encounter unexpected destination port fees.',
        },
      },
    ],
    comparisonTable: {
      title: {
        ar: 'مقارنة عملية: FOB مقابل CIF مقابل DDP',
        en: 'Practical Comparison: FOB vs. CIF vs. DDP',
      },
      headers: {
        ar: ['الشرط', 'مسؤولية البائع / المصنع', 'مناسب لمن؟', 'نقطة الانتباه المهمة'],
        en: ['Term', 'Seller / Origin Scope', 'Best For', 'Key Watch-Out'],
      },
      rows: [
        {
          ar: ['EXW (تسليم أرض المصنع)', 'تجهيز البضاعة داخل المصنع فقط', 'التجميع من عدة مصانع داخل مستودع قوانغجو', 'نحتاج نقلاً داخلياً وإجراءات تصدير من الصين'],
          en: ['EXW (Ex Works)', 'Goods packed at factory gate only', 'Multi-factory consolidation into our Guangzhou hub', 'Requires domestic pickup & China export clearance'],
        },
        {
          ar: ['FOB (تسليم ميناء الصين)', 'النقل والتخليص التصديري حتى تحميل السفينة', 'تجار الجملة والحاويات الكاملة الباحثين عن الشفافية', 'تختار عبرنا الخط الملاحي وتتفادى مفاجآت الميناء'],
          en: ['FOB (Free On Board)', 'Export clearance & loading onto ocean vessel', 'Wholesale traders & FCL buyers wanting full control', 'Gives you transparent carrier & B/L control'],
        },
        {
          ar: ['CIF (شامل الشحن للميناء)', 'يصل إلى ميناء الوصول دون تخليص جمركي محلي', 'شحنات محددة متفق على تفاصيل وكيلها مسبقاً', 'تحقق مسبقاً من رسوم الوكيل في ميناء الوصول'],
          en: ['CIF (Cost, Insurance, Freight)', 'Ocean freight & basic insurance to arrival port', 'Select lanes with pre-verified arrival agents', 'Verify destination port handling fees upfront'],
        },
        {
          ar: ['DDP (تسليم باب المستودع)', 'يشمل الشحن والتخليص حتى التسليم النهائي', 'الفلل والمشاريع أو من يفضل تسليماً متكاملاً', 'يُنسّق حسب الدولة ومتطلبات الشهادات الجمركية'],
          en: ['DDP (Delivered Duty Paid)', 'End-to-end freight & clearance to final door', 'Villa containers & turnkey project deliveries', 'Structured per destination customs & certificates'],
        },
      ],
    },
    fieldNote: {
      title: {
        ar: 'ملاحظة ميدانية حقيقية من قوانغجو',
        en: 'Real Field Note from Guangzhou',
      },
      body: {
        ar: 'عندما يشتري عميل من 6 أو 10 مصانع مختلفة، نعتمد استلام البضاعة من المصانع إلى مستودع التجميع المركزي في قوانغجو (EXW / تسليم مستودعنا)، ثم نفحصها ونصدر بوليصة شحن موحّدة لحاوية كاملة (FCL) — ما يختصر إجراءات 10 شحنات جزئية متفرقة إلى بيان جمركي واحد منظم وأكثر أماناً.',
        en: 'When a client orders from 6 to 10 different factories, we receive all deliveries into our central Guangzhou consolidation warehouse, run unified QC, and ship under a single clean FCL Bill of Lading—turning ten scattered LCL clearances into one protected customs declaration.',
      },
    },
    closingSections: [
      {
        heading: {
          ar: 'متى تنتقل من الشحن الجزئي (LCL) إلى الحاوية الكاملة (FCL)؟',
          en: 'When Should You Upgrade from LCL to a Full Container (FCL)?',
        },
        body: {
          ar: 'بمجرد أن يقترب حجم بضاعتك من منتصف سعة حاوية 20 قدماً أو عندما تحتوي شحنتك على مواد قابلة للكسر كالبورسلان والزجاج والأثاث، يصبح التحوّل إلى حاوية كاملة مغلقة (FCL) أكثر أماناً بكثير لأن البضاعة لا تتعرض لعدة عمليات تفريغ وتداول في مستودعات مشتركة.',
          en: 'Once your cargo approaches half of a 20ft container—or includes fragile finishes like porcelain, glass, or custom furniture—upgrading to a dedicated sealed FCL container dramatically reduces handling damage and port clearance delays.',
        },
      },
    ],
    midCta: {
      eyebrow: { ar: 'خطط مسار شحنتك بدقة', en: 'Map Your Ideal Shipping Lane' },
      title: {
        ar: 'غير متأكد هل شحنتك تحتاج LCL أم حاوية 20ft أم 40ft HQ؟',
        en: 'Unsure Between LCL, 20ft FCL, or 40ft HQ Container?',
      },
      desc: {
        ar: 'جرّب حاسبة جاهزية الاستيراد التفاعلية أو تواصل مع فريق الشحن والتجميع في قوانغجو لتحديد المسار الأنسب.',
        en: 'Try our interactive Import Readiness Calculator or review options with our Guangzhou logistics and consolidation desk.',
      },
      buttonLabel: { ar: 'افتح خدمة الشحن والتجميع المركزي', en: 'Open Shipping & Logistics Service' },
      serviceSlug: 'shipping-logistics',
      whatsappProjectId: 'wholesale',
    },
    faqs: [
      {
        q: {
          ar: 'ما الفرق بين حاوية 20ft وحاوية 40ft HQ؟',
          en: 'What is the practical difference between a 20ft and a 40ft HQ container?',
        },
        a: {
          ar: 'حاوية 20ft مثالية للبضائع الثقيلة وعالية الكثافة مثل البورسلان والرخام والمعادن، بينما حاوية 40ft HQ توفر ارتفاعاً وحجماً مضاعفاً ومثاليّة للأثاث والإنارة وتجميع أصناف متعددة.',
          en: 'A 20ft container excels for dense, heavy cargo like porcelain slabs and stone, while a 40ft High Cube maximizes volume for furniture, lighting, and multi-factory consolidation.',
        },
      },
      {
        q: {
          ar: 'هل يمكن تجميع بضائع عدة مصانع في حاوية واحدة ببوليصة واحدة؟',
          en: 'Can cargo from multiple factories travel on one Bill of Lading?',
        },
        a: {
          ar: 'نعم، هذه من أبرز ميزات مستودعنا المركزي في قوانغجو؛ نجمع بضائعك ونوحد الفواتير وقائمة التعبئة في ملف شحن واحد مرتّب للتخليص.',
          en: 'Yes. Consolidating multiple factory orders into one unified commercial invoice, packing list, and Bill of Lading is a core function of our Guangzhou warehouse.',
        },
      },
      {
        q: {
          ar: 'هل توفرون شحناً جوياً للعيّنات أو الشحنات العاجلة؟',
          en: 'Do you handle air freight for urgent orders or golden samples?',
        },
        a: {
          ar: 'نعم، نشحن العيّنات والطلبات العاجلة عبر الشحن الجوي المباشر من مطار قوانغجو وهونغ كونغ مع التتبع الكامل.',
          en: 'Yes. We arrange priority air cargo out of Guangzhou and Hong Kong airports for urgent commercial batches and golden samples.',
        },
      },
    ],
    relatedServiceSlug: 'shipping-logistics',
    relatedMarketSlug: 'yemen',
    relatedDossierId: 'AG-209',
    relatedGuideSlugs: [
      'saber-certificate-china-import-mistakes',
      '7-costly-mistakes-importing-from-china',
    ],
    secondaryLink: {
      path: '/tools/import-readiness-calculator',
      label: { ar: 'جرّب حاسبة جاهزية الاستيراد التفاعلية', en: 'Try the Import Readiness Calculator' },
    },
  },

  // 8. 7 Costly Mistakes Importing from China
  {
    slug: '7-costly-mistakes-importing-from-china',
    code: 'G-08',
    categoryId: 'mistakes',
    categoryLabel: { ar: 'أخطاء الاستيراد', en: 'Import Mistakes' },
    readTime: { ar: '7 دقائق قراءة', en: '7 min read' },
    publishedDate: '2026-04-02',
    image: ASSETS.guideMistakes,
    title: {
      ar: '7 أخطاء مكلفة يقع فيها المستورد العربي عند الشراء من الصين (وكيف تتفاداها)',
      en: '7 Costly Mistakes Arab Importers Make When Buying from China (And How to Avoid Them)',
    },
    excerpt: {
      ar: 'خلاصة خبرة ميدانية من أكثر من 370 حاوية في قوانغجو: من مطاردة أرخص عرض سعر إلى التحويل لحسابات شخصية وإهمال الفحص قبل الشحن.',
      en: 'Lessons distilled from 370+ inspected containers in Guangzhou—from chasing the cheapest quote to wiring personal accounts and skipping pre-shipment QC.',
    },
    seoTitle: {
      ar: '7 أخطاء مكلفة عند الاستيراد من الصين وكيف تتفاداها | حول العالم',
      en: '7 Costly Mistakes Importing from China & How to Prevent Them | Around Global',
    },
    seoDesc: {
      ar: 'احمِ صفقتك من الخسارة: تعرّف على 7 أخطاء شائعة يقع فيها المستوردون في الصين — الوسطاء، التحويلات غير الرسمية، غياب الفحص، وتأخير الشهادات.',
      en: 'Protect your import capital: discover the 7 most common China sourcing mistakes—middlemen, personal bank transfers, skipped QC, and late compliance certificates.',
    },
    quickAnswerTitle: {
      ar: 'الخلاصة السريعة — كيف تحمي صفقتك من البداية؟',
      en: 'Quick Answer — The 4 Pillars of a Loss-Proof China Deal',
    },
    quickAnswerBullets: {
      ar: [
        'أرخص عرض سعر في الصين ليس صفقة رابحة؛ غالباً ما يخفي خامة مقلّلة السماكة أو تغليفاً رديئاً يتسبب بكسر الشحنة.',
        'لا تحوّل أموالك أبداً إلى حساب شخصي أو طرف غير مطابق للرخصة؛ تعامل فقط عبر حساب شركة رسمي وموثق.',
        'لا تدفع الرصيد النهائي للمصنع قبل فحص ميداني مستقل ومطابقة البضاعة مع العيّنة الذهبية.',
        'ابدأ شهادات المطابقة (سابر / ECAS / COC) وحماية العلامة التجارية قبل الإبحار، وليس بعد وصول الحاوية للميناء.',
      ],
      en: [
        'The lowest factory quote rarely saves money—it usually hides downgraded raw materials, thinner gauges, or weak export packaging.',
        'Never transfer funds to personal or mismatched third-party bank accounts; route payments strictly through verified corporate accounts.',
        'Never release final production balance before independent field QC confirms full conformity to your sealed golden sample.',
        'Prepare destination certificates (SABER / ECAS / COC) and China trademark filings before loading—never after the ship arrives.',
      ],
    },
    introSections: [
      {
        heading: {
          ar: 'لماذا تتكرر الخسائر نفسها مع المستوردين الجدد وحتى أصحاب الخبرة؟',
          en: 'Why the Same Preventable Losses Hit Both First-Time and Veteran Buyers',
        },
        body: {
          ar: 'معظم خسائر الاستيراد من الصين لا تحدث في البحر، بل تقع على الأرض قبل إغلاق باب الحاوية: قرار متعجل باختيار مورد غير مفحوص، أو اعتماد على وعود شفهية دون عقد مواصفات دقيق، أو إرسال رصيد المصنع قبل رؤية البضاعة الفعلية. القائمة التالية تلخّص الأخطاء السبعة التي نراها أسبوعياً في الميدان وكيف يمنعها نظام العمل المحمي.',
          en: 'Most China import losses never happen at sea—they happen on land before the container doors close: trusting an unverified seller, relying on verbal specs instead of written standards, or wiring final balance sight unseen. Below are the seven preventable mistakes we witness weekly on the ground and the exact controls that eliminate them.',
        },
      },
    ],
    comparisonTable: {
      title: {
        ar: 'جدول الأخطاء الـ 7 المكلفة وخطة الوقاية الميدانية',
        en: 'The 7 Costly Import Mistakes & Field Prevention Playbook',
      },
      headers: {
        ar: ['الخطأ المكلف', 'النتيجة المعتادة', 'الوقاية عبر مكتب قوانغجو'],
        en: ['Costly Mistake', 'Typical Consequence', 'Guangzhou Office Safeguard'],
      },
      rows: [
        {
          ar: ['1. اختيار أرخص عرض سعر دون مواصفات مكتوبة', 'خامات أضعف ومرتجعات تضر بسمعتك في السوق', 'تثبيت ورقة مواصفات فنية دقيقة وعينة ذهبية مختومة'],
          en: ['1. Chasing the Cheapest Quote Without Specs', 'Downgraded materials & high customer return rates', 'Lock written technical spec sheet + sealed golden sample'],
        },
        {
          ar: ['2. الشراء من وسيط دون التحقق من الرخصة', 'فقدان السيطرة على خط الإنتاج وتغيّر الجودة', 'تدقيق السجل الصيني (USCC) والزيارة الميدانية'],
          en: ['2. Buying from an Unverified Middleman', 'Zero production visibility & silent factory switches', 'USCC registry audit + on-site workshop inspection'],
        },
        {
          ar: ['3. التحويل لحسابات شخصية أو وسطاء تحويل غير رسميين', 'تعرض للاحتيال أو تجميد الحوالات دون إثبات', 'حوالات موثقة عبر حساب الشركة الرسمي فقط'],
          en: ['3. Wiring Personal or Unverified Accounts', 'Fraud exposure & zero legal recourse', 'Verified corporate bank channel only'],
        },
        {
          ar: ['4. إهمال الفحص الميداني قبل الرصيد النهائي', 'استلام بضاعة مخالفة أو ناقصة في مستودعك', 'تقرير #QC كامل بالصور والفيديو قبل الدفع النهائي'],
          en: ['4. Skipping Pre-Shipment Field QC', 'Defective or short-shipped goods landing in your warehouse', 'Full photo/video #QC dossier before releasing balance'],
        },
        {
          ar: ['5. إهمال متطلبات التغليف للتصدير البحري', 'كسر وتلف الزجاج والبورسلان والأثاث أثناء الشحن', 'تغليف كراتين مقوّاة وصناديق خشبية وإشراف تحميل'],
          en: ['5. Weak Domestic Packaging for Ocean Freight', 'Broken porcelain, glass & crushed cartons on arrival', 'Export-grade crating & supervised container bracing'],
        },
        {
          ar: ['6. تأجيل شهادات سابر والمطابقة لما بعد الشحن', 'إيقاف الحاوية في الميناء وتراكم رسوم الأرضيات', 'إصدار سابر / ECAS / COC وشهادة المنشأ قبل الإبحار'],
          en: ['6. Leaving SABER/Conformity Until Arrival', 'Port detention & escalating demurrage fees', 'Issue SABER/ECAS/COC & Origin certs pre-sailing'],
        },
        {
          ar: ['7. بدء التصنيع OEM دون حماية العلامة والسرية', 'تسريب التصميم أو استحواذ منافس على علامتك', 'تسجيل العلامة في الصين + NNN + ميثاق سرية NDA'],
          en: ['7. Launching OEM Without IP & NDA Protection', 'Design leaks or trademark squatting in China', 'China trademark filing + NNN + default NDA'],
        },
      ],
    },
    fieldNote: {
      title: {
        ar: 'ملاحظة ميدانية حقيقية من قوانغجو',
        en: 'Real Field Note from Guangzhou',
      },
      body: {
        ar: 'قاعدة نطبقها مع كل عميل جديد قبل تحويل أول دولار: نعرض عليك مكالمة فيديو مباشرة من داخل مكتبنا ومستودعنا في قوانغجو لتتعرّف على الفريق، وتطمئن أن معاملاتك تُدار عبر شركة قائمة ومعتمدة، وبحساب رسمي، وتحت ميثاق سرية لا ينكشف فيه اسمك أو موردوك لأي طرف.',
        en: 'Before any new client commits a single dollar, we offer a live video walkthrough of our Guangzhou office and consolidation warehouse—confirming you are working with an established company, an official corporate bank account, and ironclad NDA confidentiality.',
      },
    },
    closingSections: [
      {
        heading: {
          ar: 'خلاصة الطريق الآمن: استورد كأن لديك مكتباً خاصاً في قوانغجو',
          en: 'The Safe Path: Import as If You Own a Private Office in Guangzhou',
        },
        body: {
          ar: 'سواء كنت تستورد حاوية جملة، تشطيبات فيلا، علامة تجارية خاصة، أو توريد مناقصة، فإن جمع التحقق والفحص والتجميع والشهادات تحت سقف واحد محايد في الصين يحوّل الاستيراد من مخاطرة مرهقة إلى عملية منضبطة قابلة للتكرار.',
          en: 'Whether you are sourcing wholesale stock, a private villa container, a private-label line, or a government tender, unifying verification, QC, consolidation, and compliance under one private Guangzhou roof turns importing into a repeatable, low-risk operation.',
        },
      },
    ],
    midCta: {
      eyebrow: { ar: 'إدارة كاملة لصفقتك من الألف إلى الياء', en: 'End-to-End Protected Deal Management' },
      title: {
        ar: 'تريد تفادي كل هذه الأخطاء في صفقتك القادمة من الصين؟',
        en: 'Want to Eliminate All 7 Risks on Your Next China Shipment?',
      },
      desc: {
        ar: 'فريق حول العالم في قوانغجو يدير صفقتك من البحث والفحص حتى التجميع والشحن والشهادات بسرية تامة — للصفقات والمشاريع الجادة.',
        en: 'Around Global Guangzhou manages sourcing, field QC, consolidation, certificates, and shipping end-to-end under strict NDA.',
      },
      buttonLabel: { ar: 'افتح خدمة الحل المتكامل من الألف إلى الياء', en: 'Open One-Stop Solution Service' },
      serviceSlug: 'one-stop-solution',
      whatsappProjectId: 'wholesale',
    },
    faqs: [
      {
        q: {
          ar: 'كيف أتأكد من أمان التحويل المالي عند العمل مع حول العالم؟',
          en: 'How is financial safety guaranteed when working with Around Global?',
        },
        a: {
          ar: 'جميع التعاملات المالية تتم عبر الحساب البنكي الرسمي للشركة فقط مع مستندات وفواتير واضحة، مع إمكانية التحقق المرئي المباشر من مكتبنا في قوانغجو قبل البدء.',
          en: 'All transfers run strictly through our official corporate company bank account with documented invoices, backed by live video verification from our Guangzhou office.',
        },
      },
      {
        q: {
          ar: 'هل يمكنكم مساعدتي إذا كانت هذه أول تجربة استيراد لي؟',
          en: 'Can you guide me if this is my first serious import from China?',
        },
        a: {
          ar: 'نعم، نرافق أصحاب الصفقات والمشاريع الجادة خطوة بخطوة من تحديد المواصفات والعيّنات وحتى التنسيق مع مخلصك الجمركي في ميناء الوصول.',
          en: 'Yes. We guide serious first-time commercial buyers and villa owners step by step from spec sheets and golden samples to customs broker handover at port.',
        },
      },
      {
        q: {
          ar: 'هل تنشرون أسماء عملائكم أو صور منتجاتهم الخاصة للتسويق؟',
          en: 'Do you ever publish client names or proprietary product photos?',
        },
        a: {
          ar: 'أبداً. جميع ملفات الشحن المعروضة في موقعنا مجهولة الهوية تماماً، ونلتزم بميثاق سرية تلقائي (NDA) يحمي هويتك ومورّديك ومنتجاتك.',
          en: 'Never. All dossiers on our site are strictly client-anonymized, and every client is protected by default NDA confidentiality.',
        },
      },
    ],
    relatedServiceSlug: 'one-stop-solution',
    relatedMarketSlug: 'north-africa',
    relatedDossierId: 'AG-209',
    relatedGuideSlugs: [
      'factory-vs-trading-company-china',
      'pre-shipment-inspection-china-checklist',
    ],
    secondaryLink: {
      path: '/confidentiality',
      label: { ar: 'استعرض ميثاق السرية والأمان المالي (NDA)', en: 'Explore Our NDA & Financial Safety Vault' },
    },
  },
];

// Graceful legacy slug mapping so earlier URLs never 404
const LEGACY_GUIDE_SLUG_MAP: Record<string, string> = {
  'real-factory-vs-middleman-china': 'factory-vs-trading-company-china',
  'saber-certificate-guide-china-imports': 'saber-certificate-china-import-mistakes',
  'register-trademark-in-china-before-oem': 'register-trademark-in-china-first',
};

export function getPillarGuideBySlug(slug: string): PillarGuide | undefined {
  const canonical = LEGACY_GUIDE_SLUG_MAP[slug] || slug;
  return PILLAR_GUIDES.find((g) => g.slug === canonical);
}
