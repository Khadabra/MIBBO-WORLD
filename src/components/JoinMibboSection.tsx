import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { MibboSvg } from './MibboSvg';

const MIBBO_X_URL = 'https://x.com/mibbo_world';

export const JoinMibboSection: React.FC = () => {
  return (
    <section id="join" className="py-24 md:py-32 bg-[#f7f7f4] border-t border-[#e5e9e3]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <div className="space-y-4">
          <span className="text-xs uppercase tracking-widest font-mono-mibbo text-[#5a6c60]">
            one last thing
          </span>
          <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-[#141c16]">
            JOIN MIBBO
          </h2>
          <p className="text-lg sm:text-xl text-[#425247] max-w-md mx-auto leading-relaxed">
            You found MIBBO. That is probably enough.
          </p>
        </div>

        <div className="flex justify-center py-8">
          <div className="w-28 h-28 bg-[#edf3ef] rounded-3xl border border-[#d6dfd8] p-2 flex items-center justify-center">
            <MibboSvg className="w-24 h-24" />
          </div>
        </div>

        <div className="flex items-center justify-center">
          <a
            href={MIBBO_X_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 text-sm font-semibold text-[#f7f7f4] bg-[#1e2821] hover:bg-[#121914] active:bg-[#0a0f0c] rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9bb5a7]"
            id="join-mibbo-cta"
          >
            <span>FOLLOW MIBBO</span>
            <ArrowUpRight className="w-4 h-4 text-[#9bb5a7]" />
          </a>
        </div>

        <p className="mt-6 text-xs font-mono-mibbo text-[#6d7e73]">
          MIBBO will be here.
        </p>
      </div>
    </section>
  );
};
