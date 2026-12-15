import { useState } from 'react';
import { useState } from 'react';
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
import { MEDIA_ASSETS } from '../assets/media';
import { useApp } from '../context/AppContext';
import {
  ANNUAL_TOURISM_SERIES,
  CMWP_BRAND_REGIONS,
  NOTABLE_FIVE_HOTELS,
  TOP_10_HOTELS_2024,
} from '../data/tourismData';

export function Panel05Capacity() {
  const { lang } = useApp();
  const [imgError, setImgError] = useState(false);
  const [imgError, setImgError] = useState(false);

  const capacityTrajectory = [
    { period: '2025 Full Year', bedsK: 233.0, objects: 4482 },
    { period: '2026 H1', bedsK: 243.8, objects: 4687 },
    { period: '2026 9M (Jan–Sep)', bedsK: 251.9, objects: 4842 },
  ];

  const top10Chart = TOP_10_HOTELS_2024.filter((h) => h.foreignGuests2024 !== null).map((h) => ({
    name: h.name.replace(' Hotel', '').replace(' City Center', ''),
    guests: h.foreignGuests2024!,
  }));

  const ytdPct = 83.0; // 8.3705M / 10.087M

  return (
    <div className="bg-[#FFFFFF] py-12">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#241A2E]/12">
          <div>
            <p className="text-xs font-stats uppercase tracking-widest text-[#672F46]">
              PANEL 04 · BNS 2020–2026 & 2024 Hotel Ranking
            </p>
            <h1 className="mt-2 text-3xl sm:text-5xl font-editorial font-semibold text-[#241A2E]">
              {lang === 'uz'
                ? 'Mehmonxona fondi, sig‘im va faoliyat samaradorligi'
                : 'Hotel Capacity, Room Stock & Operational Performance'}
            </h1>
          </div>
          <span className="text-xs font-stats text-[#25252B]/65">
            {lang === 'uz' ? 'Tasdiqlanmagan bandlik/ADR yaratilmagan' : 'Unpublished ADR/Occupancy omitted'}
          </span>
        </div>

        {/* Capacity & Operational KPIs */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#241A2E]/12 gap-px bg-[#241A2E]/12">
          <div className="p-6 bg-[#FFFFFF]">
            <p className="text-xs text-[#25252B]/65">
              {lang === 'uz' ? 'Bir martalik sig‘im (2025 → 2026 9M)' : 'Bed Capacity (2025 → 2026 9M)'}
            </p>
            <p className="mt-2 text-2xl font-stats font-semibold text-[#241A2E]">233k → 251.9k</p>
            <p className="mt-1 text-xs text-[#672F46]">2026 H1: 243,800 {lang === 'uz' ? 'o‘rin' : 'beds'}</p>
          </div>
          <div className="p-6 bg-[#FFFFFF]">
            <p className="text-xs text-[#25252B]/65">
              {lang === 'uz' ? 'Xizmat ko‘rsatilgan mehmonlar' : 'Guests Served'}
            </p>
            <p className="mt-2 text-2xl font-stats font-semibold text-[#241A2E]">10.09M (2025)</p>
            <p className="mt-1 text-xs text-[#25252B]/65">2026 9M: 8.3705M · H1: 4.772M</p>
          </div>
          <div className="p-6 bg-[#FFFFFF]">
            <p className="text-xs text-[#25252B]/65">
              {lang === 'uz' ? 'Joylashtirish xizmatlari daromadi' : 'Accommodation Revenue'}
            </p>
            <p className="mt-2 text-2xl font-stats font-semibold text-[#241A2E]">350.6B KZT</p>
            <p className="mt-1 text-xs text-[#672F46]">2025 Full Year · BNS</p>
          </div>
          <div className="p-6 bg-[#F7F3ED]">
            <p className="text-xs text-[#25252B]/65">The Ritz-Carlton, Astana</p>
            <p className="mt-2 text-2xl font-stats font-semibold text-[#241A2E]">157 {lang === 'uz' ? 'xona' : 'rooms'}</p>
            <p className="mt-1 text-xs text-[#25252B]/65">
              {lang === 'uz' ? 'Xonalar va syuitlar' : 'Rooms & suites'}
            </p>
          </div>
        </div>

        {/* Capacity Line Graph + Semi-Circular Gauge + Regional Branded Rooms */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 border border-[#241A2E]/12 p-6">
            <h2 className="text-xl font-editorial font-semibold text-[#241A2E]">
              {lang === 'uz' ? 'Bir martalik sig‘im dinamikasi (ming o‘rin)' : 'Bed Capacity Trajectory (k)'}
            </h2>
            <div className="h-60 mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={capacityTrajectory} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
                  <CartesianGrid stroke="rgba(36,26,46,0.08)" strokeDasharray="3 3" />
                  <XAxis dataKey="period" tick={{ fontSize: 11, fill: '#241A2E' }} />
                  <YAxis domain={[220, 260]} tick={{ fontSize: 11, fill: '#25252B' }} unit="k" />
                  <Tooltip contentStyle={{ backgroundColor: '#241A2E', border: 'none', color: '#FFFFFF', fontSize: '12px' }} />
                  <Line type="monotone" dataKey="bedsK" stroke="#672F46" strokeWidth={3} dot={{ r: 5, fill: '#E07A68' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:col-span-4 border border-[#241A2E]/12 p-6 bg-[#F7F3ED] flex flex-col justify-between">
            <div>
              <p className="text-xs font-stats uppercase text-[#672F46]">
                2026 9M vs 2025 Full Year
              </p>
              <h2 className="text-xl font-editorial font-semibold text-[#241A2E] mt-1">
                {lang === 'uz' ? 'Yillik mehmon hajmi ko‘rsatkichi' : 'YTD Guest Volume Gauge'}
              </h2>
            </div>
            <div className="flex flex-col items-center my-3">
              <svg viewBox="0 0 240 135" className="w-56 h-32">
                <path d="M 20 120 A 100 100 0 0 1 220 120" fill="none" stroke="#FFFFFF" strokeWidth="22" />
                <path
                  d="M 20 120 A 100 100 0 0 1 220 120"
                  fill="none"
                  stroke="#672F46"
                  strokeWidth="22"
                  strokeDasharray={`${(ytdPct / 100) * 314.16} 314.16`}
                />
                <text x="120" y="102" textAnchor="middle" fontSize="26" fontWeight="600" fill="#241A2E">
                  83.0%
                </text>
                <text x="120" y="122" textAnchor="middle" fontSize="11" fill="#672F46">
                  8.3705M / 10.09M
                </text>
              </svg>
            </div>
            <p className="text-xs text-[#25252B]/70">
              {lang === 'uz'
                ? 'O‘rtacha bandlik %, ADR va qolish muddati rasmiy jadvalda ochiqlanmaganligi sababli soxta qiymat kiritilmagan.'
                : 'Occupancy %, ADR, and ALOS are not disclosed in the official summary and are not fabricated.'}
            </p>
          </div>

          <div className="lg:col-span-3 border border-[#241A2E]/12 p-6 bg-[#FFFFFF]">
            <p className="text-xs font-stats uppercase text-[#672F46]">CMWP Regional Rooms</p>
            <h2 className="text-xl font-editorial font-semibold text-[#241A2E] mt-1">
              {lang === 'uz' ? 'Hududiy brend sig‘imi' : 'Regional Branded Stock'}
            </h2>
            <div className="mt-4 divide-y divide-[#241A2E]/10 text-xs">
              {CMWP_BRAND_REGIONS.map((r) => (
                <div key={r.city} className="py-3 flex justify-between">
                  <span className="font-medium text-[#241A2E]">{lang === 'uz' ? r.cityUz : r.city}</span>
                  <span className="font-stats font-semibold text-[#672F46]">
                    {r.rooms.toLocaleString()} {lang === 'uz' ? 'xona' : 'rooms'}
                  </span>
                </div>
              ))}
              <div className="py-3 flex justify-between font-semibold text-[#241A2E]">
                <span>{lang === 'uz' ? 'Jami brend fondi' : 'National Branded'}</span>
                <span className="font-stats">~7,200</span>
              </div>
            </div>
          </div>
        </div>

        {/* 2020–2025 Guests & Capacity Table */}
        <div className="mt-8 border border-[#241A2E]/12 overflow-x-auto">
          <div className="px-6 py-4 bg-[#F7F3ED] border-b border-[#241A2E]/10 flex justify-between items-center">
            <h3 className="text-lg font-editorial font-semibold text-[#241A2E]">
              {lang === 'uz'
                ? '2020–2025 Mehmonlar xizmati dinamikasi'
                : '2020–2025 Served Guests Dynamics'}
            </h3>
            <span className="text-xs font-stats text-[#672F46]">BNS Annual</span>
          </div>
          <table className="w-full text-sm">
            <thead className="text-xs font-stats text-[#241A2E] border-b border-[#241A2E]/10">
              <tr>
                <th className="text-left px-6 py-3">Year</th>
                <th className="text-right px-6 py-3">{lang === 'uz' ? 'Obyektlar' : 'Facilities'}</th>
                <th className="text-right px-6 py-3">{lang === 'uz' ? 'Xizmat ko‘rsatilgan mehmonlar' : 'Served Guests'}</th>
                <th className="text-right px-6 py-3">{lang === 'uz' ? 'Mahalliy (approx.)' : 'Domestic (approx.)'}</th>
                <th className="text-right px-6 py-3">{lang === 'uz' ? 'Xorijiy (approx.)' : 'Foreign (approx.)'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#241A2E]/8 font-stats">
              {ANNUAL_TOURISM_SERIES.map((r) => (
                <tr key={r.year}>
                  <td className="px-6 py-3 font-semibold text-[#241A2E]">{r.year}</td>
                  <td className="px-6 py-3 text-right">{r.facilities.toLocaleString()}</td>
                  <td className="px-6 py-3 text-right font-semibold text-[#672F46]">
                    {r.guestsServed.toLocaleString()}
                  </td>
                  <td className="px-6 py-3 text-right">{r.domesticAccommodated.toLocaleString()}</td>
                  <td className="px-6 py-3 text-right">~{r.foreignAccommodated.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 2024 TOP 10 Foreign Guest Choice + 5 Curated Luxury Properties */}
        <div className="mt-12 pt-8 border-t border-[#241A2E]/12">
          <div className="pb-4">
            <p className="text-xs font-stats uppercase tracking-widest text-[#672F46]">
              2024 Historical Ranking & Curated Luxury Portfolio
            </p>
            <h2 className="mt-1 text-3xl font-editorial font-semibold text-[#241A2E]">
              {lang === 'uz'
                ? '2024-yilda xorijiy mehmonlar tanlagan TOP 10 mehmonxona'
                : 'TOP 10 Hotels Chosen by Foreign Guests (2024 Historical)'}
            </h2>
          </div>

          <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 border border-[#241A2E]/12 p-6">
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={top10Chart} layout="vertical" margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                    <CartesianGrid stroke="rgba(36,26,46,0.08)" strokeDasharray="3 3" />
                    <XAxis type="number" tick={{ fontSize: 11, fill: '#25252B' }} />
                    <YAxis type="category" dataKey="name" width={145} tick={{ fontSize: 11, fill: '#241A2E' }} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#241A2E', border: 'none', color: '#FFFFFF', fontSize: '12px' }}
                      formatter={(v) => [Number(v ?? 0).toLocaleString(), lang === 'uz' ? 'Mehmonlar' : 'Guests']}
                    />
                    <Bar dataKey="guests" fill="#241A2E" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p className="mt-2 text-xs text-[#25252B]/65">
                {lang === 'uz'
                  ? '#10 Hilton Astana bo‘yicha aniq mehmonlar soni tasdiqlanmagan.'
                  : '#10 Hilton Astana guest count is unverified in official sources.'}
              </p>
            </div>

            <div className="lg:col-span-6 border border-[#241A2E]/12 overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-[#F7F3ED] text-xs font-stats text-[#241A2E] border-b border-[#241A2E]/10">
                  <tr>
                    <th className="text-left px-4 py-3">#</th>
                    <th className="text-left px-4 py-3">{lang === 'uz' ? 'Mehmonxona' : 'Hotel'}</th>
                    <th className="text-left px-4 py-3">{lang === 'uz' ? 'Shahar' : 'City'}</th>
                    <th className="text-right px-4 py-3">{lang === 'uz' ? '2024 mehmonlar' : '2024 Guests'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#241A2E]/8">
                  {TOP_10_HOTELS_2024.map((h) => (
                    <tr key={h.rank}>
                      <td className="px-4 py-2.5 font-stats font-semibold text-[#672F46]">
                        {String(h.rank).padStart(2, '0')}
                      </td>
                      <td className="px-4 py-2.5">
                        <p className="font-medium text-[#241A2E]">{h.name}</p>
                        <p className="text-[11px] text-[#25252B]/60">
                          {h.brandGroup} · {h.officialStar}
                        </p>
                      </td>
                      <td className="px-4 py-2.5 text-xs">{h.city}</td>
                      <td className="px-4 py-2.5 text-right font-stats font-semibold">
                        {h.foreignGuests2024 !== null ? h.guestsDisplay : (
                          <span className="text-xs text-[#E07A68] font-normal">
                            {lang === 'uz' ? 'Tasdiqlanmagan' : 'Unverified'}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 5 Separate Flagship Luxury Hotels */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-4 relative overflow-hidden bg-[#241A2E] min-h-[220px]">
              {!imgError && (
                <img
                  src={MEDIA_ASSETS.hotelLuxuryInterior}
                  alt="Luxury Hospitality Lounge Kazakhstan"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#241A2E] via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="text-xs font-stats text-[#C69A9A]">
                  {lang === 'uz' ? 'Alohida tanlangan 5 ta obyekt' : '5 Separate Flagship Hotels'}
                </p>
                <p className="font-editorial text-xl font-semibold">
                  {lang === 'uz' ? 'Reyting davomi emas — alohida tanlov' : 'Curated Separately from Top 10'}
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {NOTABLE_FIVE_HOTELS.map((prop) => (
                <div key={prop.name} className="border border-[#241A2E]/12 p-4 bg-[#F7F3ED]/50">
                  <p className="text-xs font-stats text-[#672F46]">{prop.city} · {prop.brandGroup}</p>
                  <h4 className="font-editorial text-lg font-semibold text-[#241A2E] mt-1">{prop.name}</h4>
                  <p className="text-xs text-[#25252B]/75 mt-2">
                    {lang === 'uz' ? prop.distinctionUz : prop.distinctionEn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
