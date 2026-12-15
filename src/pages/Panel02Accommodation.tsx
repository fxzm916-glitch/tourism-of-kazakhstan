import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { MEDIA_ASSETS } from '../assets/media';
import { KazakhstanMap } from '../components/KazakhstanMap';
import { useApp } from '../context/AppContext';
import {
  ACCOMMODATION_9M_TOTALS,
  ACCOMMODATION_CATEGORIES_15,
  ACCOMMODATION_TYPES_9M,
  ANNUAL_TOURISM_SERIES,
} from '../data/tourismData';

const HERO_SLIDES = [
  {
    src: MEDIA_ASSETS.heroAstanaSkyline,
    captionUz: 'Ostona · Zamonaviy me’moriy siluet',
    captionEn: 'Astana · Architectural Skyline at Dusk',
  },
  {
    src: MEDIA_ASSETS.destAlmatyMountains,
    captionUz: 'Almati · Trans-Ili Alatau tog‘ klasteri',
    captionEn: 'Almaty · Trans-Ili Alatau Mountain Cluster',
  },
  {
    src: MEDIA_ASSETS.destMangystauCanyon,
    captionUz: 'Mang‘istau · Bozjyra ohaktosh kanyoni',
    captionEn: 'Mangystau · Bozjyra Limestone Canyon',
  },
];

export function Panel02Accommodation() {
  const { lang, t } = useApp();
  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLDivElement>(null);
  const [slideIdx, setSlideIdx] = useState(0);
  const [failedSlides, setFailedSlides] = useState<Record<string, boolean>>({});
  const [searchCat, setSearchCat] = useState('');
  const [bucketFilter, setBucketFilter] = useState<'all' | 'itemized' | 'grouped'>('all');

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const imageParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [prefersReducedMotion]);

  const filtered15 = useMemo(() => {
    const q = searchCat.trim().toLowerCase();
    return ACCOMMODATION_CATEGORIES_15.filter((item) => {
      const matchesQuery =
        !q ||
        item.nameEn.toLowerCase().includes(q) ||
        item.nameUz.toLowerCase().includes(q) ||
        item.reportingBucketEn.toLowerCase().includes(q);
      const matchesBucket =
        bucketFilter === 'all' ||
        (bucketFilter === 'itemized' && item.verifiedCount2025_9M !== null) ||
        (bucketFilter === 'grouped' && item.verifiedCount2025_9M === null);
      return matchesQuery && matchesBucket;
    });
  }, [searchCat, bucketFilter]);

  const currentSlide = HERO_SLIDES[slideIdx];

  return (
    <div className="bg-[#FFFFFF]">
      {/* Home Page Slideshow Hero */}
      <section ref={heroRef} className="relative overflow-hidden bg-[#241A2E] text-white">
        <div className="relative min-h-[420px] lg:min-h-[480px] flex items-end">
          <motion.div
            style={prefersReducedMotion ? undefined : { y: imageParallaxY }}
            className="absolute inset-0"
          >
            {HERO_SLIDES.map((slide, idx) =>
              failedSlides[slide.captionEn] ? null : (
                <img
                  key={slide.captionEn}
                  src={slide.src}
                  alt={lang === 'uz' ? slide.captionUz : slide.captionEn}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedSlides((prev) => ({ ...prev, [slide.captionEn]: true }))
                  }
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                    idx === slideIdx ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              )
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#241A2E] via-[#241A2E]/65 to-[#241A2E]/25" />
          </motion.div>

          <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-8 pt-16 pb-10">
            <div className="max-w-3xl">
              <p className="text-xs font-stats tracking-widest uppercase text-[#C69A9A]">
                {t.heroKicker}
              </p>
              <h1 className="mt-3 font-editorial text-4xl sm:text-5xl lg:text-[62px] font-semibold leading-[1.04] tracking-tight text-white [text-wrap:balance]">
                {t.heroTitle}
              </h1>
              <p className="mt-3 text-base sm:text-lg text-[#F7F3ED]/85 max-w-2xl leading-relaxed">
                {t.heroSubtitle}
              </p>
            </div>

            <div className="mt-7 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-xs text-[#C69A9A]">
              <span>{lang === 'uz' ? currentSlide.captionUz : currentSlide.captionEn}</span>
              <div className="flex items-center gap-2">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.captionEn}
                    type="button"
                    onClick={() => setSlideIdx(idx)}
                    className={`px-2.5 py-1 font-stats transition-colors cursor-pointer ${
                      idx === slideIdx
                        ? 'bg-white text-[#241A2E] font-semibold'
                        : 'text-[#F7F3ED]/70 hover:text-white'
                    }`}
                  >
                    0{idx + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Immediately Begin Accommodation (Joylashtirish) Statistics */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#241A2E]/12">
          <div>
            <p className="text-xs font-stats uppercase tracking-widest text-[#672F46]">
              PANEL 01 · {ACCOMMODATION_9M_TOTALS.source}
            </p>
            <h2 className="mt-2 text-3xl sm:text-5xl font-editorial font-semibold text-[#241A2E]">
              {lang === 'uz'
                ? 'Mehmonxonalar va 15 ta joylashtirish toifasi'
                : 'Hotel & Accommodation Infrastructure (15 Categories)'}
            </h2>
          </div>
          <span className="text-xs font-stats text-[#25252B]/65">
            2020–2026 · {lang === 'uz' ? 'Tasdiqlangan BNS qatorlari' : 'Verified BNS Line Items'}
          </span>
        </div>

        {/* Top KPIs */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#241A2E]/12 gap-px bg-[#241A2E]/12">
          <div className="p-6 bg-[#FFFFFF]">
            <p className="text-xs text-[#25252B]/65">2025 Full Year</p>
            <p className="mt-2 text-3xl font-stats font-semibold text-[#241A2E]">4,482</p>
            <p className="mt-1 text-xs text-[#672F46]">~233,000 {lang === 'uz' ? 'o‘rin' : 'beds'} · 10.09M {lang === 'uz' ? 'mehmon' : 'guests'}</p>
          </div>
          <div className="p-6 bg-[#FFFFFF]">
            <p className="text-xs text-[#25252B]/65">2026 H1 (Jan–Jun)</p>
            <p className="mt-2 text-3xl font-stats font-semibold text-[#241A2E]">4,687</p>
            <p className="mt-1 text-xs text-[#25252B]/65">243,800 {lang === 'uz' ? 'o‘rin' : 'beds'} · 4.772M {lang === 'uz' ? 'mehmon' : 'guests'}</p>
          </div>
          <div className="p-6 bg-[#FFFFFF]">
            <p className="text-xs text-[#25252B]/65">2026 9M (Jan–Sep)</p>
            <p className="mt-2 text-3xl font-stats font-semibold text-[#241A2E]">4,842</p>
            <p className="mt-1 text-xs text-[#672F46]">251,900 {lang === 'uz' ? 'o‘rin' : 'beds'} · 8.37M {lang === 'uz' ? 'mehmon' : 'guests'}</p>
          </div>
          <div className="p-6 bg-[#F7F3ED]">
            <p className="text-xs text-[#25252B]/65">2025 9M (Halyk Finance)</p>
            <p className="mt-2 text-3xl font-stats font-semibold text-[#241A2E]">4,499</p>
            <p className="mt-1 text-xs text-[#25252B]/65">350.6B KZT {lang === 'uz' ? 'daromad (2025)' : 'revenue (2025)'}</p>
          </div>
        </div>

        {/* Left Map + Right Dynamics Charts */}
        <div className="mt-8 grid grid-cols-1 xl:grid-cols-12 gap-6">
          <div className="xl:col-span-7">
            <KazakhstanMap mode="national" />
          </div>

          <div className="xl:col-span-5 border border-[#241A2E]/12 p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-stats text-[#672F46] uppercase">2020–2025 · BNS Series</p>
              <h3 className="text-2xl font-editorial font-semibold text-[#241A2E] mt-1">
                {lang === 'uz' ? 'Obyektlar umumiy o‘sishi' : 'Total Facilities Growth (2020–2025)'}
              </h3>
            </div>
            <div className="h-52 mt-3">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={ANNUAL_TOURISM_SERIES} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
                  <CartesianGrid stroke="rgba(36,26,46,0.08)" strokeDasharray="3 3" />
                  <XAxis dataKey="year" tick={{ fontSize: 11, fill: '#241A2E' }} />
                  <YAxis domain={[3300, 4600]} tick={{ fontSize: 11, fill: '#25252B' }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#241A2E', border: 'none', color: '#FFFFFF', fontSize: '12px' }}
                  />
                  <Line type="monotone" dataKey="facilities" stroke="#672F46" strokeWidth={2.6} dot={{ r: 4, fill: '#E07A68' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="h-52 mt-4 pt-4 border-t border-[#241A2E]/10">
              <p className="text-xs font-stats text-[#672F46] mb-2">
                2023–2025 (9M) · {lang === 'uz' ? 'Tasdiqlangan BNS turlari' : 'Verified BNS Line Items'}
              </p>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={ACCOMMODATION_TYPES_9M.map((r) => ({
                    name: (lang === 'uz' ? r.nameUz : r.nameEn).slice(0, 14),
                    '2023': r.m9_2023,
                    '2025': r.m9_2025,
                  }))}
                  margin={{ top: 5, right: 10, left: -15, bottom: 5 }}
                >
                  <CartesianGrid stroke="rgba(36,26,46,0.08)" strokeDasharray="3 3" />
                  <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#241A2E' }} />
                  <YAxis tick={{ fontSize: 10, fill: '#25252B' }} />
                  <Tooltip contentStyle={{ backgroundColor: '#241A2E', border: 'none', color: '#FFFFFF', fontSize: '12px' }} />
                  <Legend wrapperStyle={{ fontSize: '11px' }} />
                  <Bar dataKey="2023" fill="#C69A9A" />
                  <Bar dataKey="2025" fill="#241A2E" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* All 15 Categories Catalog with Honest BNS Mapping */}
        <div className="mt-10 border border-[#241A2E]/12">
          <div className="p-5 bg-[#F7F3ED] border-b border-[#241A2E]/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl font-editorial font-semibold text-[#241A2E]">
                {lang === 'uz'
                  ? '15 ta joylashtirish obyektlari toifasi katalogi'
                  : '15 Accommodation Categories Directory'}
              </h3>
              <p className="text-xs text-[#25252B]/70 mt-1">
                {lang === 'uz'
                  ? 'BNS alohida qator bermagan kichik toifalar uchun taxminiy son yaratilmagan — ularning rasmiy BNS guruhi ko‘rsatilgan.'
                  : 'Sub-categories not itemized separately by BNS retain their official aggregate reporting bucket without fabricated counts.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={searchCat}
                onChange={(e) => setSearchCat(e.target.value)}
                placeholder={lang === 'uz' ? 'Toifa qidirish...' : 'Search category...'}
                className="px-3 py-1.5 text-xs bg-white border border-[#241A2E]/20 focus:outline-none focus:border-[#672F46]"
              />
              {[
                { k: 'all', uz: 'Barchasi (15)', en: 'All (15)' },
                { k: 'itemized', uz: 'Alohida BNS sonli', en: 'Itemized Count' },
                { k: 'grouped', uz: 'Guruhlangan', en: 'BNS Grouped' },
              ].map((tab) => (
                <button
                  key={tab.k}
                  type="button"
                  onClick={() => setBucketFilter(tab.k as 'all' | 'itemized' | 'grouped')}
                  className={`px-3 py-1.5 text-xs font-medium cursor-pointer ${
                    bucketFilter === tab.k
                      ? 'bg-[#241A2E] text-white'
                      : 'bg-white text-[#25252B] border border-[#241A2E]/15'
                  }`}
                >
                  {lang === 'uz' ? tab.uz : tab.en}
                </button>
              ))}
            </div>
          </div>

          {filtered15.length === 0 ? (
            <div className="p-10 text-center bg-[#FFFFFF]">
              <p className="font-editorial text-xl font-semibold text-[#241A2E]">
                {lang === 'uz'
                  ? 'So‘rov bo‘yicha joylashtirish toifasi topilmadi'
                  : 'No matching accommodation category found'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchCat('');
                  setBucketFilter('all');
                }}
                className="mt-3 px-4 py-1.5 text-xs font-medium bg-[#241A2E] text-white cursor-pointer hover:bg-[#672F46]"
              >
                {lang === 'uz' ? 'Filtrni tozalash' : 'Reset filters'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#241A2E]/10">
              {filtered15.map((cat) => (
                <div key={cat.id} className="bg-[#FFFFFF] p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs font-stats text-[#672F46]">
                      <span>{String(cat.index).padStart(2, '0')}</span>
                      <span>{cat.changeNote}</span>
                    </div>
                    <h4 className="mt-2 font-editorial text-xl font-semibold text-[#241A2E]">
                      {lang === 'uz' ? cat.nameUz : cat.nameEn}
                    </h4>
                    <p className="text-xs text-[#25252B]/60 mt-0.5">
                      {lang === 'uz' ? cat.nameEn : cat.nameUz}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#241A2E]/10">
                    <p className="text-lg font-stats font-semibold text-[#241A2E]">
                      {cat.verifiedCount2025_9M !== null
                        ? `${cat.verifiedCount2025_9M.toLocaleString()} (2025 9M)`
                        : lang === 'uz'
                        ? 'Guruhlangan ko‘rsatkich'
                        : 'Aggregate BNS Bucket'}
                    </p>
                    <p className="text-[11px] text-[#25252B]/70 mt-1">
                      {lang === 'uz' ? cat.reportingBucketUz : cat.reportingBucketEn}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
