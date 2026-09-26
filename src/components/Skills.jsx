import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Skills() {
  const { skillCategories } = portfolioData;

  return (
    <section id="skills" className="py-16 md:py-20 border-t border-zinc-800/80">
      <div className="max-w-4xl mx-auto px-5 sm:px-6">
        
        {/* Section Header */}
        <div className="mb-10 space-y-1">
          <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider">
            // 03. skills
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-zinc-100 tracking-tight">
            Technical Stack
          </h2>
        </div>

        {/* 2x2 Clean Minimal Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.name}
              className="p-5 rounded-lg bg-zinc-900/30 border border-zinc-800/80 space-y-3"
            >
              <div>
                <h3 className="text-sm font-semibold text-zinc-200">
                  {category.name}
                </h3>
                <p className="text-xs text-zinc-500 mt-0.5">
                  {category.description}
                </p>
              </div>

              {/* Skills tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {category.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-300 bg-zinc-900/90 border border-zinc-800 px-2.5 py-1 rounded"
                  >
                    <span>{skill.name}</span>
                    <span className="text-[10px] text-zinc-500">• {skill.level}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
