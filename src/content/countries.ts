// The 22 Arab countries we serve (owner checklist, country pages section).
// Edit names or groups here; forms and (later) country pages read this list.
export type CountryGroup = 'gulf' | 'yemen' | 'maghreb' | 'other';

export type Country = { slug: string; ar: string; en: string; group: CountryGroup };

export const COUNTRY_GROUPS: Record<CountryGroup, { ar: string; en: string }> = {
  gulf: { ar: 'الخليج', en: 'Gulf' },
  yemen: { ar: 'اليمن', en: 'Yemen' },
  maghreb: { ar: 'المغرب العربي', en: 'Maghreb' },
  other: { ar: 'باقي الدول العربية', en: 'Other Arab countries' },
};

export const COUNTRIES: Country[] = [
  { slug: 'saudi-arabia', ar: 'السعودية', en: 'Saudi Arabia', group: 'gulf' },
  { slug: 'uae', ar: 'الإمارات', en: 'UAE', group: 'gulf' },
  { slug: 'kuwait', ar: 'الكويت', en: 'Kuwait', group: 'gulf' },
  { slug: 'oman', ar: 'عُمان', en: 'Oman', group: 'gulf' },
  { slug: 'qatar', ar: 'قطر', en: 'Qatar', group: 'gulf' },
  { slug: 'bahrain', ar: 'البحرين', en: 'Bahrain', group: 'gulf' },
  { slug: 'yemen', ar: 'اليمن', en: 'Yemen', group: 'yemen' },
  { slug: 'morocco', ar: 'المغرب', en: 'Morocco', group: 'maghreb' },
  { slug: 'algeria', ar: 'الجزائر', en: 'Algeria', group: 'maghreb' },
  { slug: 'tunisia', ar: 'تونس', en: 'Tunisia', group: 'maghreb' },
  { slug: 'libya', ar: 'ليبيا', en: 'Libya', group: 'maghreb' },
  { slug: 'mauritania', ar: 'موريتانيا', en: 'Mauritania', group: 'maghreb' },
  { slug: 'iraq', ar: 'العراق', en: 'Iraq', group: 'other' },
  { slug: 'jordan', ar: 'الأردن', en: 'Jordan', group: 'other' },
  { slug: 'egypt', ar: 'مصر', en: 'Egypt', group: 'other' },
  { slug: 'sudan', ar: 'السودان', en: 'Sudan', group: 'other' },
  { slug: 'lebanon', ar: 'لبنان', en: 'Lebanon', group: 'other' },
  { slug: 'syria', ar: 'سوريا', en: 'Syria', group: 'other' },
  { slug: 'palestine', ar: 'فلسطين', en: 'Palestine', group: 'other' },
  { slug: 'somalia', ar: 'الصومال', en: 'Somalia', group: 'other' },
  { slug: 'djibouti', ar: 'جيبوتي', en: 'Djibouti', group: 'other' },
  { slug: 'comoros', ar: 'جزر القمر', en: 'Comoros', group: 'other' },
];
