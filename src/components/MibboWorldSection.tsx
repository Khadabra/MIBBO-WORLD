import React from 'react';
import { MibboSvg } from './MibboSvg';

const MIBBO_RULES = [
  'MIBBO IS STILL FIGURING IT OUT.',
  'THERE IS ALWAYS TOMORROW.',
  'SOMETIMES NOTHING IS SOMETHING.',
  'MIBBO WILL BE THERE.',
];

export const MibboWorldSection: React.FC = () => {
  return (
    <section id="mibbo-world" className="py-24 md:py-32 bg-[#f2f6f3] border-t border-[#e2e9e4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-14 space-y-3">
          <span className="text-xs uppercase tracking-widest font-mono-mibbo text-[#5a6c60]">
            another part of the universe
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#141c16]">
            MIBBO WORLD
          </h2>
          <p className="text-lg sm:text-xl text-[#47574d] leading-relaxed">
            A small world for a small guy.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          <article className="lg:col-span-5 bg-[#edf2ee] border border-[#d6dfd8] rounded-3xl p-6 sm:p-8 min-h-[340px] flex flex-col justify-between overflow-hidden">
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-widest font-mono-mibbo font-bold text-[#45574c]">
                MIBBO
              </span>
              <h3 className="text-2xl font-bold tracking-tight text-[#1a241e]">
                usually just there.
              </h3>
              <p className="max-w-sm text-sm sm:text-base leading-relaxed text-[#526458]">
                MIBBO is a small green guy. He does not really know what is going on. He observes, waits, and continues.
              </p>
            </div>
            <div className="flex justify-center pt-8">
              <MibboSvg className="w-44 h-44 animate-mibbo-float" />
            </div>
          </article>

          <article className="lg:col-span-7 bg-[#e5eee8] border border-[#d0ddd4] rounded-3xl p-6 sm:p-8 min-h-[340px] flex flex-col justify-between overflow-hidden">
            <div className="space-y-3 relative z-10">
              <span className="text-xs uppercase tracking-widest font-mono-mibbo font-bold text-[#45574c]">
                THE WORLD
              </span>
              <h3 className="text-2xl font-bold tracking-tight text-[#1a241e]">
                MIBBO does not need to understand it.
              </h3>
              <p className="max-w-xl text-sm sm:text-base leading-relaxed text-[#526458]">
                The internet gets loud. Ordinary days get strange. MIBBO stands nearby, waits for things to settle, and continues.
              </p>
            </div>
            <div className="relative mt-10 h-36 rounded-2xl border border-[#c7d8cc] bg-[#f4f7f3] overflow-hidden" aria-hidden="true">
              <div className="absolute inset-x-0 bottom-0 h-10 bg-[#dce8df]" />
              <div className="absolute left-[12%] bottom-10 w-16 h-20 rounded-t-full border-4 border-b-0 border-[#8ca699] bg-[#e5eee8]" />
              <div className="absolute right-[15%] bottom-10 w-20 h-20 rounded-t-full border-4 border-b-0 border-[#8ca699] bg-[#e5eee8]" />
              <div className="absolute left-1/2 bottom-8 h-1 w-1/3 -translate-x-1/2 rounded-full bg-[#9bb5a7]" />
              <span className="absolute right-4 top-4 text-[10px] uppercase tracking-[0.18em] font-mono-mibbo text-[#788b7e]">
                probably normal
              </span>
            </div>
          </article>

          <article className="lg:col-span-7 bg-[#1b231d] text-[#f2f6f3] border border-[#344438] rounded-3xl p-6 sm:p-8">
            <div className="space-y-3 mb-8">
              <span className="text-xs uppercase tracking-widest font-mono-mibbo font-bold text-[#8fa897]">
                THE RULES
              </span>
              <h3 className="text-2xl font-bold tracking-tight text-[#f4f8f5]">
                simple enough.
              </h3>
            </div>
            <ol className="divide-y divide-[#344438] border-y border-[#344438]">
              {MIBBO_RULES.map((rule, index) => (
                <li key={rule} className="flex items-baseline gap-4 py-4">
                  <span className="text-xs font-mono-mibbo text-[#8fa897]">0{index + 1}</span>
                  <span className="text-sm sm:text-base font-semibold tracking-wide text-[#e4eee7]">{rule}</span>
                </li>
              ))}
            </ol>
          </article>

          <article className="lg:col-span-5 bg-[#edf2ee] border border-[#d6dfd8] rounded-3xl p-6 sm:p-8 flex flex-col justify-between min-h-[340px]">
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-widest font-mono-mibbo font-bold text-[#45574c]">
                THE WAY
              </span>
              <h3 className="text-2xl font-bold tracking-tight text-[#1a241e]">
                somehow, continue.
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#526458]">
                Stay calm. Do less. Wait if necessary. The day will probably move along eventually.
              </p>
            </div>
            <p className="pt-10 text-3xl sm:text-4xl font-bold tracking-tight text-[#526c5b]">
              okay. anyway.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
};
