import { useEffect, useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import { DHIKR_LIST } from '../data/duas';

const STORAGE_KEY = 'noor_e_dua_tasbih_total_v1';
const TARGET_OPTIONS = [33, 34, 99, 100];

export function TasbihSection() {
  const [selectedId, setSelectedId] = useState(DHIKR_LIST[0].id);
  const [count, setCount] = useState(0);
  const [target, setTarget] = useState(DHIKR_LIST[0].defaultTarget);
  const [totalSession, setTotalSession] = useState<number>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? Number.parseInt(saved, 10) || 0 : 0;
    } catch {
      return 0;
    }
  });

  const activeDhikr =
    DHIKR_LIST.find((d) => d.id === selectedId) ?? DHIKR_LIST[0];

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, String(totalSession));
    } catch {
      // Ignore storage quota errors
    }
  }, [totalSession]);

  const handleSelectDhikr = (id: string) => {
    const next = DHIKR_LIST.find((d) => d.id === id);
    if (!next) return;
    setSelectedId(id);
    setCount(0);
    setTarget(next.defaultTarget);
  };

  const handleIncrement = () => {
    setCount((prev) => prev + 1);
    setTotalSession((prev) => prev + 1);
  };

  const progress = Math.min(count / target, 1);
  const radius = 84;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);
  const reachedTarget = count >= target;

  return (
    <section
      id="tasbih"
      aria-labelledby="tasbih-heading"
      className="border-t border-[#DFE7E3] bg-[#F8FAF9]"
    >
      <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-4 border-b border-[#DFE7E3] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#065F46]">
              Digital Tasbih
            </p>
            <h2
              id="tasbih-heading"
              className="mt-1.5 font-display text-3xl font-medium tracking-tight text-[#0E1D17] sm:text-4xl"
            >
              Quiet remembrance of Allah
            </h2>
          </div>
          <p className="text-xs text-[#64766E] tabular-nums">
            Saved total count:{' '}
            <span className="font-semibold text-[#0E1D17]">{totalSession}</span>
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Dhikr Selector List */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div className="divide-y divide-[#DFE7E3] rounded-xl border border-[#DFE7E3] bg-white">
              {DHIKR_LIST.map((item) => {
                const isActive = item.id === activeDhikr.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectDhikr(item.id)}
                    aria-pressed={isActive}
                    className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-150 first:rounded-t-xl last:rounded-b-xl focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#065F46] ${
                      isActive ? 'bg-[#ECFDF5]' : 'hover:bg-[#F8FAF9]'
                    }`}
                  >
                    <div className="min-w-0">
                      <p
                        className={`text-sm font-medium ${
                          isActive ? 'text-[#043F2E]' : 'text-[#0E1D17]'
                        }`}
                      >
                        {item.romanUrdu}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-[#64766E]">
                        {item.english}
                      </p>
                    </div>
                    <span
                      lang="ar"
                      dir="rtl"
                      className={`font-arabic shrink-0 text-xl ${
                        isActive ? 'text-[#065F46]' : 'text-[#43554D]'
                      }`}
                    >
                      {item.arabic}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Tactile Counter Canvas */}
          <div className="flex flex-col items-center justify-between rounded-xl border border-[#DFE7E3] bg-white px-6 py-10 text-center sm:px-10 lg:col-span-7">
            <div>
              <p className="text-xs text-[#64766E]">{activeDhikr.reference}</p>
              <p
                lang="ar"
                dir="rtl"
                className="font-arabic mt-3 text-[34px] leading-[2] text-[#043F2E] sm:text-[42px]"
              >
                {activeDhikr.arabic}
              </p>
              <p className="mt-1 text-[15px] italic text-[#0E1D17]">
                {activeDhikr.romanUrdu}
              </p>
              <p
                lang="ur"
                dir="rtl"
                className="font-urdu mt-2 text-center text-[17px] text-[#43554D]"
              >
                {activeDhikr.urdu}
              </p>
              <p className="mt-1 text-xs text-[#64766E]">
                {activeDhikr.english}
              </p>
            </div>

            {/* Radial Tap Counter */}
            <div className="my-8 flex flex-col items-center">
              <button
                type="button"
                onClick={handleIncrement}
                aria-label={`Increment ${activeDhikr.romanUrdu} count. Current count ${count} of ${target}`}
                className="group relative flex h-48 w-48 items-center justify-center rounded-full bg-[#F8FAF9] transition-transform duration-100 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#065F46]"
              >
                <svg
                  className="absolute inset-0 h-full w-full -rotate-90"
                  viewBox="0 0 192 192"
                  aria-hidden="true"
                >
                  <circle
                    cx="96"
                    cy="96"
                    r={radius}
                    fill="none"
                    stroke="#E1E8E4"
                    strokeWidth="6"
                  />
                  <circle
                    cx="96"
                    cy="96"
                    r={radius}
                    fill="none"
                    stroke="#065F46"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={dashOffset}
                    className="transition-[stroke-dashoffset] duration-150 ease-out"
                  />
                </svg>

                <div className="relative flex flex-col items-center">
                  <span className="font-display text-5xl font-semibold text-[#043F2E] tabular-nums">
                    {count}
                  </span>
                  <span className="mt-1 text-xs text-[#64766E] tabular-nums">
                    of {target}
                  </span>
                  <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-[#065F46]">
                    {reachedTarget ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Target reached</span>
                      </>
                    ) : (
                      <span>Tap to count</span>
                    )}
                  </span>
                </div>
              </button>
            </div>

            {/* Target & Reset Controls */}
            <div className="flex flex-wrap items-center justify-center gap-4 border-t border-[#EEF2F0] pt-5 w-full">
              <div className="flex items-center gap-1 rounded-lg bg-[#F2F6F4] p-1">
                {TARGET_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setTarget(opt)}
                    className={`min-h-[34px] rounded-md px-3 text-xs font-medium tabular-nums whitespace-nowrap transition-colors ${
                      target === opt
                        ? 'bg-white text-[#043F2E] shadow-xs'
                        : 'text-[#43554D] hover:text-[#0E1D17]'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setCount(0)}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#DFE7E3] px-3.5 text-xs font-medium text-[#43554D] whitespace-nowrap transition-colors hover:border-[#065F46] hover:text-[#043F2E]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
