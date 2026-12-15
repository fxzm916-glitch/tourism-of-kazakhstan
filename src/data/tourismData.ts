export interface AnnualTrendPoint {
  year: string;
  facilities: number;
  guestsServed: number;
  foreignAccommodated: number;
  domesticAccommodated: number;
  yoyFacilitiesPct: number | null;
  yoyGuestsPct: number | null;
}

export const ANNUAL_TOURISM_SERIES: AnnualTrendPoint[] = [
  {
    year: '2020',
    facilities: 3514,
    guestsServed: 3581340,
    foreignAccommodated: 250000,
    domesticAccommodated: 3331340,
    yoyFacilitiesPct: null,
    yoyGuestsPct: null,
  },
  {
    year: '2021',
    facilities: 3686,
    guestsServed: 5474971,
    foreignAccommodated: 330000,
    domesticAccommodated: 5144971,
    yoyFacilitiesPct: 4.9,
    yoyGuestsPct: 52.9,
  },
  {
    year: '2022',
    facilities: 3970,
    guestsServed: 7335162,
    foreignAccommodated: 900000,
    domesticAccommodated: 6435162,
    yoyFacilitiesPct: 7.7,
    yoyGuestsPct: 34.0,
  },
  {
    year: '2023',
    facilities: 3992,
    guestsServed: 8139270,
    foreignAccommodated: 1100000,
    domesticAccommodated: 7039270,
    yoyFacilitiesPct: 0.6,
    yoyGuestsPct: 11.0,
  },
  {
    year: '2024',
    facilities: 4303,
    guestsServed: 9119300,
    foreignAccommodated: 1300000,
    domesticAccommodated: 7819300,
    yoyFacilitiesPct: 7.8,
    yoyGuestsPct: 12.0,
  },
  {
    year: '2025',
    facilities: 4482,
    guestsServed: 10087000,
    foreignAccommodated: 1430000,
    domesticAccommodated: 8657000,
    yoyFacilitiesPct: 4.2,
    yoyGuestsPct: 10.6,
  },
];

export const NATIONAL_SNAPSHOTS = {
  y2025: {
    periodLabel: '2025 Full Year',
    source: 'Prime Minister Official Report & BNS',
    facilities: 4482,
    bedCapacityApprox: 233000,
    bedCapacityNote: 'Over 232,000 (~233,000) beds',
    guestsServedMillion: 10.09,
    guestsServedExact: 10087000,
    domesticGuestsMillion: 8.66,
    foreignAccommodatedMillion: 1.43,
    foreignCitizensBorderMillion: 15.7,
    foreignTouristPurposeMillion: 11.1,
    accommodationRevenueBlnKzt: 350.6,
    tourismInvestmentPmBlnKzt: 1256.9,
    tourismInvestmentHeadlineTlnKzt: 1.3,
    domesticTripsMillion: 11.8,
    domesticSpendingTlnKzt: 1.1,
  },
  h1_2026: {
    periodLabel: '2026 H1 (Jan–Jun)',
    source: 'Bureau of National Statistics (BNS)',
    facilities: 4687,
    guestsServed: 4772100,
    bedCapacity: 243800,
  },
  apr_2026: {
    periodLabel: '2026 Apr 1 Snapshot',
    source: 'Bureau of National Statistics (BNS)',
    facilities: 4505,
    starredTotal: 94,
  },
  m9_2026: {
    periodLabel: '2026 9M (Jan–Sep)',
    source: 'BNS Latest Release (Dec 15, 2026)',
    facilities: 4842,
    guestsServedMillion: 8.3705,
    bedCapacity: 251900,
  },
} as const;

export interface AccommodationTypeRow {
  id: string;
  nameUz: string;
  nameEn: string;
  m9_2023: number;
  m9_2024: number;
  m9_2025: number;
  changePct23to25: number;
}

export const ACCOMMODATION_TYPES_9M: AccommodationTypeRow[] = [
  {
    id: 'hotels',
    nameUz: 'Mehmonxonalar',
    nameEn: 'Hotels',
    m9_2023: 2223,
    m9_2024: 2311,
    m9_2025: 2350,
    changePct23to25: 5.7,
  },
  {
    id: 'cottages',
    nameUz: 'Uylar, kottejlar, apartamentlar',
    nameEn: 'Houses, Cottages & Apartments',
    m9_2023: 1227,
    m9_2024: 1371,
    m9_2025: 1470,
    changePct23to25: 19.8,
  },
  {
    id: 'hostels',
    nameUz: 'Xostellar',
    nameEn: 'Hostels',
    m9_2023: 131,
    m9_2024: 155,
    m9_2025: 164,
    changePct23to25: 25.2,
  },
  {
    id: 'holiday-homes',
    nameUz: 'Dam olish uylari',
    nameEn: 'Holiday & Recreation Homes',
    m9_2023: 96,
    m9_2024: 108,
    m9_2025: 129,
    changePct23to25: 34.4,
  },
  {
    id: 'camps',
    nameUz: 'Bolalar oromgohlari',
    nameEn: "Children's Camps",
    m9_2023: 117,
    m9_2024: 115,
    m9_2025: 110,
    changePct23to25: -6.0,
  },
  {
    id: 'other',
    nameUz: 'Boshqa joylashtirish obyektlari',
    nameEn: 'Other Accommodation Facilities',
    m9_2023: 215,
    m9_2024: 255,
    m9_2025: 276,
    changePct23to25: 28.4,
  },
];

export const ACCOMMODATION_9M_TOTALS = {
  m9_2023: 4009,
  m9_2024: 4315,
  m9_2025: 4499,
  source: 'Halyk Finance Research / BNS (Dec 10, 2025)',
};

export interface AccommodationCategory15 {
  index: number;
  id: string;
  nameEn: string;
  nameUz: string;
  verifiedCount2025_9M: number | null;
  reportingBucketUz: string;
  reportingBucketEn: string;
  changeNote: string;
}

export const ACCOMMODATION_CATEGORIES_15: AccommodationCategory15[] = [
  {
    index: 1,
    id: 'hotels',
    nameEn: 'Hotels',
    nameUz: 'Mehmonxonalar',
    verifiedCount2025_9M: 2350,
    reportingBucketUz: 'Alohida BNS qatori (2023: 2 223 · 2024: 2 311 · 2025: 2 350)',
    reportingBucketEn: 'Dedicated BNS line (2023: 2,223 · 2024: 2,311 · 2025: 2,350)',
    changeNote: '+5.7% (9M 2023→2025)',
  },
  {
    index: 2,
    id: 'hostels',
    nameEn: 'Hostels',
    nameUz: 'Xostellar',
    verifiedCount2025_9M: 164,
    reportingBucketUz: 'Alohida BNS qatori (2023: 131 · 2024: 155 · 2025: 164)',
    reportingBucketEn: 'Dedicated BNS line (2023: 131 · 2024: 155 · 2025: 164)',
    changeNote: '+25.2% (9M 2023→2025)',
  },
  {
    index: 3,
    id: 'apart-hotels',
    nameEn: 'Apart-hotels',
    nameUz: 'Apart-mehmonxonalar',
    verifiedCount2025_9M: null,
    reportingBucketUz: 'BNS «Uylar, kottejlar, apartamentlar» guruhi (jami 1 470 ta)',
    reportingBucketEn: 'Grouped under BNS Houses, Cottages & Apartments (1,470 total)',
    changeNote: 'Group +19.8%',
  },
  {
    index: 4,
    id: 'guest-houses',
    nameEn: 'Guest Houses',
    nameUz: 'Mehmon uylari',
    verifiedCount2025_9M: null,
    reportingBucketUz: 'BNS «Uylar, kottejlar, apartamentlar» guruhi (alohida son ochiqlanmagan)',
    reportingBucketEn: 'Grouped in Houses/Cottages or Other BNS bucket (not itemized)',
    changeNote: 'Not itemized',
  },
  {
    index: 5,
    id: 'family-guest-houses',
    nameEn: 'Family Guest Houses',
    nameUz: 'Oilaviy mehmon uylari',
    verifiedCount2025_9M: null,
    reportingBucketUz: 'BNS «Uylar va boshqa joylashtirish obyektlari» tarkibida',
    reportingBucketEn: 'Included in aggregate Houses & Other BNS classification',
    changeNote: 'Not itemized',
  },
  {
    index: 6,
    id: 'motels',
    nameEn: 'Motels',
    nameUz: 'Motellar',
    verifiedCount2025_9M: null,
    reportingBucketUz: 'BNS «Boshqa joylashtirish obyektlari» (276 ta) yoki Mehmonxonalar tarkibida',
    reportingBucketEn: 'Included within Other Accommodation (276) or Hotel sub-types',
    changeNote: 'Not itemized',
  },
  {
    index: 7,
    id: 'resorts',
    nameEn: 'Resorts',
    nameUz: 'Kurort mehmonxonalari',
    verifiedCount2025_9M: null,
    reportingBucketUz: 'Kurort hududlari va mehmonxonalar (Rixos Aktau, Alatau va b.) tarkibida',
    reportingBucketEn: 'Classified across Hotels & Resort Zones (e.g., Aktau, Almaty, Borovoe)',
    changeNote: 'Not itemized',
  },
  {
    index: 8,
    id: 'holiday-homes',
    nameEn: 'Holiday Homes',
    nameUz: 'Dam olish uylari',
    verifiedCount2025_9M: 129,
    reportingBucketUz: 'Alohida BNS qatori (2023: 96 · 2024: 108 · 2025: 129)',
    reportingBucketEn: 'Dedicated BNS line (2023: 96 · 2024: 108 · 2025: 129)',
    changeNote: '+34.4% (9M 2023→2025)',
  },
  {
    index: 9,
    id: 'cottages',
    nameEn: 'Cottages',
    nameUz: 'Kottejlar',
    verifiedCount2025_9M: null,
    reportingBucketUz: 'BNS «Uylar, kottejlar, apartamentlar» guruhi (jami 1 470 ta)',
    reportingBucketEn: 'Grouped under BNS Houses, Cottages & Apartments (1,470 total)',
    changeNote: 'Group +19.8%',
  },
  {
    index: 10,
    id: 'sanatoriums',
    nameEn: 'Sanatoriums',
    nameUz: 'Sanatoriylar',
    verifiedCount2025_9M: null,
    reportingBucketUz: 'BNS «Boshqa joylashtirish obyektlari» (276 ta) tarkibida yuritiladi',
    reportingBucketEn: 'Reported within Other Accommodation Facilities (276 total)',
    changeNote: 'Not itemized',
  },
  {
    index: 11,
    id: 'recreation-centres',
    nameEn: 'Recreation Centres',
    nameUz: 'Dam olish markazlari',
    verifiedCount2025_9M: null,
    reportingBucketUz: 'Dam olish uylari (129) va boshqa obyektlar (276) bilan umumlashtirilgan',
    reportingBucketEn: 'Aggregated with Holiday Homes (129) & Other Facilities (276)',
    changeNote: 'Not itemized',
  },
  {
    index: 12,
    id: 'childrens-camps',
    nameEn: "Children's Camps",
    nameUz: 'Bolalar oromgohlari',
    verifiedCount2025_9M: 110,
    reportingBucketUz: 'Alohida BNS qatori (2023: 117 · 2024: 115 · 2025: 110)',
    reportingBucketEn: 'Dedicated BNS line (2023: 117 · 2024: 115 · 2025: 110)',
    changeNote: '-6.0% (9M 2023→2025)',
  },
  {
    index: 13,
    id: 'glamping',
    nameEn: 'Glamping',
    nameUz: 'Glamping obyektlari',
    verifiedCount2025_9M: null,
    reportingBucketUz: 'BNS «Boshqa joylashtirish obyektlari» (276 ta) ichida; alohida son yo‘q',
    reportingBucketEn: 'Within Other Accommodation (276); not separately itemized by BNS',
    changeNote: 'Not itemized',
  },
  {
    index: 14,
    id: 'tourist-camps',
    nameEn: 'Tourist Camps',
    nameUz: 'Turistik lagerlar',
    verifiedCount2025_9M: null,
    reportingBucketUz: 'BNS «Boshqa joylashtirish obyektlari» (276 ta) ichida; alohida son yo‘q',
    reportingBucketEn: 'Within Other Accommodation (276); not separately itemized by BNS',
    changeNote: 'Not itemized',
  },
  {
    index: 15,
    id: 'other-accommodation',
    nameEn: 'Other Accommodation',
    nameUz: 'Boshqa obyektlar',
    verifiedCount2025_9M: 276,
    reportingBucketUz: 'Alohida BNS qatori (2023: 215 · 2024: 255 · 2025: 276)',
    reportingBucketEn: 'Dedicated BNS line (2023: 215 · 2024: 255 · 2025: 276)',
    changeNote: '+28.4% (9M 2023→2025)',
  },
];

export interface StarCategoryStat {
  stars: number;
  labelUz: string;
  labelEn: string;
  m9_2025: number;
  apr_2026: number | null;
  knownCities: string;
}

export const STAR_CLASSIFICATION_DATA: StarCategoryStat[] = [
  { stars: 5, labelUz: '5 yulduzli', labelEn: '5-Star', m9_2025: 25, apr_2026: 23, knownCities: 'Astana, Almaty, Aktau' },
  { stars: 4, labelUz: '4 yulduzli', labelEn: '4-Star', m9_2025: 50, apr_2026: 45, knownCities: 'Almaty, Astana & regional centers' },
  { stars: 3, labelUz: '3 yulduzli', labelEn: '3-Star', m9_2025: 31, apr_2026: 26, knownCities: 'Almaty, Astana & regional hubs' },
  { stars: 2, labelUz: '2 yulduzli', labelEn: '2-Star', m9_2025: 3, apr_2026: null, knownCities: 'Regional / Disaggregated city list not published' },
  { stars: 1, labelUz: '1 yulduzli', labelEn: '1-Star', m9_2025: 1, apr_2026: null, knownCities: 'Regional / Disaggregated city list not published' },
];

export const STAR_COVERAGE_CONTEXT = {
  sep2025TotalObjects: 4442,
  sep2025ClassifiedObjects: 112,
  sep2025SharePct: 3,
  m9_2025TotalHotels: 2350,
  m9_2025ClassifiedHotels: 110,
  m9_2025UncategorizedHotels: 2240,
  apr2026Classified3to5: 94,
};

export interface InternationalHotelGroup {
  group: string;
  brands: string[];
  operatingModel: 'Management & Franchise' | 'Franchise & Brand Affiliation' | 'Management Agreement' | 'Brand Affiliation';
  modelUz: string;
  presenceTier: string;
  verifiedPropertiesInData: string[];
  knownRegions: string;
}

export const INTERNATIONAL_HOTEL_GROUPS: InternationalHotelGroup[] = [
  {
    group: 'Marriott International',
    brands: ['Marriott', 'Sheraton', 'Renaissance', 'The Ritz-Carlton', 'St. Regis'],
    operatingModel: 'Management & Franchise',
    modelUz: 'Boshqaruv shartnomasi va franchayzing',
    presenceTier: 'Luxury & Upper Upscale',
    verifiedPropertiesInData: ['Sheraton Astana Hotel', 'The Ritz-Carlton, Astana (157 keys)', 'The St. Regis Astana', 'The Ritz-Carlton, Almaty'],
    knownRegions: 'Astana, Almaty, Aktau / Atyrau',
  },
  {
    group: 'Hilton',
    brands: ['Hilton', 'DoubleTree by Hilton', 'Hampton by Hilton'],
    operatingModel: 'Management & Franchise',
    modelUz: 'Boshqaruv shartnomasi va franchayzing',
    presenceTier: 'Upper Upscale & Midscale',
    verifiedPropertiesInData: ['Hilton Astana', 'DoubleTree by Hilton Almaty'],
    knownRegions: 'Astana, Almaty, Turkistan',
  },
  {
    group: 'Accor',
    brands: ['Rixos', 'Novotel', 'Mercure', 'ibis', 'Swissôtel'],
    operatingModel: 'Management & Franchise',
    modelUz: 'Boshqaruv shartnomasi va franchayzing',
    presenceTier: 'Luxury to Economy',
    verifiedPropertiesInData: ['Mercure Almaty City Center', 'Swissôtel Wellness Resort Alatau Almaty', 'Rixos Almaty', 'Rixos President Astana', 'Rixos Water World Aktau'],
    knownRegions: 'Astana, Almaty, Aktau',
  },
  {
    group: 'IHG Hotels & Resorts',
    brands: ['InterContinental', 'Holiday Inn', 'Holiday Inn Express'],
    operatingModel: 'Management & Franchise',
    modelUz: 'Boshqaruv shartnomasi va franchayzing',
    presenceTier: 'Luxury & Midscale',
    verifiedPropertiesInData: ['InterContinental Almaty', 'Holiday Inn Almaty'],
    knownRegions: 'Almaty, Astana',
  },
  {
    group: 'Wyndham Hotels & Resorts',
    brands: ['Wyndham', 'Wyndham Garden', 'Ramada'],
    operatingModel: 'Franchise & Brand Affiliation',
    modelUz: 'Franchayzing va brendga mansublik',
    presenceTier: 'Upscale & Midscale',
    verifiedPropertiesInData: ['Wyndham Garden Astana (WTA 2026 Winner)'],
    knownRegions: 'Astana, Almaty',
  },
  {
    group: 'Radisson Hotel Group',
    brands: ['Radisson', 'Radisson Blu', 'Radisson Individuals'],
    operatingModel: 'Management & Franchise',
    modelUz: 'Boshqaruv shartnomasi va franchayzing',
    presenceTier: 'Upper Upscale & Affiliation',
    verifiedPropertiesInData: ['Radisson network properties in Kazakhstan'],
    knownRegions: 'Astana, Almaty',
  },
  {
    group: 'Hyatt',
    brands: ['Hyatt'],
    operatingModel: 'Management Agreement',
    modelUz: 'Boshqaruv shartnomasi',
    presenceTier: 'Upper Upscale',
    verifiedPropertiesInData: ['Hyatt brand presence documented in market study'],
    knownRegions: 'Almaty',
  },
  {
    group: 'Best Western',
    brands: ['Best Western', 'Best Western Plus'],
    operatingModel: 'Franchise & Brand Affiliation',
    modelUz: 'Franchayzing va brendga mansublik',
    presenceTier: 'Midscale & Upper Midscale',
    verifiedPropertiesInData: ['Best Western Plus Atakent Park Hotel (Almaty)'],
    knownRegions: 'Almaty',
  },
  {
    group: 'Rixos',
    brands: ['Rixos (Accor strategic alliance)'],
    operatingModel: 'Management Agreement',
    modelUz: 'Boshqaruv shartnomasi',
    presenceTier: 'Luxury Resort & Urban',
    verifiedPropertiesInData: ['Rixos President Astana', 'Rixos Almaty', 'Rixos Water World Aktau'],
    knownRegions: 'Astana, Almaty, Aktau',
  },
  {
    group: 'Dedeman',
    brands: ['Dedeman'],
    operatingModel: 'Management & Franchise',
    modelUz: 'Boshqaruv va franchayzing',
    presenceTier: 'Upscale Regional',
    verifiedPropertiesInData: ['Dedeman brand presence in Kazakhstan'],
    knownRegions: 'Regional urban hubs',
  },
  {
    group: 'Reikartz',
    brands: ['Reikartz'],
    operatingModel: 'Brand Affiliation',
    modelUz: 'Brendga mansublik',
    presenceTier: 'Midscale Regional',
    verifiedPropertiesInData: ['Reikartz brand presence in Kazakhstan'],
    knownRegions: 'Astana, Almaty & regional hubs',
  },
  {
    group: 'Louvre Hotels Group',
    brands: ['Golden Tulip'],
    operatingModel: 'Franchise & Brand Affiliation',
    modelUz: 'Franchayzing va brendga mansublik',
    presenceTier: 'Upscale',
    verifiedPropertiesInData: ['Golden Tulip & affiliated properties'],
    knownRegions: 'Almaty / Astana',
  },
];

export const CMWP_BRAND_REGIONS = [
  { city: 'Astana', cityUz: 'Ostona', hotels: 15, rooms: 2640 },
  { city: 'Almaty', cityUz: 'Almati', hotels: 15, rooms: 2546 },
  { city: 'Aktau', cityUz: 'Aktau', hotels: 3, rooms: 693 },
];

export const CMWP_OVERVIEW = {
  totalBrandedKeys: 7200,
  growth2020to2025Pct: 52,
  source: 'Commonwealth Partnership (CMWP) Central Asia Hotel Market Study 2025',
};

export interface TopHotel2024 {
  rank: number;
  name: string;
  city: string;
  foreignGuests2024: number | null;
  guestsDisplay: string;
  guestsNoteUz: string;
  officialStar: string;
  brandGroup: string;
}

export const TOP_10_HOTELS_2024: TopHotel2024[] = [
  {
    rank: 1,
    name: 'Hotel Kazakhstan',
    city: 'Almaty',
    foreignGuests2024: 30412,
    guestsDisplay: '30,412',
    guestsNoteUz: '30 412 xorijiy mehmon',
    officialStar: '4★',
    brandGroup: 'Independent Historic',
  },
  {
    rank: 2,
    name: 'Holiday Inn Almaty',
    city: 'Almaty',
    foreignGuests2024: 15619,
    guestsDisplay: '15,619',
    guestsNoteUz: '15 619 xorijiy mehmon',
    officialStar: '4★',
    brandGroup: 'IHG Hotels & Resorts',
  },
  {
    rank: 3,
    name: 'Sheraton Astana Hotel',
    city: 'Astana',
    foreignGuests2024: 14790,
    guestsDisplay: '14,790',
    guestsNoteUz: '14 790 xorijiy mehmon',
    officialStar: '5★',
    brandGroup: 'Marriott International',
  },
  {
    rank: 4,
    name: 'Rixos Water World Aktau',
    city: 'Aktau',
    foreignGuests2024: 14500,
    guestsDisplay: '14,500+',
    guestsNoteUz: '14 500 dan ortiq mehmon',
    officialStar: '5★',
    brandGroup: 'Accor / Rixos',
  },
  {
    rank: 5,
    name: 'Rixos Almaty',
    city: 'Almaty',
    foreignGuests2024: 12600,
    guestsDisplay: '12,600',
    guestsNoteUz: '12 600 xorijiy mehmon',
    officialStar: '5★',
    brandGroup: 'Accor / Rixos',
  },
  {
    rank: 6,
    name: 'Mercure Almaty City Center',
    city: 'Almaty',
    foreignGuests2024: 12200,
    guestsDisplay: '12,200',
    guestsNoteUz: '12 200 xorijiy mehmon',
    officialStar: '4★',
    brandGroup: 'Accor',
  },
  {
    rank: 7,
    name: 'InterContinental Almaty',
    city: 'Almaty',
    foreignGuests2024: 11200,
    guestsDisplay: '11,200',
    guestsNoteUz: '11 200 xorijiy mehmon',
    officialStar: '5★',
    brandGroup: 'IHG Hotels & Resorts',
  },
  {
    rank: 8,
    name: 'Best Western Plus Atakent Park Hotel',
    city: 'Almaty',
    foreignGuests2024: 11200,
    guestsDisplay: '11,200',
    guestsNoteUz: '11 200 xorijiy mehmon',
    officialStar: '4★',
    brandGroup: 'Best Western',
  },
  {
    rank: 9,
    name: 'Rahat Palace Hotel',
    city: 'Almaty',
    foreignGuests2024: 11100,
    guestsDisplay: '11,100',
    guestsNoteUz: '11 100 xorijiy mehmon',
    officialStar: '5★',
    brandGroup: 'Independent Luxury',
  },
  {
    rank: 10,
    name: 'Hilton Astana',
    city: 'Astana',
    foreignGuests2024: null,
    guestsDisplay: 'Unverified',
    guestsNoteUz: 'Mehmonlar soni rasman tasdiqlanmagan',
    officialStar: '5★',
    brandGroup: 'Hilton',
  },
];

export interface NotableProperty {
  name: string;
  city: string;
  brandGroup: string;
  roomsVerified: number | null;
  distinctionUz: string;
  distinctionEn: string;
}

export const NOTABLE_FIVE_HOTELS: NotableProperty[] = [
  {
    name: 'Rixos President Astana',
    city: 'Astana',
    brandGroup: 'Accor / Rixos',
    roomsVerified: null,
    distinctionUz: "WTA 2025 & 2026: Qozog'istonning yetakchi mehmonxonasi",
    distinctionEn: "WTA 2025 & 2026: Kazakhstan's Leading Hotel",
  },
  {
    name: 'The Ritz-Carlton, Astana',
    city: 'Astana',
    brandGroup: 'Marriott International',
    roomsVerified: 157,
    distinctionUz: '157 ta xona va syuit · 1 MICHELIN Key (2026)',
    distinctionEn: '157 rooms & suites · 1 MICHELIN Key (2026)',
  },
  {
    name: 'The St. Regis Astana',
    city: 'Astana',
    brandGroup: 'Marriott International',
    roomsVerified: null,
    distinctionUz: '1 MICHELIN Key (2026) · Poytaxt flagman obyekt',
    distinctionEn: '1 MICHELIN Key (2026) · Capital flagship property',
  },
  {
    name: 'The Ritz-Carlton, Almaty',
    city: 'Almaty',
    brandGroup: 'Marriott International',
    roomsVerified: null,
    distinctionUz: '1 MICHELIN Key (2026) · Esentai Tower majmuasi',
    distinctionEn: '1 MICHELIN Key (2026) · Esentai Tower landmark',
  },
  {
    name: 'DoubleTree by Hilton Almaty',
    city: 'Almaty',
    brandGroup: 'Hilton',
    roomsVerified: null,
    distinctionUz: 'Xalqaro biznes va MICE segmentidagi yetakchi obyekt',
    distinctionEn: 'Key international business & MICE property',
  },
];

export interface AwardRecord {
  hotelName: string;
  city: string;
  awardSystem:
    | 'MICHELIN Key'
    | 'World Travel Awards'
    | 'World Luxury Hotel Awards'
    | 'International Hotel Awards'
    | 'Golden Tree Awards'
    | 'International Travel Awards'
    | 'Other International Awards';
  nomination: string;
  year: string;
  status: 'Winner' | 'Listed / Guide Selection';
  source: string;
}

export const ALL_AWARD_CATEGORIES = [
  'MICHELIN Key',
  'World Travel Awards',
  'World Luxury Hotel Awards',
  'International Hotel Awards',
  'Golden Tree Awards',
  'International Travel Awards',
  'Other International Awards',
] as const;

export const VERIFIED_AWARDS_REGISTRY: AwardRecord[] = [
  {
    hotelName: 'The Veil Hotel',
    city: 'Astana',
    awardSystem: 'MICHELIN Key',
    nomination: '1 MICHELIN Key (Kazakhstan Debut Selection)',
    year: '2026 (Sep)',
    status: 'Winner',
    source: 'MICHELIN Guide Official Selection 2026',
  },
  {
    hotelName: 'The St. Regis Astana',
    city: 'Astana',
    awardSystem: 'MICHELIN Key',
    nomination: '1 MICHELIN Key',
    year: '2026 (Sep)',
    status: 'Winner',
    source: 'MICHELIN Guide Official Selection 2026',
  },
  {
    hotelName: 'The Ritz-Carlton, Astana',
    city: 'Astana',
    awardSystem: 'MICHELIN Key',
    nomination: '1 MICHELIN Key',
    year: '2026 (Sep)',
    status: 'Winner',
    source: 'MICHELIN Guide Official Selection 2026',
  },
  {
    hotelName: 'The Ritz-Carlton, Almaty',
    city: 'Almaty',
    awardSystem: 'MICHELIN Key',
    nomination: '1 MICHELIN Key',
    year: '2026 (Sep)',
    status: 'Winner',
    source: 'MICHELIN Guide Official Selection 2026',
  },
  {
    hotelName: 'Tenir Eco Hotel',
    city: 'Shymbulak, Almaty',
    awardSystem: 'MICHELIN Key',
    nomination: '1 MICHELIN Key',
    year: '2026 (Sep)',
    status: 'Winner',
    source: 'MICHELIN Guide Official Selection 2026',
  },
  {
    hotelName: 'Rixos President Astana',
    city: 'Astana',
    awardSystem: 'World Travel Awards',
    nomination: "Kazakhstan's Leading Hotel",
    year: '2026',
    status: 'Winner',
    source: 'World Travel Awards 2026',
  },
  {
    hotelName: 'Donatello Boutique Hotel',
    city: 'Almaty',
    awardSystem: 'World Travel Awards',
    nomination: "Kazakhstan's Leading Boutique Hotel",
    year: '2026',
    status: 'Winner',
    source: 'World Travel Awards 2026',
  },
  {
    hotelName: 'Wyndham Garden Astana',
    city: 'Astana',
    awardSystem: 'World Travel Awards',
    nomination: "Kazakhstan's Leading Business Hotel",
    year: '2026',
    status: 'Winner',
    source: 'World Travel Awards 2026',
  },
  {
    hotelName: 'Rixos Water World Aktau',
    city: 'Aktau',
    awardSystem: 'World Travel Awards',
    nomination: "Kazakhstan's Leading Resort",
    year: '2026',
    status: 'Winner',
    source: 'World Travel Awards 2026',
  },
  {
    hotelName: 'Rixos President Astana',
    city: 'Astana',
    awardSystem: 'World Travel Awards',
    nomination: "Kazakhstan's Leading Hotel",
    year: '2025',
    status: 'Winner',
    source: 'World Travel Awards 2025',
  },
  {
    hotelName: 'Donatello Boutique Hotel',
    city: 'Almaty',
    awardSystem: 'World Travel Awards',
    nomination: "Kazakhstan's Leading Boutique Hotel",
    year: '2025',
    status: 'Winner',
    source: 'World Travel Awards 2025',
  },
  {
    hotelName: 'Sheraton Astana Hotel',
    city: 'Astana',
    awardSystem: 'World Travel Awards',
    nomination: "Kazakhstan's Leading Business Hotel",
    year: '2025',
    status: 'Winner',
    source: 'World Travel Awards 2025',
  },
  {
    hotelName: 'Rixos Almaty',
    city: 'Almaty',
    awardSystem: 'World Travel Awards',
    nomination: "Kazakhstan's Leading Conference Hotel",
    year: '2025',
    status: 'Winner',
    source: 'World Travel Awards 2025',
  },
  {
    hotelName: 'Rixos Water World Aktau',
    city: 'Aktau',
    awardSystem: 'World Travel Awards',
    nomination: "Kazakhstan's Leading Resort",
    year: '2025',
    status: 'Winner',
    source: 'World Travel Awards 2025',
  },
  {
    hotelName: 'Royal Suite, Rixos President Astana',
    city: 'Astana',
    awardSystem: 'World Travel Awards',
    nomination: "Kazakhstan's Leading Hotel Suite",
    year: '2025',
    status: 'Winner',
    source: 'World Travel Awards 2025',
  },
  {
    hotelName: 'Somerset City Centre Atyrau',
    city: 'Atyrau',
    awardSystem: 'World Travel Awards',
    nomination: "Kazakhstan's Leading Serviced Apartments",
    year: '2025',
    status: 'Winner',
    source: 'World Travel Awards 2025',
  },
];

export const MICHELIN_KEYS_2026 = {
  totalListedInGuide: 14,
  totalKeyWinners: 5,
  announcedMonth: 'September 2026',
  winners: [
    { index: 1, name: 'The Veil Hotel', region: 'Astana', regionUz: 'Ostona', award: '1 MICHELIN Key' },
    { index: 2, name: 'The St. Regis Astana', region: 'Astana', regionUz: 'Ostona', award: '1 MICHELIN Key' },
    { index: 3, name: 'The Ritz-Carlton, Astana', region: 'Astana', regionUz: 'Ostona', award: '1 MICHELIN Key' },
    { index: 4, name: 'The Ritz-Carlton, Almaty', region: 'Almaty', regionUz: 'Almati', award: '1 MICHELIN Key' },
    { index: 5, name: 'Tenir Eco Hotel', region: 'Shymbulak, Almaty', regionUz: 'Shimbulak, Almati', award: '1 MICHELIN Key' },
  ],
  ecoListed: [
    { name: 'Tenir Eco Hotel', location: 'Shymbulak, Almaty (3,200m)', michelinKey: '1 MICHELIN Key (2026)' },
    { name: 'Qazaq Auyl Eco Hotel', location: 'Almaty Region', michelinKey: 'MICHELIN Guide Listed' },
    { name: 'Zvezdnaya Eco-Hotel', location: 'East Kazakhstan / Altai', michelinKey: 'MICHELIN Guide Listed' },
  ],
};

export const ECO_CERTIFICATION_STANDARDS = [
  'Green Key',
  'Green Globe',
  'EarthCheck',
  'LEED',
  'BREEAM',
  'ISO 14001',
  'ISO 50001',
  'GSTC',
] as const;

export const HALAL_CATEGORIES_7 = [
  { id: 'halal-certified', labelEn: 'Halal Certified Hotels', labelUz: 'Halal sertifikatlangan mehmonxonalar' },
  { id: 'muslim-friendly', labelEn: 'Muslim Friendly Hotels', labelUz: 'Muslim-friendly mehmonxonalar' },
  { id: 'crescent-rating', labelEn: 'CrescentRating Certified Hotels', labelUz: 'CrescentRating sertifikatli mehmonxonalar' },
  { id: 'halal-food', labelEn: 'Halal Food Available', labelUz: 'Halol ovqatlanish mavjud' },
  { id: 'halal-restaurants', labelEn: 'Halal Certified Restaurants', labelUz: 'Halol sertifikatli restoranlar' },
  { id: 'alcohol-free', labelEn: 'Alcohol-Free Hotels', labelUz: 'Alkogolsiz mehmonxonalar' },
  { id: 'prayer-facilities', labelEn: 'Prayer Facilities Available', labelUz: 'Namozxona mavjud' },
] as const;

export interface HalalPropertyRecord {
  index: number;
  name: string;
  city: string;
  stars: number;
  categoryIds: string[];
  halalCertificateStatusUz: string;
  halalCertificateStatusEn: string;
  halalDiningUz: string;
  halalDiningEn: string;
  prayerFacilityStatusUz: string;
  prayerFacilityStatusEn: string;
  source: string;
}

export const HALAL_FRIENDLY_ALMATY: HalalPropertyRecord[] = [
  {
    index: 1,
    name: 'The Plaza Hotel',
    city: 'Almaty',
    stars: 4,
    categoryIds: ['muslim-friendly', 'halal-food'],
    halalCertificateStatusUz: 'Halol sertifikat bergan tashkilot ochiqlanmagan (Halal-friendly maqomi)',
    halalCertificateStatusEn: 'Issuer organization not specified in dataset (Halal-friendly profile)',
    halalDiningUz: 'Barcha taomlari halal',
    halalDiningEn: 'All dishes halal',
    prayerFacilityStatusUz: 'Rasmiy jadvalda ko‘rsatilmagan',
    prayerFacilityStatusEn: 'Not specified in source table',
    source: 'Kazakhstan Halal-Friendly Hospitality Registry (Almaty)',
  },
  {
    index: 2,
    name: 'Grand Mildom Hotel',
    city: 'Almaty',
    stars: 3,
    categoryIds: ['muslim-friendly', 'halal-food'],
    halalCertificateStatusUz: 'Halol sertifikat bergan tashkilot ochiqlanmagan (Halal-friendly maqomi)',
    halalCertificateStatusEn: 'Issuer organization not specified in dataset (Halal-friendly profile)',
    halalDiningUz: 'Ayrim halal taomlar mavjud',
    halalDiningEn: 'Selected halal dishes available',
    prayerFacilityStatusUz: 'Rasmiy jadvalda ko‘rsatilmagan',
    prayerFacilityStatusEn: 'Not specified in source table',
    source: 'Kazakhstan Halal-Friendly Hospitality Registry (Almaty)',
  },
  {
    index: 3,
    name: 'Opera Apartments',
    city: 'Almaty',
    stars: 4,
    categoryIds: ['muslim-friendly', 'alcohol-free', 'halal-food'],
    halalCertificateStatusUz: 'Alkogolsiz obyekt (rasmiy halol sertifikati alohida ko‘rsatilmagan)',
    halalCertificateStatusEn: 'Alcohol-free property (separate halal certificate not listed)',
    halalDiningUz: 'Halal ovqat yaqin atrofda, alkogolsiz obyekt',
    halalDiningEn: 'Halal food nearby, alcohol-free property',
    prayerFacilityStatusUz: 'Rasmiy jadvalda ko‘rsatilmagan',
    prayerFacilityStatusEn: 'Not specified in source table',
    source: 'Kazakhstan Halal-Friendly Hospitality Registry (Almaty)',
  },
  {
    index: 4,
    name: 'Swissôtel Wellness Resort Alatau Almaty',
    city: 'Almaty',
    stars: 5,
    categoryIds: ['muslim-friendly', 'halal-food'],
    halalCertificateStatusUz: 'Halol sertifikat bergan tashkilot ochiqlanmagan (Halal-friendly menyu)',
    halalCertificateStatusEn: 'Issuer organization not specified in dataset (Halal menu options)',
    halalDiningUz: 'Restoran menyusida halal taom variantlari',
    halalDiningEn: 'Halal dish options on restaurant menu',
    prayerFacilityStatusUz: 'Rasmiy jadvalda ko‘rsatilmagan',
    prayerFacilityStatusEn: 'Not specified in source table',
    source: 'Kazakhstan Halal-Friendly Hospitality Registry (Almaty)',
  },
];

export const WORLD_TRAVEL_AWARDS = {
  y2025: [
    { category: "Kazakhstan's Leading Hotel", winner: 'Rixos President Astana' },
    { category: 'Leading Boutique Hotel', winner: 'Donatello Boutique Hotel' },
    { category: 'Leading Business Hotel', winner: 'Sheraton Astana Hotel' },
    { category: 'Leading Conference Hotel', winner: 'Rixos Almaty' },
    { category: 'Leading Resort', winner: 'Rixos Water World Aktau' },
    { category: 'Leading Hotel Suite', winner: 'Royal Suite, Rixos President Astana' },
    { category: 'Leading Serviced Apartments', winner: 'Somerset City Centre Atyrau' },
  ],
  y2026: [
    { category: "Kazakhstan's Leading Hotel", winner: 'Rixos President Astana' },
    { category: 'Leading Boutique Hotel', winner: 'Donatello Boutique Hotel' },
    { category: 'Leading Business Hotel', winner: 'Wyndham Garden Astana' },
    { category: 'Leading Resort', winner: 'Rixos Water World Aktau' },
  ],
};

export const ADMINISTRATIVE_TERRITORIES = {
  republicanCities: ['Astana', 'Almaty', 'Shymkent'],
  regions17: [
    'Abai', 'Akmola', 'Aktobe', 'Almaty Region', 'Atyrau', 'East Kazakhstan',
    'Jambyl', 'Jetisu', 'Karaganda', 'Kostanay', 'Kyzylorda', 'Mangystau',
    'North Kazakhstan', 'Pavlodar', 'Turkistan', 'Ulytau', 'West Kazakhstan',
  ],
};

export interface ResortClusterQ1_2026 {
  id: string;
  nameUz: string;
  nameEn: string;
  regionUz: string;
  regionEn: string;
  visitorsThousands: number;
  coords: { x: number; y: number };
  focusUz: string;
  focusEn: string;
}

export const RESORT_CLUSTERS_Q1_2026: ResortClusterQ1_2026[] = [
  {
    id: 'almaty-mountain',
    nameUz: 'Almati tog‘ klasteri',
    nameEn: 'Almaty Mountain Cluster',
    regionUz: 'Almati shahri va viloyati',
    regionEn: 'Almaty & Trans-Ili Alatau',
    visitorsThousands: 509.3,
    coords: { x: 64, y: 74 },
    focusUz: 'Tog‘, chang‘i, ekoturizm va shahar mehmondo‘stligi',
    focusEn: 'Alpine, winter ski, ecotourism & urban hospitality',
  },
  {
    id: 'shchuchinsk-borovoe',
    nameUz: 'Shuchinsk–Borovoye kurort zonasi',
    nameEn: 'Shchuchinsk–Borovoe Resort Zone',
    regionUz: 'Aqmola viloyati',
    regionEn: 'Akmola Region',
    visitorsThousands: 116.7,
    coords: { x: 54, y: 24 },
    focusUz: 'Sog‘lomlashtirish, sanatoriya va ko‘l bo‘yi dam olishi',
    focusEn: 'Wellness, sanatoriums & lakeside recreation',
  },
  {
    id: 'mangystau',
    nameUz: 'Mang‘istau kurort hududi',
    nameEn: 'Mangystau Resort Area',
    regionUz: 'Mang‘istau viloyati (Kaspiy)',
    regionEn: 'Mangystau / Caspian Coast',
    visitorsThousands: 53.3,
    coords: { x: 16, y: 69 },
    focusUz: 'Plyaj kurortlari, Bozjyra va sarguzasht geologiya marshrutlari',
    focusEn: 'Caspian beach resorts, Bozjyra & desert geology expeditions',
  },
  {
    id: 'turkistan',
    nameUz: 'Turkiston turistik hududi',
    nameEn: 'Turkistan Tourist Zone',
    regionUz: 'Turkiston viloyati',
    regionEn: 'Turkistan Region',
    visitorsThousands: 39.4,
    coords: { x: 47, y: 79 },
    focusUz: 'Tarixiy-madaniy meros va ziyorat turizmi',
    focusEn: 'Cultural heritage, Timurid architecture & pilgrimage',
  },
  {
    id: 'altai',
    nameUz: 'Altay kurort hududi',
    nameEn: 'Altai Resort Area',
    regionUz: 'Sharqiy Qozog‘iston',
    regionEn: 'East Kazakhstan',
    visitorsThousands: 30.3,
    coords: { x: 84, y: 40 },
    focusUz: 'Ekoturizm, pantoterapiya va tog‘-o‘rmon qo‘riqxonalari',
    focusEn: 'Ecotourism, alpine wellness & protected nature reserves',
  },
];

export interface RegionalMapHub {
  id: string;
  nameUz: string;
  nameEn: string;
  x: number;
  y: number;
  cmwpBrandedHotels?: number;
  cmwpBrandedRooms?: number;
  q1VisitorsThousands?: number;
  highlightUz: string;
  highlightEn: string;
}

export const KAZAKHSTAN_MAP_HUBS: RegionalMapHub[] = [
  {
    id: 'astana',
    nameUz: 'Ostona',
    nameEn: 'Astana',
    x: 56,
    y: 33,
    cmwpBrandedHotels: 15,
    cmwpBrandedRooms: 2640,
    highlightUz: '15 xalqaro brend · 2 640 xona (CMWP) · 3 MICHELIN Key',
    highlightEn: '15 branded hotels · 2,640 rooms (CMWP) · 3 MICHELIN Keys',
  },
  {
    id: 'almaty',
    nameUz: 'Almati',
    nameEn: 'Almaty',
    x: 64,
    y: 74,
    cmwpBrandedHotels: 15,
    cmwpBrandedRooms: 2546,
    q1VisitorsThousands: 509.3,
    highlightUz: '509,3 ming Q1 mehmon · 15 xalqaro brend · 2 546 xona',
    highlightEn: '509.3k Q1 2026 visitors · 15 branded hotels · 2,546 rooms',
  },
  {
    id: 'aktau',
    nameUz: 'Aktau / Mang‘istau',
    nameEn: 'Aktau / Mangystau',
    x: 16,
    y: 69,
    cmwpBrandedHotels: 3,
    cmwpBrandedRooms: 693,
    q1VisitorsThousands: 53.3,
    highlightUz: '53,3 ming Q1 mehmon · 3 xalqaro brend · 693 xona',
    highlightEn: '53.3k Q1 2026 visitors · 3 branded hotels · 693 rooms',
  },
  {
    id: 'borovoe',
    nameUz: 'Shuchinsk–Borovoye',
    nameEn: 'Shchuchinsk–Borovoe',
    x: 54,
    y: 23,
    q1VisitorsThousands: 116.7,
    highlightUz: '116,7 ming Q1 2026 mehmon · Shimoliy kurort klasteri',
    highlightEn: '116.7k Q1 2026 visitors · Northern lake resort cluster',
  },
  {
    id: 'turkistan',
    nameUz: 'Turkiston',
    nameEn: 'Turkistan',
    x: 47,
    y: 79,
    q1VisitorsThousands: 39.4,
    highlightUz: '39,4 ming Q1 2026 mehmon · Ipak yo‘li madaniy markazi',
    highlightEn: '39.4k Q1 2026 visitors · Silk Road heritage center',
  },
  {
    id: 'altai',
    nameUz: 'Altay (O‘skemen)',
    nameEn: 'Altai (East KZ)',
    x: 84,
    y: 40,
    q1VisitorsThousands: 30.3,
    highlightUz: '30,3 ming Q1 2026 mehmon · Sharqiy tog‘ va eko-hudud',
    highlightEn: '30.3k Q1 2026 visitors · Eastern alpine & eco cluster',
  },
];

export interface TourismDirectionProfile {
  id: number;
  nameUz: string;
  nameEn: string;
  anchorRegionsUz: string;
  anchorRegionsEn: string;
  verifiedEvidenceUz: string;
  verifiedEvidenceEn: string;
  disaggregatedStatusUz: string;
  disaggregatedStatusEn: string;
}

export const TOURISM_DIRECTIONS_12: TourismDirectionProfile[] = [
  {
    id: 1,
    nameUz: 'Ekoturizm',
    nameEn: 'Ecotourism',
    anchorRegionsUz: 'Almati tog‘lari, Altay, Mang‘istau',
    anchorRegionsEn: 'Almaty Mountains, Altai, Mangystau',
    verifiedEvidenceUz: 'MICHELIN Guide ro‘yxatida 3 ta eko-mehmonxona (Tenir Eco, Qazaq Auyl, Zvezdnaya)',
    verifiedEvidenceEn: '3 eco-named properties in MICHELIN Guide (Tenir Eco, Qazaq Auyl, Zvezdnaya)',
  },
  {
    id: 2,
    nameUz: 'Madaniy turizm',
    nameEn: 'Cultural Tourism',
    anchorRegionsUz: 'Turkiston, Almati, Ostona',
    anchorRegionsEn: 'Turkistan, Almaty, Astana',
    verifiedEvidenceUz: 'Turkiston zonasi: 2026 Q1 da 39,4 ming mehmon',
    verifiedEvidenceEn: 'Turkistan Tourist Zone: 39.4k visitors in Q1 2026',
  },
  {
    id: 3,
    nameUz: 'Tarixiy turizm',
    nameEn: 'Historical Tourism',
    anchorRegionsUz: 'Turkiston, O‘tror, Taraz, Mang‘istau',
    anchorRegionsEn: 'Turkistan, Otrar, Taraz, Mangystau',
    verifiedEvidenceUz: 'UNESCO va Buyuk Ipak yo‘li me’moriy majmualari',
    verifiedEvidenceEn: 'UNESCO & Silk Road architectural heritage corridors',
  },
  {
    id: 4,
    nameUz: 'Sarguzasht turizmi',
    nameEn: 'Adventure Tourism',
    anchorRegionsUz: 'Mang‘istau (Bozjyra), Charyn, Altay',
    anchorRegionsEn: 'Mangystau (Bozjyra), Charyn, Altai',
    verifiedEvidenceUz: 'Mang‘istau zonasi: 2026 Q1 da 53,3 ming mehmon',
    verifiedEvidenceEn: 'Mangystau zone: 53.3k visitors in Q1 2026',
  },
  {
    id: 5,
    nameUz: 'Tog‘ turizmi',
    nameEn: 'Mountain Tourism',
    anchorRegionsUz: 'Almati tog‘ klasteri, Altay',
    anchorRegionsEn: 'Almaty Mountain Cluster, Altai',
    verifiedEvidenceUz: 'Almati tog‘ klasteri: 2026 Q1 da 509,3 ming mehmon (#1)',
    verifiedEvidenceEn: 'Almaty Mountain Cluster: 509.3k visitors in Q1 2026 (#1)',
  },
  {
    id: 6,
    nameUz: 'Qishki turizm',
    nameEn: 'Winter Tourism',
    anchorRegionsUz: 'Shimbulak, Oi-Qaragai, Altay Alps',
    anchorRegionsEn: 'Shymbulak, Oi-Qaragai, Altai Alps',
    verifiedEvidenceUz: 'Tenir Eco Hotel (Shimbulak) — 1 MICHELIN Key (2026)',
    verifiedEvidenceEn: 'Tenir Eco Hotel (Shymbulak) — 1 MICHELIN Key (2026)',
  },
  {
    id: 7,
    nameUz: 'Sog‘lomlashtirish turizmi',
    nameEn: 'Wellness & Health Tourism',
    anchorRegionsUz: 'Shuchinsk–Borovoye, Alatau, Saryag‘ash',
    anchorRegionsEn: 'Shchuchinsk–Borovoe, Alatau, Saryagash',
    verifiedEvidenceUz: 'Borovoye: 116,7 ming mehmon Q1 · 129 dam olish uyi (2025 9M, +34,4%)',
    verifiedEvidenceEn: 'Borovoe: 116.7k Q1 visitors · 129 holiday homes (2025 9M, +34.4%)',
  },
  {
    id: 8,
    nameUz: 'Biznes turizmi',
    nameEn: 'Business Tourism',
    anchorRegionsUz: 'Ostona, Almati, Atirau',
    anchorRegionsEn: 'Astana, Almaty, Atyrau',
    verifiedEvidenceUz: 'WTA Leading Business Hotel: Sheraton Astana (2025), Wyndham Garden Astana (2026)',
    verifiedEvidenceEn: 'WTA Leading Business Hotel: Sheraton Astana (2025), Wyndham Garden Astana (2026)',
  },
  {
    id: 9,
    nameUz: 'MICE turizmi',
    nameEn: 'MICE Tourism',
    anchorRegionsUz: 'Ostona, Almati',
    anchorRegionsEn: 'Astana, Almaty',
    verifiedEvidenceUz: 'WTA 2025 Leading Conference Hotel: Rixos Almaty · 5,186 brend xonasi Ostona+Almati',
    verifiedEvidenceEn: 'WTA 2025 Leading Conference Hotel: Rixos Almaty · 5,186 branded rooms Astana+Almaty',
  },
  {
    id: 10,
    nameUz: 'Ziyorat turizmi',
    nameEn: 'Pilgrimage Tourism',
    anchorRegionsUz: 'Turkiston (Ahmad Yassaviy), Mang‘istau',
    anchorRegionsEn: 'Turkistan (Yasawi Mausoleum), Mangystau',
    verifiedEvidenceUz: 'Turkiston zonasi: 39,4 ming mehmon Q1 · Almatida 4 ta tasdiqlangan Halal mehmonxona',
    verifiedEvidenceEn: 'Turkistan: 39.4k Q1 visitors · 4 documented Halal-friendly hotels in Almaty',
  },
  {
    id: 11,
    nameUz: 'Plyaj turizmi',
    nameEn: 'Beach Tourism',
    anchorRegionsUz: 'Kaspiy sohili (Aktau), Alakol, Balxash',
    anchorRegionsEn: 'Caspian Coast (Aktau), Alakol, Balkhash',
    verifiedEvidenceUz: 'Rixos Water World Aktau: 14 500+ xorijiy mehmon (2024) & WTA Leading Resort 2025–2026',
    verifiedEvidenceEn: 'Rixos Water World Aktau: 14,500+ foreign guests (2024) & WTA Leading Resort 2025–2026',
  },
  {
    id: 12,
    nameUz: 'Qishloq turizmi',
    nameEn: 'Rural & Agrotourism',
    anchorRegionsUz: 'Almati viloyati, Aqmola, Sharqiy Qozog‘iston',
    anchorRegionsEn: 'Almaty Region, Akmola, East Kazakhstan',
    verifiedEvidenceUz: 'Uylar va kottejlar segmenti: 1 470 ta obyekt (2025 9M, +19,8%)',
    verifiedEvidenceEn: 'Houses & cottages segment: 1,470 properties (2025 9M, +19.8%)',
  },
].map((item) => ({
  ...item,
  disaggregatedStatusUz: 'Yagona rasmiy BNS foiz ulushi ochiqlanmagan',
  disaggregatedStatusEn: 'Disaggregated national % share not published by BNS',
}));

export const INBOUND_METHODOLOGY_TIERS_2025 = [
  {
    tier: 'Tier A',
    labelUz: 'Qozog‘istonga tashrif buyurgan xorijiy fuqarolar (jami chegara oqimi)',
    labelEn: 'Foreign Citizen Arrivals (Total Border Crossings)',
    valueMillion: 15.7,
    methodologyUz: 'Chegara nazorati bo‘yicha barcha maqsaddagi kirishlar (tranzit, ish, xususiy, turizm).',
    methodologyEn: 'All cross-border entries by foreign passport holders across all travel purposes.',
  },
  {
    tier: 'Tier B',
    labelUz: 'Turistik maqsadda kelgan xorijiy tashrif buyuruvchilar',
    labelEn: 'Foreign Visitors with Tourist Purpose',
    valueMillion: 11.1,
    methodologyUz: 'UNWTO metodologiyasiga mos turistik maqsaddagi kirishlar (shaxsiy/dam olish/ishbilarmonlik).',
    methodologyEn: 'Inbound arrivals classified under tourism purpose (excluding transit/employment).',
  },
  {
    tier: 'Tier C',
    labelUz: 'Joylashtirish vositalarida rasman xizmat ko‘rsatilgan xorijiy mehmonlar',
    labelEn: 'Foreign Guests Registered in Accommodation Facilities',
    valueMillion: 1.43,
    methodologyUz: 'Mehmonxona, xostel va kurortlarda rasman ro‘yxatga olingan norezident mehmonlar.',
    methodologyEn: 'Non-resident guests formally checked into licensed accommodation facilities.',
  },
];

export const ECONOMICS_TSA_2024 = {
  period: '2024 Tourism Satellite Account (TSA)',
  source: 'Bureau of National Statistics — Tourism Satellite Account 2024',
  internalConsumptionBlnKzt: 3162.8,
  internalExpenditureBlnKzt: 2603.8,
  inboundExpenditureBlnKzt: 1324.9,
  domesticExpenditureBlnKzt: 1278.9,
  nonResidentSharePct: 50.9,
  residentSharePct: 49.1,
};

export const ECONOMICS_2025_OPERATIONAL = {
  period: '2025 Operational Indicators',
  source: 'Prime Minister Official Release & BNS 2025',
  accommodationRevenueBlnKzt: 350.6,
  tourismInvestmentsExactBlnKzt: 1256.9,
  tourismInvestmentsHeadlineLabel: '>1.3 trln KZT (1,256.9 mlrd KZT rasmiy)',
  domesticTouristSpendingTlnKzt: 1.1,
};
