export type ExhibitionSectorId =
  | 'all'
  | 'general'
  | 'building-furniture'
  | 'electronics'
  | 'solar-industrial'
  | 'auto-parts'
  | 'hospitality-textile';

export interface ChinaExhibition {
  id: string;
  sector: Exclude<ExhibitionSectorId, 'all'>;
  cityId: 'guangzhou' | 'foshan' | 'shanghai' | 'shenzhen' | 'yiwu' | 'ningbo';
  city: { ar: string; en: string };
  name: { ar: string; en: string };
  season: { ar: string; en: string };
  dates: { ar: string; en: string };
  venue: { ar: string; en: string };
  chineseAddress: string;
  highlights: { ar: string; en: string };
  featured?: boolean;
}

export const EXHIBITION_SECTORS: Array<{ id: ExhibitionSectorId; ar: string; en: string }> = [
  { id: 'all', ar: 'جميع القطاعات', en: 'All Sectors' },
  { id: 'general', ar: 'معرض كانتون والسلع العامة', en: 'Canton Fair & General Trade' },
  { id: 'building-furniture', ar: 'مواد البناء والأثاث والإنارة', en: 'Building, Furniture & Lighting' },
  { id: 'electronics', ar: 'الإلكترونيات والتقنية', en: 'Electronics & Tech' },
  { id: 'solar-industrial', ar: 'الطاقة الشمسية والآلات', en: 'Solar Energy & Machinery' },
  { id: 'auto-parts', ar: 'السيارات وقطع الغيار', en: 'Automotive & Spare Parts' },
  { id: 'hospitality-textile', ar: 'الضيافة والفنادق والنسيج', en: 'Hospitality & Textiles' },
];

export const CHINA_EXHIBITIONS: ChinaExhibition[] = [
  {
    id: 'canton-p1',
    sector: 'general',
    cityId: 'guangzhou',
    city: { ar: 'قوانغجو', en: 'Guangzhou' },
    name: {
      ar: 'معرض كانتون الدولي — المرحلة الأولى (إلكترونيات، آلات، إنارة، سيارات)',
      en: 'Canton Fair — Phase 1 (Electronics, Machinery, Lighting, Vehicles)',
    },
    season: { ar: 'الربيع والخريف سنوياً', en: 'Spring & Autumn Annually' },
    dates: { ar: '15–19 أبريل · 15–19 أكتوبر', en: 'Apr 15–19 · Oct 15–19' },
    venue: { ar: 'مجمع باتشو الدولي للمعارض (Pazhou Complex)', en: 'China Import & Export Fair Complex (Pazhou)' },
    chineseAddress: '中国广东省广州市海珠区阅江中路380号 广交会展馆',
    highlights: {
      ar: 'الأجهزة المنزلية، الإلكترونيات الاستهلاكية، الطاقة الجديدة، المعدات الصناعية، الأدوات ومواد البناء الكهربائية وقطع السيارات.',
      en: 'Home appliances, consumer electronics, solar/new energy, industrial machinery, hardware tools, lighting, and auto spare parts.',
    },
    featured: true,
  },
  {
    id: 'canton-p2',
    sector: 'building-furniture',
    cityId: 'guangzhou',
    city: { ar: 'قوانغجو', en: 'Guangzhou' },
    name: {
      ar: 'معرض كانتون الدولي — المرحلة الثانية (مواد البناء، الأثاث، الديكور والصحّي)',
      en: 'Canton Fair — Phase 2 (Building Materials, Furniture, Sanitaryware)',
    },
    season: { ar: 'الربيع والخريف سنوياً', en: 'Spring & Autumn Annually' },
    dates: { ar: '23–27 أبريل · 23–27 أكتوبر', en: 'Apr 23–27 · Oct 23–27' },
    venue: { ar: 'مجمع باتشو الدولي للمعارض (Pazhou Complex)', en: 'China Import & Export Fair Complex (Pazhou)' },
    chineseAddress: '中国广东省广州市海珠区阅江中路380号 广交会展馆',
    highlights: {
      ar: 'مواد البناء والتشطيب، السيراميك والأطقم الصحية، الأثاث المنزلي والفندقي، أدوات المطبخ، الديكور والهدايا.',
      en: 'Building & decorative materials, sanitaryware, home & hotel furniture, kitchenware, tableware, and home decor.',
    },
    featured: true,
  },
  {
    id: 'canton-p3',
    sector: 'hospitality-textile',
    cityId: 'guangzhou',
    city: { ar: 'قوانغجو', en: 'Guangzhou' },
    name: {
      ar: 'معرض كانتون الدولي — المرحلة الثالثة (الملابس، النسيج، الأحذية والمستلزمات الطبية)',
      en: 'Canton Fair — Phase 3 (Apparel, Textiles, Footwear & Medical)',
    },
    season: { ar: 'الربيع والخريف سنوياً', en: 'Spring & Autumn Annually' },
    dates: { ar: '1–5 مايو · 31 أكتوبر – 4 نوفمبر', en: 'May 1–5 · Oct 31–Nov 4' },
    venue: { ar: 'مجمع باتشو الدولي للمعارض (Pazhou Complex)', en: 'China Import & Export Fair Complex (Pazhou)' },
    chineseAddress: '中国广东省广州市海珠区阅江中路380号 广交会展馆',
    highlights: {
      ar: 'الأقمشة والمنسوجات المنزلية، الملابس الجاهزة، الأحذية والحقائب، الأدوات المكتبية، الألعاب، والمستلزمات الطبية والصحية.',
      en: 'Home textiles, fabrics, garments, footwear, bags, toys, office supplies, and medical/healthcare devices.',
    },
    featured: true,
  },
  {
    id: 'ciff-guangzhou',
    sector: 'building-furniture',
    cityId: 'guangzhou',
    city: { ar: 'قوانغجو', en: 'Guangzhou' },
    name: {
      ar: 'معرض الصين الدولي للأثاث — CIFF قوانغجو',
      en: 'CIFF Guangzhou — China International Furniture Fair',
    },
    season: { ar: 'مارس سنوياً', en: 'March Annually' },
    dates: { ar: '18–21 مارس (منزلي) · 28–31 مارس (مكتبي وتجاري)', en: 'Mar 18–21 (Home) · Mar 28–31 (Office/Commercial)' },
    venue: { ar: 'مجمع باتشو للمعارض ومركز بولي التجاري', en: 'Canton Fair Complex & PWTC Expo' },
    chineseAddress: '广州市海珠区阅江中路380号 广交会展馆及保利世贸博览馆',
    highlights: {
      ar: 'أضخم معرض للأثاث المنزلي والفندقي والمكتبي في آسيا — يجمع أبرز مصانع فوشان وقوانغجو لتجهيز الفلل والفنادق.',
      en: 'Asia’s largest home, outdoor, hotel FF&E, and commercial office furniture exhibition featuring top Foshan & Guangdong factories.',
    },
    featured: true,
  },
  {
    id: 'cbd-guangzhou',
    sector: 'building-furniture',
    cityId: 'guangzhou',
    city: { ar: 'قوانغجو', en: 'Guangzhou' },
    name: {
      ar: 'معرض قوانغجو الدولي لديكور ومواد البناء (CBD Fair)',
      en: 'CBD Fair Guangzhou — China International Building Decoration Fair',
    },
    season: { ar: 'يوليو سنوياً', en: 'July Annually' },
    dates: { ar: '8–11 يوليو', en: 'July 8–11' },
    venue: { ar: 'مجمع باتشو الدولي للمعارض، قوانغجو', en: 'Canton Fair Complex, Guangzhou' },
    chineseAddress: '中国广东省广州市海珠区阅江中路380号 广交会展馆',
    highlights: {
      ar: 'المطابخ المخصّصة، الأبواب الخشبية والألمنيوم، الأنظمة الذكية للمنازل، خزائن الملابس، وتجهيزات التشطيب الفاخر.',
      en: 'Custom kitchens, aluminum windows & WPC/wood doors, smart home systems, wardrobes, and architectural hardware.',
    },
  },
  {
    id: 'cerambath-foshan',
    sector: 'building-furniture',
    cityId: 'foshan',
    city: { ar: 'فوشان', en: 'Foshan' },
    name: {
      ar: 'معرض فوشان الدولي للسيراميك والبورسلان والأطقم الصحية (CeramBath)',
      en: 'Foshan CeramBath — International Ceramic & Bathroom Fair',
    },
    season: { ar: 'أبريل وأكتوبر (بالتزامن مع كانتون)', en: 'April & October (Alongside Canton Fair)' },
    dates: { ar: '18–21 أبريل · 18–21 أكتوبر', en: 'Apr 18–21 · Oct 18–21' },
    venue: { ar: 'مدينة الصين للسيراميك (China Ceramics City) ومركز هواشيا', en: 'China Ceramics City & CCCIH, Foshan' },
    chineseAddress: '中国广东省佛山市禅城区江湾三路2号 中国陶瓷城',
    highlights: {
      ar: 'ألواح البورسلان العملاقة (120×240)، السيراميك، الأحجار الصناعية، الأطقم الصحية، الخلاطات، وكبائن الاستحمام مباشرة من مصانع فوشان.',
      en: 'Large-format sintered slabs (120×240), porcelain tiles, smart toilets, brass mixers, and vanities straight from Foshan mills.',
    },
    featured: true,
  },
  {
    id: 'gile-lighting',
    sector: 'building-furniture',
    cityId: 'guangzhou',
    city: { ar: 'قوانغجو', en: 'Guangzhou' },
    name: {
      ar: 'معرض قوانغجو الدولي للإنارة (GILE)',
      en: 'Guangzhou International Lighting Exhibition (GILE)',
    },
    season: { ar: 'يونيو سنوياً', en: 'June Annually' },
    dates: { ar: '9–12 يونيو', en: 'June 9–12' },
    venue: { ar: 'مجمع باتشو الدولي للمعارض، قوانغجو', en: 'Canton Fair Complex, Guangzhou' },
    chineseAddress: '中国广东省广州市海珠区阅江中路380号 广交会展馆',
    highlights: {
      ar: 'إنارة LED المعمارية، الثريات، الإنارة الذكية، أعمدة إنارة الشوارع والمشاريع الحكومية، ومكوّنات الدرايفر المتوافقة مع SASO وECAS.',
      en: 'Architectural LED systems, smart lighting, street & municipal tender luminaires, and SASO/ECAS-compliant drivers.',
    },
  },
  {
    id: 'snec-shanghai',
    sector: 'solar-industrial',
    cityId: 'shanghai',
    city: { ar: 'شنغهاي', en: 'Shanghai' },
    name: {
      ar: 'معرض SNEC الدولي للطاقة الشمسية وتخزين الطاقة — شنغهاي',
      en: 'SNEC PV Power & Energy Storage Expo — Shanghai',
    },
    season: { ar: 'يونيو سنوياً', en: 'June Annually' },
    dates: { ar: '11–13 يونيو', en: 'June 11–13' },
    venue: { ar: 'المركز الوطني للمعارض والمؤتمرات (NECC Shanghai)', en: 'National Exhibition & Convention Center (NECC)' },
    chineseAddress: '中国上海市青浦区崧泽大道333号 国家会展中心',
    highlights: {
      ar: 'أكبر تجمع عالمي لمصانع الألواح الشمسية (N-Type TOPCon)، بطاريات الليثيوم LiFePO4، المحولات الهجينة، وأنظمة الطاقة التجارية.',
      en: 'World’s largest showcase of N-Type TOPCon solar modules, LiFePO4 rack batteries, hybrid inverters, and commercial BESS kits.',
    },
    featured: true,
  },
  {
    id: 'automechanika-shanghai',
    sector: 'auto-parts',
    cityId: 'shanghai',
    city: { ar: 'شنغهاي', en: 'Shanghai' },
    name: {
      ar: 'معرض أوتوميكانيكا شنغهاي لقطع غيار السيارات (Automechanika)',
      en: 'Automechanika Shanghai — Automotive Parts & Accessories',
    },
    season: { ar: 'نوفمبر / ديسمبر سنوياً', en: 'November / December Annually' },
    dates: { ar: '26–29 نوفمبر', en: 'Nov 26–29' },
    venue: { ar: 'المركز الوطني للمعارض والمؤتمرات، شنغهاي', en: 'National Exhibition & Convention Center (NECC)' },
    chineseAddress: '中国上海市青浦区崧泽大道333号 国家会展中心',
    highlights: {
      ar: 'قطع غيار السيارات اليابانية والكورية والأمريكية، فحمات الفرامل المعتمدة (ECE R90)، البطاريات، قطع السيارات الكهربائية، ومعدات الورش.',
      en: 'Aftermarket OEM spare parts, ECE R90 brake pads, EV components, diagnostics, lubricants, and workshop equipment.',
    },
  },
  {
    id: 'chtf-shenzhen',
    sector: 'electronics',
    cityId: 'shenzhen',
    city: { ar: 'شينزين', en: 'Shenzhen' },
    name: {
      ar: 'معرض الصين للتقنية الفائقة والإلكترونيات — شينزين (CHTF)',
      en: 'China Hi-Tech Fair (CHTF) — Shenzhen',
    },
    season: { ar: 'نوفمبر سنوياً', en: 'November Annually' },
    dates: { ar: '14–16 نوفمبر', en: 'Nov 14–16' },
    venue: { ar: 'مركز شينزين العالمي للمعارض والمؤتمرات (Bao’an)', en: 'Shenzhen World Exhibition & Convention Center' },
    chineseAddress: '中国广东省深圳市宝安区福海街道展城路1号 深圳国际会展中心',
    highlights: {
      ar: 'تجهيزات مراكز البيانات، كبائن السيرفرات، أجهزة الشبكات والألياف البصرية، الأجهزة الذكية، وحلول الأتمتة والذكاء الاصطناعي.',
      en: 'Data center racks & PDUs, optical transceivers, AI hardware, smart IoT electronics, and industrial automation.',
    },
  },
  {
    id: 'hotel-shop-plus',
    sector: 'hospitality-textile',
    cityId: 'shanghai',
    city: { ar: 'شنغهاي', en: 'Shanghai' },
    name: {
      ar: 'معرض الفنادق والتجهيزات التجارية — Hotel & Shop Plus شنغهاي',
      en: 'Hotel & Shop Plus — Hospitality & Commercial Space Expo',
    },
    season: { ar: 'مارس / أبريل سنوياً', en: 'March / April Annually' },
    dates: { ar: '31 مارس – 3 أبريل', en: 'Mar 31 – Apr 3' },
    venue: { ar: 'مركز شنغهاي الدولي الجديد للمعارض (SNIEC)', en: 'Shanghai New International Expo Centre (SNIEC)' },
    chineseAddress: '中国上海市浦东新区龙阳路2345号 上海新国际博览中心',
    highlights: {
      ar: 'تجهيزات الفنادق (FF&E)، المفروشات الفندقية، مستلزمات الغرف، الأنظمة الصوتية والإنارة، وتجهيزات المطاعم والكافيهات.',
      en: 'Complete hotel FF&E fit-outs, hospitality linens, smart room locks, retail fixtures, and commercial kitchen equipment.',
    },
  },
  {
    id: 'yiwu-fair',
    sector: 'general',
    cityId: 'yiwu',
    city: { ar: 'إيوو', en: 'Yiwu' },
    name: {
      ar: 'معرض إيوو الدولي للسلع الاستهلاكية (Yiwu Fair)',
      en: 'China Yiwu International Commodities Fair',
    },
    season: { ar: 'أكتوبر سنوياً', en: 'October Annually' },
    dates: { ar: '21–24 أكتوبر', en: 'Oct 21–24' },
    venue: { ar: 'مركز إيوو الدولي للمعارض، تشجيانغ', en: 'Yiwu International Expo Center, Zhejiang' },
    chineseAddress: '中国浙江省金华市义乌市宗泽东路59号 义乌国际博览中心',
    highlights: {
      ar: 'السلع الاستهلاكية اليومية، الأدوات المنزلية، الهدايا، مستلزمات التغليف، العدد اليدوية، ومنتجات التجارة الإلكترونية بكميات مرنة.',
      en: 'Daily consumer goods, houseware, gifts, packaging, hardware tools, and e-commerce wholesale lines.',
    },
  },
  {
    id: 'bauma-china',
    sector: 'solar-industrial',
    cityId: 'shanghai',
    city: { ar: 'شنغهاي', en: 'Shanghai' },
    name: {
      ar: 'معرض باوما الصين لمعدات البناء والآلات الثقيلة (bauma CHINA)',
      en: 'bauma CHINA — Construction Machinery & Equipment',
    },
    season: { ar: 'نوفمبر (كل عامين)', en: 'November (Biennial)' },
    dates: { ar: '24–27 نوفمبر', en: 'Nov 24–27' },
    venue: { ar: 'مركز شنغهاي الدولي الجديد للمعارض (SNIEC)', en: 'Shanghai New International Expo Centre (SNIEC)' },
    chineseAddress: '中国上海市浦东新区龙阳路2345号 上海新国际博览中心',
    highlights: {
      ar: 'المعدات الثقيلة، الرافعات، خطوط إنتاج الخرسانة والطوب، مولدات الطاقة الصناعية، وآليات مشاريع البنية التحتية والمناقصات.',
      en: 'Heavy construction equipment, cranes, concrete/block production lines, industrial generators, and infrastructure machinery.',
    },
  },
  {
    id: 'ningbo-auto-hardware',
    sector: 'auto-parts',
    cityId: 'ningbo',
    city: { ar: 'نينغبو', en: 'Ningbo' },
    name: {
      ar: 'معرض نينغبو الدولي لقطع السيارات والعدد الصناعية (CAPAFAIR)',
      en: 'CAPAFAIR Ningbo — Auto Parts & Aftermarket Trade Fair',
    },
    season: { ar: 'أغسطس سنوياً', en: 'August Annually' },
    dates: { ar: '13–15 أغسطس', en: 'Aug 13–15' },
    venue: { ar: 'مركز نينغبو الدولي للمؤتمرات والمعارض', en: 'Ningbo International Conference & Exhibition Center' },
    chineseAddress: '中国浙江省宁波市鄞州区会展路181号 宁波国际会展中心',
    highlights: {
      ar: 'مصانع قطع غيار السيارات في دلتا نهر اليانغتسي، القوالب البلاستيكية، الصمامات، والمعدات الكهربائية الصناعية.',
      en: 'Yangtze River Delta OEM auto parts factories, precision fasteners, injection molds, and electrical assemblies.',
    },
  },
];

/* ============================================================================
   2. CHINA INDUSTRIAL HUBS & SOURCING SECTORS DATABASE
   ============================================================================ */
export interface IndustrialHub {
  id: string;
  city: { ar: string; en: string };
  chineseName: string;
  province: { ar: string; en: string };
  distanceFromGz: { ar: string; en: string };
  nearestPort: { ar: string; en: string };
  specialty: { ar: string; en: string };
  markets: { ar: string[]; en: string[] };
  productFamilies: { ar: string[]; en: string[] };
  complianceFocus: string[];
  bestFor: { ar: string; en: string };
}

export const INDUSTRIAL_HUBS: IndustrialHub[] = [
  {
    id: 'guangzhou',
    city: { ar: 'قوانغجو (مقر مكتبنا)', en: 'Guangzhou (Our HQ)' },
    chineseName: '广州 · 广东省',
    province: { ar: 'مقاطعة قوانغدونغ', en: 'Guangdong Province' },
    distanceFromGz: { ar: 'مقر مكتبنا والمستودع المركزي', en: 'Our Office & Consolidation Hub' },
    nearestPort: { ar: 'ميناء نانشا (Nansha) · هوانغبو', en: 'Nansha Port · Huangpu' },
    specialty: {
      ar: 'العاصمة التجارية للصين: معرض كانتون، تجهيزات الفنادق، الملابس، الجلود، قطع السيارات، ومستودع التجميع المركزي.',
      en: 'China’s southern trade capital: Canton Fair, hotel FF&E, apparel, leather goods, auto parts, and our consolidation hub.',
    },
    markets: {
      ar: ['مجمع معرض كانتون (Pazhou)', 'سوق شاشي لتجهيزات الفنادق والمطاعم (Shaxi)', 'أسواق الملابس بايما وشيسانهانغ', 'أسواق قطع غيار السيارات تشيوانفو'],
      en: ['Canton Fair Complex (Pazhou)', 'Shaxi International Hospitality Market', 'Baima & Shisanhang Apparel Markets', 'Zhiyou & Yongfu Auto Parts Hubs'],
    },
    productFamilies: {
      ar: ['تجهيزات الفنادق والمطاعم FF&E', 'الملابس والأقمشة والجلود', 'قطع غيار السيارات والإكسسوارات', 'مستحضرات التجميل والتغليف OEM'],
      en: ['Hotel & Restaurant FF&E', 'Apparel, Fabrics & Leather', 'Auto Parts & Accessories', 'Cosmetics & OEM Packaging'],
    },
    complianceFocus: ['SABER', 'SFDA', 'ECAS', 'COC'],
    bestFor: {
      ar: 'تجميع الشحنات متعددة المصانع، معرض كانتون، تجهيزات الضيافة والتجارة العامة.',
      en: 'Multi-factory consolidation, Canton Fair sourcing, hospitality supply & wholesale.',
    },
  },
  {
    id: 'foshan',
    city: { ar: 'فوشان (عاصمة مواد البناء والأثاث)', en: 'Foshan (Furniture & Building Capital)' },
    chineseName: '佛山 · 乐从 / 南庄',
    province: { ar: 'مقاطعة قوانغدونغ', en: 'Guangdong Province' },
    distanceFromGz: { ar: '35–50 دقيقة بالسيارة من مكتبنا', en: '35–50 mins drive from our HQ' },
    nearestPort: { ar: 'ميناء نانشا قوانغجو · شينزين', en: 'Guangzhou Nansha · Shenzhen' },
    specialty: {
      ar: 'أكبر تجمع في العالم لمصانع البورسلان والسيراميك والأثاث الفاخر والأطقم الصحية والأبواب ونوافذ الألمنيوم.',
      en: 'World’s #1 manufacturing cluster for porcelain slabs, luxury furniture, sanitaryware, doors, and thermal-break aluminum windows.',
    },
    markets: {
      ar: ['مركز اللوفر للأثاث (Louvre) وسوق ليكونغ (Lecong)', 'مدينة الصين للسيراميك (China Ceramics City)', 'مركز كازا لمواد البناء (Casa)', 'مناطق مصانع دالي للألمنيوم (Dali)'],
      en: ['Louvre Furniture Mall & Lecong Market', 'China Ceramics City & Huaxia Expo', 'Casa Sanitaryware & Building Mall', 'Dali Aluminum Profiles & Windows Cluster'],
    },
    productFamilies: {
      ar: ['البورسلان والألواح العملاقة 120×240', 'الأثاث المنزلي والفندقي الفاخر', 'الأبواب الخشبية WPC ونوافذ الألمنيوم', 'المطابخ المخصّصة والأطقم الصحية'],
      en: ['Large-Format Porcelain Slabs', 'Luxury Villa & Hotel Furniture', 'Wood/WPC Doors & Aluminum Windows', 'Custom Kitchens & Sanitaryware'],
    },
    complianceFocus: ['SABER PCoC/SCoC', 'SASO Water Efficiency', 'G-Mark', 'ECAS'],
    bestFor: {
      ar: 'تجهيز وتشطيب الفلل في حاوية واحدة، المقاولين، ومشاريع الفنادق والمجمعات.',
      en: 'Single-container villa furnishing, contractors, and residential/hotel developments.',
    },
  },
  {
    id: 'shenzhen',
    city: { ar: 'شينزين (الإلكترونيات ومراكز البيانات والطاقة)', en: 'Shenzhen (Electronics, Tech & Energy)' },
    chineseName: '深圳 · 宝安 / 龙华',
    province: { ar: 'مقاطعة قوانغدونغ', en: 'Guangdong Province' },
    distanceFromGz: { ar: 'ساعة واحدة بالقطار السريع من قوانغجو', en: '1 hour via high-speed rail from HQ' },
    nearestPort: { ar: 'ميناء يانتيان (Yantian) · شيكو', en: 'Yantian Port · Shekou' },
    specialty: {
      ar: 'مركز التصنيع العالمي للإلكترونيات، أجهزة مراكز البيانات، بطاريات الليثيوم LiFePO4، المحولات الشمسية، والإكسسوارات الذكية OEM.',
      en: 'Global hardware capital for consumer electronics, data center racks/PDUs, LiFePO4 batteries, solar inverters, and OEM tech.',
    },
    markets: {
      ar: ['هوا تشيانغ بي (Huaqiangbei) للإلكترونيات', 'مجمّعات مصانع باو آن (Bao’an) ولونغهوا', 'مناطق تصنيع البطاريات والطاقة الجديدة'],
      en: ['Huaqiangbei Electronics Ecosystem', 'Bao’an & Longhua OEM Tech Parks', 'New Energy & Battery Industrial Zones'],
    },
    productFamilies: {
      ar: ['كبائن السيرفرات، وحدات PDU، كابلات 800G', 'بطاريات LiFePO4 ومحولات الطاقة الشمسية', 'الأجهزة الذكية وإكسسوارات الجوال OEM', 'شاشات LED التجارية والأنظمة الأمنية'],
      en: ['Data Center Racks, PDUs & Transceivers', 'LiFePO4 Batteries & Hybrid Inverters', 'Smart Electronics & OEM Accessories', 'Commercial LED Displays & Security'],
    },
    complianceFocus: ['G-Mark', 'SABER CITC/CST', 'CE', 'RoHS', 'UN38.3'],
    bestFor: {
      ar: 'مورّدي التقنية ومراكز البيانات، مشاريع الطاقة الشمسية، وعلامات الإلكترونيات OEM.',
      en: 'Data center hardware buyers, solar integrators, and private-label electronics brands.',
    },
  },
  {
    id: 'zhongshan',
    city: { ar: 'غوجين — تشونغشان (عاصمة الإنارة)', en: 'Guzhen, Zhongshan (Lighting Capital)' },
    chineseName: '中山古镇 · 灯饰之都',
    province: { ar: 'مقاطعة قوانغدونغ', en: 'Guangdong Province' },
    distanceFromGz: { ar: 'ساعة و15 دقيقة بالسيارة من مكتبنا', en: '75 mins drive from our HQ' },
    nearestPort: { ar: 'ميناء نانشا · تشونغشان · شينزين', en: 'Nansha · Zhongshan · Shenzhen' },
    specialty: {
      ar: 'تنتج أكثر من 70% من ثريات وإنارة LED المعمارية والمنزلية في الصين بآلاف المصانع المتخصصة.',
      en: 'Produces over 70% of China’s architectural LEDs, chandeliers, magnetic tracks, and landscape luminaires.',
    },
    markets: {
      ar: ['ستار أليانس للإنارة (Star Alliance)', 'مركز هوايي للثريات والإنارة الفاخرة (Huayi)', 'سوق ليهي للإنارة التجارية والمشاريع'],
      en: ['Star Alliance Global Lighting Center', 'Huayi Plaza Luxury Chandeliers', 'Lihe Commercial & Project Lighting Hub'],
    },
    productFamilies: {
      ar: ['الثريات الكريستال والمودرن للفلل والفنادق', 'أنظمة الماجنتيك تراك والسبوت لايت', 'إنارة الواجهات والحدائق المقاومة للماء IP65', 'أعمدة وكشافات الشوارع للمناقصات'],
      en: ['Villa & Hotel Chandeliers', 'Magnetic Track & Architectural Spotlights', 'IP65 Outdoor & Facade Lighting', 'Municipal Street & Flood Lights'],
    },
    complianceFocus: ['SASO IECEE / EER', 'G-Mark', 'ECAS', 'CB Report'],
    bestFor: {
      ar: 'أصحاب الفلل، مقاولي الإنارة، ومعارض الإضاءة الجملة في الخليج.',
      en: 'Villa owners, lighting showrooms, and commercial/municipal lighting tenders.',
    },
  },
  {
    id: 'shuitou',
    city: { ar: 'شويتو — شيامن (عاصمة الرخام والجرانيت)', en: 'Shuitou, Xiamen (Natural Stone Hub)' },
    chineseName: '福建南安水头 · 石材之都',
    province: { ar: 'مقاطعة فوجيان', en: 'Fujian Province' },
    distanceFromGz: { ar: 'رحلة جوية قصيرة / قطار سريع من قوانغجو', en: 'Direct flight / high-speed rail' },
    nearestPort: { ar: 'ميناء شيامن (Xiamen Port)', en: 'Xiamen Port' },
    specialty: {
      ar: 'أضخم مركز عالمي لقص وتجهيز ألواح الرخام الطبيعي والجرانيت والواترجيت حسب مخططات الفلل والقصور.',
      en: 'Global powerhouse for cut-to-size natural marble, granite slabs, staircases, and waterjet medallions.',
    },
    markets: {
      ar: ['أسواق ألواح الرخام الطبيعي المستورد والمحلي', 'مصانع قص الواترجيت والدرج حسب AutoCAD'],
      en: ['International Raw Block & Slab Galleries', 'CNC Waterjet & Staircase Cut-to-Plan Mills'],
    },
    productFamilies: {
      ar: ['ألواح الرخام الإيطالي والتركي والصيني المقصوصة', 'ميداليات الواترجيت للصالات والمجالس', 'تكسية الواجهات بالحجر الطبيعي والجرانيت'],
      en: ['Cut-to-Size Marble Slabs', 'Waterjet Floor Medallions', 'Natural Granite & Facade Cladding'],
    },
    complianceFocus: ['Fumigation ISPM-15', 'Heavy-Duty A-Frame Crating', 'Certificate of Origin'],
    bestFor: {
      ar: 'القصور والفلل الفاخرة ومشاريع الفنادق والمقاولات المعمارية.',
      en: 'Luxury villas, palaces, hotels, and architectural stone contractors.',
    },
  },
  {
    id: 'yiwu',
    city: { ar: 'إيوو (أكبر سوق جملة للسلع الاستهلاكية)', en: 'Yiwu (Consumer Goods & Small Commodities)' },
    chineseName: '义乌 · 国际商贸城',
    province: { ar: 'مقاطعة تشجيانغ', en: 'Zhejiang Province' },
    distanceFromGz: { ar: 'ساعتان طيران مباشر من قوانغجو', en: '2-hour direct flight from Guangzhou' },
    nearestPort: { ar: 'ميناء نينغبو (Ningbo-Zhoushan)', en: 'Ningbo-Zhoushan Port' },
    specialty: {
      ar: 'مدينة التجارة الدولية (فوتيان) التي تضم أكثر من 75,000 محل جملة للسلع الاستهلاكية والمنزلية والهدايا بكميات متنوعة.',
      en: 'Futian International Trade City housing 75,000+ wholesale booths for consumer goods, accessories, gifts, and houseware.',
    },
    markets: {
      ar: ['مدينة إيوو للتجارة الدولية — المناطق 1 إلى 5', 'سوق هوانغ يوان للملابس', 'أسواق التغليف ومستلزمات المتاجر'],
      en: ['Yiwu International Trade City (Districts 1–5)', 'Huangyuan Garment Market', 'Packaging & Retail Supplies Hub'],
    },
    productFamilies: {
      ar: ['الأدوات المنزلية والمطبخ', 'الهدايا والموسميات والقرطاسية', 'العدد اليدوية والإكسسوارات', 'مستلزمات التغليف والبيع بالتجزئة'],
      en: ['Houseware & Kitchen Gadgets', 'Seasonal Gifts & Stationery', 'Hardware & Fashion Accessories', 'Retail Packaging & Displays'],
    },
    complianceFocus: ['SABER', 'COC', 'Carton Weight & Barcode QC'],
    bestFor: {
      ar: 'تجميع عشرات الأصناف الاستهلاكية في حاوية واحدة لمتاجر الجملة والبيع بالتجزئة.',
      en: 'Consolidating dozens of consumer SKUs into one container for retail chains.',
    },
  },
  {
    id: 'ningbo',
    city: { ar: 'نينغبو وونتشو (قطع السيارات والكهرباء والقوالب)', en: 'Ningbo & Wenzhou (Auto, Electrical & Molds)' },
    chineseName: '宁波 / 温州 · 浙江省',
    province: { ar: 'مقاطعة تشجيانغ', en: 'Zhejiang Province' },
    distanceFromGz: { ar: 'تغطية ميدانية وفحص مباشر لفريقنا', en: 'Direct QC & inspection coverage' },
    nearestPort: { ar: 'ميناء نينغبو — تشوشان', en: 'Ningbo-Zhoushan Port' },
    specialty: {
      ar: 'مركز مصانع قطع غيار السيارات، القواطع والمفاتيح الكهربائية، الصمامات الصناعية، والقوالب البلاستيكية عالية الدقة.',
      en: 'Precision hub for OEM automotive spare parts, electrical switchgear, industrial valves, and injection molding.',
    },
    markets: {
      ar: ['مناطق يويو وتسيشي لتصنيع قطع السيارات والأجهزة', 'منطقة ليو شي (Liushi) للقواطع واللوحات الكهربائية'],
      en: ['Yuyao & Cixi Auto Parts & Appliances Zones', 'Liushi Low-Voltage Electrical Capital'],
    },
    productFamilies: {
      ar: ['فحمات الفرامل وقطع غيار السيارات (ECE R90)', 'القواطع واللوحات والمفاتيح الكهربائية', 'الأجهزة المنزلية الصغيرة OEM', 'الصمامات والأنابيب الصناعية'],
      en: ['Brake Pads & Auto Parts (ECE R90)', 'Electrical Switchgear & Breakers', 'Small Home Appliances (OEM)', 'Industrial Valves & Fittings'],
    },
    complianceFocus: ['ECE R90', 'SASO/SABER', 'G-Mark', 'CE'],
    bestFor: {
      ar: 'مورّدي قطع غيار السيارات، شركات المقاولات الكهروميكانيكية، ومصانع OEM.',
      en: 'Auto parts importers, MEP electrical contractors, and OEM appliance brands.',
    },
  },
  {
    id: 'shanghai',
    city: { ar: 'شنغهاي وسوتشو (الطاقة الشمسية والآلات الثقيلة)', en: 'Shanghai & Suzhou (Solar & Heavy Machinery)' },
    chineseName: '上海 / 苏州 · 长三角',
    province: { ar: 'دلتا نهر اليانغتسي', en: 'Yangtze River Delta' },
    distanceFromGz: { ar: 'تغطية فحص وتعاقد ميدانية مباشرة', en: 'Direct audit & contract coverage' },
    nearestPort: { ar: 'ميناء شنغهاي (Yangshan)', en: 'Shanghai Port (Yangshan)' },
    specialty: {
      ar: 'عاصمة خطوط الإنتاج الصناعية، الألواح الشمسية N-Type TOPCon، الآلات الثقيلة، والمعدات الطبية والمخبرية للمناقصات.',
      en: 'Premier hub for N-Type TOPCon solar panels, industrial production lines, heavy machinery, and hospital/lab equipment.',
    },
    markets: {
      ar: ['مجمّعات الطاقة الشمسية في جيانغسو وسوتشو', 'معارض NECC وSNIEC الصناعية الكبرى'],
      en: ['Jiangsu & Suzhou Tier-1 Solar Parks', 'NECC & SNIEC Major Industrial Expos'],
    },
    productFamilies: {
      ar: ['الألواح الشمسية TOPCon وهياكل التثبيت BOS', 'خطوط الإنتاج والتعبئة والتغليف', 'المعدات الطبية والمخبرية للمستشفيات', 'المولدات الكهربائية والآلات الثقيلة'],
      en: ['N-Type TOPCon Solar & Racking BOS', 'Packaging & Industrial Production Lines', 'Hospital & Laboratory Equipment', 'Industrial Generators & Heavy Machinery'],
    },
    complianceFocus: ['IEC 61215/61730', 'CE Machinery', 'SFDA Medical', 'COC'],
    bestFor: {
      ar: 'مشاريع الطاقة المتجددة، المصانع العربية، والمناقصات الحكومية والطبية.',
      en: 'Solar EPC contractors, industrial plant setups, and government/medical tenders.',
    },
  },
];

export interface SourcingSectorFamily {
  id: string;
  title: { ar: string; en: string };
  hubs: { ar: string; en: string };
  items: { ar: string[]; en: string[] };
  standards: string[];
  serviceSlug: string;
}

export const SOURCING_SECTOR_FAMILIES: SourcingSectorFamily[] = [
  {
    id: 'building-villa',
    title: { ar: 'مواد البناء وتشطيب وتأثيث الفلل', en: 'Building Materials & Villa FF&E' },
    hubs: { ar: 'فوشان · غوجين · شويتو', en: 'Foshan · Guzhen · Shuitou' },
    items: {
      ar: ['ألواح بورسلان 120×240 ورخام طبيعي', 'أبواب WPC وخشب ونوافذ ألمنيوم عازلة', 'مطابخ مخصّصة وأطقم صحية فاخرة', 'إنارة معمارية وأثاث وستائر كاملة'],
      en: ['Large-format porcelain & cut-to-plan marble', 'WPC/wood doors & thermal-break aluminum windows', 'Custom kitchens & luxury sanitaryware', 'Architectural lighting, furniture & curtains'],
    },
    standards: ['SABER', 'SASO', 'G-Mark', 'ECAS'],
    serviceSlug: 'build-your-home-from-china',
  },
  {
    id: 'solar-energy',
    title: { ar: 'الطاقة الشمسية وتخزين الطاقة والمولدات', en: 'Solar, Energy Storage & Generators' },
    hubs: { ar: 'سوتشو · شينزين · شنغهاي', en: 'Suzhou · Shenzhen · Shanghai' },
    items: {
      ar: ['ألواح شمسية N-Type TOPCon عالية الكفاءة', 'بطاريات ليثيوم LiFePO4 للرفوف والمنازل', 'محوّلات هجينة (Hybrid Inverters) ومنظمات شحن', 'هياكل التثبيت BOS ومولدات صناعية'],
      en: ['N-Type TOPCon high-efficiency solar modules', 'LiFePO4 rack & residential storage batteries', 'Hybrid inverters & MPPT charge controllers', 'Mounting BOS kits & industrial generators'],
    },
    standards: ['IEC', 'UN38.3', 'SASO', 'CE'],
    serviceSlug: 'one-stop-solution',
  },
  {
    id: 'datacenter-tech',
    title: { ar: 'تجهيزات مراكز البيانات والإلكترونيات', en: 'Data Center Hardware & Electronics' },
    hubs: { ar: 'شينزين · دونغقوان', en: 'Shenzhen · Dongguan' },
    items: {
      ar: ['كبائن السيرفرات ووحدات توزيع الطاقة Rack PDU', 'وحدات تغذية سيرفرات الذكاء الاصطناعي', 'كابلات DAC 800G ومحولات الألياف الضوئية', 'شاشات LED وأنظمة الأمان والشبكات'],
      en: ['Server rack cabinets & intelligent Rack PDUs', 'AI server power shelves & UPS systems', '800G DAC cables & optical transceivers', 'Commercial LED walls & security hardware'],
    },
    standards: ['CE', 'RoHS', 'FCC', 'CITC/SABER'],
    serviceSlug: 'sourcing-verification',
  },
  {
    id: 'hospitality-ffe',
    title: { ar: 'تجهيزات الفنادق والمطاعم والمشاريع التجارية', en: 'Hospitality FF&E & Commercial Fit-Outs' },
    hubs: { ar: 'قوانغجو (شاشي) · فوشان · شنغهاي', en: 'Guangzhou (Shaxi) · Foshan · Shanghai' },
    items: {
      ar: ['أثاث غرف الفنادق واللوبي حسب المخطط', 'معدات المطابخ المركزية والمطاعم والكافيهات', 'المفروشات الفندقية والأقفال الذكية', 'الإنارة الديكورية ومستلزمات الضيافة'],
      en: ['Custom hotel room & lobby FF&E packages', 'Commercial kitchen & café equipment', 'Hospitality linens, carpets & smart locks', 'Decorative lighting & guest room supplies'],
    },
    standards: ['SABER', 'ECAS', 'NFPA/Fire Rated'],
    serviceSlug: 'government-tenders',
  },
  {
    id: 'auto-parts',
    title: { ar: 'قطع غيار السيارات والإكسسوارات', en: 'Automotive Spare Parts & Accessories' },
    hubs: { ar: 'نينغبو · قوانغجو · تشجيانغ', en: 'Ningbo · Guangzhou · Zhejiang' },
    items: {
      ar: ['فحمات الفرامل المعتمدة بمعيار ECE R90', 'قطع التعليق والفلاتر والإنارة الأمامية', 'إكسسوارات السيارات وشاشات الملاحة OEM', 'معدات الورش ومراكز الصيانة والرافعات'],
      en: ['ECE R90 certified brake pads & rotors', 'Suspension, filters & LED headlights', 'Car accessories & OEM infotainment', 'Garage lifts & diagnostic tools'],
    },
    standards: ['ECE R90', 'GSO/SASO', 'SABER'],
    serviceSlug: 'quality-inspection',
  },
  {
    id: 'oem-consumer',
    title: { ar: 'السلع الاستهلاكية والتصنيع بعلامة خاصة OEM', en: 'Consumer Goods & Private-Label OEM' },
    hubs: { ar: 'قوانغجو · إيوو · نينغبو', en: 'Guangzhou · Yiwu · Ningbo' },
    items: {
      ar: ['الأجهزة المنزلية الصغيرة بعلامتك التجارية', 'الملابس والأقمشة والأحذية بتصميم خاص', 'الأدوات المنزلية ومستلزمات المطبخ والتغليف', 'المنتجات الاستهلاكية للتجارة الإلكترونية والجملة'],
      en: ['Private-label small home appliances', 'Custom apparel, fabrics & footwear lines', 'Houseware, retail packaging & kitchenware', 'High-velocity e-commerce & retail SKUs'],
    },
    standards: ['China TM First-to-File', 'NNN/NDA', 'G-Mark', 'SABER'],
    serviceSlug: 'brand-registration-china',
  },
];

/* ============================================================================
   3. CANTON FAIR VERIFIED SUPPLIER CATEGORIES & DIRECTORY (NDA-SAFE CURATED INDEX)
   ============================================================================ */
export interface CantonSupplierEntry {
  id: string;
  code: string;
  phase: 1 | 2 | 3;
  hall: string;
  cityId: 'guangzhou' | 'foshan' | 'shenzhen' | 'zhongshan' | 'ningbo' | 'shanghai' | 'yiwu';
  city: { ar: string; en: string };
  supplierType: 'direct-factory' | 'oem-manufacturer';
  category: { ar: string; en: string };
  specialty: { ar: string; en: string };
  products: { ar: string; en: string };
  certs: string[];
  auditedByTeam: boolean;
}

export const CANTON_DIRECTORY_ENTRIES: CantonSupplierEntry[] = [
  {
    id: 'cf-01',
    code: 'CF-P2-FS01',
    phase: 2,
    hall: 'Hall 9.2 · Area B',
    cityId: 'foshan',
    city: { ar: 'فوشان', en: 'Foshan' },
    supplierType: 'direct-factory',
    category: { ar: 'البورسلان والألواح العملاقة', en: 'Porcelain & Sintered Slabs' },
    specialty: { ar: 'مصنع ألواح بورسلان مقاسات 120×240 و80×160 للفلل والمشاريع', en: 'Large-format 120×240 & 80×160 porcelain slab mill for villas' },
    products: { ar: 'بورسلان مطفي ولامع، ألواح رخامية صناعية، بلاط خارجي 20mm', en: 'Matte/polished slabs, marble-look porcelain, 20mm outdoor pavers' },
    certs: ['ISO 9001', 'SASO/SABER', 'CE'],
    auditedByTeam: true,
  },
  {
    id: 'cf-02',
    code: 'CF-P2-FS02',
    phase: 2,
    hall: 'Hall 11.1 · Area B',
    cityId: 'foshan',
    city: { ar: 'فوشان', en: 'Foshan' },
    supplierType: 'oem-manufacturer',
    category: { ar: 'الأطقم الصحية والغسيل الذكي', en: 'Sanitaryware & Smart Toilets' },
    specialty: { ar: 'مصنع أطقم صحية وخلاطات نحاسية ومغاسل رخامية مخصّصة', en: 'Ceramic sanitaryware, brass mixers & custom marble vanities' },
    products: { ar: 'مراحيض معلقة وذكية، خلاطات PVD، مغاسل فندقية ومنازل', en: 'Wall-hung smart toilets, PVD mixers, hotel & villa vanities' },
    certs: ['SASO Water', 'SABER', 'ECAS', 'CUPC'],
    auditedByTeam: true,
  },
  {
    id: 'cf-03',
    code: 'CF-P2-FS03',
    phase: 2,
    hall: 'Hall 10.2 · Area B',
    cityId: 'foshan',
    city: { ar: 'فوشان', en: 'Foshan' },
    supplierType: 'direct-factory',
    category: { ar: 'أبواب WPC ونوافذ الألمنيوم', en: 'WPC Doors & Aluminum Windows' },
    specialty: { ar: 'مصنع نوافذ ألمنيوم عازلة للحرارة وأبواب خشبية وWPC حسب المقاس', en: 'Thermal-break double-glazed aluminum windows & custom WPC/wood doors' },
    products: { ar: 'نوافذ دبل جلاس، أبواب مداخل فاخرة، واجهات كرتن وول', en: 'Double-glazed windows, main entrance doors, curtain wall profiles' },
    certs: ['ISO 9001', 'SABER', 'CE'],
    auditedByTeam: true,
  },
  {
    id: 'cf-04',
    code: 'CF-P2-FS04',
    phase: 2,
    hall: 'Hall 12.2 · Area B',
    cityId: 'foshan',
    city: { ar: 'فوشان', en: 'Foshan' },
    supplierType: 'oem-manufacturer',
    category: { ar: 'الأثاث الفندقي والمنزلي الفاخر', en: 'Luxury Villa & Hotel Furniture' },
    specialty: { ar: 'مصنع أثاث مجالس وغرف نوم وتجهيزات فنادق FF&E حسب المخطط', en: 'Bespoke majlis, bedroom suites & turnkey hotel FF&E production' },
    products: { ar: 'كنب ومجالس فاخرة، طاولات طعام رخام، غرف فندقية كاملة', en: 'Majlis seating, marble dining sets, complete hotel guest rooms' },
    certs: ['ISO 9001', 'FR Foam BS5852', 'FSC'],
    auditedByTeam: true,
  },
  {
    id: 'cf-05',
    code: 'CF-P1-ZS01',
    phase: 1,
    hall: 'Hall 15.4 · Area C',
    cityId: 'zhongshan',
    city: { ar: 'غوجين — تشونغشان', en: 'Guzhen, Zhongshan' },
    supplierType: 'direct-factory',
    category: { ar: 'الإنارة المعمارية والثريات', en: 'Architectural LED & Chandeliers' },
    specialty: { ar: 'مصنع إنارة ماجنتيك تراك وسبوت لايت وثريات للمشاريع والفلل', en: 'Magnetic track LEDs, anti-glare spotlights & project chandeliers' },
    products: { ar: 'سبوت لايت CRI>90، ثريات فاخرة، إنارة حدائق IP65', en: 'CRI>90 downlights, luxury chandeliers, IP65 landscape lights' },
    certs: ['SASO EER', 'G-Mark', 'ECAS', 'CB'],
    auditedByTeam: true,
  },
  {
    id: 'cf-06',
    code: 'CF-P1-SZ01',
    phase: 1,
    hall: 'Hall 14.3 · Area C',
    cityId: 'shenzhen',
    city: { ar: 'شينزين', en: 'Shenzhen' },
    supplierType: 'oem-manufacturer',
    category: { ar: 'الطاقة الشمسية وبطاريات LiFePO4', en: 'Solar Inverters & LiFePO4 Storage' },
    specialty: { ar: 'مصنع بطاريات تخزين طاقة LiFePO4 ومحولات هجينة للمنازل والمزارع', en: 'Rack-mounted LiFePO4 battery banks & hybrid solar inverters' },
    products: { ar: 'بطاريات 5kWh–15kWh، محولات هجينة، أنظمة طاقة مستقلة', en: '5–15kWh LiFePO4 packs, hybrid inverters, off-grid BESS' },
    certs: ['IEC 62619', 'UN38.3', 'CE', 'SABER'],
    auditedByTeam: true,
  },
  {
    id: 'cf-07',
    code: 'CF-P1-SH01',
    phase: 1,
    hall: 'Hall 15.3 · Area C',
    cityId: 'shanghai',
    city: { ar: 'شنغهاي / سوتشو', en: 'Shanghai / Suzhou' },
    supplierType: 'direct-factory',
    category: { ar: 'الألواح الشمسية N-Type TOPCon', en: 'N-Type TOPCon Solar Modules' },
    specialty: { ar: 'مصنع ألواح شمسية أحادية وثنائية الوجه للمشاريع التجارية والمناقصات', en: 'Tier-grade bifacial N-Type TOPCon solar panels & BOS kits' },
    products: { ar: 'ألواح 580W–710W، هياكل تثبيت ألمنيوم، كابلات طاقة شمسية', en: '580W–710W solar modules, aluminum racking, DC solar cables' },
    certs: ['IEC 61215', 'TÜV', 'SASO', 'CE'],
    auditedByTeam: true,
  },
  {
    id: 'cf-08',
    code: 'CF-P1-SZ02',
    phase: 1,
    hall: 'Hall 4.1 · Area A',
    cityId: 'shenzhen',
    city: { ar: 'شينزين', en: 'Shenzhen' },
    supplierType: 'oem-manufacturer',
    category: { ar: 'تجهيزات مراكز البيانات والشبكات', en: 'Data Center & Networking Hardware' },
    specialty: { ar: 'مصنع كبائن سيرفرات ووحدات PDU ذكية وكابلات ألياف عالية السرعة', en: 'Server rack cabinets, intelligent PDUs & 800G optical interconnects' },
    products: { ar: 'كبائن 42U، وحدات Rack PDU، محولات ألياف بصرية وكابلات DAC', en: '42U server cabinets, metered PDUs, optical transceivers & DACs' },
    certs: ['CE', 'RoHS', 'UL', 'ISO 9001'],
    auditedByTeam: true,
  },
  {
    id: 'cf-09',
    code: 'CF-P1-NB01',
    phase: 1,
    hall: 'Hall 11.3 · Area B',
    cityId: 'ningbo',
    city: { ar: 'نينغبو', en: 'Ningbo' },
    supplierType: 'direct-factory',
    category: { ar: 'قطع غيار السيارات (فرامل وتعليق)', en: 'Automotive Spare Parts (Brake & Chassis)' },
    specialty: { ar: 'مصنع فحمات فرامل سيراميك وهوبات وقطع تعليق بمعيار خليجي وأوروبي', en: 'Ceramic brake pads, discs & suspension components for GCC fleets' },
    products: { ar: 'فحمات فرامل ECE R90، هوبات، مساعدات وفلاتر سيارات', en: 'ECE R90 brake pads, brake rotors, shock absorbers & filters' },
    certs: ['ECE R90', 'IATF 16949', 'SABER'],
    auditedByTeam: true,
  },
  {
    id: 'cf-10',
    code: 'CF-P1-NB02',
    phase: 1,
    hall: 'Hall 5.2 · Area A',
    cityId: 'ningbo',
    city: { ar: 'نينغبو', en: 'Ningbo' },
    supplierType: 'oem-manufacturer',
    category: { ar: 'الأجهزة المنزلية الصغيرة OEM', en: 'Small Home Appliances (OEM)' },
    specialty: { ar: 'مصنع أجهزة مطبخ ومكانس ومكاوي بتصنيع خاص بعلامتك وتغليف عربي', en: 'Private-label kitchen appliances, blenders & vacuum cleaners with Arabic manuals' },
    products: { ar: 'قلايات هوائية، صانعات قهوة، غلايات، ومكانس كهربائية 220V/60Hz', en: 'Air fryers, espresso machines, kettles & 220V/60Hz vacuums' },
    certs: ['G-Mark', 'SASO/SABER', 'ECAS', 'CB'],
    auditedByTeam: true,
  },
  {
    id: 'cf-11',
    code: 'CF-P2-GZ01',
    phase: 2,
    hall: 'Hall 3.2 · Area A',
    cityId: 'guangzhou',
    city: { ar: 'قوانغجو', en: 'Guangzhou' },
    supplierType: 'direct-factory',
    category: { ar: 'معدات المطابخ المركزية والفنادق', en: 'Commercial Kitchen & Café Equipment' },
    specialty: { ar: 'مصنع أفران ستانلس ستيل، ثلاجات عرض، وتجهيزات مطاعم ومخابز', en: 'Stainless commercial ovens, display chillers & full bakery lines' },
    products: { ar: 'أفران كومبي، ثلاجات ستانلس، ماكينات ثلج، وطاولات تحضير', en: 'Combi ovens, stainless fridges, ice makers & prep stations' },
    certs: ['CE', 'SABER', 'SASO', 'ISO 9001'],
    auditedByTeam: true,
  },
  {
    id: 'cf-12',
    code: 'CF-P3-GZ02',
    phase: 3,
    hall: 'Hall 6.1 · Area A',
    cityId: 'guangzhou',
    city: { ar: 'قوانغجو', en: 'Guangzhou' },
    supplierType: 'oem-manufacturer',
    category: { ar: 'الملابس والأقمشة والتصنيع الخاص', en: 'Apparel, Fabrics & Private-Label Garments' },
    specialty: { ar: 'مصانع ملابس وأقمشة مخصّصة للعلامات التجارية والمتاجر بالجملة', en: 'Cut-and-sew OEM garment factories & wholesale textile mills' },
    products: { ar: 'ملابس كاجوال ورياضية OEM، أقمشة قطنية، عبوات تغليف خاصة', en: 'OEM casual/sportswear, cotton textiles, custom woven labels' },
    certs: ['OEKO-TEX', 'ISO 9001', 'SABER Textile'],
    auditedByTeam: false,
  },
  {
    id: 'cf-13',
    code: 'CF-P1-SH02',
    phase: 1,
    hall: 'Hall 18.1 · Area D',
    cityId: 'shanghai',
    city: { ar: 'شنغهاي', en: 'Shanghai' },
    supplierType: 'direct-factory',
    category: { ar: 'الآلات وخطوط الإنتاج والتعبئة', en: 'Industrial & Packaging Machinery' },
    specialty: { ar: 'مصنع خطوط تعبئة وتغليف غذائية وصناعية مع تدريب وتشغيل', en: 'Automated food/beverage filling & packaging production lines' },
    products: { ar: 'ماكينات تعبئة مياه وعصائر، خطوط تغليف كرتون، وملصقات آلية', en: 'Bottling lines, carton sealers, automated labeling machines' },
    certs: ['CE Machinery', 'ISO 9001', 'COC'],
    auditedByTeam: true,
  },
  {
    id: 'cf-14',
    code: 'CF-P2-YW01',
    phase: 2,
    hall: 'Hall 17.2 · Area D',
    cityId: 'yiwu',
    city: { ar: 'إيوو', en: 'Yiwu' },
    supplierType: 'oem-manufacturer',
    category: { ar: 'الأدوات المنزلية ومستلزمات التغليف', en: 'Houseware & Retail Packaging' },
    specialty: { ar: 'مصانع ومورّدو أدوات مطبخ، حافظات، وأكياس وصناديق تغليف مطبوعة', en: 'Kitchen organizers, thermal flasks & custom printed retail boxes' },
    products: { ar: 'ترامس وحافظات طعام، منظمات منزلية، صناديق هدايا بشعارك', en: 'Vacuum flasks, home organizers, custom-logo gift packaging' },
    certs: ['LFGB', 'FDA Food Contact', 'SABER'],
    auditedByTeam: false,
  },
  {
    id: 'cf-15',
    code: 'CF-P3-GZ03',
    phase: 3,
    hall: 'Hall 10.2 · Area B',
    cityId: 'guangzhou',
    city: { ar: 'قوانغجو', en: 'Guangzhou' },
    supplierType: 'direct-factory',
    category: { ar: 'المستلزمات الطبية وتجهيزات العيادات', en: 'Medical Supplies & Clinic Equipment' },
    specialty: { ar: 'مصنع أسرّة مستشفيات، تجهيزات عيادات، ومستهلكات طبية للمناقصات', en: 'Hospital beds, clinic furniture & medical consumables for B2G tenders' },
    products: { ar: 'أسرّة طبية كهربائية، كراسي فحص، ومستلزمات تعقيم ومختبرات', en: 'Electric hospital beds, exam chairs, sterilization & lab supplies' },
    certs: ['ISO 13485', 'CE MDR', 'SFDA Ready'],
    auditedByTeam: true,
  },
  {
    id: 'cf-16',
    code: 'CF-P1-NB03',
    phase: 1,
    hall: 'Hall 14.2 · Area C',
    cityId: 'ningbo',
    city: { ar: 'نينغبو / ونتشو', en: 'Ningbo / Wenzhou' },
    supplierType: 'direct-factory',
    category: { ar: 'المعدات الكهربائية والمفاتيح للمقاولات', en: 'MEP Electrical Switchgear & Wiring' },
    specialty: { ar: 'مصنع قواطع كهربائية، لوحات توزيع، ومفاتيح بريطانية مطابقة للخليج', en: 'MCB/MCCB circuit breakers, distribution boards & BS-standard switches' },
    products: { ar: 'قواطع كهرباء، أفياش بريطانية 13A، كابلات ومواسير PVC', en: 'Circuit breakers, BS 13A sockets, conduits & panel boards' },
    certs: ['SASO', 'G-Mark', 'ASTA/BS', 'ECAS'],
    auditedByTeam: true,
  },
];

/* ============================================================================
   4. FREIGHT CORRIDORS TRACKER & CONTAINER SPECS (CBM CALCULATOR)
   ============================================================================ */
export interface FreightCorridor {
  id: string;
  origin: { ar: string; en: string };
  destination: { ar: string; en: string };
  countrySlug: 'saudi-arabia' | 'uae' | 'yemen' | 'north-africa';
  seaDays: string;
  airDays: string;
  routingType: { ar: string; en: string };
  lclNote: { ar: string; en: string };
  advisory: { ar: string; en: string };
  status: 'optimal' | 'watch';
  statusLabel: { ar: string; en: string };
}

export const FREIGHT_CORRIDORS: FreightCorridor[] = [
  {
    id: 'gz-jeddah',
    origin: { ar: 'قوانغجو (نانشا) / شينزين', en: 'Guangzhou (Nansha) / Shenzhen' },
    destination: { ar: 'ميناء جدة الإسلامي — السعودية', en: 'Jeddah Islamic Port — Saudi Arabia' },
    countrySlug: 'saudi-arabia',
    seaDays: '18–24',
    airDays: '4–6',
    routingType: { ar: 'خطوط بحرية مباشرة ومجدولة أسبوعياً', en: 'Weekly scheduled direct ocean lanes' },
    lclNote: { ar: 'تجميع LCL أسبوعي من مستودع قوانغجو (< 14 CBM)', en: 'Weekly LCL consolidation from Guangzhou (< 14 CBM)' },
    advisory: {
      ar: 'تأكّد من إصدار سابر (PCoC & SCoC) قبل الإبحار لتجنّب رسوم الأرضيات في ميناء جدة.',
      en: 'Complete SABER (PCoC & SCoC) before sailing to avoid Jeddah port demurrage.',
    },
    status: 'optimal',
    statusLabel: { ar: 'إبحار منتظم أسبوعياً', en: 'Regular Weekly Sailings' },
  },
  {
    id: 'gz-dammam',
    origin: { ar: 'قوانغجو / نينغبو / شنغهاي', en: 'Guangzhou / Ningbo / Shanghai' },
    destination: { ar: 'ميناء الملك عبدالعزيز (الدمام) · الرياض الجاف', en: 'King Abdulaziz Port (Dammam) · Riyadh Dry Port' },
    countrySlug: 'saudi-arabia',
    seaDays: '16–22',
    airDays: '4–6',
    routingType: { ar: 'مسار الخليج العربي + ربط سكة حديد للرياض', en: 'Arabian Gulf lane + rail link to Riyadh Dry Port' },
    lclNote: { ar: 'مثالي لتوريد مواد فلل الرياض والمنطقة الشرقية بحاوية 40ft HQ', en: 'Ideal for Riyadh & Eastern Province 40ft HQ villa containers' },
    advisory: {
      ar: 'مراجعة HS Code ووسم Made in China المحفور توفر أياماً في فسح الدمام والرياض.',
      en: 'Pre-verified HS Codes and permanent Made in China markings speed up Dammam/Riyadh release.',
    },
    status: 'optimal',
    statusLabel: { ar: 'مسار سريع ومستقر', en: 'Fast & Stable Lane' },
  },
  {
    id: 'gz-jebel-ali',
    origin: { ar: 'قوانغجو (نانشا) / يانتيان', en: 'Guangzhou (Nansha) / Yantian' },
    destination: { ar: 'ميناء جبل علي · ميناء خليفة — الإمارات', en: 'Jebel Ali · Khalifa Port — UAE' },
    countrySlug: 'uae',
    seaDays: '14–19',
    airDays: '3–5',
    routingType: { ar: 'أسرع خطوط الخليج المباشرة + إعادة تصدير برّي', en: 'Fastest direct GCC ocean lane + overland re-export' },
    lclNote: { ar: 'رحلات LCL أسبوعية منتظمة وخيارات DDP متاحة للعديد من الأصناف', en: 'Weekly consolidated LCL & DDP options available across major SKUs' },
    advisory: {
      ar: 'إصدار ECAS للأجهزة والإنارة مسبقاً يتيح فسح الحاوية خلال 24–48 ساعة في جبل علي.',
      en: 'Pre-issued ECAS approvals enable 24–48 hour container clearance at Jebel Ali.',
    },
    status: 'optimal',
    statusLabel: { ar: 'أعلى وتيرة إبحار', en: 'Highest Sailing Frequency' },
  },
  {
    id: 'gz-aden',
    origin: { ar: 'قوانغجو / شينزين / نينغبو', en: 'Guangzhou / Shenzhen / Ningbo' },
    destination: { ar: 'ميناء عدن · الحديدة · المكلا — اليمن', en: 'Aden · Hodeidah · Mukalla — Yemen' },
    countrySlug: 'yemen',
    seaDays: '22–30',
    airDays: '6–9',
    routingType: { ar: 'خطوط بحرية معتمدة مع تدعيم تغليف مخصّص', en: 'Vetted maritime carriers with reinforced packing' },
    lclNote: { ar: 'نوصي بتجميع عدة مصانع في حاوية 20ft أو 40ft كاملة لحماية البضاعة', en: 'Multi-factory consolidation into full 20ft/40ft FCL recommended for protection' },
    advisory: {
      ar: 'الحجز المبكر قبل مواسم الذروة الصينية يضمن ثبات المساحة البحرية وتجنّب التأخير.',
      en: 'Early vessel booking ahead of Chinese holidays secures guaranteed container space.',
    },
    status: 'watch',
    statusLabel: { ar: 'يتطلب حجزاً مبكراً', en: 'Book Early Recommended' },
  },
  {
    id: 'gz-casablanca',
    origin: { ar: 'شنغهاي / نينغبو / قوانغجو', en: 'Shanghai / Ningbo / Guangzhou' },
    destination: { ar: 'الدار البيضاء · طنجة المتوسط · الجزائر · وهران', en: 'Casablanca · Tanger-Med · Algiers · Oran' },
    countrySlug: 'north-africa',
    seaDays: '28–38',
    airDays: '5–8',
    routingType: { ar: 'عبور البحر المتوسط عبر طنجة المتوسط أو خطوط مباشرة', en: 'Mediterranean routing via Tanger-Med or direct calls' },
    lclNote: { ar: 'شحن FCL مع فحص COC ومطابقة مستندات الاعتماد البنكي (LC) قبل الإبحار', en: 'FCL with pre-sailing COC inspection and exact LC bank document alignment' },
    advisory: {
      ar: 'مراجعة تقارير CE وشهادة COC قبل تحميل الحاوية تمنع احتجاز الشحنة في الموانئ المغاربية.',
      en: 'Verifying authentic CE & COC certificates pre-loading prevents Maghreb port holds.',
    },
    status: 'watch',
    statusLabel: { ar: 'تأكد من COC قبل الإبحار', en: 'Pre-Sailing COC Critical' },
  },
];

export const CONTAINER_SPECS = [
  { id: 'lcl', label: { ar: 'شحن جزئي مشترك (LCL)', en: 'Consolidated LCL' }, maxCbm: 14, maxKg: 10000, dims: '1–14 CBM' },
  { id: '20gp', label: { ar: 'حاوية قياسية 20ft GP', en: '20ft Standard Container (GP)' }, maxCbm: 28, maxKg: 21700, dims: '5.89 × 2.35 × 2.39 m' },
  { id: '40gp', label: { ar: 'حاوية قياسية 40ft GP', en: '40ft Standard Container (GP)' }, maxCbm: 58, maxKg: 26500, dims: '12.03 × 2.35 × 2.39 m' },
  { id: '40hq', label: { ar: 'حاوية عالية 40ft HQ', en: '40ft High Cube (HQ)' }, maxCbm: 68, maxKg: 26500, dims: '12.03 × 2.35 × 2.69 m' },
] as const;
