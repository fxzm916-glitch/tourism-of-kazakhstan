export type Language = 'uz' | 'en';

export interface PanelNavMeta {
  code: string;
  route: string;
  shortUz: string;
  shortEn: string;
  titleUz: string;
  titleEn: string;
}

export const PANELS_NAV: PanelNavMeta[] = [
  {
    code: '01',
    route: '/',
    shortUz: '01 Joylashtirish',
    shortEn: '01 Accommodation',
    titleUz: 'PANEL 01. MEHMONXONALAR VA JOYLASHTIRISH INFRATUZILMASI',
    titleEn: 'PANEL 01. HOTEL & ACCOMMODATION INFRASTRUCTURE',
  },
  {
    code: '02',
    route: '/stars',
    shortUz: '02 Yulduzlar',
    shortEn: '02 Star Ratings',
    titleUz: 'PANEL 02. MEHMONXONALARNING YULDUZLI TOIFALARI',
    titleEn: 'PANEL 02. HOTEL STAR CLASSIFICATION',
  },
  {
    code: '03',
    route: '/brands',
    shortUz: '03 Brendlar',
    shortEn: '03 Int’l Brands',
    titleUz: 'PANEL 03. XALQARO MEHMONXONA BRENDLARI VA FRANCHAYZING',
    titleEn: 'PANEL 03. INTERNATIONAL HOTEL BRANDS & FRANCHISES',
  },
  {
    code: '04',
    route: '/capacity',
    shortUz: '04 Sig‘im va Top-10',
    shortEn: '04 Capacity & Ops',
    titleUz: 'PANEL 04. MEHMONXONA FONDI, SIG‘IM VA SAMARADORLIK',
    titleEn: 'PANEL 04. HOTEL CAPACITY & OPERATIONAL PERFORMANCE',
  },
  {
    code: '05',
    route: '/awards',
    shortUz: '05 Mukofotlar',
    shortEn: '05 Awards',
    titleUz: 'PANEL 05. XALQARO MUKOFOTLAR VA MICHELIN KEYS',
    titleEn: 'PANEL 05. HOTEL AWARDS & INTERNATIONAL RECOGNITION',
  },
  {
    code: '06',
    route: '/eco',
    shortUz: '06 Eko va Green',
    shortEn: '06 Eco & Green',
    titleUz: 'PANEL 06. EKOLOGIK VA BARQAROR MEHMONXONALAR',
    titleEn: 'PANEL 06. GREEN, ECO & SUSTAINABLE HOTELS',
  },
  {
    code: '07',
    route: '/halal',
    shortUz: '07 Halol',
    shortEn: '07 Halal',
    titleUz: 'PANEL 07. HALOL VA MUSULMON SAYYOHLAR UCHUN MEHMONXONALAR',
    titleEn: 'PANEL 07. HALAL & MUSLIM-FRIENDLY HOTELS',
  },
  {
    code: '08',
    route: '/destinations',
    shortUz: '08 Destinatsiya',
    shortEn: '08 Destinations',
    titleUz: 'PANEL 08. TURISTIK HUDUDLAR, DESTINATSIYALAR VA OQIMLAR',
    titleEn: 'PANEL 08. TOURISM DESTINATIONS & REGIONAL STATISTICS',
  },
  {
    code: '09',
    route: '/economy',
    shortUz: '09 Iqtisodiyot',
    shortEn: '09 Economy',
    titleUz: 'PANEL 09. TURIZM IQTISODIYOTI, INVESTITSIYA VA HISOBOTLAR',
    titleEn: 'PANEL 09. TOURISM ECONOMY, INVESTMENT & DEVELOPMENT',
  },
];

export const TRANSLATIONS = {
  uz: {
    brand: 'Tourism of Kazakhstan',
    ctaExport: 'Hisobot eksporti',
    searchPlaceholder: 'Panel, ko‘rsatkich, mehmonxona, brend yoki hudud qidirish...',
    searchButton: 'Qidiruv',
    heroKicker: 'Milliy turizm statistik observatoriyasi · 2020–2026',
    heroTitle: 'Tourism of Kazakhstan',
    heroSubtitle:
      'Qozog‘iston mehmondo‘stligi, joylashtirish infratuzilmasi va turizm statistikasi bo‘yicha tasdiqlangan milliy tahliliy platforma.',
    methodologyNote:
      'Metodologik eslatma: Barcha panellarda raqamlar davri, o‘lchov birligi va rasmiy manbasi bilan ajratilgan. Tasdiqlanmagan qiymatlar yoki sertifikatlar yaratilmaydi.',
    footerCopy:
      'Tourism of Kazakhstan · Milliy turizm statistikasi va analitika platformasi (2020–2026).',
  },
  en: {
    brand: 'Tourism of Kazakhstan',
    ctaExport: 'Export Report',
    searchPlaceholder: 'Search panels, indicators, hotels, brands, or regions...',
    searchButton: 'Search',
    heroKicker: 'National Tourism Statistical Observatory · 2020–2026',
    heroTitle: 'Tourism of Kazakhstan',
    heroSubtitle:
      'Verified national analytics covering Kazakhstan’s hospitality infrastructure, accommodation capacity, and tourism economy.',
    methodologyNote:
      'Methodological Note: Across all panels, figures are strictly separated by reporting period, unit, and source. Missing statistics or certification records are never fabricated.',
    footerCopy:
      'Tourism of Kazakhstan · National Tourism Statistics & Analytics Platform (2020–2026).',
  },
} as const;
