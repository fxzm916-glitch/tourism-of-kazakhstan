import React, { useMemo, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Search, X, ArrowUpRight, Download } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PANELS_NAV } from '../i18n/translations';
import {
  HALAL_FRIENDLY_ALMATY,
  INTERNATIONAL_HOTEL_GROUPS,
  MICHELIN_KEYS_2026,
  NOTABLE_FIVE_HOTELS,
  RESORT_CLUSTERS_Q1_2026,
  TOP_10_HOTELS_2024,
  TOURISM_DIRECTIONS_12,
} from '../data/tourismData';

interface SearchItem {
  title: string;
  category: string;
  route: string;
}

export function Layout({ children }: { children: React.ReactNode }) {
  const { lang, setLang, t, searchOpen, setSearchOpen } = useApp();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const searchIndex = useMemo<SearchItem[]>(() => {
    const items: SearchItem[] = PANELS_NAV.map((p) => ({
      title: lang === 'uz' ? p.titleUz : p.titleEn,
      category: `Panel ${p.code}`,
      route: p.route,
    }));

    TOP_10_HOTELS_2024.forEach((h) =>
      items.push({ title: `${h.name} (${h.city})`, category: 'Panel 04 · TOP 10', route: '/capacity' })
    );
    NOTABLE_FIVE_HOTELS.forEach((h) =>
      items.push({ title: `${h.name} (${h.city})`, category: 'Panel 04 · Luxury', route: '/capacity' })
    );
    INTERNATIONAL_HOTEL_GROUPS.forEach((g) =>
      items.push({
        title: `${g.group}: ${g.brands.join(', ')}`,
        category: 'Panel 03 · Hotel Group',
        route: '/brands',
      })
    );
    MICHELIN_KEYS_2026.winners.forEach((m) =>
      items.push({ title: `${m.name} — ${m.award}`, category: 'Panel 05 · MICHELIN Key', route: '/awards' })
    );
    MICHELIN_KEYS_2026.ecoListed.forEach((e) =>
      items.push({ title: `${e.name} (${e.location})`, category: 'Panel 06 · Eco-Named', route: '/eco' })
    );
    HALAL_FRIENDLY_ALMATY.forEach((h) =>
      items.push({ title: `${h.name} (${h.stars}★ Halal-friendly)`, category: 'Panel 07 · Halal', route: '/halal' })
    );
    RESORT_CLUSTERS_Q1_2026.forEach((c) =>
      items.push({
        title: `${lang === 'uz' ? c.nameUz : c.nameEn} (${c.visitorsThousands}k)`,
        category: 'Panel 08 · Resort Cluster',
        route: '/destinations',
      })
    );
    TOURISM_DIRECTIONS_12.forEach((d) =>
      items.push({
        title: lang === 'uz' ? d.nameUz : d.nameEn,
        category: 'Panel 08 · Tourism Sector',
        route: '/destinations',
      })
    );

    return items;
  }, [lang]);

  const filteredResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return searchIndex.slice(0, 10);
    return searchIndex
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) || item.category.toLowerCase().includes(q)
      )
      .slice(0, 14);
  }, [query, searchIndex]);

  const handleNavigate = (route: string) => {
    navigate(route);
    setSearchOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#25252B]">
      {/* Sticky Dual-Row Top Bar: Brand/Tools + Always-Visible 10-Panel Navigation */}
      <header className="sticky top-0 z-40 bg-[#FFFFFF]/96 backdrop-blur-md border-b border-[#241A2E]/14">
        {/* Row 1: Top Identity, Quick Search, Language & Export */}
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-13 flex items-center justify-between gap-4 border-b border-[#241A2E]/8">
          <NavLink
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-editorial text-xl sm:text-2xl font-semibold tracking-tight text-[#241A2E] whitespace-nowrap shrink-0"
          >
            {t.brand}
          </NavLink>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2 px-3 py-1.5 text-xs text-[#25252B]/80 border border-[#241A2E]/15 bg-[#F7F3ED]/60 hover:border-[#672F46] hover:text-[#241A2E] transition-colors cursor-pointer whitespace-nowrap"
              aria-label={t.searchButton}
            >
              <Search className="w-3.5 h-3.5 text-[#672F46]" aria-hidden="true" />
              <span className="hidden md:inline">{t.searchButton}</span>
              <span className="hidden lg:inline font-stats text-[10px] text-[#25252B]/50">
                Ctrl+K
              </span>
            </button>

            <div
              className="flex items-center border border-[#241A2E]/15 bg-[#FFFFFF]"
              role="group"
              aria-label="Language selection"
            >
              <button
                type="button"
                onClick={() => setLang('uz')}
                className={`px-2 py-1 text-[11px] font-stats font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  lang === 'uz'
                    ? 'bg-[#241A2E] text-white'
                    : 'text-[#25252B]/70 hover:text-[#241A2E]'
                }`}
              >
                O‘Z
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2 py-1 text-[11px] font-stats font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  lang === 'en'
                    ? 'bg-[#241A2E] text-white'
                    : 'text-[#25252B]/70 hover:text-[#241A2E]'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleNavigate('/economy')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold bg-[#241A2E] text-white hover:bg-[#672F46] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.ctaExport}</span>
            </button>
          </div>
        </div>

        {/* Row 2: Persistent 9-Panel Sticky Navigation Strip (Always visible while scrolling) */}
        <nav
          aria-label="9 Statistical Panels Navigation"
          className="bg-[#F7F3ED]/85"
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 flex items-center gap-1 overflow-x-auto no-scrollbar py-1.5">
            {PANELS_NAV.map((panel) => (
              <NavLink
                key={panel.code}
                to={panel.route}
                end={panel.route === '/'}
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className={({ isActive }) =>
                  `px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors border ${
                    isActive
                      ? 'bg-[#241A2E] text-white border-[#241A2E] font-semibold'
                      : 'bg-[#FFFFFF]/80 text-[#25252B]/80 border-[#241A2E]/10 hover:border-[#672F46] hover:text-[#241A2E]'
                  }`
                }
              >
                {lang === 'uz' ? panel.shortUz : panel.shortEn}
              </NavLink>
            ))}
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Editorial Footer */}
      <footer className="bg-[#241A2E] text-[#F7F3ED] border-t border-[#39283F]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5">
            <p className="font-editorial text-2xl font-semibold text-white">{t.brand}</p>
            <p className="text-sm text-[#C69A9A] mt-3 max-w-xl leading-relaxed">
              {t.methodologyNote}
            </p>
          </div>
          <div className="md:col-span-4">
            <p className="text-xs font-stats uppercase tracking-widest text-[#C69A9A] mb-3">
              {lang === 'uz' ? 'Barcha tahliliy panellar' : 'Analytical Panels'}
            </p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
              {PANELS_NAV.map((panel) => (
                <NavLink
                  key={panel.code}
                  to={panel.route}
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="text-[#F7F3ED]/85 hover:text-[#E07A68] transition-colors truncate"
                >
                  {lang === 'uz' ? panel.shortUz : panel.shortEn}
                </NavLink>
              ))}
            </div>
          </div>
          <div className="md:col-span-3">
            <p className="text-xs font-stats uppercase tracking-widest text-[#C69A9A] mb-3">
              {lang === 'uz' ? 'Tasdiqlangan manbalar' : 'Verified Sources'}
            </p>
            <ul className="space-y-1.5 text-xs text-[#F7F3ED]/75 font-stats">
              <li>Bureau of National Statistics (BNS)</li>
              <li>Halyk Finance Research (Dec 2025)</li>
              <li>CMWP Central Asia Study 2025</li>
              <li>MICHELIN Guide 2026</li>
              <li>World Travel Awards 2025–2026</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#C69A9A]">
            <span>{t.footerCopy}</span>
            <span className="font-stats">2020–2026 · Statistical Observatory</span>
          </div>
        </div>
      </footer>

      {/* Global Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#241A2E]/65 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 px-4"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-2xl bg-[#FFFFFF] border border-[#241A2E]/20 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={t.searchButton}
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#241A2E]/12">
              <Search className="w-4 h-4 text-[#672F46] shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full text-sm text-[#241A2E] placeholder:text-[#25252B]/45 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-1.5 text-[#25252B]/60 hover:text-[#241A2E] cursor-pointer"
                aria-label="Close search"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="max-h-96 overflow-y-auto divide-y divide-[#241A2E]/8">
              {filteredResults.length === 0 ? (
                <div className="px-5 py-8 text-center text-sm text-[#25252B]/60">
                  {lang === 'uz'
                    ? 'Mos statistik ko‘rsatkich yoki obyekt topilmadi.'
                    : 'No matching statistical indicator or property found.'}
                </div>
              ) : (
                filteredResults.map((item, idx) => (
                  <button
                    key={`${item.title}-${idx}`}
                    type="button"
                    onClick={() => handleNavigate(item.route)}
                    className="w-full px-5 py-3 text-left flex items-center justify-between gap-4 hover:bg-[#F7F3ED] transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#241A2E] truncate">{item.title}</p>
                      <p className="text-xs font-stats text-[#672F46] mt-0.5">{item.category}</p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#25252B]/45 shrink-0" />
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
