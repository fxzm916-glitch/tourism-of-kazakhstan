import { useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  HALAL_CATEGORIES_7,
  HALAL_FRIENDLY_ALMATY,
} from '../data/tourismData';

export function Panel08Halal() {
  const { lang } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProperties = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return HALAL_FRIENDLY_ALMATY.filter((h) => {
      const matchCat =
        selectedCategory === 'all' || h.categoryIds.includes(selectedCategory);
      const matchQ =
        !q ||
        h.name.toLowerCase().includes(q) ||
        h.city.toLowerCase().includes(q) ||
        h.halalDiningEn.toLowerCase().includes(q) ||
        h.halalDiningUz.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="bg-[#FFFFFF] py-12">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#241A2E]/12">
          <div>
            <p className="text-xs font-stats uppercase tracking-widest text-[#672F46]">
              PANEL 07 · Halal & Muslim-Friendly Hospitality (Almaty)
            </p>
            <h1 className="mt-2 text-3xl sm:text-5xl font-editorial font-semibold text-[#241A2E]">
              {lang === 'uz'
                ? 'Halol va musulmon sayyohlar uchun qulay mehmonxonalar'
                : 'Halal & Muslim-Friendly Hotels'}
            </h1>
          </div>
          <p className="text-xs text-[#672F46] font-medium max-w-md">
            {lang === 'uz'
              ? 'Metodologik qoida: Rasmiy Halal sertifikati bilan Muslim-friendly xizmatlari alohida yuritiladi.'
              : 'Strict Rule: Formal Halal certification is kept strictly separate from Muslim-friendly amenities.'}
          </p>
        </div>

        {/* 7 Category Selector Tabs */}
        <div className="mt-8 border border-[#241A2E]/12 bg-[#F7F3ED] p-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#241A2E]/10">
            <div className="flex items-center gap-2 text-xs font-stats uppercase tracking-wider text-[#672F46]">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>
                {lang === 'uz'
                  ? '7 ta alohida toifa bo‘yicha filtr'
                  : 'Filter Across 7 Separate Categories'}
              </span>
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === 'uz' ? 'Mehmonxona yoki xususiyat qidirish...' : 'Search hotel or feature...'}
              className="px-3.5 py-2 text-xs bg-white border border-[#241A2E]/20 w-full lg:w-72 focus:outline-none focus:border-[#672F46]"
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 text-xs font-medium cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#241A2E] text-white'
                  : 'bg-white text-[#25252B] border border-[#241A2E]/15'
              }`}
            >
              {lang === 'uz' ? 'Barcha tasdiqlangan obyektlar (4)' : 'All Verified Properties (4)'}
            </button>
            {HALAL_CATEGORIES_7.map((cat) => {
              const count = HALAL_FRIENDLY_ALMATY.filter((h) =>
                h.categoryIds.includes(cat.id)
              ).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 text-xs font-medium cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-[#672F46] text-white'
                      : 'bg-white text-[#25252B] border border-[#241A2E]/15 hover:border-[#672F46]'
                  }`}
                >
                  {lang === 'uz' ? cat.labelUz : cat.labelEn} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Registry Table / Empty Transparency State */}
        <div className="mt-8 border border-[#241A2E]/12 overflow-x-auto">
          {filteredProperties.length === 0 ? (
            <div className="p-10 text-center bg-[#FFFFFF]">
              <p className="font-editorial text-2xl font-semibold text-[#241A2E]">
                {lang === 'uz'
                  ? 'Ushbu toifa bo‘yicha tasdiqlangan obyekt bazada mavjud emas'
                  : 'No Verified Records for This Category in Current Dataset'}
              </p>
              <p className="mt-2 text-xs text-[#25252B]/70 max-w-2xl mx-auto">
                {lang === 'uz'
                  ? 'CrescentRating, rasmiy Halal sertifikat bergan tashkilot yoki namozxona bo‘yicha tasdiqlanmagan ma’lumotlar sun’iy ravishda kiritilmaydi.'
                  : 'Unverified CrescentRating tiers, certificate issuers, or prayer-room claims are never fabricated.'}
              </p>
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead className="bg-[#F7F3ED] text-xs font-stats text-[#241A2E] border-b border-[#241A2E]/10">
                <tr>
                  <th className="text-left px-5 py-3.5">#</th>
                  <th className="text-left px-5 py-3.5">{lang === 'uz' ? 'Mehmonxona nomi' : 'Hotel'}</th>
                  <th className="text-left px-5 py-3.5">{lang === 'uz' ? 'Shahar' : 'City'}</th>
                  <th className="text-left px-5 py-3.5">{lang === 'uz' ? 'Yulduz' : 'Stars'}</th>
                  <th className="text-left px-5 py-3.5">{lang === 'uz' ? 'Halol sertifikati / Tashkilot' : 'Halal Certificate / Issuer'}</th>
                  <th className="text-left px-5 py-3.5">{lang === 'uz' ? 'Namozxona' : 'Prayer Facility'}</th>
                  <th className="text-left px-5 py-3.5">{lang === 'uz' ? 'Halol ovqatlanish' : 'Halal Dining'}</th>
                  <th className="text-left px-5 py-3.5">{lang === 'uz' ? 'Manba' : 'Source'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#241A2E]/8">
                {filteredProperties.map((h) => (
                  <tr key={h.index} className="hover:bg-[#F7F3ED]/60">
                    <td className="px-5 py-3.5 font-stats text-[#672F46]">0{h.index}</td>
                    <td className="px-5 py-3.5 font-medium text-[#241A2E]">{h.name}</td>
                    <td className="px-5 py-3.5 text-xs">{h.city}</td>
                    <td className="px-5 py-3.5 font-stats text-xs">{h.stars}★</td>
                    <td className="px-5 py-3.5 text-xs text-[#25252B]/75">
                      {lang === 'uz' ? h.halalCertificateStatusUz : h.halalCertificateStatusEn}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-[#25252B]/70">
                      {lang === 'uz' ? h.prayerFacilityStatusUz : h.prayerFacilityStatusEn}
                    </td>
                    <td className="px-5 py-3.5 text-xs font-medium text-[#241A2E]">
                      {lang === 'uz' ? h.halalDiningUz : h.halalDiningEn}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-[#25252B]/65">{h.source}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
