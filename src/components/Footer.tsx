import { CATEGORIES } from '../data/duas';
import type { CategoryId } from '../types';

interface FooterProps {
  onSelectCategory: (categoryId: CategoryId) => void;
  onNavigateKind: (kind: 'all' | 'daily' | 'quranic' | 'saved') => void;
}

export function Footer({ onSelectCategory, onNavigateKind }: FooterProps) {
  return (
    <footer className="border-t border-[#DFE7E3] bg-white">
      <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-semibold text-[#043F2E]">
              Noor-e-Dua
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#43554D]">
              A quiet, verified digital library of daily Sunnah duas and Quranic
              supplications—designed for clarity, authenticity, and daily
              remembrance in Arabic, Urdu, Roman Urdu, and English.
            </p>
            <p
              lang="ar"
              dir="rtl"
              className="font-arabic mt-4 text-left text-lg text-[#065F46]"
            >
              وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.12em] text-[#0E1D17]">
              Collections
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#43554D]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateKind('all')}
                  className="transition-colors hover:text-[#065F46]"
                >
                  Complete Archive
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateKind('quranic')}
                  className="transition-colors hover:text-[#065F46]"
                >
                  Quranic Rabbana Duas
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateKind('daily')}
                  className="transition-colors hover:text-[#065F46]"
                >
                  Daily Sunnah Duas
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateKind('saved')}
                  className="transition-colors hover:text-[#065F46]"
                >
                  Saved Bookmarks
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-sans text-xs font-semibold tracking-[0.12em] text-[#0E1D17]">
              Chapters
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-x-4 gap-y-2.5 text-sm text-[#43554D] sm:grid-cols-2">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat.id)}
                    className="text-left transition-colors hover:text-[#065F46]"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-[#EEF2F0] pt-6 text-xs text-[#64766E] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Noor-e-Dua. All rights reserved.</p>
          <p>
            References cited from the Noble Quran, Sahih al-Bukhari, Sahih
            Muslim, Sunan Abi Dawud &amp; Jami‘ at-Tirmidhi.
          </p>
        </div>
      </div>
    </footer>
  );
}
