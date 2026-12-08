import { useState } from 'react';
import {
  Bookmark,
  BookOpen,
  Check,
  Copy,
  RotateCcw,
} from 'lucide-react';
import { getCategoryById } from '../data/duas';
import type { DuaItem, ReadingPrefs } from '../types';

interface DuaCardProps {
  dua: DuaItem;
  prefs: ReadingPrefs;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onOpenReader: (dua: DuaItem) => void;
}

const ARABIC_SIZE_CLASS: Record<ReadingPrefs['arabicScale'], string> = {
  sm: 'text-[24px] sm:text-[27px] leading-[2.25]',
  md: 'text-[28px] sm:text-[33px] leading-[2.3]',
  lg: 'text-[34px] sm:text-[40px] leading-[2.35]',
};

export function DuaCard({
  dua,
  prefs,
  isSaved,
  onToggleSave,
  onOpenReader,
}: DuaCardProps) {
  const [copied, setCopied] = useState(false);
  const [count, setCount] = useState(0);

  const category = getCategoryById(dua.category);
  const isCompleted = count >= dua.repeatCount && count > 0;

  const handleCopy = async () => {
    const parts = [
      dua.title,
      '',
      dua.arabic,
      '',
      `Roman Urdu: ${dua.romanUrdu}`,
      '',
      `Urdu: ${dua.urdu}`,
      '',
      `English: ${dua.english}`,
      '',
      `— ${dua.reference} (Noor-e-Dua)`,
    ];
    try {
      await navigator.clipboard.writeText(parts.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article className="rounded-xl border border-[#DFE7E3] bg-white p-6 transition-colors duration-150 hover:border-[#BDD0C7] sm:p-8 lg:p-10">
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#EEF2F0] pb-5 sm:flex-row sm:items-start">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#64766E] tabular-nums">
            <span className="font-medium text-[#065F46]">{dua.number}.</span>
            <span>{category?.name ?? 'Supplication'}</span>
            <span aria-hidden="true">·</span>
            <span>{dua.kind === 'quranic' ? 'Quranic' : 'Sunnah'}</span>
            <span aria-hidden="true">·</span>
            <span>{dua.reference}</span>
          </div>

          <h3 className="mt-2 font-display text-[26px] font-medium leading-tight text-[#0E1D17] sm:text-[30px]">
            {dua.title}
          </h3>

          <p
            lang="ur"
            dir="rtl"
            className="font-urdu mt-1 text-right text-[15px] text-[#43554D] sm:text-left"
          >
            {dua.urduTitle}
          </p>
        </div>

        {/* Utility Controls */}
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={handleCopy}
            aria-label={copied ? 'Copied dua to clipboard' : `Copy ${dua.title}`}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg px-3 text-xs font-medium text-[#43554D] whitespace-nowrap transition-colors duration-150 hover:bg-[#F2F6F4] hover:text-[#043F2E] focus-visible:outline-2 focus-visible:outline-[#065F46]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#065F46]" />
                <span className="text-[#065F46]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span className="hidden sm:inline">Copy</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onToggleSave(dua.id)}
            aria-pressed={isSaved}
            aria-label={
              isSaved ? `Remove ${dua.title} from saved` : `Save ${dua.title}`
            }
            className={`inline-flex h-10 items-center gap-1.5 rounded-lg px-3 text-xs font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#065F46] ${
              isSaved
                ? 'bg-[#ECFDF5] text-[#065F46]'
                : 'text-[#43554D] hover:bg-[#F2F6F4] hover:text-[#043F2E]'
            }`}
          >
            <Bookmark
              className={`h-4 w-4 ${isSaved ? 'fill-[#065F46]' : ''}`}
            />
            <span className="hidden sm:inline">{isSaved ? 'Saved' : 'Save'}</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenReader(dua)}
            aria-label={`Open ${dua.title} in focus reading mode`}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#DFE7E3] px-3 text-xs font-medium text-[#0E1D17] whitespace-nowrap transition-colors duration-150 hover:border-[#065F46] hover:text-[#065F46] focus-visible:outline-2 focus-visible:outline-[#065F46]"
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Read</span>
          </button>
        </div>
      </div>

      {/* Authentic Arabic Script */}
      <div className="py-7 sm:py-8">
        <p
          lang="ar"
          dir="rtl"
          className={`font-arabic text-right text-[#043F2E] ${ARABIC_SIZE_CLASS[prefs.arabicScale]}`}
        >
          {dua.arabic}
        </p>
      </div>

      {/* Translations & Roman Urdu Pronunciation */}
      {(prefs.showRomanUrdu || prefs.showUrdu || prefs.showEnglish) && (
        <div className="space-y-6 border-t border-[#EEF2F0] pt-6">
          {prefs.showRomanUrdu && (
            <div>
              <p className="text-[11px] font-medium tracking-[0.12em] text-[#64766E]">
                Roman Urdu Pronunciation
              </p>
              <p className="mt-1.5 max-w-3xl text-[15px] italic leading-[1.75] text-[#0E1D17]">
                {dua.romanUrdu}
              </p>
            </div>
          )}

          {prefs.showUrdu && (
            <div className={prefs.showRomanUrdu ? 'border-t border-[#F2F6F4] pt-5' : ''}>
              <p className="text-[11px] font-medium tracking-[0.12em] text-[#64766E]">
                Urdu Translation
              </p>
              <p
                lang="ur"
                dir="rtl"
                className="font-urdu mt-2 text-right text-[18px] text-[#0E1D17] sm:text-[20px]"
              >
                {dua.urdu}
              </p>
            </div>
          )}

          {prefs.showEnglish && (
            <div
              className={
                prefs.showRomanUrdu || prefs.showUrdu
                  ? 'border-t border-[#F2F6F4] pt-5'
                  : ''
              }
            >
              <p className="text-[11px] font-medium tracking-[0.12em] text-[#64766E]">
                English Translation
              </p>
              <p className="mt-1.5 max-w-3xl text-[15px] leading-[1.75] text-[#43554D]">
                {dua.english}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Footer: Occasion & Interactive Repetition Tracker */}
      <div className="mt-7 flex flex-col justify-between gap-4 border-t border-[#EEF2F0] pt-5 sm:flex-row sm:items-center">
        <div className="text-xs text-[#64766E]">
          <span>{dua.occasion}</span>
          <span aria-hidden="true" className="mx-2">
            ·
          </span>
          <span>{dua.repeatLabel}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCount((c) => c + 1)}
            className={`inline-flex min-h-[38px] items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-medium tabular-nums whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#065F46] ${
              isCompleted
                ? 'bg-[#065F46] text-white'
                : 'bg-[#F2F6F4] text-[#0E1D17] hover:bg-[#E4EDE8]'
            }`}
          >
            {isCompleted && <Check className="h-3.5 w-3.5" />}
            <span>
              {isCompleted
                ? `Completed (${count}/${dua.repeatCount})`
                : `Count: ${count} / ${dua.repeatCount}`}
            </span>
          </button>

          {count > 0 && (
            <button
              type="button"
              onClick={() => setCount(0)}
              aria-label={`Reset recitation count for ${dua.title}`}
              className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-lg text-[#64766E] transition-colors hover:bg-[#F2F6F4] hover:text-[#0E1D17] focus-visible:outline-2 focus-visible:outline-[#065F46]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
