import React from 'react';
import { Layers, Server, Terminal, GitBranch, ArrowRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const { personal } = portfolioData;

  const coreStrengths = [
    {
      title: "MERN Stack Architecture",
      description: "Developing cohesive web applications connecting responsive React frontends with Express/Node.js servers and MongoDB database models.",
    },
    {
      title: "RESTful API Design",
      description: "Designing structured, secure, and documented REST endpoints with robust validation, routing, and controller architecture.",
    },
    {
      title: "Linux & Shell Environments",
      description: "Working daily across Fedora, Debian, and Arch Linux with bash scripting, SSH server management, and system configuration.",
    },
    {
      title: "Cloud & Version Control",
      description: "Managing deployments on AWS EC2, automated Git workflows, CI/CD pipelines, and GitHub collaboration.",
    },
  ];

  return (
    <section id="about" className="py-16 md:py-20 border-t border-zinc-800/80">
      <div className="max-w-4xl mx-auto px-5 sm:px-6">
        
        {/* Section Header */}
        <div className="mb-10 space-y-1">
          <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider">
            // 01. about
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-zinc-100 tracking-tight">
            Background & Engineering
          </h2>
        </div>

        {/* Narrative & Details */}
        <div className="space-y-8">
          <div className="space-y-4 text-zinc-300 text-sm sm:text-base leading-relaxed">
            <p>
              {personal.bio}
            </p>
            <p className="text-zinc-400">
              I place high value on clean, readable code, thoughtful component separation, and building web experiences that load quickly and feel responsive on any screen size.
            </p>
          </div>

          {/* Quick Specifications Grid */}
          <div className="p-5 rounded-lg bg-zinc-900/40 border border-zinc-800 text-xs font-mono text-zinc-300">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <span className="text-zinc-500">Location: </span>
                <span>{personal.location}</span>
              </div>
              <div>
                <span className="text-zinc-500">Spoken Languages: </span>
                <span>{personal.languages}</span>
              </div>
              <div>
                <span className="text-zinc-500">Operating Systems: </span>
                <span>Fedora, Debian, Arch Linux</span>
              </div>
              <div>
                <span className="text-zinc-500">Cloud & Tools: </span>
                <span>AWS, SSH, Git, VSCodium</span>
              </div>
            </div>
          </div>

          {/* Core Strengths 2x2 Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {coreStrengths.map((item, idx) => (
              <div
                key={idx}
                className="p-5 rounded-lg bg-zinc-900/30 border border-zinc-800/80 hover:border-zinc-700 transition-colors"
              >
                <h3 className="text-sm font-semibold text-zinc-100 mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
