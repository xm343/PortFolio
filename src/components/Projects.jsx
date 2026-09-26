import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Projects() {
  const { projects } = portfolioData;
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Full Stack', 'Frontend', 'DevOps & Systems'];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-16 md:py-20 border-t border-zinc-800/80">
      <div className="max-w-4xl mx-auto px-5 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-1">
            <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider">
              // 02. projects
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-100 tracking-tight">
              Featured Work
            </h2>
          </div>

          {/* Minimalist Filter Tabs */}
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-2.5 py-1 rounded text-xs font-mono transition-colors ${
                  filter === cat
                    ? 'bg-zinc-100 text-zinc-950 font-medium'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects List */}
        <div className="space-y-4">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="p-5 sm:p-6 rounded-lg bg-zinc-900/30 border border-zinc-800/80 hover:border-zinc-700 transition-all group"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                <div>
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-base sm:text-lg font-bold text-zinc-100 group-hover:text-white transition-colors">
                      {project.title}
                    </h3>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                      {project.category}
                    </span>
                  </div>
                  <p className="text-xs font-mono text-zinc-500 mt-1">
                    {project.tagline}
                  </p>
                </div>

                {/* External Action Links */}
                <div className="flex items-center gap-2 self-start">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded text-xs font-mono text-zinc-200 bg-zinc-800 hover:bg-zinc-700 hover:text-white transition-colors"
                    >
                      <span>live</span>
                      <ArrowUpRight className="w-3 h-3 text-zinc-400" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded text-xs font-mono text-zinc-400 hover:text-zinc-200 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 transition-colors"
                    >
                      <span>code</span>
                      <ArrowUpRight className="w-3 h-3 text-zinc-500" />
                    </a>
                  )}
                </div>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mb-4">
                {project.description}
              </p>

              {/* Highlights */}
              {project.keyFeatures && (
                <ul className="space-y-1 mb-4 text-xs text-zinc-400">
                  {project.keyFeatures.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-zinc-600 select-none">›</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Technology tags */}
              <div className="flex flex-wrap gap-1.5 pt-1 border-t border-zinc-800/60">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-[11px] font-mono text-zinc-400 bg-zinc-900/60 px-2 py-0.5 rounded border border-zinc-800/60"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* GitHub link note */}
        <div className="mt-8 text-center sm:text-left">
          <a
            href={portfolioData.personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-zinc-100 transition-colors"
          >
            <span>View more repositories on GitHub</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>

      </div>
    </section>
  );
}
