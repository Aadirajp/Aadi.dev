import React from 'react';
import { Mail, Copy, Check, Github, Linkedin, Code2, Lock, ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ContactFooter({
  onCopyEmail,
  emailCopied,
  onRelockVault,
  theme = 'dark',
}) {
  const isLight = theme === 'light';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="border-t border-theme bg-canvas pt-20 pb-12 relative overflow-hidden transition-colors duration-300">
      
      {/* Background ambient light */}
      <div
        className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-48 blur-[120px] rounded-full pointer-events-none ${
          isLight ? 'bg-cyan-700/5' : 'bg-cyan-500/5'
        }`}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Connect Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-theme">
          
          {/* Left: Direct Channel Info */}
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-accent uppercase tracking-widest font-bold">
              <Mail className="w-4 h-4" />
              <span>DIRECT COMMUNICATIONS // OPEN CHANNEL</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-primary font-sans tracking-tight">
              Let's Build Something Exceptional
            </h2>

            <p className="text-secondary text-sm sm:text-base leading-relaxed font-sans max-w-xl">
              Whether you want to discuss competitive programming, explore quantitative alpha signals, or collaborate on innovative AI hackathon prototypes, my transmission channel is always open.
            </p>

            {/* Email Copy Card with Toast */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-card border border-theme shadow-theme-card">
                <span className="text-xs sm:text-sm font-mono text-primary select-all">
                  {PROFILE.email}
                </span>
                <button
                  type="button"
                  onClick={onCopyEmail}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold tracking-wider uppercase transition-all flex items-center gap-1.5 cursor-pointer shadow-md active:scale-95 ${
                    isLight
                      ? 'bg-[#0E7490] hover:bg-[#155E75] text-white'
                      : 'bg-cyan-500 hover:bg-cyan-400 text-black'
                  }`}
                  title="Copy email to clipboard"
                >
                  {emailCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>COPIED!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>COPY</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={`mailto:${PROFILE.email}`}
                className="px-4 py-2.5 rounded-xl bg-surface hover:bg-surface-subtle border border-theme text-xs font-mono text-secondary hover:text-primary transition-all cursor-pointer shadow-theme-card"
              >
                OPEN MAIL CLIENT
              </a>
            </div>

            {/* Quick Status Pill */}
            <div className="pt-2 text-xs font-mono text-secondary flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${isLight ? 'bg-[#059669]' : 'bg-emerald-400'}`} />
              <span>STATUS: AVAILABLE FOR SUMMER 2026 RESEARCH & ENGINEERING ROLES</span>
            </div>
          </div>

          {/* Right: Quick Links Matrix */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div>
              <div className="text-xs font-mono text-secondary uppercase tracking-wider mb-4 font-semibold">
                AUTHENTICATED SOCIAL PROFILES
              </div>

              <div className="space-y-3">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-card border border-theme hover:border-theme-bright flex items-center justify-between text-xs font-mono text-primary transition-all cursor-pointer group shadow-theme-card"
                >
                  <div className="flex items-center gap-3">
                    <Github className="w-4 h-4 text-secondary group-hover:text-primary transition-colors" />
                    <span>GITHUB // @Aadirajp</span>
                  </div>
                  <span className="text-muted group-hover:text-accent transition-colors">↗</span>
                </a>

                <a
                  href={PROFILE.codeforces}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-card border border-theme hover:border-amber-500/50 flex items-center justify-between text-xs font-mono text-primary transition-all cursor-pointer group shadow-theme-card"
                >
                  <div className="flex items-center gap-3">
                    <Code2 className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                    <span>CODEFORCES // @{PROFILE.codeforcesHandle}</span>
                  </div>
                  <span className="text-muted group-hover:text-amber-500 transition-colors">↗</span>
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-card border border-theme hover:border-blue-500/50 flex items-center justify-between text-xs font-mono text-primary transition-all cursor-pointer group shadow-theme-card"
                >
                  <div className="flex items-center gap-3">
                    <Linkedin className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    <span>LINKEDIN // Aditya Patil</span>
                  </div>
                  <span className="text-muted group-hover:text-blue-500 transition-colors">↗</span>
                </a>
              </div>
            </div>

            {/* Re-Lock Vault Option */}
            <div className="pt-4 border-t border-theme flex items-center justify-between">
              <button
                type="button"
                onClick={onRelockVault}
                className="inline-flex items-center gap-2 text-xs font-mono text-secondary hover:text-amber-500 transition-colors cursor-pointer"
                title="Re-lock vault blast doors"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>[RE-LOCK VAULT]</span>
              </button>

              <button
                type="button"
                onClick={scrollToTop}
                className="p-2 rounded-lg bg-card hover:bg-surface text-secondary hover:text-primary border border-theme transition-all cursor-pointer shadow-theme-card"
                title="Scroll back to top"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

        {/* Bottom System Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-muted gap-3">
          <div>
            © {new Date().getFullYear()} ADITYA RAJESH PATIL. ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center gap-4">
            <span>SEC_SYSTEM: OBSIDIAN_VAULT_V2</span>
            <span>CLEARANCE: LEVEL_5</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
