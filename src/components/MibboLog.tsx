import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { MIBBO_LOGS } from '../data/mibboLogs';

const formatIndex = (index: number) => String(index + 1).padStart(2, '0');

export const MibboLog: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const total = MIBBO_LOGS.length;
  const entry = MIBBO_LOGS[currentIndex];

  const goPrevious = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const goNext = () => {
    setCurrentIndex((prev) => Math.min(total - 1, prev + 1));
  };

  const isFirst = currentIndex === 0;
  const isLast = currentIndex === total - 1;

  return (
    <section id="log" className="py-24 md:py-32 bg-[#f2f6f3] border-y border-[#e2e9e4]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <div className="text-center mb-12 space-y-3">
          <span className="text-xs uppercase tracking-widest font-mono-mibbo text-[#5a6c60]">
            the log
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#141c16]">
            MIBBO LOG
          </h2>
          <p className="text-base sm:text-lg text-[#47574d] leading-relaxed">
            small observations from a very normal little guy.
          </p>
        </div>

        {/* Log card — small digital notebook */}
        <div className="bg-[#fafcfa] border border-[#d6dfd8] rounded-3xl overflow-hidden">
          {/* Card header: category + time */}
          <div className="flex items-center justify-between px-6 sm:px-8 py-4 border-b border-[#e2e9e4] bg-[#f2f6f3]">
            <span className="text-xs font-mono-mibbo font-bold uppercase tracking-wider text-[#45574c]">
              {entry.category}
            </span>
            <span className="text-xs font-mono-mibbo text-[#6d7e73]">
              {entry.time}
            </span>
          </div>

          {/* Log content */}
          <div
            key={currentIndex}
            className="px-6 sm:px-8 py-8 sm:py-10 animate-mibbo-log-fade"
            aria-live="polite"
          >
            <p className="text-lg sm:text-xl text-[#1a241e] font-medium leading-relaxed">
              &ldquo;{entry.text}&rdquo;
            </p>

            {entry.quote && (
              <p className="mt-4 pl-4 border-l-2 border-[#9bb5a7] text-base sm:text-lg text-[#3b4c41] italic">
                &ldquo;{entry.quote}&rdquo;
              </p>
            )}

            {entry.response && (
              <p className="mt-4 text-base sm:text-lg text-[#3b4c41] leading-relaxed">
                {entry.response}
              </p>
            )}

            {entry.additional && (
              <p className="mt-2 text-sm sm:text-base text-[#526458] leading-relaxed">
                {entry.additional}
              </p>
            )}

            {entry.closing && (
              <p className="mt-4 text-base sm:text-lg text-[#1a241e] font-medium leading-relaxed">
                {entry.closing}
              </p>
            )}

            {entry.status && (
              <p className="mt-4 text-sm font-mono-mibbo text-[#5a6c60]">
                status: {entry.status}
              </p>
            )}
          </div>

          {/* Controls: position + prev/next */}
          <div className="flex items-center justify-between px-6 sm:px-8 py-4 border-t border-[#e2e9e4] bg-[#f2f6f3]">
            <span className="text-xs font-mono-mibbo text-[#6d7e73]">
              {formatIndex(currentIndex)} / {String(total).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrevious}
                disabled={isFirst}
                aria-label="Previous log"
                className="p-2 text-[#2d3a31] hover:bg-[#ebf0ec] rounded-lg border border-[#dae2dc] transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9bb5a7]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                disabled={isLast}
                aria-label="Next log"
                className="p-2 text-[#2d3a31] hover:bg-[#ebf0ec] rounded-lg border border-[#dae2dc] transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9bb5a7]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};