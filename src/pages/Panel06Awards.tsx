import { useMemo, useState } from 'react';
import { Award, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  ALL_AWARD_CATEGORIES,
  MICHELIN_KEYS_2026,
  VERIFIED_AWARDS_REGISTRY,
} from '../data/tourismData';

export function Panel06Awards() {
  const { lang } = useApp();
  const [selectedAward, setSelectedAward] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredAwards = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return VERIFIED_AWARDS_REGISTRY.filter((rec) => {
      const matchCat = selectedAward === 'all' || rec.awardSystem === selectedAward;
      const matchQ =
        !q ||
        rec.hotelName.toLowerCase().includes(q) ||
        rec.city.toLowerCase().includes(q) ||
        rec.nomination.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [selectedAward, searchQuery]);

  return (
    <div className="bg-[#FFFFFF] py-12">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#241A2E]/12">
          <div>
            <p className="text-xs font-stats uppercase tracking-widest text-[#672F46]">
              PANEL 05 · MICHELIN Guide 2026 & World Travel Awards 2025–2026
            </p>
            <h1 className="mt-2 text-3xl sm:text-5xl font-editorial font-semibold text-[#241A2E]">
              {lang === 'uz'
                ? 'Xalqaro mukofotlar va e’tiroflar reyestri'
                : 'Hotel Awards & International Recognition'}
            </h1>
          </div>
          <p className="text-xs text-[#672F46] font-medium max-w-md">
            {lang === 'uz'
              ? 'Metodologik qoida: MICHELIN Stars restoranlar uchun, MICHELIN Keys esa mehmonxonalar uchun beriladi.'
              : 'Distinction: MICHELIN Stars recognize restaurants; MICHELIN Keys recognize hotels.'}
          </p>
        </div>

        {/* MICHELIN Key 2026 Spotlight */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 bg-[#241A2E] text-white border border-[#241A2E]">
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-stats uppercase tracking-widest text-[#E07A68]">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>{MICHELIN_KEYS_2026.announcedMonth}</span>
              </div>
              <h2 className="mt-3 text-3xl font-editorial font-semibold">
                MICHELIN Keys · Kazakhstan 2026
              </h2>
              <p className="mt-3 text-sm text-[#C69A9A] leading-relaxed">
                {lang === 'uz'
                  ? '2026-yil sentabr oyida Qozog‘iston bo‘yicha MICHELIN Guide sahifasida 14 ta mehmonxona ko‘rsatilgan bo‘lib, ulardan 5 tasi 1 MICHELIN Key bilan taqdirlangan.'
                  : 'In September 2026, the MICHELIN Guide featured 14 properties in Kazakhstan, awarding 1 MICHELIN Key to 5 standout hotels.'}
              </p>
            </div>
            <div className="mt-6 pt-5 border-t border-white/15 grid grid-cols-2 gap-4 font-stats">
              <div>
                <span className="text-xs text-[#C69A9A] block">
                  {lang === 'uz' ? 'Gidda jami mehmonxonalar' : 'Listed in MICHELIN Guide'}
                </span>
                <span className="text-3xl font-semibold">14</span>
              </div>
              <div>
                <span className="text-xs text-[#C69A9A] block">1 MICHELIN Key</span>
                <span className="text-3xl font-semibold text-[#E07A68]">5</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-white/15 divide-y divide-white/12">
            {MICHELIN_KEYS_2026.winners.map((w) => (
              <div key={w.index} className="py-3.5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span className="font-stats text-xs text-[#E07A68]">0{w.index}</span>
                  <div>
                    <p className="font-editorial text-xl font-medium text-white">{w.name}</p>
                    <p className="text-xs text-[#C69A9A]">
                      {lang === 'uz' ? w.regionUz : w.region}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-stats text-[#F7F3ED] whitespace-nowrap">{w.award}</span>
              </div>
            ))}
          </div>
        </div>

        {/* All 7 Award Categories Filter Strip */}
        <div className="mt-10 border border-[#241A2E]/12">
          <div className="p-5 bg-[#F7F3ED] border-b border-[#241A2E]/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-[#672F46]" aria-hidden="true" />
              <h2 className="text-2xl font-editorial font-semibold text-[#241A2E]">
                {lang === 'uz' ? 'Xalqaro mukofot toifalari' : 'International Award Categories'}
              </h2>
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === 'uz' ? 'Mehmonxona, shahar yoki nominatsiya...' : 'Search hotel, city, or nomination...'}
              className="px-3.5 py-2 text-xs bg-white border border-[#241A2E]/20 w-full lg:w-72 focus:outline-none focus:border-[#672F46]"
            />
          </div>

          <div className="p-4 bg-[#FFFFFF] border-b border-[#241A2E]/10 flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedAward('all')}
              className={`px-3 py-1.5 text-xs font-medium cursor-pointer ${
                selectedAward === 'all'
                  ? 'bg-[#241A2E] text-white'
                  : 'bg-[#F7F3ED] text-[#25252B] hover:border-[#672F46]'
              }`}
            >
              {lang === 'uz' ? 'Barcha toifalar' : 'All Categories'} ({VERIFIED_AWARDS_REGISTRY.length})
            </button>
            {ALL_AWARD_CATEGORIES.map((cat) => {
              const count = VERIFIED_AWARDS_REGISTRY.filter((r) => r.awardSystem === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedAward(cat)}
                  className={`px-3 py-1.5 text-xs font-medium cursor-pointer ${
                    selectedAward === cat
                      ? 'bg-[#672F46] text-white'
                      : 'bg-[#F7F3ED] text-[#25252B] hover:bg-[#241A2E] hover:text-white'
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          {filteredAwards.length === 0 ? (
            <div className="p-10 text-center bg-[#FFFFFF]">
              <p className="font-editorial text-2xl text-[#241A2E]">
                {selectedAward}
              </p>
              <p className="mt-2 text-xs text-[#25252B]/70 max-w-xl mx-auto">
                {lang === 'uz'
                  ? 'Ushbu mukofot kategoriyasi bo‘yicha yuklangan rasmiy ma’lumotlar bazasida tasdiqlangan Qozog‘iston g‘oliblari yoki nomzodlari qayd etilmagan. Tasdiqlanmagan yozuvlar sun’iy ravishda qo‘shilmaydi.'
                  : 'No verified Kazakhstan winners or nominees are recorded for this award category in the current dataset. Unverified award records are never fabricated.'}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-[#F7F3ED] text-xs font-stats text-[#241A2E] border-b border-[#241A2E]/10">
                  <tr>
                    <th className="text-left px-5 py-3">{lang === 'uz' ? 'Mehmonxona nomi' : 'Hotel'}</th>
                    <th className="text-left px-5 py-3">{lang === 'uz' ? 'Shahar' : 'City'}</th>
                    <th className="text-left px-5 py-3">{lang === 'uz' ? 'Mukofot' : 'Award'}</th>
                    <th className="text-left px-5 py-3">{lang === 'uz' ? 'Nominatsiya' : 'Nomination'}</th>
                    <th className="text-left px-5 py-3">{lang === 'uz' ? 'Yil' : 'Year'}</th>
                    <th className="text-left px-5 py-3">{lang === 'uz' ? 'Maqom' : 'Status'}</th>
                    <th className="text-left px-5 py-3">{lang === 'uz' ? 'Rasmiy manba' : 'Official Source'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#241A2E]/8">
                  {filteredAwards.map((rec, i) => (
                    <tr key={`${rec.hotelName}-${rec.year}-${i}`} className="hover:bg-[#F7F3ED]/60">
                      <td className="px-5 py-3 font-medium text-[#241A2E]">{rec.hotelName}</td>
                      <td className="px-5 py-3 text-xs">{rec.city}</td>
                      <td className="px-5 py-3 text-xs font-stats text-[#672F46]">{rec.awardSystem}</td>
                      <td className="px-5 py-3 text-xs">{rec.nomination}</td>
                      <td className="px-5 py-3 font-stats text-xs">{rec.year}</td>
                      <td className="px-5 py-3 text-xs font-medium text-[#241A2E]">{rec.status}</td>
                      <td className="px-5 py-3 text-xs text-[#25252B]/65">{rec.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
