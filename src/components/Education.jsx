import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Education() {
  const { education } = portfolioData;

  return (
    <section id="education" className="py-16 md:py-20 border-t border-zinc-800/80">
      <div className="max-w-4xl mx-auto px-5 sm:px-6">
        
        {/* Section Header */}
        <div className="mb-10 space-y-1">
          <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider">
            // 04. education
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-zinc-100 tracking-tight">
            Education & Learning
          </h2>
        </div>

        {/* Education List */}
        <div className="space-y-4">
          {education.map((item, idx) => (
            <div
              key={idx}
              className="p-5 rounded-lg bg-zinc-900/30 border border-zinc-800/80 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
            >
              <div className="space-y-1 max-w-xl">
                <h3 className="text-sm sm:text-base font-semibold text-zinc-100">
                  {item.degree}
                </h3>
                <p className="text-xs font-mono text-zinc-400">
                  {item.institution}
                </p>
                <p className="text-xs text-zinc-400 pt-1 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="self-start sm:self-auto flex-shrink-0">
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                  {item.status}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
