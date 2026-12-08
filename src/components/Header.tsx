import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  savedCount: number;
  onNavigateKind: (kind: 'all' | 'daily' | 'quranic' | 'saved') => void;
  onJumpToSection: (sectionId: string) => void;
}

export function Header({
  savedCount,
  onNavigateKind,
  onJumpToSection,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (action: () => void) => {
    action();
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#DFE7E3] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleNav(() => onJumpToSection('top'));
          }}
          className="font-display text-2xl font-semibold tracking-tight text-[#043F2E] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#065F46]"
        >
          Noor-e-Dua
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-[14px] font-medium text-[#43554D]"
        >
          <a
            href="#library"
            onClick={(e) => {
              e.preventDefault();
              onNavigateKind('daily');
            }}
            className="whitespace-nowrap shrink-0 py-1 underline-offset-4 transition-colors duration-150 hover:text-[#043F2E] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#065F46]"
          >
            Daily Duas
          </a>
          <a
            href="#library"
            onClick={(e) => {
              e.preventDefault();
              onNavigateKind('quranic');
            }}
            className="whitespace-nowrap shrink-0 py-1 underline-offset-4 transition-colors duration-150 hover:text-[#043F2E] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#065F46]"
          >
            Quranic Duas
          </a>
          <a
            href="#categories"
            onClick={(e) => {
              e.preventDefault();
              onJumpToSection('categories');
            }}
            className="whitespace-nowrap shrink-0 py-1 underline-offset-4 transition-colors duration-150 hover:text-[#043F2E] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#065F46]"
          >
            Categories
          </a>
          <a
            href="#library"
            onClick={(e) => {
              e.preventDefault();
              onNavigateKind('saved');
            }}
            className="whitespace-nowrap shrink-0 py-1 tabular-nums underline-offset-4 transition-colors duration-150 hover:text-[#043F2E] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#065F46]"
          >
            Saved{savedCount > 0 ? ` (${savedCount})` : ''}
          </a>
          <a
            href="#tasbih"
            onClick={(e) => {
              e.preventDefault();
              onJumpToSection('tasbih');
            }}
            className="whitespace-nowrap shrink-0 py-1 underline-offset-4 transition-colors duration-150 hover:text-[#043F2E] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#065F46]"
          >
            Tasbih
          </a>
        </nav>

        {/* Zone 3: Single primary action (desktop) & menu trigger (mobile) */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onNavigateKind('all')}
            className="hidden md:inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#065F46] px-5 py-2 text-[13px] font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#043F2E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#065F46]"
          >
            Explore Archive
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#0E1D17] transition-colors hover:bg-[#F2F6F4] md:hidden focus-visible:outline-2 focus-visible:outline-[#065F46]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#DFE7E3] bg-white px-5 py-4 md:hidden"
        >
          <div className="flex flex-col divide-y divide-[#EEF2F0]">
            <button
              type="button"
              onClick={() => handleNav(() => onNavigateKind('daily'))}
              className="flex min-h-[44px] items-center justify-between py-2.5 text-left text-[15px] font-medium text-[#0E1D17]"
            >
              <span>Daily Duas</span>
            </button>
            <button
              type="button"
              onClick={() => handleNav(() => onNavigateKind('quranic'))}
              className="flex min-h-[44px] items-center justify-between py-2.5 text-left text-[15px] font-medium text-[#0E1D17]"
            >
              <span>Quranic Duas</span>
            </button>
            <button
              type="button"
              onClick={() => handleNav(() => onJumpToSection('categories'))}
              className="flex min-h-[44px] items-center justify-between py-2.5 text-left text-[15px] font-medium text-[#0E1D17]"
            >
              <span>Categories</span>
            </button>
            <button
              type="button"
              onClick={() => handleNav(() => onNavigateKind('saved'))}
              className="flex min-h-[44px] items-center justify-between py-2.5 text-left text-[15px] font-medium text-[#0E1D17] tabular-nums"
            >
              <span>Saved{savedCount > 0 ? ` (${savedCount})` : ''}</span>
            </button>
            <button
              type="button"
              onClick={() => handleNav(() => onJumpToSection('tasbih'))}
              className="flex min-h-[44px] items-center justify-between py-2.5 text-left text-[15px] font-medium text-[#0E1D17]"
            >
              <span>Tasbih Counter</span>
            </button>
          </div>
          <div className="pt-4">
            <button
              type="button"
              onClick={() => handleNav(() => onNavigateKind('all'))}
              className="w-full min-h-[44px] rounded-lg bg-[#065F46] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#043F2E]"
            >
              Explore Archive
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
