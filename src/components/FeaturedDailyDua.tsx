import { useState } from 'react';
import { Bookmark, BookOpen, Check, Copy } from 'lucide-react';
import type { DuaItem } from '../types';

interface FeaturedDailyDuaProps {
  dua: DuaItem;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onOpenReader: (dua: DuaItem) => void;
}

export function FeaturedDailyDua({
  dua,
  isSaved,
  onToggleSave,
  onOpenReader,
}: FeaturedDailyDuaProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const formatted = `${dua.title}\n\n${dua.arabic}\n\nRoman Urdu: ${dua.romanUrdu}\n\nUrdu: ${dua.urdu}\n\nEnglish: ${dua.english}\n\n— ${dua.reference} (Noor-e-Dua)`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      aria-labelledby="daily-dua-heading"
      className="bg-sanctuary-lattice text-white"
    >
      <div className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8 lg:py-16">
        <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-emerald-200/90">
              Dua of the Day · {dua.reference}
            </p>
            <h2
              id="daily-dua-heading"
              className="mt-1.5 font-display text-3xl font-medium tracking-tight text-white sm:text-[34px]"
            >
              {dua.title}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/25 px-3.5 py-2 text-xs font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Dua</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => onToggleSave(dua.id)}
              aria-pressed={isSaved}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/25 px-3.5 py-2 text-xs font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"
            >
              <Bookmark
                className={`h-3.5 w-3.5 ${isSaved ? 'fill-white' : ''}`}
              />
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenReader(dua)}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-[#043F2E] whitespace-nowrap transition-colors duration-150 hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-white"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Focus Mode</span>
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <p
              lang="ar"
              dir="rtl"
              className="font-arabic text-right text-[28px] leading-[2.2] text-white sm:text-[34px]"
            >
              {dua.arabic}
            </p>
            <p className="mt-5 text-[15px] italic leading-relaxed text-emerald-100/90 tracking-[0.01em]">
              {dua.romanUrdu}
            </p>
          </div>

          <div className="space-y-5 border-t border-white/15 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:border-white/15 lg:pl-8 lg:pt-0">
            <div>
              <p className="text-[11px] font-medium tracking-[0.12em] text-emerald-200/80">
                Urdu Translation
              </p>
              <p
                lang="ur"
                dir="rtl"
                className="font-urdu mt-2 text-right text-[18px] text-white/95"
              >
                {dua.urdu}
              </p>
            </div>
            <div className="border-t border-white/10 pt-4">
              <p className="text-[11px] font-medium tracking-[0.12em] text-emerald-200/80">
                English Translation
              </p>
              <p className="mt-1.5 text-[14.5px] leading-[1.7] text-emerald-50/95 tracking-[0.01em]">
                {dua.english}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
