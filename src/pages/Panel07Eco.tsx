import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  ECO_CERTIFICATION_STANDARDS,
  MICHELIN_KEYS_2026,
} from '../data/tourismData';

export function Panel07Eco() {
  const { lang } = useApp();
  const [selectedStandard, setSelectedStandard] = useState<string>('Green Key');

  return (
    <div className="bg-[#FFFFFF] py-12">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#241A2E]/12">
          <div>
            <p className="text-xs font-stats uppercase tracking-widest text-[#672F46]">
              PANEL 06 · Sustainability & Environmental Standards
            </p>
            <h1 className="mt-2 text-3xl sm:text-5xl font-editorial font-semibold text-[#241A2E]">
              {lang === 'uz'
                ? 'Ekologik va barqaror mehmonxonalar'
                : 'Green, Eco & Sustainable Hotels'}
            </h1>
          </div>
          <p className="text-xs text-[#672F46] font-medium max-w-md">
            {lang === 'uz'
              ? 'Qat’iy qoida: «Eco Hotel» nomiga ega bo‘lish rasmiy ekologik sertifikat bilan tenglashtirilmaydi.'
              : 'Strict Rule: Having "Eco Hotel" in a property name is kept strictly separate from accredited eco-certifications.'}
          </p>
        </div>

        {/* Verified Eco-Named Properties in MICHELIN Guide */}
        <div className="mt-8 border border-[#241A2E]/12 bg-[#F7F3ED] p-6 sm:p-8">
          <p className="text-xs font-stats uppercase tracking-widest text-[#672F46]">
            MICHELIN Guide 2026 · {lang === 'uz' ? 'Ekologik yo‘nalishdagi obyektlar' : 'Eco-Named Properties'}
          </p>
          <h2 className="mt-2 text-2xl font-editorial font-semibold text-[#241A2E]">
            {lang === 'uz'
              ? 'MICHELIN Guide ro‘yxatidagi eko-mehmonxonalar'
              : 'Eco-Themed Properties Listed in MICHELIN Guide'}
          </h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            {MICHELIN_KEYS_2026.ecoListed.map((eco) => (
              <div key={eco.name} className="bg-[#FFFFFF] border border-[#241A2E]/12 p-5 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-stats text-[#672F46]">{eco.location}</p>
                  <h3 className="mt-1.5 font-editorial text-2xl font-semibold text-[#241A2E]">
                    {eco.name}
                  </h3>
                </div>
                <div className="mt-4 pt-3 border-t border-[#241A2E]/10 text-xs">
                  <p className="font-stats text-[#241A2E]">{eco.michelinKey}</p>
                  <p className="text-[#25252B]/65 mt-1">
                    {lang === 'uz'
                      ? 'Alohida Green Key / LEED / ISO sertifikat sanasi rasmiy manbada berilmagan.'
                      : 'No separate Green Key / LEED / ISO certificate number disclosed in source.'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 8 International Eco-Certification Registries */}
        <div className="mt-10 border border-[#241A2E]/12">
          <div className="p-6 bg-[#FFFFFF] border-b border-[#241A2E]/10">
            <div className="flex items-center gap-2 text-xs font-stats uppercase tracking-widest text-[#672F46]">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>
                {lang === 'uz'
                  ? '8 ta xalqaro ekologik sertifikatlash tizimi'
                  : '8 International Eco-Certification Standards'}
              </span>
            </div>
            <h2 className="mt-2 text-2xl font-editorial font-semibold text-[#241A2E]">
              {lang === 'uz'
                ? 'Rasmiy sertifikatlar reyestri (Green Key, LEED, GSTC va b.)'
                : 'Accredited Eco-Certification Registry'}
            </h2>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {ECO_CERTIFICATION_STANDARDS.map((std) => (
                <button
                  key={std}
                  type="button"
                  onClick={() => setSelectedStandard(std)}
                  className={`px-3.5 py-2 text-xs font-stats cursor-pointer transition-colors ${
                    selectedStandard === std
                      ? 'bg-[#241A2E] text-white'
                      : 'bg-[#F7F3ED] text-[#25252B] hover:border-[#672F46]'
                  }`}
                >
                  {std}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-[#F7F3ED] text-xs font-stats text-[#241A2E] border-b border-[#241A2E]/10">
                <tr>
                  <th className="text-left px-6 py-3">{lang === 'uz' ? 'Mehmonxona nomi' : 'Hotel Name'}</th>
                  <th className="text-left px-6 py-3">{lang === 'uz' ? 'Hududi' : 'Region'}</th>
                  <th className="text-left px-6 py-3">{lang === 'uz' ? 'Sertifikat turi' : 'Certificate Type'}</th>
                  <th className="text-left px-6 py-3">{lang === 'uz' ? 'Berilgan sana' : 'Issue Date'}</th>
                  <th className="text-left px-6 py-3">{lang === 'uz' ? 'Amal qilish muddati' : 'Expiry Date'}</th>
                  <th className="text-left px-6 py-3">{lang === 'uz' ? 'Rasmiy manba' : 'Official Source'}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan={6} className="px-6 py-10 text-center bg-[#FFFFFF]">
                    <p className="font-editorial text-xl font-semibold text-[#241A2E]">
                      {selectedStandard} — {lang === 'uz' ? 'Tasdiqlangan sertifikat reyestri mavjud emas' : 'No Verified Certificate Record in Dataset'}
                    </p>
                    <p className="mt-2 text-xs text-[#25252B]/70 max-w-2xl mx-auto">
                      {lang === 'uz'
                        ? `Yuklangan rasmiy ma’lumotlar bazasida ${selectedStandard} sertifikat raqami, berilgan sana va amal qilish muddati ko‘rsatilgan mehmonxona yozuvi mavjud emas. Soxta sertifikat sanalari yaratilmaydi.`
                        : `The uploaded official dataset does not include ${selectedStandard} certificate issue/expiry records for Kazakhstan hotels. Unverified certification entries are never fabricated.`}
                    </p>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
