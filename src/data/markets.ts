import { ASSETS } from './assets.ts';

export interface MarketPageData {
  slug: string;
  countryCode: string;
  title: { ar: string; en: string };
  shortName: { ar: string; en: string };
  heroTitle: { ar: string; en: string };
  heroLead: { ar: string; en: string };
  seoTitle: { ar: string; en: string };
  seoDesc: { ar: string; en: string };
  primaryImage: string;
  secondaryImage: string;
  ports: Array<{
    name: { ar: string; en: string };
    type: { ar: string; en: string };
    note: { ar: string; en: string };
  }>;
  certificates: Array<{
    code: string;
    name: { ar: string; en: string };
    desc: { ar: string; en: string };
  }>;
  shippingModes: Array<{
    mode: string;
    title: { ar: string; en: string };
    desc: { ar: string; en: string };
  }>;
  pitfalls: Array<{
    risk: { ar: string; en: string };
    solution: { ar: string; en: string };
  }>;
  whatsappDestId: string;
  relatedServiceSlugs: [string, string, string];
  relatedGuideSlugs: [string, string];
}

export const MARKETS_PAGES: MarketPageData[] = [
  {
    slug: 'saudi-arabia',
    countryCode: 'SA',
    title: { ar: 'الاستيراد والشحن من الصين إلى السعودية', en: 'Importing & Shipping from China to Saudi Arabia' },
    shortName: { ar: 'السعودية', en: 'Saudi Arabia' },
    heroTitle: {
      ar: 'من مصانع الصين إلى موانئ المملكة العربية السعودية — بشهادات سابر جاهزة قبل الإبحار',
      en: 'From Chinese Factories to Saudi Arabian Ports — With SABER Issued Pre-Sailing',
    },
    heroLead: {
      ar: 'نخدم تجّار الجملة، أصحاب الفلل، المقاولين، ومورّدي المشاريع في الرياض وجدة والدمام والمنطقة الشرقية. فريقنا في قوانغجو يجهّز شهادات سابر (PCoC & SCoC) وSASO وG-Mark وSFDA قبل تحميل الحاوية لضمان فسح جمركي سلس بلا أرضيات أو تأخير.',
      en: 'We serve wholesale traders, villa owners, contractors, and institutional suppliers across Riyadh, Jeddah, and Dammam. Our Guangzhou desk issues SABER (PCoC & SCoC), SASO, G-Mark, and SFDA approvals before loading so your container clears Saudi customs without demurrage.',
    },
    seoTitle: {
      ar: 'الاستيراد والشحن من الصين إلى السعودية وإصدار سابر | حول العالم',
      en: 'Import & Shipping from China to Saudi Arabia (SABER / SASO) | Around Global',
    },
    seoDesc: {
      ar: 'مكتب مشترياتك في قوانغجو للشحن إلى ميناء جدة والدمام والميناء الجاف بالرياض مع إصدار شهادات سابر PCoC وSCoC وSASO وG-Mark وSFDA قبل الإبحار.',
      en: 'Guangzhou purchasing office shipping to Jeddah, Dammam & Riyadh Dry Port with pre-sailing SABER (PCoC & SCoC), SASO, G-Mark, SFDA & Certificate of Origin.',
    },
    primaryImage: ASSETS.seaAirRoutes,
    secondaryImage: ASSETS.gulfPortsHub,
    ports: [
      {
        name: { ar: 'ميناء جدة الإسلامي', en: 'Jeddah Islamic Port' },
        type: { ar: 'بحري · البحر الأحمر', en: 'Ocean · Red Sea' },
        note: { ar: 'البوابة الرئيسية للغربية والوسطى والجنوبية لحاويات FCL وLCL.', en: 'Primary gateway for Western, Central & Southern regions (FCL/LCL).' },
      },
      {
        name: { ar: 'ميناء الملك عبدالعزيز بالدمام', en: 'King Abdulaziz Port (Dammam)' },
        type: { ar: 'بحري · الخليج العربي', en: 'Ocean · Arabian Gulf' },
        note: { ar: 'الخيار الأسرع للمنطقة الشرقية والرياض عبر الربط السككي المباشر.', en: 'Fastest corridor for Eastern Province and rail-linked Riyadh cargo.' },
      },
      {
        name: { ar: 'الميناء الجاف بالرياض', en: 'Riyadh Dry Port' },
        type: { ar: 'ميناء جاف · ربط سككي', en: 'Dry Port · Rail Linked' },
        note: { ar: 'استلام وتخليص مباشر داخل الرياض لمشاريع الفلل والمناقصات والتجارة.', en: 'Direct inland clearance in Riyadh for villa projects, tenders & wholesale.' },
      },
    ],
    certificates: [
      {
        code: 'SABER (PCoC & SCoC)',
        name: { ar: 'شهادة المطابقة والإرسالية سابر', en: 'Product & Shipment Conformity' },
        desc: { ar: 'إصدار شهادة المنتج (PCoC) وشهادة الإرسالية (SCoC) المرتبطة بالفاتورة قبل وصول الباخرة.', en: 'Issuing both PCoC and invoice-linked SCoC before vessel arrival.' },
      },
      {
        code: 'SASO / G-Mark',
        name: { ar: 'المواصفات السعودية والشارة الخليجية', en: 'Saudi Standards & Gulf Mark' },
        desc: { ar: 'إلزامية للأجهزة الكهربائية والإنارة والأدوات الصحية ومواد البناء الخاضعة للوائح الفنية.', en: 'Mandatory for electrical appliances, lighting, sanitaryware & regulated building goods.' },
      },
      {
        code: 'SFDA',
        name: { ar: 'هيئة الغذاء والدواء السعودية', en: 'Saudi Food & Drug Authority' },
        desc: { ar: 'تجهيز المتطلبات والاختبارات للمنتجات التجميلية والأجهزة الطبية والملامسة للغذاء.', en: 'Compliance prep for cosmetics, medical devices & food-contact items.' },
      },
      {
        code: 'Certificate of Origin',
        name: { ar: 'شهادة المنشأ والوسم الدائم', en: 'Certificate of Origin & Marking' },
        desc: { ar: 'شهادة منشأ مصدّقة مع التحقق الميداني من طباعة/حفر Made in China على كل منتج وكرتون.', en: 'Attested origin certificate plus field audit of permanent Made in China labels.' },
      },
    ],
    shippingModes: [
      {
        mode: 'FCL 20ft / 40ft HQ',
        title: { ar: 'حاويات كاملة من قوانغجو', en: 'Full Container Load from Guangzhou' },
        desc: { ar: 'مثالية لتجّار الجملة ومواد بناء وتأثيث الفلل والمشاريع الكبرى.', en: 'Ideal for wholesale replenishment, full villa furnishing & project BOQs.' },
      },
      {
        mode: 'LCL',
        title: { ar: 'تجميع وشحن جزئي أسبوعي', en: 'Weekly Consolidated LCL' },
        desc: { ar: 'تجميع عدة مصانع في مستودعنا بقوانغجو وشحنها بحجمها الفعلي بأمان.', en: 'Multi-factory consolidation at our Guangzhou hub for smaller shipments.' },
      },
      {
        mode: 'Air / DDP',
        title: { ar: 'شحن جوي سريع وتسليم DDP', en: 'Express Air & DDP Delivery' },
        desc: { ar: 'للعيّنات والقطع العاجلة أو تسليم من الباب إلى المستودع حسب طبيعة الشحنة.', en: 'For urgent cargo, golden samples, or coordinated door-to-warehouse delivery.' },
      },
    ],
    pitfalls: [
      {
        risk: { ar: 'شحن الحاوية قبل استخراج PCoC وSCoC', en: 'Shipping before PCoC & SCoC are issued' },
        solution: { ar: 'نوقف تحميل أي صنف خاضع للوائح الفنية حتى يصدر سابر وتكتمل الاختبارات في الصين.', en: 'We verify HS Codes and complete lab testing & SABER issuance prior to vessel sailing.' },
      },
      {
        risk: { ar: 'غياب عبارة Made in China غير القابلة للإزالة', en: 'Missing permanent country-of-origin marking' },
        solution: { ar: 'مفتشونا يفحصون كل منتج وكرتون ميدانياً قبل الختم لتفادي رفض الجمارك السعودية.', en: 'Our Guangzhou QC team inspects physical origin markings on products and cartons pre-seal.' },
      },
    ],
    whatsappDestId: 'ksa',
    relatedServiceSlugs: [
      'certificates-customs-payments',
      'build-your-home-from-china',
      'quality-inspection',
    ],
    relatedGuideSlugs: [
      'saber-certificate-china-import-mistakes',
      'import-villa-materials-foshan-china-checklist',
    ],
  },
  {
    slug: 'uae',
    countryCode: 'AE',
    title: { ar: 'الاستيراد والشحن من الصين إلى الإمارات', en: 'Importing & Shipping from China to the UAE' },
    shortName: { ar: 'الإمارات', en: 'UAE' },
    heroTitle: {
      ar: 'خط توريد وتجميع مباشر من قوانغجو إلى جبل علي وخليفة ومطارات دبي والشارقة',
      en: 'Direct Guangzhou Sourcing & Consolidation into Jebel Ali, Khalifa Port & Dubai/Sharjah Air',
    },
    heroLead: {
      ar: 'سواء كنت تستورد لتجارة الجملة في دبي، أو لمشروع فيلا وتشطيب في أبوظبي والشارقة، أو لإعادة التصدير عبر المنطقة الحرة، يدير مكتبنا في قوانغجو تجميع المصانع، فحص الجودة، وشهادات ECAS وEQM وG-Mark لتصل حاويتك جاهزة للفسح السريع.',
      en: 'Whether importing for Dubai wholesale trade, Abu Dhabi villa projects, or Jebel Ali free-zone re-export, our Guangzhou office manages multi-factory consolidation, field QC, and ECAS / EQM / G-Mark conformity for fast port clearance.',
    },
    seoTitle: {
      ar: 'الاستيراد والشحن من الصين إلى الإمارات (جبل علي ودبي) | حول العالم',
      en: 'Import & Shipping from China to UAE (Jebel Ali & Dubai) | Around Global',
    },
    seoDesc: {
      ar: 'تجميع وشحن من قوانغجو إلى ميناء جبل علي وخليفة ومطارات دبي والشارقة مع شهادات ECAS وEQM وG-Mark وفحص الجودة قبل الشحن.',
      en: 'Guangzhou consolidation & shipping to Jebel Ali, Khalifa Port & Dubai/Sharjah Air Cargo with ECAS, EQM, G-Mark & pre-shipment field QC.',
    },
    primaryImage: ASSETS.gulfPortsHub,
    secondaryImage: ASSETS.seaAirRoutes,
    ports: [
      {
        name: { ar: 'ميناء جبل علي (دبي)', en: 'Jebel Ali Port (Dubai)' },
        type: { ar: 'بحري · مركز إقليمي ومنطقة حرة', en: 'Ocean · Regional Hub & Free Zone' },
        note: { ar: 'أسرع حركة حاويات منتظمة من قوانغجو لتجارة الجملة وإعادة التصدير.', en: 'High-frequency Guangzhou sailings for wholesale distribution & re-export.' },
      },
      {
        name: { ar: 'ميناء خليفة (أبوظبي)', en: 'Khalifa Port (Abu Dhabi)' },
        type: { ar: 'بحري · أبوظبي والعين', en: 'Ocean · Abu Dhabi & Al Ain' },
        note: { ar: 'بوابة مثالية لمشاريع المقاولات والفلل والتوريد المؤسسي في أبوظبي.', en: 'Ideal gateway for Abu Dhabi contractors, villas & institutional supply.' },
      },
      {
        name: { ar: 'مطار دبي الدولي ومطار الشارقة للشحن', en: 'Dubai & Sharjah Air Cargo Hubs' },
        type: { ar: 'شحن جوي سريع', en: 'Priority Air Freight' },
        note: { ar: 'وصول سريع للشحنات الموسمية والإلكترونيات وعيّنات OEM.', en: 'Fast air transit for seasonal retail drops, electronics & OEM samples.' },
      },
    ],
    certificates: [
      {
        code: 'ECAS',
        name: { ar: 'نظام تقويم المطابقة الإماراتي', en: 'Emirates Conformity Assessment Scheme' },
        desc: { ar: 'شهادة إلزامية للأجهزة الكهربائية والإنارة ومواد البناء والمنتجات المنظّمة في الإمارات.', en: 'Mandatory approval for electrical, lighting, construction & regulated goods in the UAE.' },
      },
      {
        code: 'EQM',
        name: { ar: 'علامة الجودة الإماراتية', en: 'Emirates Quality Mark' },
        desc: { ar: 'اعتماد فني للمنتجات والخطوط الصناعية المستمرة الموردة للمشاريع والجهات الكبرى.', en: 'Quality mark verification for ongoing industrial and project supply lines.' },
      },
      {
        code: 'G-Mark',
        name: { ar: 'شارة المطابقة الخليجية', en: 'Gulf Conformity Mark' },
        desc: { ar: 'مطابقة خليجية للأجهزة منخفضة الجهد ولعب الأطفال لتسهيل التوزيع وإعادة التصدير.', en: 'GCC conformity for low-voltage electricals & toys easing regional distribution.' },
      },
      {
        code: 'Certificate of Origin',
        name: { ar: 'شهادة المنشأ والمستندات الجمركية', en: 'Certificate of Origin & Customs Pack' },
        desc: { ar: 'تجهيز فواتير وقوائم تعبئة متوافقة مع جمارك دبي (Mirsal 2) والمنطقة الحرة.', en: 'Commercial invoices and packing lists formatted for Dubai Customs & free zones.' },
      },
    ],
    shippingModes: [
      {
        mode: 'FCL 20ft / 40ft HQ',
        title: { ar: 'حاويات مباشرة إلى جبل علي وخليفة', en: 'Direct FCL to Jebel Ali & Khalifa' },
        desc: { ar: 'تجميع حتى 10 مصانع في مستودعنا بقوانغجو وشحنها في حاوية واحدة محكمة.', en: 'Consolidate up to 10 Chinese factories into one inspected container.' },
      },
      {
        mode: 'LCL',
        title: { ar: 'شحن جزئي أسبوعي إلى دبي', en: 'Weekly LCL to Dubai' },
        desc: { ar: 'مثالي للتجّار الذين يجدّدون أصنافاً متنوعة بكميات مرنة.', en: 'Ideal for multi-SKU traders replenishing inventory regularly.' },
      },
      {
        mode: 'Air / Re-Export',
        title: { ar: 'شحن جوي وتنسيق إعادة التصدير', en: 'Air Cargo & Re-Export Support' },
        desc: { ar: 'فصل وتجهيز المستندات للعملاء العاملين في إعادة التصدير من دبي للخليج وأفريقيا.', en: 'Clean documentation tailored for Dubai-based regional re-exporters.' },
      },
    ],
    pitfalls: [
      {
        risk: { ar: 'شراء من وسطاء بأسعار أعلى مما ينافس سوق دبي', en: 'Sourcing through middlemen eroding Dubai margins' },
        solution: { ar: 'نصل مباشرة للمصانع الأصلية في قوانغدونغ وتشجيانغ ونستبعد الوسطاء قبل التعاقد.', en: 'We audit Chinese licenses to contract directly with real production lines.' },
      },
      {
        risk: { ar: 'اختلاف التغليف والباركود عن شروط التجزئة', en: 'Packaging & barcode errors delaying retail intake' },
        solution: { ar: 'نفحص الباركود والطباعة والكرتون التصديري في مستودعنا قبل إغلاق الحاوية.', en: 'Every carton label, barcode, and export box is verified at our Guangzhou warehouse.' },
      },
    ],
    whatsappDestId: 'uae',
    relatedServiceSlugs: [
      'shipping-logistics',
      'sourcing-verification',
      'brand-registration-china',
    ],
    relatedGuideSlugs: [
      'fob-cif-ddp-fcl-lcl-explained-arab-importers',
      'register-trademark-in-china-first',
    ],
  },
  {
    slug: 'yemen',
    countryCode: 'YE',
    title: { ar: 'الاستيراد والشحن من الصين إلى اليمن', en: 'Importing & Shipping from China to Yemen' },
    shortName: { ar: 'اليمن', en: 'Yemen' },
    heroTitle: {
      ar: 'شريكك الموثوق في قوانغجو لتجميع وفحص وشحن حاوياتك إلى عدن والحديدة والمكلا',
      en: 'Your Trusted Guangzhou Partner for Verified Container Shipping to Aden, Hodeidah & Mukalla',
    },
    heroLead: {
      ar: 'نُدرك تماماً حساسية خطوط الملاحة وتدقيق المستندات وقيمة كل حاوية تصل إلى الموانئ اليمنية. يتولى مكتبنا في قوانغجو التحقق من المصانع الحقيقية، الفحص الميداني قطعةً بقطعة قبل أي دفعة نهائية، تجميع البضائع بأمان، واختيار خطوط ملاحية منتظمة مع مستندات دقيقة ومعتمدة.',
      en: 'We deeply understand maritime line reliability, strict documentation, and the capital protected inside every container headed to Yemeni ports. Our Guangzhou team verifies direct factories, runs piece-by-piece QC before final payment, consolidates cargo safely, and books dependable carriers.',
    },
    seoTitle: {
      ar: 'الاستيراد والشحن من الصين إلى اليمن (عدن، الحديدة، المكلا) | حول العالم',
      en: 'Import & Shipping from China to Yemen (Aden, Hodeidah, Mukalla) | Around Global',
    },
    seoDesc: {
      ar: 'تجميع وفحص قبل الشحن وتصدير من قوانغجو إلى ميناء عدن والحديدة والمكلا بخطوط ملاحية موثوقة ومستندات دقيقة وشهادة منشأ.',
      en: 'Direct Guangzhou sourcing, field QC, consolidation & reliable ocean shipping to Aden, Hodeidah, and Mukalla with certified packing lists and origin docs.',
    },
    primaryImage: ASSETS.seaAirRoutes,
    secondaryImage: ASSETS.gulfPortsHub,
    ports: [
      {
        name: { ar: 'ميناء عدن', en: 'Port of Aden' },
        type: { ar: 'بحري · الميناء الرئيسي', en: 'Ocean · Primary Hub' },
        note: { ar: 'رحلات ملاحية منتظمة لحاويات 20ft و40ft HQ لمختلف القطاعات التجارية.', en: 'Regular 20ft & 40ft HQ maritime sailings across commercial sectors.' },
      },
      {
        name: { ar: 'ميناء الحديدة', en: 'Port of Hodeidah' },
        type: { ar: 'بحري · البحر الأحمر', en: 'Ocean · Red Sea' },
        note: { ar: 'تجهيز دقيق لقوائم التعبئة والمستندات ومتابعة خط السير بالتنسيق مع مخلّصك.', en: 'Exact packing-list documentation and direct coordination with your clearing agent.' },
      },
      {
        name: { ar: 'ميناء المكلا', en: 'Port of Mukalla' },
        type: { ar: 'بحري · حضرموت والشرق', en: 'Ocean · Hadhramaut & East' },
        note: { ar: 'خدمة تجّار ومشاريع حضرموت والمناطق الشرقية بتجميع محكم وتغليف مقوّى.', en: 'Serving Hadhramaut traders and projects with reinforced export packaging.' },
      },
    ],
    certificates: [
      {
        code: 'Field QC Report',
        name: { ar: 'تقرير الفحص الميداني قبل الشحن', en: 'Pre-Shipment Field Inspection Report' },
        desc: { ar: 'ضمانك الأول أن البضاعة تطابق العيّنة والكمية 100% قبل إبحار الحاوية من الصين.', en: 'Your primary safeguard proving 100% quantity and sample conformity prior to sailing.' },
      },
      {
        code: 'Packing List & Invoice',
        name: { ar: 'قوائم تعبئة وفواتير معتمدة ودقيقة', en: 'Certified Packing Lists & Invoices' },
        desc: { ar: 'مطابقة تامة للأوزان والأصناف وأرقام الكراتين لتجنب أي إشكالات في التفريغ والفسح.', en: 'Zero discrepancy in gross weight, carton counts, and SKU specs for smooth discharge.' },
      },
      {
        code: 'Certificate of Origin',
        name: { ar: 'شهادة المنشأ الرسمية', en: 'Official Certificate of Origin' },
        desc: { ar: 'إصدار وتصديق شهادة المنشأ الرسمية ومستندات البوليصة البحرية الأصلية.', en: 'Official China Certificate of Origin and original ocean Bill of Lading issuance.' },
      },
    ],
    shippingModes: [
      {
        mode: 'FCL 20ft / 40ft HQ',
        title: { ar: 'حاويات كاملة ومحمّلة هندسياً', en: 'Engineered Full Container Loads' },
        desc: { ar: 'استغلال أمثل لحجم الحاوية وتأمين داخلي لمنع تلف البضائع في الرحلات البحرية.', en: 'Maximized cubic utilization with reinforced internal bracing for ocean transit.' },
      },
      {
        mode: 'Consolidation',
        title: { ar: 'تجميع متعدد المصانع في قوانغجو', en: 'Multi-Factory Guangzhou Consolidation' },
        desc: { ar: 'اشترِ أصنافاً متنوعة من عدة مدن صينية واجمعها في حاوية واحدة موثّقة.', en: 'Combine multi-category orders from several Chinese cities into one verified container.' },
      },
      {
        mode: 'Transit / Hub',
        title: { ar: 'خيارات شحن مباشر أو عبر مراكز إقليمية', en: 'Direct or Regional Hub Routing' },
        desc: { ar: 'اختيار المسار الملاحي الأكثر موثوقية وتناسقاً مع جدولك التجاري.', en: 'Selecting the most dependable carrier schedule aligned with your trading cycle.' },
      },
    ],
    pitfalls: [
      {
        risk: { ar: 'استلام بضاعة غير مطابقة وصعوبة إرجاعها بعد الوصول', en: 'Receiving defective cargo with no practical return path' },
        solution: { ar: 'نفتح الصناديق ونفحص كل دفعة في الصين قبل دفع الرصيد النهائي للمصنع.', en: 'Every batch is opened and verified in China before the factory receives final payment.' },
      },
      {
        risk: { ar: 'تلف الكراتين أو فقدان الأصناف عند التجميع العشوائي', en: 'Carton damage or shortages during unverified consolidation' },
        solution: { ar: 'جرد فعلي بالصور وتدعيم للتغليف وإشراف كامل على إغلاق وختم الحاوية في مستودعنا.', en: 'Photo-audited intake, reinforced export crating, and supervised bolt-sealing at our warehouse.' },
      },
    ],
    whatsappDestId: 'yemen',
    relatedServiceSlugs: [
      'quality-inspection',
      'shipping-logistics',
      'one-stop-solution',
    ],
    relatedGuideSlugs: [
      'fob-cif-ddp-fcl-lcl-explained-arab-importers',
      'pre-shipment-inspection-china-checklist',
    ],
  },
  {
    slug: 'north-africa',
    countryCode: 'MA-DZ',
    title: { ar: 'الاستيراد والشحن من الصين إلى المغرب والجزائر', en: 'Importing & Shipping from China to Morocco & Algeria' },
    shortName: { ar: 'المغرب والجزائر', en: 'Morocco & Algeria' },
    heroTitle: {
      ar: 'توريد وفحص وشهادات COC وCE من قوانغجو إلى الدار البيضاء وطنجة المتوسط والجزائر ووهران',
      en: 'Direct Sourcing, QC & COC/CE Compliance from Guangzhou to Casablanca, Tanger-Med, Algiers & Oran',
    },
    heroLead: {
      ar: 'نوفر لتجّار ومصانع المغرب والجزائر مكتباً ميدانياً موثوقاً في الصين يجمع بين التفاوض المباشر مع المصانع، الفحص الميداني قبل الشحن، استخراج شهادات المطابقة (COC) ومعايير CE الأوروبية، وتجهيز مستندات الاعتمادات البنكية بدقة متناهية.',
      en: 'We give Moroccan and Algerian importers a trusted on-the-ground office in China—combining direct factory negotiation, pre-shipment field QC, COC and European CE certification, and exact LC bank documentation.',
    },
    seoTitle: {
      ar: 'الاستيراد والشحن من الصين إلى المغرب والجزائر (COC وCE) | حول العالم',
      en: 'Import & Shipping from China to Morocco & Algeria (COC / CE) | Around Global',
    },
    seoDesc: {
      ar: 'استيراد وشحن من قوانغجو إلى موانئ الدار البيضاء وطنجة المتوسط والجزائر ووهران مع شهادات COC وCE وفحص قبل الشحن وشهادة المنشأ.',
      en: 'Guangzhou sourcing & container shipping to Casablanca, Tanger-Med, Algiers & Oran with COC, CE, pre-shipment QC & Certificate of Origin.',
    },
    primaryImage: ASSETS.gulfPortsHub,
    secondaryImage: ASSETS.seaAirRoutes,
    ports: [
      {
        name: { ar: 'ميناء الدار البيضاء وطنجة المتوسط (المغرب)', en: 'Casablanca & Tanger-Med Ports (Morocco)' },
        type: { ar: 'بحري · الأطلسي والمتوسط', en: 'Ocean · Atlantic & Med' },
        note: { ar: 'خطوط بحرية منتظمة للحاويات الكاملة والجزئية لقطاعات الجملة والصناعة.', en: 'Regular ocean lanes for wholesale, industrial equipment & retail imports.' },
      },
      {
        name: { ar: 'ميناء الجزائر وميناء وهران (الجزائر)', en: 'Port of Algiers & Port of Oran (Algeria)' },
        type: { ar: 'بحري · البحر المتوسط', en: 'Ocean · Mediterranean' },
        note: { ar: 'تجهيز صارم للمستندات البنكية وشهادات المطابقة والجودة قبل الشحن.', en: 'Strict preparation of bank LC documents and pre-shipment conformity certificates.' },
      },
    ],
    certificates: [
      {
        code: 'COC',
        name: { ar: 'شهادة المطابقة للمنتجات (COC)', en: 'Certificate of Conformity (COC)' },
        desc: { ar: 'التنسيق مع جهات التفتيش المعتمدة لإصدار شهادة المطابقة المطلوبة في موانئ المغرب والجزائر.', en: 'Coordinating with accredited inspection bodies to issue mandatory COC prior to sailing.' },
      },
      {
        code: 'CE',
        name: { ar: 'معايير المطابقة الأوروبية (CE)', en: 'European CE Compliance' },
        desc: { ar: 'التحقق من تقارير الاختبار وشهادات CE الحقيقية للآلات والأجهزة الكهربائية والصناعية.', en: 'Auditing authentic CE test reports for machinery, electronics & industrial goods.' },
      },
      {
        code: 'Pre-Shipment QC',
        name: { ar: 'فحص ميداني وتوثيق قبل الشحن', en: 'Field Pre-Shipment Inspection' },
        desc: { ar: 'تقرير فحص مصوّر كامل يثبت مطابقة البضاعة والوسم قبل تحميل الحاوية.', en: 'Complete photo-documented inspection proving compliance before container loading.' },
      },
      {
        code: 'Certificate of Origin',
        name: { ar: 'شهادة المنشأ ومستندات الاعتماد البنكي', en: 'Certificate of Origin & Bank Docs' },
        desc: { ar: 'مراجعة كل حرف ورقم في الفاتورة وشهادة المنشأ والبوليصة لتوافق شروط البنك.', en: 'Zero-error verification of invoices, origin certificates & B/L matching bank LC clauses.' },
      },
    ],
    shippingModes: [
      {
        mode: 'FCL 20ft / 40ft HQ',
        title: { ar: 'شحن حاويات بحرية مباشرة', en: 'Direct Ocean FCL' },
        desc: { ar: 'حاويات كاملة ومجمّعة من عدة مصانع إلى موانئ المغرب والجزائر.', en: 'Single- or multi-factory full containers to Moroccan and Algerian ports.' },
      },
      {
        mode: 'LCL',
        title: { ar: 'شحن جزئي وتجميع في قوانغجو', en: 'Consolidated LCL from Guangzhou' },
        desc: { ar: 'حل مرن للطلبيات المتوسطة مع فحص وتغليف محكم في مستودعنا.', en: 'Flexible consolidation for mid-size commercial orders with full intake QC.' },
      },
      {
        mode: 'Air Express',
        title: { ar: 'شحن جوي للعيّنات والقطع الدقيقة', en: 'Priority Air for Samples & Spares' },
        desc: { ar: 'إرسال العيّنات المرجعية وقطع الغيار العاجلة بسرعة وموثوقية.', en: 'Rapid air delivery for golden samples and urgent industrial spare parts.' },
      },
    ],
    pitfalls: [
      {
        risk: { ar: 'شهادات CE مزوّرة أو غير مطابقة من مصانع غير معتمدة', en: 'Invalid CE certificates from unverified factories' },
        solution: { ar: 'نتحقق من أصل الشهادات وتقارير المختبرات قبل التعاقد ونستخرج COC أصولياً.', en: 'We audit authentic lab reports pre-contract and issue formal COC certificates.' },
      },
      {
        risk: { ar: 'أخطاء مستندية تؤخر الاعتماد البنكي أو الفسح في الميناء', en: 'Document discrepancies stalling LC bank release or customs' },
        solution: { ar: 'مراجعة ثلاثية بالفرنسية/الإنجليزية/العربية لجميع الفواتير والبوالص قبل إصدارها النهائي.', en: 'Triple-checking every commercial invoice, packing list, and B/L draft before final issue.' },
      },
    ],
    whatsappDestId: 'maghreb',
    relatedServiceSlugs: [
      'certificates-customs-payments',
      'sourcing-verification',
      'quality-inspection',
    ],
    relatedGuideSlugs: [
      'factory-vs-trading-company-china',
      '7-costly-mistakes-importing-from-china',
    ],
  },
];

export function getMarketBySlug(slug: string): MarketPageData | undefined {
  return MARKETS_PAGES.find((m) => m.slug === slug);
}
