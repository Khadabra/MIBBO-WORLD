import React from 'react';
import { MibboSvg } from './MibboSvg';

export const RuleSection: React.FC = () => {
  return (
    <section id="rule" className="py-24 md:py-36 bg-[#1b231d] text-[#f2f6f3] relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10 space-y-8">
        <span className="text-xs uppercase tracking-widest font-mono-mibbo text-[#8fa897] block">
          THE RULE
        </span>

        <div className="space-y-4">
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-[#f4f8f5] uppercase">
            MIBBO DOES NOT PANIC.
          </h2>
          <p className="text-lg sm:text-2xl text-[#a8c0b0] font-light italic max-w-xl mx-auto">
            whatever happens, MIBBO is probably fine.
          </p>
        </div>

        {/* Small character silhouette icon inside dark container */}
        <div className="pt-4 flex justify-center">
          <div className="w-24 h-24 rounded-2xl bg-[#243027] border border-[#344438] flex items-center justify-center p-3">
            <MibboSvg className="w-18 h-18" />
          </div>
        </div>

        <div className="pt-2 text-xs font-mono-mibbo text-[#758a7b] max-w-md mx-auto">
          no panic • no rush • no forced urgency • just standing there
        </div>
      </div>
    </section>
  );
};
