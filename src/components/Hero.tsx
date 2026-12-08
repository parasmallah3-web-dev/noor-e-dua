import { useRef } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { HERO_IMAGE } from '../data/duas';
import type { DuaItem } from '../types';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: () => void;
  quickMatches: DuaItem[];
  onSelectDua: (dua: DuaItem) => void;
  totalDuas: number;
  totalCategories: number;
}

export function Hero({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  quickMatches,
  onSelectDua,
  totalDuas,
  totalCategories,
}: HeroProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <section
      id="top"
      className="border-b border-[#DFE7E3] bg-white"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="font-arabic text-right text-xl text-[#065F46] sm:text-left sm:text-2xl" dir="rtl" lang="ar">
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>

            <h1
              id="hero-heading"
              className="mt-5 max-w-2xl font-display text-[clamp(2.5rem,4.6vw,4.15rem)] font-medium leading-[1.06] tracking-[-0.015em] text-[#0E1D17] [text-wrap:balance]"
            >
              Sacred supplications for every moment of your day.
            </h1>

            <p className="mt-5 max-w-xl text-[15.5px] leading-[1.7] text-[#43554D]">
              An authentic, curated archive of daily Sunnah duas and Quranic
              prayers—presented with vocalized Arabic script, Roman Urdu
              pronunciation, and faithful Urdu &amp; English translations.
            </p>

            {/* Primary Interactive Search Bar */}
            <div className="relative mt-8 max-w-xl">
              <form onSubmit={handleSubmit} role="search" aria-label="Search duas">
                <label htmlFor="hero-dua-search" className="sr-only">
                  Search duas by topic, Arabic, Roman Urdu, Urdu, or reference
                </label>
                <div className="flex items-center rounded-xl border border-[#CBD8D1] bg-[#F8FAF9] p-1.5 transition-colors focus-within:border-[#065F46] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#065F46]/15">
                  <Search
                    aria-hidden="true"
                    className="ml-3 h-4.5 w-4.5 shrink-0 text-[#64766E]"
                  />
                  <input
                    ref={inputRef}
                    id="hero-dua-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search morning, shifa, rizq, forgiveness, Rabbana..."
                    className="min-h-[42px] w-full bg-transparent px-3 text-[15px] text-[#0E1D17] placeholder:text-[#64766E] focus:outline-none [&::-webkit-search-cancel-button]:hidden"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      aria-label="Clear search"
                      onClick={() => {
                        onSearchChange('');
                        inputRef.current?.focus();
                      }}
                      className="mr-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#64766E] transition-colors hover:bg-[#E8EFEC] hover:text-[#0E1D17]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                  <button
                    type="submit"
                    className="inline-flex min-h-[40px] shrink-0 items-center justify-center rounded-lg bg-[#065F46] px-4 py-2 text-[13px] font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#043F2E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#065F46]"
                  >
                    Search
                  </button>
                </div>
              </form>

              {/* Live Instant Suggestions Dropdown */}
              {searchQuery.trim().length > 0 && quickMatches.length > 0 && (
                <div
                  className="absolute left-0 right-0 top-full z-20 mt-2 overflow-hidden rounded-xl border border-[#DFE7E3] bg-white shadow-lg"
                  role="listbox"
                  aria-label="Matching duas"
                >
                  <ul className="divide-y divide-[#EEF2F0]">
                    {quickMatches.slice(0, 4).map((dua) => (
                      <li key={dua.id}>
                        <button
                          type="button"
                          onClick={() => onSelectDua(dua)}
                          className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left transition-colors hover:bg-[#F8FAF9]"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-[#0E1D17]">
                              {dua.title}
                            </p>
                            <p className="truncate text-xs text-[#64766E]">
                              {dua.reference}
                            </p>
                          </div>
                          <ArrowRight
                            aria-hidden="true"
                            className="h-4 w-4 shrink-0 text-[#065F46]"
                          />
                        </button>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={onSearchSubmit}
                    className="flex w-full items-center justify-center border-t border-[#DFE7E3] bg-[#F8FAF9] px-4 py-2.5 text-xs font-medium text-[#065F46] transition-colors hover:bg-[#EEF4F1]"
                  >
                    View all {quickMatches.length} matching supplications below
                  </button>
                </div>
              )}
            </div>

            {/* Quiet Unboxed Suggested Queries */}
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[13px] text-[#64766E]">
              <span>Popular:</span>
              {['Rabbana', 'Shifa', 'Rizq', 'Anxiety', 'Istighfar', 'Safar'].map(
                (term, idx) => (
                  <span key={term} className="inline-flex items-center gap-3">
                    {idx > 0 && <span aria-hidden="true">·</span>}
                    <button
                      type="button"
                      onClick={() => {
                        onSearchChange(term);
                        onSearchSubmit();
                      }}
                      className="text-[#43554D] underline-offset-4 transition-colors hover:text-[#065F46] hover:underline focus-visible:outline-2 focus-visible:outline-[#065F46]"
                    >
                      {term}
                    </button>
                  </span>
                )
              )}
            </div>

            {/* Archival Metadata Line (Zero-Pill) */}
            <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#EAEFEA] pt-6 text-[13px] text-[#64766E] tabular-nums">
              <span className="font-medium text-[#0E1D17]">
                {totalDuas} Verified Supplications
              </span>
              <span aria-hidden="true">·</span>
              <span>{totalCategories} Curated Chapters</span>
              <span aria-hidden="true">·</span>
              <span>Quran &amp; Sahih Hadith Sources</span>
            </div>
          </div>

          {/* Right Architectural Focal Photograph */}
          <div className="lg:col-span-5">
            <figure className="flex h-full flex-col">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#DFE7E3] bg-[#F2F6F4] lg:aspect-auto lg:h-full lg:min-h-[440px]">
                <ResilientImage
                  src={HERO_IMAGE}
                  alt="Sunlit white marble mosque courtyard archway inlaid with emerald green ceramic tilework"
                  fallbackTitle="Noor-e-Dua Sanctuary"
                  priority
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <figcaption className="mt-2.5 flex items-center justify-between text-xs text-[#64766E]">
                <span className="font-display italic text-[13px]">
                  “Call upon Me; I will respond to you.”
                </span>
                <span className="whitespace-nowrap">Surah Ghafir 40:60</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
