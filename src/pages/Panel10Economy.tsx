import { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { FileDown, FileSpreadsheet, FileText } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  ANNUAL_TOURISM_SERIES,
  CMWP_BRAND_REGIONS,
  ECONOMICS_2025_OPERATIONAL,
  ECONOMICS_TSA_2024,
} from '../data/tourismData';
import {
  exportReportCsv,
  exportReportExcel,
  getConsolidatedReportRows,
} from '../utils/exporters';

export function Panel10Economy() {
  const { lang } = useApp();
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [exportingPdf, setExportingPdf] = useState(false);

  const handleExportPdf = async () => {
    if (exportingPdf) return;
    setExportingPdf(true);
    try {
      const { exportReportPdf } = await import('../utils/pdfExporter');
      exportReportPdf(selectedYear);
    } finally {
      setExportingPdf(false);
    }
  };

  const consolidatedRows = useMemo(
    () => getConsolidatedReportRows(selectedYear),
    [selectedYear]
  );

  const tsaBars = [
    {
      label: lang === 'uz' ? 'Ichki turizm iste’moli (TSA)' : 'Internal Consumption (TSA)',
      value: ECONOMICS_TSA_2024.internalConsumptionBlnKzt,
    },
    {
      label: lang === 'uz' ? 'Ichki turizm xarajatlari (TSA)' : 'Internal Expenditure (TSA)',
      value: ECONOMICS_TSA_2024.internalExpenditureBlnKzt,
    },
    {
      label: lang === 'uz' ? 'Kiruvchi xarajatlar (TSA)' : 'Inbound Expenditure (TSA)',
      value: ECONOMICS_TSA_2024.inboundExpenditureBlnKzt,
    },
    {
      label: lang === 'uz' ? 'Mahalliy xarajatlar (TSA)' : 'Domestic Expenditure (TSA)',
      value: ECONOMICS_TSA_2024.domesticExpenditureBlnKzt,
    },
  ];

  const tsaPie = [
    {
      name: lang === 'uz' ? 'Norezidentlar (50.9%)' : 'Non-Residents (50.9%)',
      value: ECONOMICS_TSA_2024.nonResidentSharePct,
      color: '#672F46',
    },
    {
      name: lang === 'uz' ? 'Rezidentlar (49.1%)' : 'Residents (49.1%)',
      value: ECONOMICS_TSA_2024.residentSharePct,
      color: '#241A2E',
    },
  ];

  const operational2025 = [
    {
      label: lang === 'uz' ? 'Turizm investitsiyalari (PM)' : 'Tourism Investments (PM)',
      value: ECONOMICS_2025_OPERATIONAL.tourismInvestmentsExactBlnKzt,
    },
    {
      label: lang === 'uz' ? 'Ichki turist xarajatlari (~)' : 'Domestic Spending (~)',
      value: 1100,
    },
    {
      label: lang === 'uz' ? 'Joylashtirish daromadi' : 'Accommodation Revenue',
      value: ECONOMICS_2025_OPERATIONAL.accommodationRevenueBlnKzt,
    },
  ];

  return (
    <div className="bg-[#FFFFFF] py-12">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#241A2E]/12">
          <div>
            <p className="text-xs font-stats uppercase tracking-widest text-[#672F46]">
              PANEL 09 · 2024 TSA · 2025 Operational · Consolidated Exports
            </p>
            <h1 className="mt-2 text-3xl sm:text-5xl font-editorial font-semibold text-[#241A2E]">
              {lang === 'uz'
                ? 'Turizm iqtisodiyoti, investitsiyalar va hisobotlar'
                : 'Tourism Economy, Investment & Development Reports'}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              disabled={exportingPdf}
              onClick={handleExportPdf}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#241A2E] text-white text-xs font-semibold hover:bg-[#672F46] disabled:opacity-60 transition-colors cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{exportingPdf ? (lang === 'uz' ? 'Yaratilmoqda...' : 'Generating...') : 'PDF'}</span>
            </button>
            <button
              type="button"
              onClick={() => exportReportExcel(selectedYear)}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FFFFFF] border border-[#241A2E]/20 text-[#241A2E] text-xs font-semibold hover:border-[#672F46] transition-colors cursor-pointer"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-[#672F46]" aria-hidden="true" />
              <span>EXCEL (.xls)</span>
            </button>
            <button
              type="button"
              onClick={() => exportReportCsv(selectedYear)}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FFFFFF] border border-[#241A2E]/20 text-[#241A2E] text-xs font-semibold hover:border-[#672F46] transition-colors cursor-pointer"
            >
              <FileDown className="w-3.5 h-3.5 text-[#672F46]" aria-hidden="true" />
              <span>CSV</span>
            </button>
          </div>
        </div>

        {/* 5 Economic KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border border-[#241A2E]/12 gap-px bg-[#241A2E]/12">
          <div className="p-5 bg-[#FFFFFF]">
            <p className="text-xs text-[#25252B]/65">
              {lang === 'uz' ? 'Joylashtirish daromadi (2025)' : 'Accommodation Revenue (2025)'}
            </p>
            <p className="mt-2 text-2xl font-stats font-semibold text-[#241A2E]">350.6B KZT</p>
            <p className="mt-1 text-[11px] font-stats text-[#672F46]">2025 Full Year · BNS</p>
          </div>
          <div className="p-5 bg-[#FFFFFF]">
            <p className="text-xs text-[#25252B]/65">
              {lang === 'uz' ? 'Turizm investitsiyalari (2025)' : 'Tourism Investments (2025)'}
            </p>
            <p className="mt-2 text-2xl font-stats font-semibold text-[#241A2E]">&gt;1.3T KZT</p>
            <p className="mt-1 text-[11px] font-stats text-[#672F46]">1,256.9B KZT (PM Report)</p>
          </div>
          <div className="p-5 bg-[#FFFFFF]">
            <p className="text-xs text-[#25252B]/65">
              {lang === 'uz' ? 'Ichki turist xarajatlari (2025)' : 'Domestic Spending (2025)'}
            </p>
            <p className="mt-2 text-2xl font-stats font-semibold text-[#241A2E]">~1.1T KZT</p>
            <p className="mt-1 text-[11px] font-stats text-[#25252B]/65">2025 Operational</p>
          </div>
          <div className="p-5 bg-[#F7F3ED]">
            <p className="text-xs text-[#25252B]/65">
              {lang === 'uz' ? 'Ichki iste’mol (2024 TSA)' : 'Internal Consumption (2024 TSA)'}
            </p>
            <p className="mt-2 text-2xl font-stats font-semibold text-[#241A2E]">3,162.8B KZT</p>
            <p className="mt-1 text-[11px] font-stats text-[#672F46]">2024 TSA · BNS</p>
          </div>
          <div className="p-5 bg-[#F7F3ED]">
            <p className="text-xs text-[#25252B]/65">
              {lang === 'uz' ? 'Norezident / Rezident (2024 TSA)' : 'Inbound / Domestic (2024 TSA)'}
            </p>
            <p className="mt-2 text-2xl font-stats font-semibold text-[#241A2E]">50.9% / 49.1%</p>
            <p className="mt-1 text-[11px] font-stats text-[#25252B]/65">1,324.9B / 1,278.9B KZT</p>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 border border-[#241A2E]/12 p-6">
            <p className="text-xs font-stats text-[#672F46] uppercase">2024 Tourism Satellite Account</p>
            <h2 className="text-xl font-editorial font-semibold text-[#241A2E] mt-1">
              {lang === 'uz' ? '2024 Yo‘ldosh hisobi (mlrd KZT)' : '2024 TSA Aggregates (B KZT)'}
            </h2>
            <div className="h-64 mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={tsaBars} layout="vertical" margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                  <CartesianGrid stroke="rgba(36,26,46,0.08)" strokeDasharray="3 3" />
                  <XAxis type="number" tick={{ fontSize: 11, fill: '#25252B' }} />
                  <YAxis type="category" dataKey="label" width={150} tick={{ fontSize: 10, fill: '#241A2E' }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#241A2E', border: 'none', color: '#FFFFFF', fontSize: '12px' }}
                    formatter={(v) => [`${Number(v ?? 0).toLocaleString()}B KZT`, '2024 TSA']}
                  />
                  <Bar dataKey="value" fill="#241A2E" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:col-span-4 border border-[#241A2E]/12 p-6">
            <p className="text-xs font-stats text-[#672F46] uppercase">2025 Operational Indicators</p>
            <h2 className="text-xl font-editorial font-semibold text-[#241A2E] mt-1">
              {lang === 'uz' ? '2025 Investitsiya va daromad (mlrd KZT)' : '2025 Investment & Revenue (B KZT)'}
            </h2>
            <div className="h-64 mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={operational2025} margin={{ top: 10, right: 12, left: -8, bottom: 16 }}>
                  <CartesianGrid stroke="rgba(36,26,46,0.08)" strokeDasharray="3 3" />
                  <XAxis dataKey="label" tick={{ fontSize: 10, fill: '#241A2E' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#25252B' }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#241A2E', border: 'none', color: '#FFFFFF', fontSize: '12px' }}
                    formatter={(v) => [`${Number(v ?? 0).toLocaleString()}B KZT`, '2025']}
                  />
                  <Bar dataKey="value" fill="#E07A68" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:col-span-3 border border-[#241A2E]/12 p-6 bg-[#F7F3ED] flex flex-col justify-between">
            <div>
              <p className="text-xs font-stats text-[#672F46] uppercase">2024 TSA Split</p>
              <h2 className="text-xl font-editorial font-semibold text-[#241A2E] mt-1">
                {lang === 'uz' ? 'Xarajatlar nisbati' : 'Expenditure Split'}
              </h2>
            </div>
            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={tsaPie} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={38} outerRadius={62}>
                    {tsaPie.map((s) => (
                      <Cell key={s.name} fill={s.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#241A2E', border: 'none', color: '#FFFFFF', fontSize: '12px' }}
                    formatter={(v) => `${v ?? ''}%`}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-1 text-xs">
              {tsaPie.map((s) => (
                <div key={s.name} className="flex justify-between">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 inline-block" style={{ backgroundColor: s.color }} />
                    {s.name}
                  </span>
                  <span className="font-stats font-semibold">{s.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Regional Branded Development + 2020–2025 Guests Curve + Transparency Note */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 border border-[#241A2E]/12 p-6">
            <h3 className="text-xl font-editorial font-semibold text-[#241A2E]">
              {lang === 'uz' ? '2020–2025 Turizm o‘sish dinamikasi (mln mehmon)' : '2020–2025 Growth Curve (M Guests)'}
            </h3>
            <div className="h-56 mt-3">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={ANNUAL_TOURISM_SERIES.map((d) => ({
                    year: d.year,
                    guestsM: Number((d.guestsServed / 1_000_000).toFixed(2)),
                  }))}
                  margin={{ top: 10, right: 16, left: -12, bottom: 0 }}
                >
                  <CartesianGrid stroke="rgba(36,26,46,0.08)" strokeDasharray="3 3" />
                  <XAxis dataKey="year" tick={{ fontSize: 11, fill: '#241A2E' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#25252B' }} unit="M" />
                  <Tooltip contentStyle={{ backgroundColor: '#241A2E', border: 'none', color: '#FFFFFF', fontSize: '12px' }} />
                  <Line type="monotone" dataKey="guestsM" stroke="#672F46" strokeWidth={2.8} dot={{ r: 4, fill: '#E07A68' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:col-span-6 border border-[#241A2E]/12 bg-[#241A2E] text-white p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-stats uppercase tracking-widest text-[#C69A9A]">
                {lang === 'uz' ? 'Xalqaro brendlar rivojlanish markazlari (CMWP 2025)' : 'International Brand Development Hubs (CMWP 2025)'}
              </p>
              <div className="mt-4 divide-y divide-white/12 text-xs">
                {CMWP_BRAND_REGIONS.map((c) => (
                  <div key={c.city} className="py-2.5 flex justify-between font-stats">
                    <span>{lang === 'uz' ? c.cityUz : c.city}</span>
                    <span className="text-[#E07A68]">
                      {c.hotels} {lang === 'uz' ? 'mehmonxona' : 'hotels'} · {c.rooms.toLocaleString()} {lang === 'uz' ? 'xona' : 'rooms'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-4 text-xs text-[#C69A9A] leading-relaxed">
              {lang === 'uz'
                ? 'YaIMdagi foiz ulushi, turizmda bandlik soni va kelgusi qurilish loyihalari qiymati rasmiy jadvalda berilmaganligi sababli soxta raqamlar kiritilmagan.'
                : 'GDP share %, tourism employment headcount, and unverified construction pipeline budgets are omitted rather than fabricated.'}
            </p>
          </div>
        </div>

        {/* Consolidated Registry Table with Year Filter */}
        <div className="border border-[#241A2E]/12 bg-[#FFFFFF]">
          <div className="p-5 bg-[#F7F3ED] border-b border-[#241A2E]/10 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-xl font-editorial font-semibold text-[#241A2E]">
              {lang === 'uz'
                ? 'Yakuniy statistik ko‘rsatkichlar reestri'
                : 'Consolidated Statistical Registry'}
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {['all', '2026', '2025', '2024', '2023', '2022', '2021', '2020'].map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => setSelectedYear(yr)}
                  className={`px-3 py-1.5 text-xs font-stats cursor-pointer ${
                    selectedYear === yr ? 'bg-[#241A2E] text-white' : 'bg-white text-[#25252B] border border-[#241A2E]/15'
                  }`}
                >
                  {yr === 'all' ? (lang === 'uz' ? 'Barcha yillar' : 'All Years') : yr}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-xs font-stats text-[#241A2E] border-b border-[#241A2E]/10">
                <tr>
                  <th className="text-left px-6 py-3">{lang === 'uz' ? 'Ko‘rsatkich' : 'Indicator'}</th>
                  <th className="text-left px-6 py-3">{lang === 'uz' ? 'Davr' : 'Period'}</th>
                  <th className="text-right px-6 py-3">{lang === 'uz' ? 'Qiymat' : 'Value'}</th>
                  <th className="text-left px-6 py-3">{lang === 'uz' ? 'O‘lchov birligi' : 'Unit'}</th>
                  <th className="text-left px-6 py-3">{lang === 'uz' ? 'Rasmiy manba' : 'Official Source'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#241A2E]/8">
                {consolidatedRows.map((row, idx) => (
                  <tr key={`${row.indicator}-${row.period}-${idx}`} className="hover:bg-[#F7F3ED]/60">
                    <td className="px-6 py-3 font-medium text-[#241A2E]">{row.indicator}</td>
                    <td className="px-6 py-3 font-stats text-xs text-[#672F46]">{row.period}</td>
                    <td className="px-6 py-3 text-right font-stats font-semibold text-[#241A2E]">{row.value}</td>
                    <td className="px-6 py-3 text-xs text-[#25252B]/70">{row.unit}</td>
                    <td className="px-6 py-3 text-xs text-[#25252B]/65">{row.source}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
