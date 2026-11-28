import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, CheckCircle, ShieldCheck, Terminal, Layers } from 'lucide-react';

export default function ProjectDossierModal({ project, isOpen, onClose, theme = 'dark' }) {
  if (!project) return null;
  const isLight = theme === 'light';

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className={`fixed inset-0 backdrop-blur-md ${isLight ? 'bg-stone-900/40' : 'bg-black/75'}`}
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 20 }}
            transition={{ type: 'spring', stiffness: 280, damping: 26 }}
            className={`relative w-full max-w-2xl bg-card border rounded-2xl shadow-2xl overflow-hidden z-10 ${
              isLight ? 'border-[#D8D0C5]' : 'border-theme'
            }`}
          >
            {/* Header with Classification Badge */}
            <div className={`px-6 py-4 border-b flex items-center justify-between ${
              isLight ? 'bg-[#F3EFE6] border-[#E6DFD5]' : 'bg-surface-subtle border-theme'
            }`}>
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full animate-ping ${isLight ? 'bg-[#0E7490]' : 'bg-cyan-400'}`} />
                <span className="text-xs font-mono font-bold tracking-widest text-accent uppercase">
                  {project.id} // DECLASSIFIED DOSSIER
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1 rounded-md text-secondary hover:text-primary hover:bg-surface transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-6 max-h-[75vh] overflow-y-auto">
              
              {/* Title & Role */}
              <div>
                <div className="text-xs font-mono text-secondary tracking-wide uppercase mb-1">
                  ROLE // {project.role}
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-primary font-sans">
                  {project.title}
                </h3>
                <p className="text-sm font-mono text-accent mt-1 font-semibold">
                  CATEGORY: {project.category}
                </p>
              </div>

              {/* Description */}
              <div className={`p-4 rounded-xl border ${
                isLight ? 'bg-[#F3EFE6] border-[#DDD5C9]' : 'bg-card-subtle border-theme'
              }`}>
                <h4 className="text-xs font-mono uppercase text-secondary mb-2 flex items-center gap-1.5 font-bold">
                  <Terminal className="w-3.5 h-3.5 text-accent" />
                  <span>MISSION SPECIFICATIONS & ARCHITECTURE</span>
                </h4>
                <p className="text-primary text-sm leading-relaxed font-sans">
                  {project.description}
                </p>
              </div>

              {/* Technical Highlights */}
              {project.highlights && project.highlights.length > 0 && (
                <div>
                  <h4 className="text-xs font-mono uppercase text-secondary mb-3 flex items-center gap-1.5 font-bold">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>TECHNICAL ACHIEVEMENTS & CAPABILITIES</span>
                  </h4>
                  <ul className="space-y-2">
                    {project.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs text-secondary font-sans">
                        <span className="text-emerald-600 dark:text-emerald-400 font-mono mt-0.5">•</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tech Stack Matrix */}
              <div>
                <h4 className="text-xs font-mono uppercase text-secondary mb-2.5 flex items-center gap-1.5 font-bold">
                  <Layers className="w-3.5 h-3.5 text-accent" />
                  <span>ENGINEERING STACK DEPLOYED</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className={`px-2.5 py-1 rounded-md text-xs font-mono font-medium ${
                        isLight
                          ? 'bg-[#F3EFE6] border border-[#DDD5C9] text-primary'
                          : 'bg-surface-subtle border border-theme text-primary'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            {/* Modal Actions Footer */}
            <div className={`px-6 py-4 border-t flex flex-wrap items-center justify-between gap-3 ${
              isLight ? 'bg-[#F3EFE6] border-[#E6DFD5]' : 'bg-surface-subtle border-theme'
            }`}>
              <span className="text-xs font-mono text-muted font-medium">
                CLEARANCE LEVEL: PUBLIC
              </span>

              <div className="flex items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`px-4 py-2 rounded-lg font-mono font-bold text-xs tracking-wider uppercase transition-all flex items-center gap-1.5 cursor-pointer ${
                      isLight
                        ? 'bg-[#0E7490] hover:bg-[#155E75] text-white shadow-[0_0_15px_rgba(14,116,144,0.3)]'
                        : 'bg-cyan-500 hover:bg-cyan-400 text-black shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                    }`}
                  >
                    <span>LAUNCH LIVE</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}

                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`px-4 py-2 rounded-lg border text-primary font-mono font-medium text-xs tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
                      isLight
                        ? 'bg-[#FFFDF9] hover:bg-[#F3EFE6] border-[#DDD5C9]'
                        : 'bg-card hover:bg-surface border-theme'
                    }`}
                  >
                    <Github className="w-3.5 h-3.5 text-secondary" />
                    <span>VIEW SOURCE</span>
                  </a>
                )}
              </div>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
