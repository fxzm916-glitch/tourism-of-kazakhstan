import { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '../context/AppContext';
import {
  STAR_CLASSIFICATION_DATA,
  STAR_COVERAGE_CONTEXT,
  TOP_10_HOTELS_2024,
} from '../data/tourismData';

export function Panel03Stars() {
  const { lang } = useApp();
  const [period, setPeriod] = useState<'m9_2025' | 'apr_2026'>('m9_2025');

  const chartData = STAR_CLASSIFICATION_DATA.map((s) => ({
    label: lang === 'uz' ? s.labelUz : s.labelEn,
    count: period === 'm9_2025' ? s.m9_2025 : (s.apr_2026 ?? 0),
  }));

  const pieData = [
    {
      name: lang === 'uz' ? 'Yulduz toifali (110 / 4.7%)' : 'Star-Rated Hotels (110 / 4.7%)',
      value: STAR_COVERAGE_CONTEXT.m9_2025ClassifiedHotels,
      color: '#672F46',
    },
    {
      name: lang === 'uz' ? 'Toifasiz mehmonxonalar (2 240 / 95.3%)' : 'Uncategorized Hotels (2,240 / 95.3%)',
      value: STAR_COVERAGE_CONTEXT.m9_2025UncategorizedHotels,
      color: '#C69A9A',
    },
  ];

  return (
    <div className="bg-[#FFFFFF] py-12">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#241A2E]/12">
          <div>
            <p className="text-xs font-stats uppercase tracking-widest text-[#672F46]">
              PANEL 02 · Halyk Finance / BNS (9M 2025 & Apr 1, 2026)
            </p>
            <h1 className="mt-2 text-3xl sm:text-5xl font-editorial font-semibold text-[#241A2E]">
              {lang === 'uz'
                ? 'Mehmonxonalarning rasmiy yulduzli toifalari'
                : 'Official Hotel Star Classification (1★–5★ & Uncategorized)'}
            </h1>
          </div>
          <p className="text-xs text-[#672F46] font-medium max-w-md">
            {lang === 'uz'
              ? 'Rasmiy yulduzli tasnif bilan internetdagi mijozlar baholari hech qachon aralashtirilmaydi.'
              : 'Official statutory star classification is strictly separated from online guest review scores.'}
          </p>
        </div>

        {/* Top 4 KPI Cards */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#241A2E]/12 gap-px bg-[#241A2E]/12">
          <div className="p-6 bg-[#FFFFFF]">
            <p className="text-xs text-[#25252B]/65">Sep 2025 Snapshot</p>
            <p className="mt-2 text-3xl font-stats font-semibold text-[#241A2E]">112 / 4,442</p>
            <p className="mt-1 text-xs text-[#672F46]">~3% {lang === 'uz' ? 'jami obyektlardan' : 'of total objects'}</p>
          </div>
          <div className="p-6 bg-[#FFFFFF]">
            <p className="text-xs text-[#25252B]/65">9M 2025 (1–5★ Hotels)</p>
            <p className="mt-2 text-3xl font-stats font-semibold text-[#241A2E]">110</p>
            <p className="mt-1 text-xs text-[#25252B]/65">
              {lang === 'uz' ? '2 350 mehmonxonadan (4.7%)' : 'out of 2,350 hotels (4.7%)'}
            </p>
          </div>
          <div className="p-6 bg-[#FFFFFF]">
            <p className="text-xs text-[#25252B]/65">9M 2025 Uncategorized</p>
            <p className="mt-2 text-3xl font-stats font-semibold text-[#241A2E]">2,240</p>
            <p className="mt-1 text-xs text-[#25252B]/65">95.3% {lang === 'uz' ? 'toifasiz' : 'uncategorized'}</p>
          </div>
          <div className="p-6 bg-[#F7F3ED]">
            <p className="text-xs text-[#25252B]/65">Apr 1, 2026 (3–5★ BNS)</p>
            <p className="mt-2 text-3xl font-stats font-semibold text-[#241A2E]">94</p>
            <p className="mt-1 text-xs text-[#672F46]">5★: 23 · 4★: 45 · 3★: 26</p>
          </div>
        </div>

        {/* Center Bar Chart + Pie Chart */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 border border-[#241A2E]/12 p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <h2 className="text-2xl font-editorial font-semibold text-[#241A2E]">
                  {lang === 'uz'
                    ? 'Yulduz toifalari kesimidagi mehmonxonalar'
                    : 'Hotels by Official Star Tier'}
                </h2>
                <p className="text-xs text-[#25252B]/65">
                  {period === 'm9_2025'
                    ? 'Halyk Finance Research / BNS (9M 2025)'
                    : 'BNS Snapshot (Apr 1, 2026 · 3★–5★ only)'}
                </p>
              </div>
              <div className="flex border border-[#241A2E]/15">
                <button
                  type="button"
                  onClick={() => setPeriod('m9_2025')}
                  className={`px-3 py-1.5 text-xs font-stats cursor-pointer ${
                    period === 'm9_2025' ? 'bg-[#241A2E] text-white' : 'bg-white text-[#25252B]'
                  }`}
                >
                  2025 (9M)
                </button>
                <button
                  type="button"
                  onClick={() => setPeriod('apr_2026')}
                  className={`px-3 py-1.5 text-xs font-stats cursor-pointer ${
                    period === 'apr_2026' ? 'bg-[#241A2E] text-white' : 'bg-white text-[#25252B]'
                  }`}
                >
                  2026 Apr 1
                </button>
              </div>
            </div>

            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
                  <CartesianGrid stroke="rgba(36,26,46,0.08)" strokeDasharray="3 3" />
                  <XAxis dataKey="label" tick={{ fontSize: 12, fill: '#241A2E' }} />
                  <YAxis tick={{ fontSize: 12, fill: '#25252B' }} />
                  <Tooltip contentStyle={{ backgroundColor: '#241A2E', border: 'none', color: '#FFFFFF', fontSize: '12px' }} />
                  <Bar dataKey="count" fill="#672F46" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:col-span-5 border border-[#241A2E]/12 p-6 bg-[#F7F3ED] flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-editorial font-semibold text-[#241A2E]">
                {lang === 'uz'
                  ? 'Toifalangan va toifalanmagan nisbati'
                  : 'Classified vs Uncategorized Share'}
              </h2>
              <p className="text-xs text-[#25252B]/70 mt-1">
                9M 2025 · 2,350 {lang === 'uz' ? 'mehmonxona' : 'total hotels'}
              </p>
            </div>

            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={44}
                    outerRadius={72}
                  >
                    {pieData.map((d) => (
                      <Cell key={d.name} fill={d.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#241A2E', border: 'none', color: '#FFFFFF', fontSize: '12px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-1.5 text-xs">
              {pieData.map((d) => (
                <div key={d.name} className="flex justify-between">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-2.5 h-2.5 inline-block" style={{ backgroundColor: d.color }} />
                    {d.name}
                  </span>
                  <span className="font-stats font-semibold">{d.value.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Full Star Classification Analytical Table */}
        <div className="mt-8 border border-[#241A2E]/12 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[#F7F3ED] text-xs font-stats text-[#241A2E] border-b border-[#241A2E]/10">
              <tr>
                <th className="text-left px-6 py-3.5">{lang === 'uz' ? 'Toifa' : 'Star Category'}</th>
                <th className="text-right px-6 py-3.5">9M 2025 (Halyk / BNS)</th>
                <th className="text-right px-6 py-3.5">Apr 1, 2026 (BNS)</th>
                <th className="text-right px-6 py-3.5">{lang === 'uz' ? 'O‘zgarish' : 'Period Delta'}</th>
                <th className="text-left px-6 py-3.5">{lang === 'uz' ? 'Tasdiqlangan shaharlar' : 'Confirmed Cities'}</th>
                <th className="text-left px-6 py-3.5">{lang === 'uz' ? 'Xonalar soni' : 'Room Count'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#241A2E]/8">
              {STAR_CLASSIFICATION_DATA.map((row) => {
                const delta =
                  row.apr_2026 !== null ? row.apr_2026 - row.m9_2025 : null;
                return (
                  <tr key={row.stars} className="hover:bg-[#F7F3ED]/60">
                    <td className="px-6 py-3.5 font-semibold text-[#241A2E]">
                      {lang === 'uz' ? row.labelUz : row.labelEn}
                    </td>
                    <td className="px-6 py-3.5 text-right font-stats">{row.m9_2025}</td>
                    <td className="px-6 py-3.5 text-right font-stats">
                      {row.apr_2026 !== null ? row.apr_2026 : '—'}
                    </td>
                    <td className="px-6 py-3.5 text-right font-stats text-[#672F46]">
                      {delta !== null ? (delta > 0 ? `+${delta}` : delta) : '—'}
                    </td>
                    <td className="px-6 py-3.5 text-xs text-[#25252B]/80">{row.knownCities}</td>
                    <td className="px-6 py-3.5 text-xs text-[#25252B]/65">
                      {lang === 'uz'
                        ? 'Toifa bo‘yicha xona soni ochiqlanmagan'
                        : 'Per-star room count not published'}
                    </td>
                  </tr>
                );
              })}
              <tr className="bg-[#241A2E] text-white font-stats">
                <td className="px-6 py-3.5 font-sans font-semibold">
                  {lang === 'uz' ? 'Toifalanmagan mehmonxonalar' : 'Uncategorized Hotels'}
                </td>
                <td className="px-6 py-3.5 text-right">2,240</td>
                <td className="px-6 py-3.5 text-right">—</td>
                <td className="px-6 py-3.5 text-right">—</td>
                <td className="px-6 py-3.5 font-sans text-xs text-[#C69A9A]" colSpan={2}>
                  {lang === 'uz'
                    ? 'Jami 2 350 ta mehmonxonaning 95.3 foizi (2025 9M)'
                    : '95.3% of 2,350 hotels (9M 2025)'}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Verified Starred Examples from TOP 10 2024 */}
        <div className="mt-8 border border-[#241A2E]/12 p-6 bg-[#F7F3ED]/60">
          <h3 className="text-xl font-editorial font-semibold text-[#241A2E]">
            {lang === 'uz'
              ? 'Tasdiqlangan yulduzli mehmonxonalardan namunalar (2024 TOP-10 reyestri)'
              : 'Verified Starred Hotel Examples (2024 TOP 10 Registry)'}
          </h3>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {TOP_10_HOTELS_2024.slice(0, 5).map((h) => (
              <div key={h.name} className="bg-white border border-[#241A2E]/10 p-4">
                <p className="text-xs font-stats text-[#672F46]">{h.officialStar} · {h.city}</p>
                <p className="font-editorial text-lg font-semibold text-[#241A2E] mt-1">{h.name}</p>
                <p className="text-xs text-[#25252B]/65 mt-1">{h.brandGroup}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
