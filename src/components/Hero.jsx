import React from 'react';
import { ArrowDown, Mail, MapPin, Terminal, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { portfolioData } from '../data/portfolioData';
import avatarImg from '../assets/me.jpeg';

export default function Hero() {
  const { personal, metrics } = portfolioData;

  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-20">
      <div className="max-w-4xl mx-auto px-5 sm:px-6">
        
        {/* Top: Avatar & Status */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                src={avatarImg}
                alt={personal.name}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover object-center border border-zinc-800 bg-zinc-900"
                onError={(e) => {
                  e.target.src = './me.jpeg';
                }}
              />
              <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-[#09090b]" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-100">
                {personal.name}
              </h1>
              <p className="text-sm font-mono text-zinc-400">
                {personal.title} <span className="text-zinc-500">/ MERN Stack</span>
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 self-start sm:self-center px-3 py-1 rounded-full text-xs font-mono text-zinc-400 bg-zinc-900/60 border border-zinc-800">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Open to opportunities</span>
          </div>
        </div>

        {/* Bio Narrative */}
        <div className="space-y-4 mb-8">
          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-3xl">
            Full Stack Developer specializing in the <span className="text-white font-medium">MERN stack</span> (React.js, Node.js, Express.js, MongoDB). Focused on clean architecture, scalable APIs, and building intuitive user experiences in Linux environments.
          </p>

          <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-xs font-mono text-zinc-400">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-zinc-500" />
              {personal.location}
            </span>
            <span className="text-zinc-600">•</span>
            <span className="flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-zinc-500" />
              Fedora, Debian & Arch Linux
            </span>
          </div>
        </div>

        {/* Action Buttons & Socials */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 pb-8 border-b border-zinc-800/80">
          <div className="flex items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-mono font-medium text-zinc-950 bg-zinc-100 hover:bg-white rounded-md transition-all active:scale-95"
            >
              <span>view projects</span>
              <ArrowDown className="w-3 h-3" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-mono font-medium text-zinc-300 hover:text-white bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 rounded-md transition-all active:scale-95"
            >
              <Mail className="w-3 h-3 text-zinc-400" />
              <span>get in touch</span>
            </a>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-900 border border-zinc-800/60 transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-900 border border-zinc-800/60 transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${personal.email}`}
              aria-label="Email"
              className="p-2 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-900 border border-zinc-800/60 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Minimal Metrics Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6">
          {metrics.map((metric, idx) => (
            <div key={idx} className="space-y-0.5">
              <div className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider">
                {metric.label}
              </div>
              <div className="text-sm font-semibold text-zinc-200">
                {metric.value}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
