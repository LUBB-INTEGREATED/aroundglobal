export const ASSETS = {
  // 8 Custom 3D Isometric Renders
  heroClean: '/assets/aistudio/isometric_hero_clean_7b8fe8b8.jpg',
  comparisonSplit: '/assets/aistudio/isometric_comparison_split_65e16eaf.jpg',
  journeyPath: '/assets/aistudio/isometric_journey_path_9546ed84.jpg',
  inspectionLab: '/assets/aistudio/isometric_inspection_lab_03a8de6e.jpg',
  homeContainer: '/assets/aistudio/isometric_home_container_c35dae2d.jpg',
  warehouseHub: '/assets/aistudio/isometric_warehouse_hub_7f61b1bc.jpg',
  seaAirRoutes: '/assets/aistudio/isometric_sea_air_routes_76262616.jpg',
  securityVault: '/assets/aistudio/isometric_security_vault_b3d96f0d.jpg',

  // Editorial Documentary Photography
  portBlueHour: '/assets/aistudio/port_blue_hour_f429f336.jpg',
  villaInterior: '/assets/aistudio/villa_interior_15678c27.jpg',
  inspectorTiles: '/assets/aistudio/inspector_tiles_c45fc65e.jpg',

  // Official Brand Logos
  markNavy: '/assets/aistudio/mark-navy_de8276a5.png',
  wordmarkNavy: '/assets/aistudio/wordmark-navy_99494a97.png',
  logoNavy: '/assets/aistudio/logo-navy_c29761f4.png',
  markWhite: '/assets/aistudio/mark-white_739d49f7.png',
  wordmarkWhite: '/assets/aistudio/wordmark-white_4dc22773.png',
  logoWhite: '/assets/aistudio/logo-white_36356cdf.png',
  markMint: '/assets/aistudio/mark-mint_ad6b6d84.png',
} as const;

export const CONTACT = {
  whatsappDigits: '8618988949887',
  phoneDisplay: '+86 189 8894 9887',
  email: 'abdullahalsharhi@aroundglobal.co',
  website: 'https://www.aroundglobal.co',
  websiteDisplay: 'www.aroundglobal.co',
  cityAr: 'قوانغجو، الصين',
  cityEn: 'Guangzhou, China',
  ceoAr: 'عبدالله الشريحي',
  ceoEn: 'Abdullah Alsharhi',
} as const;

export function buildWhatsAppUrl(params: {
  lang: 'ar' | 'en';
  projectType?: string;
  destination?: string;
  notes?: string;
  source?: string;
}): string {
  const { lang, projectType, destination, notes, source } = params;
  const lines =
    lang === 'ar'
      ? [
          'السلام عليكم فريق حول العالم (قوانغجو)،',
          'أرغب ببدء طلب توريد/فحص عبر مكتبكم:',
          projectType ? `• نوع المشروع / البضاعة: ${projectType}` : null,
          destination ? `• بلد / ميناء الوصول: ${destination}` : null,
          notes ? `• تفاصيل إضافية: ${notes}` : null,
          source ? `• المصدر: ${source}` : null,
        ].filter(Boolean)
      : [
          'Hello Around Global Guangzhou Team,',
          'I would like to start a sourcing / inspection inquiry:',
          projectType ? `• Project / Goods Type: ${projectType}` : null,
          destination ? `• Destination Port / Country: ${destination}` : null,
          notes ? `• Additional Notes: ${notes}` : null,
          source ? `• Source: ${source}` : null,
        ].filter(Boolean);

  return `https://wa.me/${CONTACT.whatsappDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
}
