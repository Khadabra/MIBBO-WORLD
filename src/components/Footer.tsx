import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { MibboSvg } from './MibboSvg';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#edf2ee] border-t border-[#d8e2da] py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand info */}
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-[#dee7e0] border border-[#cbd8ce] flex items-center justify-center overflow-hidden">
              <MibboSvg className="w-8 h-8 transform scale-90 translate-y-0.5" />
            </div>
            <div>
              <span className="font-bold text-base tracking-tight text-[#1a221d]">
                MIBBO WORLD
              </span>
              <span className="text-xs text-[#63746a] ml-2 font-mono-mibbo">
                just a weird little guy.
              </span>
            </div>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm font-medium text-[#44544a]">
            <a
              href="#about"
              className="hover:text-[#1a221d] transition-colors"
            >
              About
            </a>
            <a
              href="#world"
              className="hover:text-[#1a221d] transition-colors"
            >
              World
            </a>
            <a
              href="#rule"
              className="hover:text-[#1a221d] transition-colors"
            >
              The Rule
            </a>
            <a
              href="https://x.com/mibbo_world"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#1a221d] transition-colors font-semibold"
            >
              <span>X (@mibbo_world)</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#63746a]" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#dce5de] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#718277] font-mono-mibbo">
          <p>© MIBBO WORLD. All rights reserved.</p>
          <p>MIBBO DOES NOT PANIC.</p>
        </div>
      </div>
    </footer>
  );
};
