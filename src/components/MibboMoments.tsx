import React from 'react';
import { MIBBO_MOMENTS } from '../data/mibboMoments';

export const MibboMoments: React.FC = () => {
  return (
    <section id="moments" className="py-24 md:py-32 bg-[#f7f7f4] border-t border-[#e5e9e3]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-14 space-y-3">
          <span className="text-xs uppercase tracking-widest font-mono-mibbo text-[#5a6c60]">
            MIBBO MOMENTS
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#141c16]">
            little things that happened.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
          {MIBBO_MOMENTS.map((moment) => (
            <article
              key={moment.id}
              className="group overflow-hidden rounded-[28px] border border-[#d6dfd8] bg-[#edf2ee] shadow-[0_10px_25px_rgba(20,28,22,0.02)] transition-transform duration-300 ease-out hover:-translate-y-1 hover:border-[#b7c8bc] focus-within:border-[#9bb5a7]"
            >
              <div className="w-full aspect-[4/5] overflow-hidden bg-[#e3ece5]">
                <img
                  src={moment.image}
                  alt={moment.title + '. ' + moment.caption}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="space-y-3 p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-mono-mibbo font-bold text-[#45574c]">
                    {moment.category}
                  </span>
                  {moment.date && (
                    <span className="text-[10px] uppercase tracking-[0.18em] font-mono-mibbo text-[#687a70]">
                      {moment.date}
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-bold tracking-tight text-[#1a241e]">
                  {moment.title}
                </h3>

                <p className="text-sm sm:text-[15px] leading-relaxed text-[#465a4e]">
                  {moment.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
