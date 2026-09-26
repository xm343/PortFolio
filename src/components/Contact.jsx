import React, { useState } from 'react';
import { Mail, Phone, MapPin, Copy, Check, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const { personal } = portfolioData;
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${personal.email}?subject=${encodeURIComponent(
      formData.subject || `Inquiry from ${formData.name || 'Visitor'}`
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="py-16 md:py-20 border-t border-zinc-800/80">
      <div className="max-w-4xl mx-auto px-5 sm:px-6">
        
        {/* Section Header */}
        <div className="mb-10 space-y-1">
          <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider">
            // 05. contact
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-zinc-100 tracking-tight">
            Get In Touch
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Contact Details (Left Column) */}
          <div className="md:col-span-5 space-y-6">
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Feel free to reach out directly for full-stack engineering roles, freelance opportunities, or collaboration.
            </p>

            <div className="space-y-3 font-mono text-xs">
              {/* Email */}
              <div className="p-3.5 rounded-lg bg-zinc-900/40 border border-zinc-800/80 space-y-1">
                <div className="text-[11px] text-zinc-500">Email</div>
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${personal.email}`}
                    className="text-zinc-200 hover:text-white transition-colors truncate"
                  >
                    {personal.email}
                  </a>
                  <button
                    onClick={handleCopyEmail}
                    className="text-[11px] text-zinc-400 hover:text-white px-2 py-0.5 rounded bg-zinc-800 transition-colors flex-shrink-0"
                    title="Copy email"
                  >
                    {copiedEmail ? 'copied' : 'copy'}
                  </button>
                </div>
              </div>

              {/* Phone */}
              <div className="p-3.5 rounded-lg bg-zinc-900/40 border border-zinc-800/80 space-y-1">
                <div className="text-[11px] text-zinc-500">Phone</div>
                <a
                  href={`tel:${personal.phone.replace(/[^0-9+]/g, '')}`}
                  className="text-zinc-200 hover:text-white transition-colors block"
                >
                  {personal.phone}
                </a>
              </div>

              {/* Location */}
              <div className="p-3.5 rounded-lg bg-zinc-900/40 border border-zinc-800/80 space-y-1">
                <div className="text-[11px] text-zinc-500">Location</div>
                <div className="text-zinc-300">
                  {personal.location}
                </div>
              </div>
            </div>

            {/* Profiles */}
            <div className="flex items-center gap-4 text-xs font-mono pt-2">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-zinc-400 hover:text-white transition-colors"
              >
                <span>github</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
              <span className="text-zinc-700">•</span>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-zinc-400 hover:text-white transition-colors"
              >
                <span>linkedin</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Contact Message Form (Right Column) */}
          <div className="md:col-span-7">
            <form onSubmit={handleFormSubmit} className="space-y-3 font-mono text-xs">
              <div>
                <label htmlFor="name" className="block text-zinc-400 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 rounded bg-zinc-900/60 border border-zinc-800 text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-zinc-500 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-zinc-400 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 py-2 rounded bg-zinc-900/60 border border-zinc-800 text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-zinc-500 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-zinc-400 mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  placeholder="Project or Inquiry"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-3 py-2 rounded bg-zinc-900/60 border border-zinc-800 text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-zinc-500 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-zinc-400 mb-1">
                  Message
                </label>
                <textarea
                  id="message"
                  rows="4"
                  required
                  placeholder="Write your message..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3 py-2 rounded bg-zinc-900/60 border border-zinc-800 text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-zinc-500 transition-colors resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded bg-zinc-100 hover:bg-white text-zinc-950 font-medium transition-all active:scale-[0.99] text-xs"
              >
                send message
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
