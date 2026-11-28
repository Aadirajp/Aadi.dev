import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Shield,
  FolderOpen,
  ExternalLink,
  Github,
  Linkedin,
  Terminal,
  Code2,
  ChevronDown,
  Sparkles,
  Award
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function HeroDossier({ onOpenProjects, theme = 'dark' }) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const isLight = theme === 'light';

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    // Mild 3D tilt calculation (max ±6 degrees)
    setTilt({
      rotateX: -y / 25,
      rotateY: x / 25,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <section id="hero" className="relative pt-24 pb-16 sm:pt-32 sm:pb-24 overflow-hidden">
      
      {/* Background ambient lighting */}
      <div
        className={`absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 blur-[120px] rounded-full pointer-events-none transition-colors duration-500 ${
          isLight ? 'bg-cyan-700/5' : 'bg-cyan-500/5'
        }`}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Dossier Header Metadata */}
        <div className="flex flex-wrap items-center justify-between border-b border-theme pb-4 mb-8 sm:mb-12 text-xs font-mono text-secondary gap-3">
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full animate-pulse ${isLight ? 'bg-[#059669]' : 'bg-emerald-400'}`} />
            <span className="text-primary font-semibold">{PROFILE.status}</span>
          </div>
          <div className="flex items-center gap-4">
            <span>LOCATION: {PROFILE.location}</span>
            <span className="opacity-40">|</span>
            <span className="text-accent font-semibold">{PROFILE.agentId}</span>
          </div>
        </div>

        {/* Main 2-Column Hero Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* LEFT COLUMN: Identity Dossier Typography & CTAs (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Classification Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-surface border border-theme text-xs font-mono text-accent">
              <Terminal className="w-3.5 h-3.5 text-accent" />
              <span>CLASSIFIED PERSONNEL DOSSIER</span>
            </div>

            {/* Name & Title */}
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-primary font-sans">
                {PROFILE.name}
              </h1>
              <p className="mt-2 text-lg sm:text-xl font-mono text-accent font-medium">
                {PROFILE.role}
              </p>
            </div>

            {/* Bio Paragraph */}
            <p className="text-secondary leading-relaxed text-base sm:text-lg font-sans max-w-2xl">
              {PROFILE.bio}
            </p>

            {/* Action CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenProjects}
                className={`px-5 py-3 rounded-lg font-mono font-semibold text-xs tracking-wider uppercase transition-all active:scale-95 flex items-center gap-2 cursor-pointer ${
                  isLight
                    ? 'bg-[#0E7490] hover:bg-[#155E75] text-white shadow-[0_0_20px_rgba(14,116,144,0.3)] hover:shadow-[0_0_30px_rgba(14,116,144,0.5)]'
                    : 'bg-cyan-500 hover:bg-cyan-400 text-black shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)]'
                }`}
              >
                <FolderOpen className="w-4 h-4" />
                <span>OPEN VAULT FILES</span>
              </button>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 rounded-lg bg-surface hover:bg-surface-subtle border border-theme hover:border-theme-bright text-primary font-mono text-xs font-medium tracking-wide transition-all flex items-center gap-2 cursor-pointer shadow-theme-card"
              >
                <Github className="w-4 h-4 text-secondary" />
                <span>GITHUB</span>
              </a>

              <a
                href={PROFILE.codeforces}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 rounded-lg bg-surface hover:bg-surface-subtle border border-theme hover:border-amber-500/50 text-primary font-mono text-xs font-medium tracking-wide transition-all flex items-center gap-2 cursor-pointer shadow-theme-card"
              >
                <Code2 className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                <span>CODEFORCES</span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 rounded-lg bg-surface hover:bg-surface-subtle border border-theme hover:border-blue-500/50 text-primary font-mono text-xs font-medium tracking-wide transition-all flex items-center gap-2 cursor-pointer shadow-theme-card"
              >
                <Linkedin className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>LINKEDIN</span>
              </a>
            </div>

            {/* Key Quick Facts Pill Array */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 border-t border-theme text-xs font-mono">
              <div className="p-2.5 rounded bg-card border border-theme shadow-theme-card">
                <div className="text-muted text-[10px]">AFFILIATION</div>
                <div className="text-primary font-semibold truncate">NST ADYPU</div>
              </div>
              <div className="p-2.5 rounded bg-card border border-theme shadow-theme-card">
                <div className="text-muted text-[10px]">QUANT RESEARCH</div>
                <div className="text-primary font-semibold truncate">WorldQuant BRAIN</div>
              </div>
              <div className="p-2.5 rounded bg-card border border-theme shadow-theme-card">
                <div className="text-muted text-[10px]">CONTEST CODE</div>
                <div className="text-amber-600 dark:text-amber-400 font-semibold truncate">ICPC Prelims 2026</div>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Precision-Engineered Identity Dossier Frame (5 Cols) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              style={{
                perspective: 1000,
              }}
              className="relative w-full max-w-sm"
            >
              <motion.div
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                animate={{
                  rotateX: tilt.rotateX,
                  rotateY: tilt.rotateY,
                }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="relative rounded-2xl bg-surface border border-theme p-3.5 shadow-theme-card transition-all duration-300 group hover:border-accent/50"
              >
                {/* Hairline Reticle Brackets (Top-Left, Top-Right, Bottom-Left, Bottom-Right) */}
                <span
                  className={`absolute -top-1.5 -left-1.5 w-4 h-4 border-t-2 border-l-2 pointer-events-none ${
                    isLight ? 'border-[#0E7490]' : 'border-cyan-400'
                  }`}
                />
                <span
                  className={`absolute -top-1.5 -right-1.5 w-4 h-4 border-t-2 border-r-2 pointer-events-none ${
                    isLight ? 'border-[#0E7490]' : 'border-cyan-400'
                  }`}
                />
                <span
                  className={`absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b-2 border-l-2 pointer-events-none ${
                    isLight ? 'border-[#0E7490]' : 'border-cyan-400'
                  }`}
                />
                <span
                  className={`absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b-2 border-r-2 pointer-events-none ${
                    isLight ? 'border-[#0E7490]' : 'border-cyan-400'
                  }`}
                />

                {/* Inner Image Frame Container with Vignette Rim Shadow */}
                <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-card-subtle">
                  
                  {/* Portrait photo strictly styled with object-cover object-top */}
                  <img
                    src={PROFILE.portraitUrl}
                    alt="Aditya Rajesh Patil Portrait"
                    className="w-full h-full object-cover object-top filter contrast-[1.03] group-hover:scale-105 transition-transform duration-500"
                    loading="eager"
                  />

                  {/* Rim Shadow & Vignette tailored to current theme */}
                  {isLight ? (
                    <>
                      <div className="absolute inset-0 bg-gradient-to-t from-[#EDE7DC]/70 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute inset-0 ring-1 ring-inset ring-[#E5DFD5] pointer-events-none" />
                    </>
                  ) : (
                    <>
                      <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-black/20 pointer-events-none" />
                      <div className="absolute inset-0 ring-1 ring-inset ring-white/10 pointer-events-none" />
                    </>
                  )}

                  {/* Top-Right Telemetry Tag */}
                  <div className="absolute top-3 right-3 px-2 py-1 rounded backdrop-blur-md border border-theme bg-surface/90 text-[10px] font-mono text-primary flex items-center gap-1.5">
                    <span
                      className={`w-1.5 h-1.5 rounded-full animate-ping ${
                        isLight ? 'bg-[#0E7490]' : 'bg-cyan-400'
                      }`}
                    />
                    <span>REC: 2026</span>
                  </div>

                  {/* Bottom HUD Pill: STATUS: ACTIVE // PUNE, IN */}
                  <div className="absolute bottom-3 inset-x-3 p-2.5 rounded-lg backdrop-blur-md border border-theme bg-surface/95 flex items-center justify-between shadow-theme-card">
                    <div>
                      <div className="text-[10px] font-mono tracking-wider text-secondary">
                        SECURITY ID
                      </div>
                      <div className="text-xs font-mono font-bold tracking-wide text-primary">
                        AP-808 // VERIFIED
                      </div>
                    </div>
                    <div
                      className={`flex items-center gap-1.5 px-2 py-1 rounded text-[10px] font-mono font-bold ${
                        isLight
                          ? 'bg-emerald-50 border border-emerald-300 text-[#059669]'
                          : 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-400'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${isLight ? 'bg-[#059669]' : 'bg-emerald-400'}`} />
                      <span>ACTIVE</span>
                    </div>
                  </div>

                </div>

                {/* Bottom Frame Monospace Signature */}
                <div className="mt-3 px-1 flex items-center justify-between text-[10px] font-mono text-muted">
                  <span>BIO-SPEC // 768x1024</span>
                  <span className="text-secondary font-medium">ADITYA PATIL</span>
                </div>

              </motion.div>
            </motion.div>
          </div>

        </div>

      </div>

    </section>
  );
}
