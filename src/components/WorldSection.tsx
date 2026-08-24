import React from 'react';
import irlImage from '../assets/images/mibbo_irl_scene_1787017389418.jpg';
import waitingImage from '../assets/images/mibbo_waiting_scene_1787107348925.jpg';
import internetImage from '../assets/images/mibbo_internet_chaos_1787017402839.jpg';
import { Coffee, Clock, Globe } from 'lucide-react';

export const WorldSection: React.FC = () => {
  return (
    <section id="world" className="py-24 md:py-32 bg-[#f7f7f4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-2xl mb-16 space-y-3">
          <span className="text-xs uppercase tracking-widest font-mono-mibbo text-[#5a6c60]">
            the environment
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#141c16]">
            the world around MIBBO.
          </h2>
          <p className="text-base sm:text-lg text-[#47574d] leading-relaxed">
            A mostly normal world where things are slightly wrong. The internet gets louder. The situations get stranger. MIBBO remains MIBBO.
          </p>
        </div>

        {/* Three Scene Cards Grid: Desktop 3-col, Tablet 2-col, Mobile 1-col */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16">
          {/* Card 1: MIBBO IRL */}
          <div className="bg-[#edf2ee] border border-[#d6dfd8] rounded-3xl p-6 flex flex-col justify-between hover:border-[#b4c5b9] transition-all">
            <div>
              <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-[#e0eae3] mb-5">
                <img
                  src={irlImage}
                  alt="MIBBO in an everyday coffee shop setting, calm and observant"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover hover:scale-102 transition-transform duration-300"
                />
              </div>
              <div className="flex items-center gap-2 mb-2">
                <Coffee className="w-4 h-4 text-[#5e7164]" />
                <span className="text-xs font-mono-mibbo font-bold uppercase tracking-wider text-[#45574c]">
                  Everyday / IRL
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#1a241e] mb-2">
                Quiet in the Normal World
              </h3>
              <p className="text-sm text-[#526458] leading-relaxed">
                Coffee queues, missed buses, bad weather, slow elevators. MIBBO exists inside everyday moments without feeling the urge to rush.
              </p>
            </div>
          </div>

          {/* Card 2: MIBBO Waiting (New Scene) */}
          <div className="bg-[#edf2ee] border border-[#d6dfd8] rounded-3xl p-6 flex flex-col justify-between hover:border-[#b4c5b9] transition-all">
            <div>
              <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-[#e0eae3] mb-5">
                <img
                  src={waitingImage}
                  alt="MIBBO waiting patiently in a quiet lobby while the world rushes around him"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover hover:scale-102 transition-transform duration-300"
                />
              </div>
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-4 h-4 text-[#5e7164]" />
                <span className="text-xs font-mono-mibbo font-bold uppercase tracking-wider text-[#45574c]">
                  The Waiting
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#1a241e] mb-2">
                Patient in the Delay
              </h3>
              <p className="text-sm text-[#526458] leading-relaxed">
                Delayed transit, stuck elevators, buffering streams, endless lines. Everyone else checks their watch in frustration. MIBBO simply waits.
              </p>
            </div>
          </div>

          {/* Card 3: MIBBO vs The Internet */}
          <div className="bg-[#edf2ee] border border-[#d6dfd8] rounded-3xl p-6 flex flex-col justify-between hover:border-[#b4c5b9] transition-all md:col-span-2 lg:col-span-1">
            <div>
              <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-[#e0eae3] mb-5">
                <img
                  src={internetImage}
                  alt="MIBBO standing peaceful amidst swirling internet chaos and notification icons"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover hover:scale-102 transition-transform duration-300"
                />
              </div>
              <div className="flex items-center gap-2 mb-2">
                <Globe className="w-4 h-4 text-[#5e7164]" />
                <span className="text-xs font-mono-mibbo font-bold uppercase tracking-wider text-[#45574c]">
                  Internet Chaos
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#1a241e] mb-2">
                Calm in the Digital Noise
              </h3>
              <p className="text-sm text-[#526458] leading-relaxed">
                Algorithm shifts, timeline drama, endless hot takes, 3 AM notifications. The internet keeps spiraling. MIBBO takes a breath.
              </p>
            </div>
          </div>
        </div>

        {/* Minimal Lore Quote */}
        <div className="border-t border-[#e2e8e3] pt-12 text-center max-w-2xl mx-auto space-y-2">
          <p className="text-lg sm:text-xl font-medium text-[#2d3a31] italic">
            "Don't explain the blob. The world keeps getting weirder. MIBBO keeps being MIBBO."
          </p>
        </div>
      </div>
    </section>
  );
};
