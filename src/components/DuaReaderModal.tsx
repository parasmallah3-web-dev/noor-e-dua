import { useEffect, useState } from 'react';
import {
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  RotateCcw,
  X,
} from 'lucide-react';
import { getCategoryById } from '../data/duas';
import type { DuaItem } from '../types';

interface DuaReaderModalProps {
  dua: DuaItem | null;
  isSaved: boolean;
  hasPrev: boolean;
  hasNext: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onToggleSave: (id: string) => void;
}

export function DuaReaderModal({
  dua,
  isSaved,
  hasPrev,
  hasNext,
  onClose,
  onPrev,
  onNext,
  onToggleSave,
}: DuaReaderModalProps) {
  const [copied, setCopied] = useState(false);
  const [count, setCount] = useState(0);
  const [largeArabic, setLargeArabic] = useState(false);

  useEffect(() => {
    setCount(0);
    setCopied(false);
  }, [dua?.id]);

  useEffect(() => {
    if (!dua) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && hasPrev) onPrev();
      if (e.key === 'ArrowRight' && hasNext) onNext();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [dua, hasPrev, hasNext, onClose, onPrev, onNext]);

  if (!dua) return null;

  const category = getCategoryById(dua.category);
  const completed = count >= dua.repeatCount && count > 0;

  const handleCopy = async () => {
    const text = `${dua.title}\n\n${dua.arabic}\n\nRoman Urdu: ${dua.romanUrdu}\n\nUrdu: ${dua.urdu}\n\nEnglish: ${dua.english}\n\n— ${dua.reference} (Noor-e-Dua)`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reader-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#022C22]/55 p-3 backdrop-blur-[2px] sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#DFE7E3] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-[#DFE7E3] px-5 py-4 sm:px-8">
          <div className="min-w-0 text-xs text-[#64766E] tabular-nums">
            <span className="font-medium text-[#065F46]">{dua.number}.</span>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span className="truncate">{category?.name}</span>
            <span className="mx-2 hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <span className="hidden sm:inline">{dua.reference}</span>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => setLargeArabic((v) => !v)}
              aria-pressed={largeArabic}
              className="inline-flex h-9 items-center rounded-lg border border-[#DFE7E3] px-2.5 text-xs font-medium text-[#43554D] whitespace-nowrap transition-colors hover:border-[#065F46] hover:text-[#043F2E]"
            >
              {largeArabic ? 'Arabic: Large' : 'Arabic: Standard'}
            </button>
            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy dua"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#43554D] transition-colors hover:bg-[#F2F6F4] hover:text-[#043F2E]"
            >
              {copied ? (
                <Check className="h-4 w-4 text-[#065F46]" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </button>
            <button
              type="button"
              onClick={() => onToggleSave(dua.id)}
              aria-label={isSaved ? 'Remove bookmark' : 'Bookmark dua'}
              aria-pressed={isSaved}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#43554D] transition-colors hover:bg-[#F2F6F4] hover:text-[#065F46]"
            >
              <Bookmark
                className={`h-4 w-4 ${isSaved ? 'fill-[#065F46] text-[#065F46]' : ''}`}
              />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close focus reader"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#43554D] transition-colors hover:bg-[#F2F6F4] hover:text-[#0E1D17]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-8 sm:px-10 sm:py-10">
          <div className="text-center">
            <h2
              id="reader-modal-title"
              className="font-display text-3xl font-medium text-[#0E1D17] sm:text-4xl [text-wrap:balance]"
            >
              {dua.title}
            </h2>
            <p
              lang="ur"
              dir="rtl"
              className="font-urdu mt-2 text-center text-[17px] text-[#065F46]"
            >
              {dua.urduTitle}
            </p>
            <p className="mt-2 text-xs text-[#64766E]">
              {dua.reference} · {dua.repeatLabel}
            </p>
          </div>

          <div className="my-8 border-y border-[#EEF2F0] py-8">
            <p
              lang="ar"
              dir="rtl"
              className={`font-arabic text-center text-[#043F2E] ${
                largeArabic
                  ? 'text-[36px] leading-[2.4] sm:text-[44px]'
                  : 'text-[29px] leading-[2.3] sm:text-[36px]'
              }`}
            >
              {dua.arabic}
            </p>
          </div>

          <div className="mx-auto max-w-2xl space-y-6">
            <div>
              <p className="text-[11px] font-medium tracking-[0.12em] text-[#64766E]">
                Roman Urdu Pronunciation
              </p>
              <p className="mt-1.5 text-[16px] italic leading-[1.8] text-[#0E1D17]">
                {dua.romanUrdu}
              </p>
            </div>

            <div className="border-t border-[#EEF2F0] pt-5">
              <p className="text-[11px] font-medium tracking-[0.12em] text-[#64766E]">
                Urdu Translation
              </p>
              <p
                lang="ur"
                dir="rtl"
                className="font-urdu mt-2 text-right text-[20px] text-[#0E1D17]"
              >
                {dua.urdu}
              </p>
            </div>

            <div className="border-t border-[#EEF2F0] pt-5">
              <p className="text-[11px] font-medium tracking-[0.12em] text-[#64766E]">
                English Translation
              </p>
              <p className="mt-1.5 text-[15.5px] leading-[1.8] text-[#43554D]">
                {dua.english}
              </p>
            </div>

            <div className="rounded-xl bg-[#F8FAF9] p-5 border border-[#E6ECE9]">
              <p className="text-[11px] font-medium tracking-[0.12em] text-[#065F46]">
                Virtue &amp; Authentic Context
              </p>
              <p className="mt-1.5 text-[13.5px] leading-[1.7] text-[#43554D]">
                {dua.virtue}
              </p>
              <p className="mt-2 text-xs text-[#64766E]">
                Occasion: {dua.occasion} · Source: {dua.reference}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Navigation & Counter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DFE7E3] bg-[#F8FAF9] px-5 py-3.5 sm:px-8">
          <button
            type="button"
            disabled={!hasPrev}
            onClick={onPrev}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 text-xs font-medium text-[#0E1D17] whitespace-nowrap transition-colors hover:bg-[#E9F0EC] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Previous</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCount((c) => c + 1)}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 text-xs font-semibold tabular-nums whitespace-nowrap transition-colors ${
                completed
                  ? 'bg-[#043F2E] text-white'
                  : 'bg-[#065F46] text-white hover:bg-[#043F2E]'
              }`}
            >
              {completed && <Check className="h-3.5 w-3.5" />}
              <span>
                Tap to Count · {count} / {dua.repeatCount}
              </span>
            </button>
            {count > 0 && (
              <button
                type="button"
                onClick={() => setCount(0)}
                aria-label="Reset count"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#DFE7E3] bg-white text-[#43554D] hover:text-[#0E1D17]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            disabled={!hasNext}
            onClick={onNext}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 text-xs font-medium text-[#0E1D17] whitespace-nowrap transition-colors hover:bg-[#E9F0EC] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span>Next</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
