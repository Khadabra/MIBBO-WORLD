import React from 'react';
import { MibboSvg } from './MibboSvg';

const TRAITS = [
  { label: "deadpan", desc: "Rarely overreacts. Comfortable with silence." },
  { label: "calm", desc: "Chaos happens around him. He remains himself." },
  { label: "slightly stupid", desc: "Doesn't always understand what's happening. That's fine." },
  { label: "unreasonably unfazed", desc: "No matter how strange it gets, MIBBO does not panic." },
];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-[#f2f6f3] border-y border-[#e2e9e4]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left illustration column */}
          <div className="md:col-span-5 flex justify-center">
            <div className="w-64 h-64 sm:w-72 sm:h-72 bg-[#fafcfa] border border-[#d6dfd8] rounded-3xl p-6 flex flex-col items-center justify-center text-center shadow-xs">
              <MibboSvg className="w-48 h-48 animate-mibbo-float" />
            </div>
          </div>

          {/* Right content column */}
          <div className="md:col-span-7 space-y-6 text-left">
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-widest font-mono-mibbo text-[#5a6c60]">
                who is MIBBO?
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#141c16]">
                just living quietly in the noise.
              </h2>
            </div>

            <div className="space-y-3 text-base sm:text-lg text-[#3b4c41] leading-relaxed">
              <p className="font-semibold text-[#1a241d]">
                MIBBO is a weird little guy.
              </p>
              <p className="text-[#4e6054]">
                He lives somewhere between everyday life and whatever is happening on the internet.
              </p>
              <p className="text-[#1a241d] font-medium">
                Things get weird. MIBBO stays calm.
              </p>
            </div>

            {/* Subtle trait grid */}
            <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {TRAITS.map((trait, idx) => (
                <div
                  key={idx}
                  className="bg-[#fafcfa] border border-[#d8e2da] rounded-xl p-4"
                >
                  <span className="font-mono-mibbo font-bold text-xs text-[#1e2921] block">
                    {trait.label}
                  </span>
                  <span className="text-xs text-[#55695d] mt-1 block leading-relaxed">
                    {trait.desc}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
