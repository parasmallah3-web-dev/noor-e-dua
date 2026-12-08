import { ArrowUpRight } from 'lucide-react';
import { CATEGORIES, DUAS } from '../data/duas';
import type { CategoryId } from '../types';
import { ResilientImage } from './ResilientImage';

interface CategoriesSectionProps {
  activeCategory: CategoryId | 'all';
  onSelectCategory: (categoryId: CategoryId) => void;
}

export function CategoriesSection({
  activeCategory,
  onSelectCategory,
}: CategoriesSectionProps) {
  const featured = CATEGORIES.filter((c) => c.featured);
  const secondary = CATEGORIES.filter((c) => !c.featured);

  const countFor = (id: CategoryId) =>
    DUAS.filter((d) => d.category === id).length;

  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="border-b border-[#DFE7E3] bg-[#F8FAF9]"
    >
      <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-4 border-b border-[#DFE7E3] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#065F46]">
              Curated Chapters
            </p>
            <h2
              id="categories-heading"
              className="mt-1.5 font-display text-3xl font-medium tracking-tight text-[#0E1D17] sm:text-4xl [text-wrap:balance]"
            >
              Browse by occasion &amp; theme
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#43554D]">
            Every chapter gathers verified supplications from the Noble Quran
            and authentic Hadith collections for effortless daily reading.
          </p>
        </div>

        {/* Tier 1: 3 Featured Visual Editorial Chapters */}
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3">
          {featured.map((cat) => {
            const count = countFor(cat.id);
            const isSelected = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                aria-pressed={isSelected}
                className={`group flex flex-col overflow-hidden rounded-xl border bg-white text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#065F46] ${
                  isSelected
                    ? 'border-[#065F46] ring-1 ring-[#065F46]'
                    : 'border-[#DFE7E3] hover:border-[#065F46]/60'
                }`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F2F6F4]">
                  {cat.image && (
                    <ResilientImage
                      src={cat.image}
                      alt={cat.imageAlt ?? cat.name}
                      fallbackTitle={cat.name}
                      className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between text-xs text-[#64766E] tabular-nums">
                    <span>
                      {cat.index}. · {count} Supplications
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 text-[#065F46] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-medium text-[#0E1D17] group-hover:text-[#065F46]">
                    {cat.name}
                  </h3>

                  <p
                    lang="ur"
                    dir="rtl"
                    className="font-urdu mt-1 text-right text-[15px] text-[#065F46]"
                  >
                    {cat.urduName}
                  </p>

                  <p className="mt-3 text-[13.5px] leading-relaxed text-[#43554D]">
                    {cat.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Tier 2: Clean Archival Index Grid for Remaining 5 Chapters */}
        <div className="mt-10 border-t border-[#DFE7E3] pt-8">
          <div className="grid grid-cols-1 gap-x-8 gap-y-0 divide-y divide-[#DFE7E3] sm:grid-cols-2 lg:grid-cols-5 lg:divide-y-0 lg:gap-6">
            {secondary.map((cat) => {
              const count = countFor(cat.id);
              const isSelected = activeCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  aria-pressed={isSelected}
                  className={`group flex flex-col justify-between py-5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#065F46] lg:rounded-xl lg:border lg:p-5 ${
                    isSelected
                      ? 'lg:border-[#065F46] lg:bg-white lg:ring-1 lg:ring-[#065F46]'
                      : 'lg:border-[#DFE7E3] lg:bg-white lg:hover:border-[#065F46]/60'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#64766E] tabular-nums">
                      <span>{cat.index}.</span>
                      <span>{count} duas</span>
                    </div>
                    <h3 className="mt-2.5 font-display text-[21px] font-medium leading-snug text-[#0E1D17] group-hover:text-[#065F46]">
                      {cat.name}
                    </h3>
                    <p
                      lang="ur"
                      dir="rtl"
                      className="font-urdu mt-1 text-right text-[14px] text-[#065F46]"
                    >
                      {cat.urduName}
                    </p>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-[#64766E]">
                    {cat.romanSubtitle}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
