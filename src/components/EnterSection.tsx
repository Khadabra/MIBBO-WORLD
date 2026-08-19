import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { MibboSvg } from './MibboSvg';

export const EnterSection: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-[#f7f7f4] relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-8">
        <div className="space-y-4">
          <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-[#141c16]">
            anyway, welcome.
          </h2>
          <p className="text-lg sm:text-xl text-[#425247] max-w-md mx-auto">
            MIBBO is already out there, watching the internet quietly unfold.
          </p>
        </div>

        {/* Character Illustration */}
        <div className="flex justify-center pt-2 pb-2">
          <div className="w-32 h-32 bg-[#edf3ef] rounded-3xl border border-[#d6dfd8] p-2 flex items-center justify-center">
            <MibboSvg className="w-28 h-28 animate-mibbo-float" />
          </div>
        </div>

        {/* Primary CTA */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://x.com/mibbo_world"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-8 py-3.5 text-base font-semibold text-[#f7f7f4] bg-[#1e2821] hover:bg-[#121914] active:bg-[#0a0f0c] rounded-full transition-all shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9bb5a7]"
            id="enter-x-cta"
          >
            <span>find MIBBO on X</span>
            <ArrowUpRight className="w-4 h-4 text-[#9bb5a7]" />
          </a>
        </div>

        <p className="text-xs font-mono-mibbo text-[#6d7e73]">
          official discovery outpost • @mibbo_world
        </p>
      </div>
    </section>
  );
};
