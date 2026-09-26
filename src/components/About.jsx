import React from 'react';
import { Layers, Server, Terminal, GitBranch, CheckCircle2, Download } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const { personal } = portfolioData;

  const coreStrengths = [
    {
      icon: <Layers className="w-6 h-6 text-indigo-400" />,
      title: "MERN Stack Proficiency",
      description: "Deep expertise in tying React.js frontends to Node.js / Express backends backed by MongoDB schemas.",
    },
    {
      icon: <Server className="w-6 h-6 text-cyan-400" />,
      title: "RESTful API Engineering",
      description: "Building structured, secure, and performant REST endpoints with clean request validation and middleware.",
    },
    {
      icon: <Terminal className="w-6 h-6 text-emerald-400" />,
      title: "Linux & Terminal Native",
      description: "Daily driver on Arch Linux and Debian, comfortable navigating shells, SSH remote sessions, and server configs.",
    },
    {
      icon: <GitBranch className="w-6 h-6 text-purple-400" />,
      title: "Version Control & CI/CD",
      description: "Experienced with Git branching models, GitHub collaboration, automated builds, and cloud deployment.",
    },
  ];

  return (
    <section id="about" className="py-24 relative bg-[#090d16]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-cyan-400 bg-cyan-400/10 px-3 py-1 rounded-full border border-cyan-400/20">
            About Me
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Driven by clean architecture & scalable web engineering
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            A developer who loves crafting seamless user experiences and backing them up with resilient backend infrastructure.
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Bio text block */}
          <div className="lg:col-span-6 space-y-6">
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/5 space-y-5">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-500"></span>
                My Journey & Approach
              </h3>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                {personal.bio}
              </p>
              <p className="text-slate-400 leading-relaxed text-sm">
                Whether creating an end-to-end full stack web application like <strong className="text-indigo-400 font-semibold">Xeroxify</strong> or refining interactive client-side state in React with applications like <strong className="text-indigo-400 font-semibold">Monsters Rolodex</strong>, I value code readability, component reusability, and lightning-fast responsiveness.
              </p>
              
              <div className="pt-2 border-t border-slate-800">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-300 font-mono">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Location: Kerala, India</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Language: English, Malayalam</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Tools: VSCodium, Git</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Cloud: AWS, SSH</span>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <a
                  href={personal.resume}
                  download={personal.resumeFileName}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg shadow-md transition-all active:scale-95"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Full Resume (PDF)</span>
                </a>
              </div>
            </div>
          </div>

          {/* Core Strengths Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {coreStrengths.map((item, idx) => (
              <div
                key={idx}
                className="glass-card p-5 sm:p-6 rounded-2xl border border-slate-800 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-slate-800/80 border border-white/5 flex items-center justify-center mb-4 shadow-inner">
                    {item.icon}
                  </div>
                  <h4 className="text-base font-bold text-white mb-2">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
