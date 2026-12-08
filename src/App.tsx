/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { CategoriesSection } from './components/CategoriesSection';
import { DuaCard } from './components/DuaCard';
import { DuaReaderModal } from './components/DuaReaderModal';
import { FeaturedDailyDua } from './components/FeaturedDailyDua';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TasbihSection } from './components/TasbihSection';
import {
  CATEGORIES,
  DUAS,
  getCategoryById,
  getDailyFeaturedDua,
} from './data/duas';
import type { CategoryId, DuaItem, ReadingPrefs } from './types';

type KindFilter = 'all' | 'quranic' | 'daily' | 'saved';

const SAVED_STORAGE_KEY = 'noor_e_dua_saved_ids_v1';
const PREFS_STORAGE_KEY = 'noor_e_dua_reading_prefs_v1';

const DEFAULT_PREFS: ReadingPrefs = {
  showRomanUrdu: true,
  showUrdu: true,
  showEnglish: true,
  arabicScale: 'md',
};

function matchesSearch(dua: DuaItem, normalizedQuery: string): boolean {
  if (!normalizedQuery) return true;
  const haystacks = [
    dua.title,
    dua.urduTitle,
    dua.arabic,
    dua.romanUrdu,
    dua.urdu,
    dua.english,
    dua.reference,
    dua.occasion,
    ...dua.keywords,
  ];
  return haystacks.some((field) =>
    field.toLowerCase().includes(normalizedQuery)
  );
}

export default function App() {
  const [searchQuery, setSearchQuery] = useState<string>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('q') ?? '';
    } catch {
      return '';
    }
  });

  const [kindFilter, setKindFilter] = useState<KindFilter>('all');
  const [activeCategory, setActiveCategory] = useState<CategoryId | 'all'>(
    'all'
  );
  const [readerDuaId, setReaderDuaId] = useState<string | null>(null);

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(SAVED_STORAGE_KEY);
      if (!raw) return ['rabbana-atina', 'sayyid-al-istighfar'];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [prefs, setPrefs] = useState<ReadingPrefs>(() => {
    try {
      const raw = window.localStorage.getItem(PREFS_STORAGE_KEY);
      if (!raw) return DEFAULT_PREFS;
      return { ...DEFAULT_PREFS, ...JSON.parse(raw) };
    } catch {
      return DEFAULT_PREFS;
    }
  });

  const featuredDua = useMemo(() => getDailyFeaturedDua(), []);

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage quota errors
    }
  }, [prefs]);

  // Dynamic canonical URL and SEO document title
  useEffect(() => {
    let canonical = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = window.location.origin + window.location.pathname;

    const activeReader = readerDuaId
      ? DUAS.find((d) => d.id === readerDuaId)
      : undefined;

    if (activeReader) {
      document.title = `${activeReader.title} – Noor-e-Dua`;
    } else if (activeCategory !== 'all') {
      const cat = getCategoryById(activeCategory);
      document.title = cat
        ? `${cat.name} – Noor-e-Dua`
        : 'Noor-e-Dua – Authentic Daily & Quranic Duas';
    } else if (kindFilter === 'quranic') {
      document.title = 'Quranic Duas – Noor-e-Dua';
    } else if (kindFilter === 'daily') {
      document.title = 'Daily Sunnah Duas – Noor-e-Dua';
    } else if (kindFilter === 'saved') {
      document.title = 'Saved Duas – Noor-e-Dua';
    } else {
      document.title = 'Noor-e-Dua – Authentic Daily & Quranic Duas';
    }
  }, [activeCategory, kindFilter, readerDuaId]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const quickMatches = useMemo(() => {
    if (!normalizedQuery) return [];
    return DUAS.filter((d) => matchesSearch(d, normalizedQuery));
  }, [normalizedQuery]);

  const filteredDuas = useMemo(() => {
    return DUAS.filter((dua) => {
      if (kindFilter === 'quranic' && dua.kind !== 'quranic') return false;
      if (kindFilter === 'daily' && dua.kind !== 'daily') return false;
      if (kindFilter === 'saved' && !savedIds.includes(dua.id)) return false;
      if (activeCategory !== 'all' && dua.category !== activeCategory)
        return false;
      return matchesSearch(dua, normalizedQuery);
    });
  }, [kindFilter, activeCategory, savedIds, normalizedQuery]);

  const readerIndex = useMemo(() => {
    if (!readerDuaId) return -1;
    return filteredDuas.findIndex((d) => d.id === readerDuaId);
  }, [filteredDuas, readerDuaId]);

  const readerDua = useMemo(() => {
    if (!readerDuaId) return null;
    return DUAS.find((d) => d.id === readerDuaId) ?? null;
  }, [readerDuaId]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNavigateKind = (kind: KindFilter) => {
    setKindFilter(kind);
    setActiveCategory('all');
    scrollToSection('library');
  };

  const handleSelectCategory = (categoryId: CategoryId) => {
    setActiveCategory((prev) => (prev === categoryId ? 'all' : categoryId));
    setKindFilter('all');
    scrollToSection('library');
  };

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setKindFilter('all');
    setActiveCategory('all');
  };

  const activeCategoryObj =
    activeCategory !== 'all' ? getCategoryById(activeCategory) : undefined;

  return (
    <div className="min-h-screen bg-white text-[#0E1D17]">
      <Header
        savedCount={savedIds.length}
        onNavigateKind={handleNavigateKind}
        onJumpToSection={scrollToSection}
      />

      <main>
        <Hero
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSearchSubmit={() => scrollToSection('library')}
          quickMatches={quickMatches}
          onSelectDua={(dua) => setReaderDuaId(dua.id)}
          totalDuas={DUAS.length}
          totalCategories={CATEGORIES.length}
        />

        <FeaturedDailyDua
          dua={featuredDua}
          isSaved={savedIds.includes(featuredDua.id)}
          onToggleSave={handleToggleSave}
          onOpenReader={(dua) => setReaderDuaId(dua.id)}
        />

        <CategoriesSection
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
        />

        {/* Main Supplication Library */}
        <section
          id="library"
          aria-labelledby="library-heading"
          className="bg-white"
        >
          <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 lg:py-24">
            {/* Section Header */}
            <div className="flex flex-col justify-between gap-4 border-b border-[#DFE7E3] pb-6 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] text-[#065F46]">
                  Supplication Archive
                </p>
                <h2
                  id="library-heading"
                  className="mt-1.5 font-display text-3xl font-medium tracking-tight text-[#0E1D17] sm:text-4xl"
                >
                  {activeCategoryObj
                    ? activeCategoryObj.name
                    : kindFilter === 'quranic'
                      ? 'Quranic Duas'
                      : kindFilter === 'daily'
                        ? 'Daily Sunnah Duas'
                        : kindFilter === 'saved'
                          ? 'Saved Bookmarks'
                          : 'Complete Dua Library'}
                </h2>
              </div>

              <p className="text-xs text-[#64766E] tabular-nums">
                Showing{' '}
                <span className="font-semibold text-[#0E1D17]">
                  {filteredDuas.length}
                </span>{' '}
                of {DUAS.length} authentic supplications
              </p>
            </div>

            {/* Filter & Reading Controls Bar */}
            <div className="mt-7 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              {/* Interactive Kind Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter supplications by source"
                className="inline-flex w-full overflow-x-auto rounded-lg bg-[#F2F6F4] p-1 sm:w-auto"
              >
                {(
                  [
                    { id: 'all', label: 'All Duas' },
                    { id: 'quranic', label: 'Quranic' },
                    { id: 'daily', label: 'Daily Sunnah' },
                    { id: 'saved', label: `Saved (${savedIds.length})` },
                  ] as const
                ).map((tab) => {
                  const active = kindFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => setKindFilter(tab.id)}
                      className={`min-h-[38px] flex-1 rounded-md px-3.5 py-1.5 text-xs font-medium tabular-nums whitespace-nowrap shrink-0 transition-colors duration-150 sm:flex-initial focus-visible:outline-2 focus-visible:outline-[#065F46] ${
                        active
                          ? 'bg-white text-[#043F2E] shadow-xs'
                          : 'text-[#43554D] hover:text-[#0E1D17]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Inline Library Search + Category Select */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative flex items-center">
                  <Search
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 h-4 w-4 text-[#64766E]"
                  />
                  <input
                    type="search"
                    aria-label="Filter library"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter by word or surah..."
                    className="min-h-[40px] w-full rounded-lg border border-[#DFE7E3] bg-[#F8FAF9] pl-9 pr-8 text-xs text-[#0E1D17] placeholder:text-[#64766E] focus:border-[#065F46] focus:bg-white focus:outline-none sm:w-56 [&::-webkit-search-cancel-button]:hidden"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      aria-label="Clear filter search"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2 rounded p-1 text-[#64766E] hover:text-[#0E1D17]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                <label htmlFor="category-select" className="sr-only">
                  Filter by category
                </label>
                <select
                  id="category-select"
                  value={activeCategory}
                  onChange={(e) =>
                    setActiveCategory(e.target.value as CategoryId | 'all')
                  }
                  className="min-h-[40px] rounded-lg border border-[#DFE7E3] bg-[#F8FAF9] px-3 text-xs font-medium text-[#0E1D17] focus:border-[#065F46] focus:bg-white focus:outline-none"
                >
                  <option value="all">All Chapters</option>
                  {CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.index}. {cat.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Quiet Reading Display Preferences Row */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-b border-[#EEF2F0] pb-5 text-xs text-[#43554D]">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <span className="text-[#64766E]">Display:</span>
                <label className="inline-flex cursor-pointer items-center gap-2 select-none">
                  <input
                    type="checkbox"
                    checked={prefs.showRomanUrdu}
                    onChange={(e) =>
                      setPrefs((p) => ({
                        ...p,
                        showRomanUrdu: e.target.checked,
                      }))
                    }
                    className="h-4 w-4 rounded border-[#CBD8D1] accent-[#065F46]"
                  />
                  <span>Roman Urdu</span>
                </label>
                <label className="inline-flex cursor-pointer items-center gap-2 select-none">
                  <input
                    type="checkbox"
                    checked={prefs.showUrdu}
                    onChange={(e) =>
                      setPrefs((p) => ({ ...p, showUrdu: e.target.checked }))
                    }
                    className="h-4 w-4 rounded border-[#CBD8D1] accent-[#065F46]"
                  />
                  <span>Urdu</span>
                </label>
                <label className="inline-flex cursor-pointer items-center gap-2 select-none">
                  <input
                    type="checkbox"
                    checked={prefs.showEnglish}
                    onChange={(e) =>
                      setPrefs((p) => ({ ...p, showEnglish: e.target.checked }))
                    }
                    className="h-4 w-4 rounded border-[#CBD8D1] accent-[#065F46]"
                  />
                  <span>English</span>
                </label>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[#64766E]">Arabic size:</span>
                <div className="inline-flex rounded-md border border-[#DFE7E3] bg-[#F8FAF9] p-0.5">
                  {(
                    [
                      { id: 'sm', label: 'A−' },
                      { id: 'md', label: 'A' },
                      { id: 'lg', label: 'A+' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        setPrefs((p) => ({ ...p, arabicScale: opt.id }))
                      }
                      aria-pressed={prefs.arabicScale === opt.id}
                      className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                        prefs.arabicScale === opt.id
                          ? 'bg-white text-[#043F2E] shadow-xs'
                          : 'text-[#64766E] hover:text-[#0E1D17]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Active Filter Reset Notice */}
            {(searchQuery || activeCategory !== 'all' || kindFilter !== 'all') && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#43554D]">
                <p>
                  Active filters:{' '}
                  <span className="font-medium text-[#0E1D17]">
                    {[
                      kindFilter !== 'all'
                        ? kindFilter === 'quranic'
                          ? 'Quranic Duas'
                          : kindFilter === 'daily'
                            ? 'Daily Sunnah'
                            : 'Saved'
                        : null,
                      activeCategoryObj ? activeCategoryObj.name : null,
                      searchQuery.trim() ? `“${searchQuery.trim()}”` : null,
                    ]
                      .filter(Boolean)
                      .join(' · ')}
                  </span>
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="font-medium text-[#065F46] underline-offset-4 hover:underline"
                >
                  Reset filters
                </button>
              </div>
            )}

            {/* Cards Stack or Empty State */}
            {filteredDuas.length > 0 ? (
              <div className="mt-8 space-y-6">
                {filteredDuas.map((dua) => (
                  <DuaCard
                    key={dua.id}
                    dua={dua}
                    prefs={prefs}
                    isSaved={savedIds.includes(dua.id)}
                    onToggleSave={handleToggleSave}
                    onOpenReader={(item) => setReaderDuaId(item.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="mt-10 rounded-xl border border-[#DFE7E3] bg-[#F8FAF9] px-6 py-16 text-center">
                <h3 className="font-display text-2xl font-medium text-[#0E1D17]">
                  No matching supplications found
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#43554D]">
                  {kindFilter === 'saved'
                    ? 'You have not bookmarked any duas matching this filter yet. Tap Save on any supplication to keep it close for daily reading.'
                    : 'Try searching with a different English, Roman Urdu, Urdu, or Arabic keyword, or clear your active chapter filter.'}
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-6 inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#065F46] px-5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#043F2E]"
                >
                  Show All Duas
                </button>
              </div>
            )}
          </div>
        </section>

        <TasbihSection />
      </main>

      <Footer
        onSelectCategory={handleSelectCategory}
        onNavigateKind={handleNavigateKind}
      />

      <DuaReaderModal
        dua={readerDua}
        isSaved={readerDua ? savedIds.includes(readerDua.id) : false}
        hasPrev={readerIndex > 0}
        hasNext={readerIndex >= 0 && readerIndex < filteredDuas.length - 1}
        onClose={() => setReaderDuaId(null)}
        onPrev={() => {
          if (readerIndex > 0) {
            setReaderDuaId(filteredDuas[readerIndex - 1].id);
          }
        }}
        onNext={() => {
          if (readerIndex >= 0 && readerIndex < filteredDuas.length - 1) {
            setReaderDuaId(filteredDuas[readerIndex + 1].id);
          }
        }}
        onToggleSave={handleToggleSave}
      />
    </div>
  );
}
