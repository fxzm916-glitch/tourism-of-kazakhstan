import { useState } from 'react';
import { KAZAKHSTAN_MAP_HUBS, RegionalMapHub } from '../data/tourismData';
import { useApp } from '../context/AppContext';

interface KazakhstanMapProps {
  mode?: 'national' | 'resorts';
  onSelectHub?: (hub: RegionalMapHub) => void;
}

export function KazakhstanMap({ mode = 'national', onSelectHub }: KazakhstanMapProps) {
  const { lang } = useApp();
  const [activeId, setActiveId] = useState<string>(KAZAKHSTAN_MAP_HUBS[0].id);

  const activeHub =
    KAZAKHSTAN_MAP_HUBS.find((h) => h.id === activeId) || KAZAKHSTAN_MAP_HUBS[0];

  const handleSelect = (hub: RegionalMapHub) => {
    setActiveId(hub.id);
    onSelectHub?.(hub);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#241A2E]/12 bg-[#FFFFFF]">
      {/* Map Canvas */}
      <div className="lg:col-span-8 p-6 lg:p-8 bg-[#F7F3ED]/60 swiss-grid-bg relative">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xs font-stats uppercase tracking-widest text-[#672F46]">
              {mode === 'resorts'
                ? lang === 'uz'
                  ? 'Kurort klasterlari geoxaritasi'
                  : 'Resort Cluster Spatial Index'
                : lang === 'uz'
                ? 'Qozog‘iston Respublikasi · Hududiy markazlar'
                : 'Republic of Kazakhstan · Regional Tourism Hubs'}
            </p>
            <h3 className="text-2xl font-editorial font-semibold text-[#241A2E] mt-1">
              {lang === 'uz'
                ? 'Tasdiqlangan hududiy nuqtalar xaritasi'
                : 'Verified Regional Nodes & Resort Clusters'}
            </h3>
          </div>
          <span className="text-xs font-stats text-[#25252B]/65 hidden sm:inline">
            {lang === 'uz' ? 'Tanlash uchun nuqtani bosing' : 'Select a node to inspect'}
          </span>
        </div>

        <div className="relative w-full aspect-[16/9] flex items-center justify-center">
          <svg
            viewBox="0 0 800 450"
            className="w-full h-full"
            role="img"
            aria-label="Interactive regional map of Kazakhstan tourism hubs"
          >
            {/* Subtle Latitude/Longitude Swiss Grid */}
            <g stroke="rgba(36, 26, 46, 0.08)" strokeWidth="1" strokeDasharray="3 4">
              <line x1="60" y1="112" x2="740" y2="112" />
              <line x1="60" y1="225" x2="740" y2="225" />
              <line x1="60" y1="338" x2="740" y2="338" />
              <line x1="200" y1="30" x2="200" y2="420" />
              <line x1="400" y1="30" x2="400" y2="420" />
              <line x1="600" y1="30" x2="600" y2="420" />
            </g>

            {/* Caspian Sea silhouette hint on West */}
            <path
              d="M 45 250 C 75 245, 95 290, 92 340 C 88 380, 75 410, 45 415 Z"
              fill="rgba(198, 154, 154, 0.18)"
              stroke="rgba(103, 47, 70, 0.22)"
              strokeWidth="1"
            />
            <text
              x="64"
              y="392"
              fontSize="10"
              fill="#672F46"
              opacity="0.7"
              className="font-stats"
            >
              CASPIAN
            </text>

            {/* Stylized Cartographic Outline of Kazakhstan */}
            <path
              d="M 96 196 L 145 152 L 218 148 L 270 105 L 348 82 L 425 58 L 512 68 L 598 92 L 668 122 L 732 162 L 718 225 L 675 268 L 620 296 L 575 344 L 502 360 L 428 388 L 368 380 L 320 330 L 252 325 L 198 312 L 154 345 L 106 328 L 96 272 Z"
              fill="#FFFFFF"
              stroke="#241A2E"
              strokeWidth="1.6"
            />

            {/* Internal regional schematic corridors */}
            <g stroke="rgba(57, 40, 63, 0.16)" strokeWidth="1" fill="none">
              <path d="M 448 148 L 512 333" strokeDasharray="4 4" />
              <path d="M 448 148 L 128 310" strokeDasharray="4 4" />
              <path d="M 448 148 L 672 180" strokeDasharray="4 4" />
              <path d="M 512 333 L 376 355" strokeDasharray="4 4" />
            </g>

            {/* Interactive Regional Markers */}
            {KAZAKHSTAN_MAP_HUBS.map((hub) => {
              const cx = (hub.x / 100) * 800;
              const cy = (hub.y / 100) * 450;
              const isActive = hub.id === activeHub.id;
              const radius = hub.q1VisitorsThousands
                ? Math.max(8, Math.min(18, 6 + Math.sqrt(hub.q1VisitorsThousands) * 0.55))
                : 11;

              return (
                <g
                  key={hub.id}
                  onClick={() => handleSelect(hub)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelect(hub);
                    }
                  }}
                  aria-label={lang === 'uz' ? hub.nameUz : hub.nameEn}
                >
                  {isActive && (
                    <circle
                      cx={cx}
                      cy={cy}
                      r={radius + 9}
                      fill="rgba(224, 122, 104, 0.22)"
                      stroke="#E07A68"
                      strokeWidth="1.2"
                    />
                  )}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={radius}
                    fill={isActive ? '#672F46' : '#39283F'}
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                  <text
                    x={cx}
                    y={cy - radius - 8}
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight={isActive ? '600' : '500'}
                    fill="#241A2E"
                    className="font-sans"
                  >
                    {lang === 'uz' ? hub.nameUz : hub.nameEn}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Bottom Legend */}
        <div className="mt-3 pt-3 border-t border-[#241A2E]/10 flex flex-wrap items-center justify-between gap-4 text-xs text-[#25252B]/70">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-[#672F46] inline-block" />
              {lang === 'uz' ? 'Tanlangan hudud' : 'Selected Hub'}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-[#39283F] inline-block" />
              {lang === 'uz' ? 'Tasdiqlangan turizm markazi' : 'Verified Tourism Hub'}
            </span>
          </div>
          <span className="font-stats">
            {lang === 'uz'
              ? 'Manba: BNS Q1 2026 & CMWP 2025'
              : 'Source: BNS Q1 2026 & CMWP 2025'}
          </span>
        </div>
      </div>

      {/* Right Inspector Panel */}
      <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#241A2E]/12 p-6 lg:p-8 flex flex-col justify-between bg-[#FFFFFF]">
        <div>
          <p className="text-xs font-stats uppercase tracking-widest text-[#672F46]">
            {lang === 'uz' ? 'Hududiy ko‘rsatkich' : 'Regional Inspector'}
          </p>
          <h4 className="text-3xl font-editorial font-semibold text-[#241A2E] mt-2">
            {lang === 'uz' ? activeHub.nameUz : activeHub.nameEn}
          </h4>
          <p className="text-sm text-[#25252B]/80 mt-2 leading-relaxed">
            {lang === 'uz' ? activeHub.highlightUz : activeHub.highlightEn}
          </p>

          <dl className="mt-6 divide-y divide-[#241A2E]/10 border-t border-b border-[#241A2E]/10">
            {activeHub.q1VisitorsThousands !== undefined && (
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <dt className="text-xs text-[#25252B]/70">
                  {lang === 'uz' ? '2026 Q1 kurort mehmonlari' : 'Q1 2026 Resort Visitors'}
                </dt>
                <dd className="text-lg font-stats font-semibold text-[#241A2E]">
                  {activeHub.q1VisitorsThousands.toLocaleString()}k
                </dd>
              </div>
            )}
            {activeHub.cmwpBrandedHotels !== undefined && (
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <dt className="text-xs text-[#25252B]/70">
                  {lang === 'uz' ? 'Xalqaro brend mehmonxonalar (CMWP)' : 'Branded Hotels (CMWP 2025)'}
                </dt>
                <dd className="text-lg font-stats font-semibold text-[#241A2E]">
                  {activeHub.cmwpBrandedHotels}
                </dd>
              </div>
            )}
            {activeHub.cmwpBrandedRooms !== undefined && (
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <dt className="text-xs text-[#25252B]/70">
                  {lang === 'uz' ? 'Brend fondidagi xonalar soni' : 'Branded Room Keys (CMWP)'}
                </dt>
                <dd className="text-lg font-stats font-semibold text-[#241A2E]">
                  {activeHub.cmwpBrandedRooms.toLocaleString()}
                </dd>
              </div>
            )}
          </dl>
        </div>

        {/* Quick Hub Selector List */}
        <div className="mt-6">
          <p className="text-xs text-[#25252B]/60 mb-2.5">
            {lang === 'uz' ? 'Barcha tasdiqlangan markazlar:' : 'All Verified Hubs:'}
          </p>
          <div className="grid grid-cols-2 gap-1.5">
            {KAZAKHSTAN_MAP_HUBS.map((hub) => {
              const selected = hub.id === activeHub.id;
              return (
                <button
                  key={hub.id}
                  type="button"
                  onClick={() => handleSelect(hub)}
                  className={`px-3 py-2 text-left text-xs font-medium transition-colors whitespace-nowrap truncate border ${
                    selected
                      ? 'bg-[#241A2E] text-white border-[#241A2E]'
                      : 'bg-[#F7F3ED]/60 text-[#25252B] border-[#241A2E]/10 hover:border-[#672F46]'
                  }`}
                >
                  {lang === 'uz' ? hub.nameUz : hub.nameEn}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
