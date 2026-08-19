import React, { useState } from 'react';
import { ArrowDown, ArrowUpRight, MessageSquare } from 'lucide-react';
import { MibboSvg } from './MibboSvg';

const DEADPAN_REACTIONS = [
  "we move.",
  "okay.",
  "noted.",
  "probably fine.",
  "unfortunate.",
  "interesting.",
  "alright.",
  "that happened.",
];

export const Hero: React.FC = () => {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [isPoked, setIsPoked] = useState(false);

  const handlePoke = (e?: React.MouseEvent | React.KeyboardEvent) => {
    if (e) {
      e.stopPropagation();
    }
    setQuoteIndex((prev) => (prev + 1) % DEADPAN_REACTIONS.length);
    setIsPoked(true);
    setTimeout(() => {
      setIsPoked(false);
    }, 220);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handlePoke(e);
    }
  };

  return (
    <section className="relative pt-12 pb-20 md:pt-24 md:pb-32 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* Left Column: Hero Text */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-widest font-mono-mibbo text-[#5a6b60]">
                welcome to MIBBO WORLD
              </p>
              
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#141c16] leading-[1.08]">
                just a weird <br />
                <span className="text-[#38483d] underline decoration-[#9bb5a7] decoration-4 underline-offset-8">
                  little guy.
                </span>
              </h1>
              
              <p className="text-xl sm:text-2xl text-[#3d4d42] font-normal leading-relaxed pt-2">
                the internet is chaotic. MIBBO is not. 😐
              </p>
            </div>

            <p className="text-base text-[#5c6d62] max-w-lg leading-relaxed">
              Living somewhere between ordinary everyday life and whatever strange thing is currently happening online. Unreasonably unfazed.
            </p>

            {/* CTAs */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href="#world"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-[#f7f7f4] bg-[#1e2821] hover:bg-[#121914] active:bg-[#0a0f0c] rounded-full transition-all shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9bb5a7]"
                id="hero-enter-cta"
              >
                <span>enter MIBBO WORLD</span>
                <ArrowDown className="w-4 h-4 text-[#a3b8ab]" />
              </a>

              <a
                href="https://x.com/mibbo_world"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-[#1a221d] bg-[#ebf0ec] hover:bg-[#dbe4dd] active:bg-[#cdd8d0] border border-[#d6dfd7] rounded-full transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9bb5a7]"
                id="hero-x-cta"
              >
                <span>follow MIBBO on X</span>
                <ArrowUpRight className="w-4 h-4 text-[#5e6e63]" />
              </a>
            </div>
          </div>

          {/* Right Column: Hero Character Visual & Interactive Bubble */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative w-full max-w-sm sm:max-w-md">
              {/* Interactive Deadpan Speech Bubble */}
              <button
                type="button"
                onClick={handlePoke}
                onKeyDown={handleKeyDown}
                className="absolute -top-5 right-2 sm:right-6 z-20 bg-white border-2 border-[#ccd5ce] px-4 py-2 rounded-2xl rounded-bl-sm shadow-sm flex items-center gap-2 cursor-pointer transition-all hover:scale-105 active:scale-95 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9bb5a7]"
                aria-label={`MIBBO thought: "${DEADPAN_REACTIONS[quoteIndex]}". Click to poke.`}
                id="hero-poke-bubble"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#5e7164] shrink-0" />
                <span
                  key={quoteIndex}
                  className="text-xs font-mono-mibbo text-[#1c2620] font-bold"
                  aria-live="polite"
                >
                  "{DEADPAN_REACTIONS[quoteIndex]}"
                </span>
                <span className="text-[10px] text-[#718277] font-mono-mibbo shrink-0">(poke)</span>
              </button>

              {/* Character Box with Dynamic Interactive MIBBO */}
              <button
                type="button"
                onClick={handlePoke}
                onKeyDown={handleKeyDown}
                className={`w-full group cursor-pointer bg-[#eef3ef] border-2 border-[#d4ded7] rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-center transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9bb5a7] ${
                  isPoked ? 'scale-[0.98] border-[#9bb5a7] bg-[#e5ece7]' : 'hover:border-[#b4c4b8]'
                }`}
                aria-label="Click or press Enter to poke MIBBO"
                id="hero-character-box"
              >
                <div className="w-full aspect-square rounded-2xl overflow-hidden bg-[#e3ece5] flex items-center justify-center p-4 relative pointer-events-none">
                  <MibboSvg
                    reactionIndex={quoteIndex}
                    isPoked={isPoked}
                    className="w-full h-full max-w-[260px] max-h-[260px]"
                  />
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
