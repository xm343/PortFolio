import React, { useState } from 'react';
import { Code2, Server, Database, Terminal, Cpu, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Skills() {
  const { skillCategories } = portfolioData;
  const [activeCategory, setActiveCategory] = useState(0);

  const getCategoryIcon = (index) => {
    switch (index) {
      case 0:
        return <Code2 className="w-5 h-5 text-cyan-400" />;
      case 1:
        return <Server className="w-5 h-5 text-indigo-400" />;
      case 2:
        return <Database className="w-5 h-5 text-emerald-400" />;
      case 3:
      default:
        return <Terminal className="w-5 h-5 text-purple-400" />;
    }
  };

  return (
    <section id="skills" className="py-24 relative bg-[#0b0f19] border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
            Technical Stack
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Skills & Modern Technologies
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Specialized toolkit spanning the full web development lifecycle, from responsive UI to server architecture.
          </p>
        </div>

        {/* Category Tabs (Desktop & Mobile) */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {skillCategories.map((category, idx) => (
            <button
              key={category.name}
              onClick={() => setActiveCategory(idx)}
              className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                activeCategory === idx
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'bg-slate-800/60 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {getCategoryIcon(idx)}
              <span>{category.name}</span>
            </button>
          ))}
        </div>

        {/* Active Category Display */}
        <div className="max-w-4xl mx-auto">
          <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/5 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-800 gap-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center">
                  {getCategoryIcon(activeCategory)}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">
                    {skillCategories[activeCategory].name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400">
                    {skillCategories[activeCategory].description}
                  </p>
                </div>
              </div>
              <div className="text-xs font-mono text-cyan-400 bg-cyan-950/40 border border-cyan-800/40 px-3 py-1 rounded-lg self-start sm:self-auto">
                {skillCategories[activeCategory].skills.length} core competencies
              </div>
            </div>

            {/* Skills Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-2">
              {skillCategories[activeCategory].skills.map((skill) => (
                <div
                  key={skill.name}
                  className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-slate-700 flex items-center justify-between transition-colors group"
                >
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 opacity-80 group-hover:opacity-100 transition-opacity" />
                    <span className="text-sm font-semibold text-slate-200 group-hover:text-white">
                      {skill.name}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700/50">
                    {skill.level}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* All skills quick badges overview */}
        <div className="mt-16 text-center">
          <p className="text-xs uppercase font-mono tracking-wider text-slate-500 mb-4">
            Quick Snapshot of All Core Technologies
          </p>
          <div className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto">
            {[
              "React.js", "Node.js", "Express.js", "MongoDB", "JavaScript ES6+",
              "Tailwind CSS", "HTML5", "CSS3", "Git", "GitHub", "Linux (Fedora/Debian/Arch)",
              "AWS", "SSH", "REST APIs", "VSCodium", "Vite"
            ].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 text-xs font-mono rounded-lg bg-slate-800/50 text-slate-300 border border-slate-700/40 hover:border-indigo-500/40 hover:text-white transition-all cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
