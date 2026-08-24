import React, { useEffect, useRef, useState } from 'react';
import { Menu, X as CloseIcon, ArrowUpRight } from 'lucide-react';
import { MibboSvg } from './MibboSvg';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (wasOpen.current && !isOpen) {
      menuTriggerRef.current?.focus();
    }
    wasOpen.current = isOpen;
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-50 bg-[#f7f7f4]/90 backdrop-blur-md border-b border-[#e5e9e3] transition-all">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand identity */}
        <a
          href="#"
          className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9bb5a7] rounded-lg p-1"
          id="nav-brand-link"
        >
          <div className="w-8 h-8 flex items-center justify-center bg-[#e8eee9] rounded-lg border border-[#d6dfd7] group-hover:bg-[#dce6df] transition-colors overflow-hidden">
            <MibboSvg className="w-9 h-9 transform scale-90 translate-y-0.5" />
          </div>
          <span className="font-bold text-lg tracking-tight text-[#1a221d] group-hover:text-[#2d3b32] transition-colors">
            MIBBO
          </span>
          <span className="text-xs uppercase tracking-widest font-mono-mibbo text-[#6d7b72] bg-[#ebf0ec] px-2 py-0.5 rounded border border-[#dae2dc]">
            WORLD
          </span>
        </a>

        {/* Desktop Navigation Links — Following Blueprint Section 4 */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8 text-sm font-medium text-[#4a584f]">
          <a
            href="#about"
            className="hover:text-[#1a221d] transition-colors py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9bb5a7] rounded"
            id="nav-about-link"
          >
            MIBBO
          </a>
          <a
            href="#world"
            className="hover:text-[#1a221d] transition-colors py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9bb5a7] rounded"
            id="nav-world-link"
          >
            WORLD
          </a>
          <a
            href="#log"
            className="hover:text-[#1a221d] transition-colors py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9bb5a7] rounded"
            id="nav-log-link"
          >
            LOG
          </a>
          <a
            href="#moments"
            className="hover:text-[#1a221d] transition-colors py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9bb5a7] rounded"
            id="nav-moments-link"
          >
            MOMENTS
          </a>
        </nav>

        {/* Action / X Link */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="https://x.com/mibbo_world"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold text-[#1a221d] bg-[#ebf0ec] hover:bg-[#dbe4dd] active:bg-[#cdd8d0] border border-[#d6dfd7] rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9bb5a7]"
            id="nav-x-button"
          >
            <span>X</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#5e6e63]" />
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          ref={menuTriggerRef}
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden p-2 text-[#2d3a31] hover:bg-[#ebf0ec] rounded-lg border border-[#dae2dc] transition-colors"
          id="nav-mobile-toggle"
        >
          {isOpen ? <CloseIcon className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="md:hidden bg-[#f7f7f4] border-b border-[#e5e9e3] px-4 pt-3 pb-5 space-y-3">
          <a
            href="#about"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 rounded-md text-sm font-medium text-[#2d3a31] hover:bg-[#ebf0ec]"
          >
            MIBBO
          </a>
          <a
            href="#world"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 rounded-md text-sm font-medium text-[#2d3a31] hover:bg-[#ebf0ec]"
          >
            WORLD
          </a>
          <a
            href="#log"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 rounded-md text-sm font-medium text-[#2d3a31] hover:bg-[#ebf0ec]"
          >
            LOG
          </a>
          <a
            href="#moments"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 rounded-md text-sm font-medium text-[#2d3a31] hover:bg-[#ebf0ec]"
          >
            MOMENTS
          </a>
          <div className="pt-2 border-t border-[#e5e9e3]">
            <a
              href="https://x.com/mibbo_world"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between w-full px-3.5 py-2.5 text-sm font-semibold text-[#1a221d] bg-[#ebf0ec] hover:bg-[#dbe4dd] border border-[#d6dfd7] rounded-lg"
            >
              <span>X</span>
              <ArrowUpRight className="w-4 h-4 text-[#5e6e63]" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
