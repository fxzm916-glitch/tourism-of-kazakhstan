import { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '../context/AppContext';
import {
  CMWP_BRAND_REGIONS,
  CMWP_OVERVIEW,
  INTERNATIONAL_HOTEL_GROUPS,
} from '../data/tourismData';

export function Panel04Brands() {
  const { lang } = useApp();
  const [modelFilter, setModelFilter] = useState<string>('all');
  const [brandSearch, setBrandSearch] = useState('');

  const filteredGroups = useMemo(() => {
    const q = brandSearch.trim().toLowerCase();
    return INTERNATIONAL_HOTEL_GROUPS.filter((g) => {
      const matchesModel =
        modelFilter === 'all' || g.operatingModel.toLowerCase().includes(modelFilter);
      const matchesSearch =
        !q ||
        g.group.toLowerCase().includes(q) ||
        g.brands.some((b) => b.toLowerCase().includes(q)) ||
        g.knownRegions.toLowerCase().includes(q);
      return matchesModel && matchesSearch;
    });
  }, [modelFilter, brandSearch]);

  return (
    <div className="bg-[#FFFFFF] py-12">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#241A2E]/12">
          <div>
            <p className="text-xs font-stats uppercase tracking-widest text-[#672F46]">
              PANEL 03 · {CMWP_OVERVIEW.source}
            </p>
            <h1 className="mt-2 text-3xl sm:text-5xl font-editorial font-semibold text-[#241A2E]">
              {lang === 'uz'
                ? 'Xalqaro mehmonxona brendlari va franchayzing'
                : 'International Hotel Brands & Franchises'}
            </h1>
          </div>
          <p className="text-xs text-[#672F46] font-medium max-w-md">
            {lang === 'uz'
              ? 'Franchayzing, boshqaruv shartnomasi va brendga mansublik alohida kategoriyalarda ajratilgan.'
              : 'Franchise, Management Agreement, and Brand Affiliation are tracked separately.'}
          </p>
        </div>

        {/* 4 Key Brand Market Metrics */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#241A2E]/12 gap-px bg-[#241A2E]/12">
          <div className="p-6 bg-[#FFFFFF]">
            <p className="text-xs text-[#25252B]/65">
              {lang === 'uz' ? 'Xalqaro brendlar fondi (2025)' : 'Branded Room Keys (2025)'}
            </p>
            <p className="mt-2 text-3xl font-stats font-semibold text-[#241A2E]">~7,200</p>
            <p className="mt-1 text-xs text-[#672F46]">CMWP Central Asia 2025</p>
          </div>
          <div className="p-6 bg-[#FFFFFF]">
            <p className="text-xs text-[#25252B]/65">
              {lang === 'uz' ? '5 yillik o‘sish (2020–2025)' : '5-Year Growth (2020–2025)'}
            </p>
            <p className="mt-2 text-3xl font-stats font-semibold text-[#241A2E]">+52%</p>
            <p className="mt-1 text-xs text-[#25252B]/65">CMWP Study</p>
          </div>
          <div className="p-6 bg-[#FFFFFF]">
            <p className="text-xs text-[#25252B]/65">
              {lang === 'uz' ? 'Ostona va Almati (CMWP)' : 'Astana & Almaty (CMWP)'}
            </p>
            <p className="mt-2 text-3xl font-stats font-semibold text-[#241A2E]">30 / 5,186</p>
            <p className="mt-1 text-xs text-[#25252B]/65">
              {lang === 'uz' ? '15+15 mehmonxona · xonalar' : '15+15 hotels · rooms'}
            </p>
          </div>
          <div className="p-6 bg-[#F7F3ED]">
            <p className="text-xs text-[#25252B]/65">
              {lang === 'uz' ? 'Aktau (Kaspiy, CMWP)' : 'Aktau (Caspian, CMWP)'}
            </p>
            <p className="mt-2 text-3xl font-stats font-semibold text-[#241A2E]">3 / 693</p>
            <p className="mt-1 text-xs text-[#672F46]">
              {lang === 'uz' ? '3 ta xalqaro mehmonxona' : '3 international hotels'}
            </p>
          </div>
        </div>

        {/* Regional Branded Rooms Chart + Brand Operating Model Breakdown */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-[#241A2E] text-white p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-stats uppercase tracking-widest text-[#C69A9A]">
                CMWP 2025 · Regional Split
              </p>
              <h2 className="text-2xl font-editorial font-semibold mt-1">
                {lang === 'uz'
                  ? 'Hududlar kesimida brend xonalari'
                  : 'International Branded Keys by City'}
              </h2>
            </div>
            <div className="h-60 my-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={CMWP_BRAND_REGIONS} margin={{ top: 10, right: 16, left: -10, bottom: 0 }}>
                  <CartesianGrid stroke="rgba(255,255,255,0.1)" strokeDasharray="3 3" />
                  <XAxis dataKey={lang === 'uz' ? 'cityUz' : 'city'} tick={{ fontSize: 12, fill: '#F7F3ED' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#C69A9A' }} />
                  <Tooltip contentStyle={{ backgroundColor: '#FFFFFF', border: 'none', color: '#241A2E', fontSize: '12px' }} />
                  <Bar dataKey="rooms" name={lang === 'uz' ? 'Xonalar soni' : 'Room Keys'} fill="#E07A68" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="text-xs text-[#C69A9A]">
              {lang === 'uz'
                ? 'Qolgan brend xonalari boshqa hududlarda joylashgan (~7 200 jami fond).'
                : 'Remaining branded keys sit across secondary regional cities (~7,200 national branded inventory).'}
            </p>
          </div>

          {/* Searchable Brand Directory */}
          <div className="lg:col-span-7 border border-[#241A2E]/12 p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#241A2E]/10">
              <input
                type="text"
                value={brandSearch}
                onChange={(e) => setBrandSearch(e.target.value)}
                placeholder={lang === 'uz' ? 'Brend yoki tarmoq qidirish...' : 'Search group or brand...'}
                className="px-3 py-1.5 text-xs bg-[#F7F3ED] border border-[#241A2E]/15 focus:outline-none focus:border-[#672F46]"
              />
              <div className="flex flex-wrap gap-1.5">
                {[
                  { key: 'all', uz: 'Barchasi (12)', en: 'All (12)' },
                  { key: 'franchise', uz: 'Franchayzing', en: 'Franchise' },
                  { key: 'management', uz: 'Boshqaruv shartnomasi', en: 'Management' },
                  { key: 'affiliation', uz: 'Brendga mansublik', en: 'Affiliation' },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setModelFilter(tab.key)}
                    className={`px-3 py-1.5 text-xs font-medium cursor-pointer ${
                      modelFilter === tab.key
                        ? 'bg-[#672F46] text-white'
                        : 'bg-[#F7F3ED] text-[#25252B]'
                    }`}
                  >
                    {lang === 'uz' ? tab.uz : tab.en}
                  </button>
                ))}
              </div>
            </div>

            {filteredGroups.length === 0 ? (
              <div className="py-12 text-center">
                <p className="font-editorial text-xl font-semibold text-[#241A2E]">
                  {lang === 'uz'
                    ? 'Mos xalqaro brend topilmadi'
                    : 'No matching international hotel group found'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setBrandSearch('');
                    setModelFilter('all');
                  }}
                  className="mt-3 px-4 py-1.5 text-xs font-medium bg-[#241A2E] text-white cursor-pointer hover:bg-[#672F46]"
                >
                  {lang === 'uz' ? 'Filtrni tozalash' : 'Reset filters'}
                </button>
              </div>
            ) : (
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filteredGroups.map((g) => (
                  <div key={g.group} className="border border-[#241A2E]/10 p-4 bg-[#F7F3ED]/35">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-editorial text-xl font-semibold text-[#241A2E]">{g.group}</h3>
                      <span className="text-[11px] font-stats text-[#672F46]">{g.presenceTier}</span>
                    </div>
                    <p className="mt-1.5 text-xs font-medium text-[#241A2E]">
                      {g.brands.join(' · ')}
                    </p>
                    <p className="mt-2 text-[11px] font-stats text-[#39283F]">
                      {lang === 'uz' ? g.modelUz : g.operatingModel}
                    </p>
                    <p className="mt-2 text-[11px] text-[#25252B]/70">
                      {lang === 'uz' ? 'Hududlar:' : 'Regions:'} {g.knownRegions}
                    </p>
                    <p className="mt-1 text-[11px] text-[#25252B]/65">
                      {g.verifiedPropertiesInData.join(', ')}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
