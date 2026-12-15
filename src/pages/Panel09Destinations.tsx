import { useEffect, useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { X, ZoomIn } from 'lucide-react';
import { MEDIA_ASSETS } from '../assets/media';
import { KazakhstanMap } from '../components/KazakhstanMap';
import { useApp } from '../context/AppContext';
import {
  ADMINISTRATIVE_TERRITORIES,
  ANNUAL_TOURISM_SERIES,
  INBOUND_METHODOLOGY_TIERS_2025,
  RESORT_CLUSTERS_Q1_2026,
  TOURISM_DIRECTIONS_12,
} from '../data/tourismData';

const GALLERY_ITEMS = [
  {
    src: MEDIA_ASSETS.destAlmatyMountains,
    titleUz: 'Almati tog‘ klasteri · Shimbulak',
    titleEn: 'Almaty Mountain Cluster · Shymbulak',
    stat: '509.3k Q1 2026',
  },
  {
    src: MEDIA_ASSETS.destMangystauCanyon,
    titleUz: 'Mang‘istau · Bozjyra kanyoni',
    titleEn: 'Mangystau · Bozjyra Limestone Canyon',
    stat: '53.3k Q1 2026',
  },
  {
    src: MEDIA_ASSETS.destTurkistanMausoleum,
    titleUz: 'Turkiston · Ipak yo‘li me’morchiligi',
    titleEn: 'Turkistan · Silk Road Architecture',
    stat: '39.4k Q1 2026',
  },
  {
    src: MEDIA_ASSETS.heroAstanaSkyline,
    titleUz: 'Ostona · Zamonaviy poytaxt silueti',
    titleEn: 'Astana · Modern Capital Horizon',
    stat: '2,640 Branded Keys',
  },
];

export function Panel09Destinations() {
  const { lang } = useApp();
  const [clusterFilter, setClusterFilter] = useState('all');
  const [sectorQuery, setSectorQuery] = useState('');
  const [lightboxImg, setLightboxImg] = useState<(typeof GALLERY_ITEMS)[number] | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!lightboxImg) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxImg(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxImg]);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!lightboxImg) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxImg(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxImg]);

  const filteredClusters = useMemo(() => {
    if (clusterFilter === 'all') return RESORT_CLUSTERS_Q1_2026;
    return RESORT_CLUSTERS_Q1_2026.filter((c) => c.id === clusterFilter);
  }, [clusterFilter]);

  const filteredSectors = useMemo(() => {
    const q = sectorQuery.trim().toLowerCase();
    if (!q) return TOURISM_DIRECTIONS_12;
    return TOURISM_DIRECTIONS_12.filter(
      (s) =>
        s.nameUz.toLowerCase().includes(q) ||
        s.nameEn.toLowerCase().includes(q) ||
        s.anchorRegionsEn.toLowerCase().includes(q)
    );
  }, [sectorQuery]);

  const foreignTrajectory = ANNUAL_TOURISM_SERIES.map((d) => ({
    year: d.year,
    foreignK: Math.round(d.foreignAccommodated / 1000),
  }));

  return (
    <div className="bg-[#FFFFFF] py-12">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#241A2E]/12">
          <div>
            <p className="text-xs font-stats uppercase tracking-widest text-[#672F46]">
              PANEL 08 · 17 Regions + 3 Cities · Q1 2026 Resorts · 12 Sectors · Inbound Flows
            </p>
            <h1 className="mt-2 text-3xl sm:text-5xl font-editorial font-semibold text-[#241A2E]">
              {lang === 'uz'
                ? 'Turistik hududlar, destinatsiyalar va mintaqaviy tahlil'
                : 'Tourism Destinations, Regional Statistics & Inbound Flows'}
            </h1>
          </div>
          <span className="text-xs font-stats text-[#25252B]/65">
            Q1 2026 (Jan–Mar) · BNS 2020–2025
          </span>
        </div>

        {/* Administrative Structure: 17 Regions & 3 Republican Cities */}
        <div className="border border-[#241A2E]/12 bg-[#F7F3ED] p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="text-2xl font-editorial font-semibold text-[#241A2E]">
              {lang === 'uz'
                ? 'Ma’muriy-hududiy tuzilma: 17 ta viloyat va 3 ta respublika shahri'
                : 'Administrative Geography: 17 Regions & 3 Republican Cities'}
            </h2>
            <span className="text-xs font-stats text-[#672F46]">
              {ADMINISTRATIVE_TERRITORIES.republicanCities.join(' · ')}
            </span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            {ADMINISTRATIVE_TERRITORIES.republicanCities.map((city) => (
              <span key={city} className="px-2.5 py-1 bg-[#241A2E] text-white font-stats">
                {city}
              </span>
            ))}
            {ADMINISTRATIVE_TERRITORIES.regions17.map((reg) => (
              <span key={reg} className="px-2.5 py-1 bg-white border border-[#241A2E]/12 text-[#25252B]">
                {reg}
              </span>
            ))}
          </div>
        </div>

        {/* Interactive Map + Q1 2026 Resort Clusters */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div className="xl:col-span-3 border border-[#241A2E]/12 bg-[#F7F3ED] p-5">
            <p className="text-xs font-stats uppercase tracking-widest text-[#672F46] mb-3">
              Q1 2026 · {lang === 'uz' ? 'Kurort klasterlari' : 'Resort Clusters'}
            </p>
            <div className="space-y-1.5">
              <button
                type="button"
                onClick={() => setClusterFilter('all')}
                className={`w-full text-left px-3 py-2 text-xs font-medium cursor-pointer ${
                  clusterFilter === 'all'
                    ? 'bg-[#241A2E] text-white'
                    : 'bg-white text-[#25252B] border border-[#241A2E]/10'
                }`}
              >
                {lang === 'uz' ? 'Barcha 5 kurort hududi' : 'All 5 Resort Zones'}
              </button>
              {RESORT_CLUSTERS_Q1_2026.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setClusterFilter(c.id)}
                  className={`w-full text-left px-3 py-2 text-xs font-medium cursor-pointer flex justify-between gap-2 ${
                    clusterFilter === c.id
                      ? 'bg-[#241A2E] text-white'
                      : 'bg-white text-[#25252B] border border-[#241A2E]/10'
                  }`}
                >
                  <span className="truncate">{lang === 'uz' ? c.nameUz : c.nameEn}</span>
                  <span className="font-stats shrink-0">{c.visitorsThousands}k</span>
                </button>
              ))}
            </div>
          </div>

          <div className="xl:col-span-9">
            <KazakhstanMap mode="resorts" />
          </div>
        </div>

        {/* Q1 2026 Resort Bar Chart + Ranked List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 border border-[#241A2E]/12 p-6">
            <h2 className="text-2xl font-editorial font-semibold text-[#241A2E]">
              {lang === 'uz'
                ? '2026-yil I chorak kurort hududlari statistikasi (ming mehmon)'
                : 'Q1 2026 Top Resort Areas (Thousand Visitors)'}
            </h2>
            <div className="h-64 mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={filteredClusters.map((c) => ({
                    name: lang === 'uz' ? c.nameUz : c.nameEn,
                    visitors: c.visitorsThousands,
                  }))}
                  margin={{ top: 10, right: 20, left: -10, bottom: 10 }}
                >
                  <CartesianGrid stroke="rgba(36,26,46,0.08)" strokeDasharray="3 3" />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#241A2E' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#25252B' }} unit="k" />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#241A2E', border: 'none', color: '#FFFFFF', fontSize: '12px' }}
                    formatter={(v) => [`${v ?? ''}k`, lang === 'uz' ? 'Mehmonlar' : 'Visitors']}
                  />
                  <Bar dataKey="visitors" fill="#672F46" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:col-span-5 border border-[#241A2E]/12 divide-y divide-[#241A2E]/10">
            {filteredClusters.map((c, idx) => (
              <div key={c.id} className="p-4 flex justify-between gap-4">
                <div>
                  <p className="text-xs font-stats text-[#672F46]">
                    0{idx + 1} · {lang === 'uz' ? c.regionUz : c.regionEn}
                  </p>
                  <p className="font-editorial text-xl font-semibold text-[#241A2E]">
                    {lang === 'uz' ? c.nameUz : c.nameEn}
                  </p>
                  <p className="text-xs text-[#25252B]/70 mt-0.5">
                    {lang === 'uz' ? c.focusUz : c.focusEn}
                  </p>
                </div>
                <span className="font-stats text-lg font-semibold text-[#241A2E] shrink-0">
                  {c.visitorsThousands}k
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Inbound Visitor Flows Methodological Separation (Preserved from Page 10) */}
        <div className="border border-[#241A2E]/12 bg-[#241A2E] text-white p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-stats uppercase tracking-widest text-[#E07A68]">
                {lang === 'uz' ? 'Xalqaro kirish oqimlari · 2025' : 'International Inbound Flows · 2025'}
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-editorial font-semibold">
                {lang === 'uz'
                  ? '3 ta alohida metodologik ko‘rsatkich va 2020–2025 dinamikasi'
                  : '3 Distinct Inbound Tiers & 2020–2025 Foreign Guest Trajectory'}
              </h2>
              <div className="mt-5 space-y-3">
                {INBOUND_METHODOLOGY_TIERS_2025.map((tier) => (
                  <div key={tier.tier} className="p-3.5 bg-[#39283F] border border-white/10 flex justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold text-white">
                        {tier.tier} · {lang === 'uz' ? tier.labelUz : tier.labelEn}
                      </p>
                      <p className="text-[11px] text-[#C69A9A] mt-0.5">
                        {lang === 'uz' ? tier.methodologyUz : tier.methodologyEn}
                      </p>
                    </div>
                    <span className="font-stats text-xl font-semibold text-[#E07A68] shrink-0">
                      {tier.valueMillion}M
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#FFFFFF] text-[#241A2E] p-5">
              <p className="text-xs font-stats text-[#672F46] uppercase">
                2020–2025 · {lang === 'uz' ? 'Joylashtirilgan xorijiy mehmonlar (ming)' : 'Accommodated Foreign Guests (k)'}
              </p>
              <div className="h-56 mt-3">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={foreignTrajectory} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
                    <CartesianGrid stroke="rgba(36,26,46,0.08)" strokeDasharray="3 3" />
                    <XAxis dataKey="year" tick={{ fontSize: 11, fill: '#241A2E' }} />
                    <YAxis tick={{ fontSize: 11, fill: '#25252B' }} unit="k" />
                    <Tooltip contentStyle={{ backgroundColor: '#241A2E', border: 'none', color: '#FFFFFF', fontSize: '12px' }} />
                    <Line type="monotone" dataKey="foreignK" stroke="#E07A68" strokeWidth={2.8} dot={{ r: 4, fill: '#241A2E' }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* 12 Tourism Sectors */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[#241A2E]/12">
            <div>
              <h2 className="text-2xl sm:text-3xl font-editorial font-semibold text-[#241A2E]">
                {lang === 'uz' ? '12 ta turizm yo‘nalishi va tasdiqlangan dalillar' : '12 Tourism Sectors & Verified Anchors'}
              </h2>
            </div>
            <input
              type="text"
              value={sectorQuery}
              onChange={(e) => setSectorQuery(e.target.value)}
              placeholder={lang === 'uz' ? 'Yo‘nalish qidirish...' : 'Filter sector...'}
              className="px-3.5 py-2 text-xs bg-[#F7F3ED] border border-[#241A2E]/15 w-full md:w-64 focus:outline-none focus:border-[#672F46]"
            />
          </div>

          {filteredSectors.length === 0 ? (
            <div className="mt-6 border border-[#241A2E]/12 p-10 text-center bg-[#FFFFFF]">
              <p className="font-editorial text-xl font-semibold text-[#241A2E]">
                {lang === 'uz'
                  ? 'Mos turizm yo‘nalishi topilmadi'
                  : 'No matching tourism sector found'}
              </p>
              <button
                type="button"
                onClick={() => setSectorQuery('')}
                className="mt-3 px-4 py-1.5 text-xs font-medium bg-[#241A2E] text-white cursor-pointer hover:bg-[#672F46]"
              >
                {lang === 'uz' ? 'Qidiruvni tozalash' : 'Clear search'}
              </button>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredSectors.map((sector) => (
                <div key={sector.id} className="border border-[#241A2E]/12 p-5 bg-[#F7F3ED]/40 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between text-xs font-stats text-[#672F46]">
                      <span>{String(sector.id).padStart(2, '0')}</span>
                      <span className="truncate max-w-[200px]">
                        {lang === 'uz' ? sector.anchorRegionsUz : sector.anchorRegionsEn}
                      </span>
                    </div>
                    <h3 className="mt-2 font-editorial text-xl font-semibold text-[#241A2E]">
                      {lang === 'uz' ? sector.nameUz : sector.nameEn}
                    </h3>
                    <p className="mt-2 text-xs text-[#25252B]/80">
                      {lang === 'uz' ? sector.verifiedEvidenceUz : sector.verifiedEvidenceEn}
                    </p>
                  </div>
                  <p className="mt-3 pt-2.5 border-t border-[#241A2E]/10 text-[11px] font-stats text-[#25252B]/60">
                    {lang === 'uz' ? sector.disaggregatedStatusUz : sector.disaggregatedStatusEn}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Visual Gallery with Zoom */}
        <div>
          <h2 className="text-2xl font-editorial font-semibold text-[#241A2E] mb-4">
            {lang === 'uz' ? 'Destinatsiyalar vizual galereyasi' : 'Destination Visual Gallery'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {GALLERY_ITEMS.map((item) => (
              <button
                key={item.titleEn}
                type="button"
                onClick={() => setLightboxImg(item)}
                className="group text-left border border-[#241A2E]/12 bg-[#FFFFFF] overflow-hidden cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden relative bg-[#241A2E]">
                  {!failedImages[item.titleEn] && (
                    <img
                      src={item.src}
                      alt={lang === 'uz' ? item.titleUz : item.titleEn}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [item.titleEn]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                  <span className="absolute top-3 right-3 p-2 bg-[#241A2E]/75 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-xs font-stats text-[#672F46]">{item.stat}</p>
                  <p className="font-editorial text-lg font-semibold text-[#241A2E] mt-0.5">
                    {lang === 'uz' ? item.titleUz : item.titleEn}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 bg-[#241A2E]/90 flex items-center justify-center p-4"
          onClick={() => setLightboxImg(null)}
        >
          <div className="max-w-4xl w-full bg-[#FFFFFF]" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-5 py-3 border-b border-[#241A2E]/12">
              <div>
                <p className="text-xs font-stats text-[#672F46]">{lightboxImg.stat}</p>
                <p className="font-editorial text-xl font-semibold text-[#241A2E]">
                  {lang === 'uz' ? lightboxImg.titleUz : lightboxImg.titleEn}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxImg(null)}
                aria-label="Close image preview"
                className="p-2 text-[#241A2E] hover:bg-[#F7F3ED] cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <img
              src={lightboxImg.src}
              alt={lang === 'uz' ? lightboxImg.titleUz : lightboxImg.titleEn}
              referrerPolicy="no-referrer"
              className="w-full max-h-[75vh] object-cover"
            />
          </div>
        </div>
      )}
    </div>
  );
}
