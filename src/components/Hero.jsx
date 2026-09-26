import React from 'react';
import { ArrowRight, Download, Mail, MapPin, Sparkles, Terminal } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { portfolioData } from '../data/portfolioData';
import avatarImg from '../assets/me.jpeg';

export default function Hero() {
  const { personal, metrics } = portfolioData;

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-grid-pattern">
      {/* Ambient background glow accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-gradient-to-tr from-indigo-600/20 via-purple-600/15 to-cyan-500/20 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute top-10 right-10 w-72 h-72 bg-cyan-500/10 blur-[100px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="w-2 h-2 -ml-3.5 rounded-full bg-emerald-400" />
              <span>{personal.status}</span>
            </div>

            {/* Main Heading */}
            <div className="space-y-2">
              <h2 className="text-sm sm:text-base font-mono tracking-wider text-cyan-400 uppercase font-semibold">
                Welcome to my portfolio
              </h2>
              <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight">
                Hi, I'm <span className="text-gradient">{personal.name}</span>
              </h1>
              <p className="text-xl sm:text-2xl font-medium text-slate-300">
                {personal.title} <span className="text-indigo-400 font-mono text-lg">/ MERN Stack Engineer</span>
              </p>
            </div>

            {/* Bio description */}
            <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Passionate about architecting responsive, high-performance web applications with{' '}
              <span className="text-slate-200 font-semibold">React.js</span>,{' '}
              <span className="text-slate-200 font-semibold">Node.js</span>, and{' '}
              <span className="text-slate-200 font-semibold">MongoDB</span>. Thriving in Linux environments and dedicated to clean code and scalable cloud deployments.
            </p>

            {/* Location & Quick Info */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs sm:text-sm text-slate-400">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-cyan-400" />
                {personal.location}
              </span>
              <span className="hidden sm:inline text-slate-600">•</span>
              <span className="flex items-center gap-1.5">
                <Terminal className="w-4 h-4 text-indigo-400" />
                Arch & Debian Linux Native
              </span>
            </div>

            {/* Call To Actions */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 transition-all duration-200 active:scale-95"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={personal.resume}
                download={personal.resumeFileName}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-slate-200 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 hover:border-slate-600 rounded-xl transition-all duration-200 active:scale-95"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-slate-300 hover:text-white hover:bg-slate-800/50 border border-transparent hover:border-slate-800 rounded-xl transition-all duration-200"
              >
                <Mail className="w-4 h-4 text-slate-400" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="pt-4 flex items-center justify-center lg:justify-start gap-4">
              <span className="text-xs uppercase font-mono tracking-wider text-slate-500">
                Connect:
              </span>
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="p-2.5 rounded-lg bg-slate-800/60 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/50 hover:border-indigo-500/50 transition-all"
              >
                <GithubIcon className="w-5 h-5" />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="p-2.5 rounded-lg bg-slate-800/60 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/50 hover:border-indigo-500/50 transition-all"
              >
                <LinkedinIcon className="w-5 h-5 text-[#0077b5]" />
              </a>
              <a
                href={`mailto:${personal.email}`}
                aria-label="Send Email"
                className="p-2.5 rounded-lg bg-slate-800/60 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/50 hover:border-indigo-500/50 transition-all"
              >
                <Mail className="w-5 h-5 text-indigo-400" />
              </a>
            </div>

          </div>

          {/* Right Column: Profile Photo Card with Modern Frame */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group">
              {/* Outer decorative glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 rounded-3xl blur-xl opacity-40 group-hover:opacity-75 transition duration-500 group-hover:scale-105" />
              
              {/* Frame Card */}
              <div className="relative rounded-2xl p-3 bg-[#0d1322] border border-white/10 shadow-2xl">
                <div className="relative overflow-hidden rounded-xl w-64 h-64 sm:w-80 sm:h-80 bg-slate-800">
                  <img
                    src={avatarImg}
                    alt={personal.name}
                    className="w-full h-full object-cover object-center transform transition duration-500 group-hover:scale-105"
                    onError={(e) => {
                      // Fallback if needed
                      e.target.src = './me.jpeg';
                    }}
                  />
                  {/* Subtle gradient overlay at bottom of photo */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090d16]/80 via-transparent to-transparent opacity-60" />
                </div>

                {/* Floating pill badge on the photo card */}
                <div className="absolute -bottom-4 -left-4 sm:-bottom-5 sm:-left-5 glass-panel py-2 px-4 rounded-xl border border-indigo-500/30 shadow-xl flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                    <Sparkles className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 font-mono">Specialization</div>
                    <div className="text-xs font-bold text-white">MERN & Modern Web</div>
                  </div>
                </div>

                <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 glass-panel py-1.5 px-3 rounded-xl border border-white/10 shadow-lg flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[11px] font-mono font-medium text-slate-300">Open to Hire</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Metrics Bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {metrics.map((metric, idx) => (
            <div
              key={idx}
              className="glass-card p-4 rounded-xl border border-slate-800/80 text-center"
            >
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-1">
                {metric.label}
              </div>
              <div className="text-lg sm:text-xl font-bold text-white">
                {metric.value}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
