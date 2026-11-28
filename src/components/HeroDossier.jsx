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

export default function HeroDossier({ onOpenProjects }) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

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
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Dossier Header Metadata */}
        <div className="flex flex-wrap items-center justify-between border-b border-white/10 pb-4 mb-8 sm:mb-12 text-xs font-mono text-zinc-400 gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.8)] animate-pulse" />
            <span className="text-zinc-200 font-semibold">{PROFILE.status}</span>
          </div>
          <div className="flex items-center gap-4">
            <span>LOCATION: {PROFILE.location}</span>
            <span className="text-white/20">|</span>
            <span className="text-cyan-400">{PROFILE.agentId}</span>
          </div>
        </div>

        {/* Main 2-Column Hero Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* LEFT COLUMN: Identity Dossier Typography & CTAs (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Classification Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-mono text-cyan-300">
              <Terminal className="w-3.5 h-3.5 text-cyan-400" />
              <span>CLASSIFIED PERSONNEL DOSSIER</span>
            </div>

            {/* Name & Title */}
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white font-sans">
                {PROFILE.name}
              </h1>
              <p className="mt-2 text-lg sm:text-xl font-mono text-cyan-400 font-medium">
                {PROFILE.role}
              </p>
            </div>

            {/* Bio Paragraph */}
            <p className="text-zinc-300 leading-relaxed text-base sm:text-lg font-sans max-w-2xl">
              {PROFILE.bio}
            </p>

            {/* Action CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenProjects}
                className="px-5 py-3 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black font-mono font-semibold text-xs tracking-wider uppercase transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] active:scale-95 flex items-center gap-2 cursor-pointer"
              >
                <FolderOpen className="w-4 h-4 text-black" />
                <span>OPEN VAULT FILES</span>
              </button>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 rounded-lg bg-[#111216] hover:bg-[#181A22] border border-white/15 hover:border-white/30 text-white font-mono text-xs font-medium tracking-wide transition-all flex items-center gap-2 cursor-pointer"
              >
                <Github className="w-4 h-4 text-zinc-300" />
                <span>GITHUB</span>
              </a>

              <a
                href={PROFILE.codeforces}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 rounded-lg bg-[#111216] hover:bg-[#181A22] border border-white/15 hover:border-amber-400/40 text-white font-mono text-xs font-medium tracking-wide transition-all flex items-center gap-2 cursor-pointer"
              >
                <Code2 className="w-4 h-4 text-amber-400" />
                <span>CODEFORCES</span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 rounded-lg bg-[#111216] hover:bg-[#181A22] border border-white/15 hover:border-blue-400/40 text-white font-mono text-xs font-medium tracking-wide transition-all flex items-center gap-2 cursor-pointer"
              >
                <Linkedin className="w-4 h-4 text-blue-400" />
                <span>LINKEDIN</span>
              </a>
            </div>

            {/* Key Quick Facts Pill Array */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 border-t border-white/10 text-xs font-mono">
              <div className="p-2.5 rounded bg-[#111216] border border-white/5">
                <div className="text-zinc-500 text-[10px]">AFFILIATION</div>
                <div className="text-zinc-200 font-semibold truncate">NST ADYPU</div>
              </div>
              <div className="p-2.5 rounded bg-[#111216] border border-white/5">
                <div className="text-zinc-500 text-[10px]">QUANT RESEARCH</div>
                <div className="text-zinc-200 font-semibold truncate">WorldQuant BRAIN</div>
              </div>
              <div className="p-2.5 rounded bg-[#111216] border border-white/5">
                <div className="text-zinc-500 text-[10px]">CONTEST CODE</div>
                <div className="text-amber-400 font-semibold truncate">ICPC Prelims 2026</div>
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
                className="relative rounded-2xl bg-[#111216] border border-white/15 p-3.5 shadow-2xl transition-all duration-300 group hover:border-cyan-500/40 hover:shadow-[0_0_35px_-5px_rgba(6,182,212,0.25)]"
              >
                {/* Hairline Reticle Brackets (Top-Left, Top-Right, Bottom-Left, Bottom-Right) */}
                <span className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t-2 border-l-2 border-cyan-400 pointer-events-none" />
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t-2 border-r-2 border-cyan-400 pointer-events-none" />
                <span className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b-2 border-l-2 border-cyan-400 pointer-events-none" />
                <span className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b-2 border-r-2 border-cyan-400 pointer-events-none" />

                {/* Inner Image Frame Container with Vignette Rim Shadow */}
                <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-[#09090B]">
                  
                  {/* Portrait photo strictly styled with object-cover object-top */}
                  <img
                    src={PROFILE.portraitUrl}
                    alt="Aditya Rajesh Patil Portrait"
                    className="w-full h-full object-cover object-top filter contrast-[1.03] group-hover:scale-105 transition-transform duration-500"
                    loading="eager"
                  />

                  {/* Inner Obsidian Rim Shadow / Vignette for seamless dark blend */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-black/20 pointer-events-none" />
                  <div className="absolute inset-0 ring-1 ring-inset ring-white/10 pointer-events-none" />

                  {/* Top-Right Telemetry Tag */}
                  <div className="absolute top-3 right-3 px-2 py-1 rounded bg-[#09090B]/80 backdrop-blur-md border border-white/10 text-[10px] font-mono text-zinc-300 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                    <span>REC: 2026</span>
                  </div>

                  {/* Bottom HUD Pill: STATUS: ACTIVE // PUNE, IN */}
                  <div className="absolute bottom-3 inset-x-3 p-2.5 rounded-lg bg-[#09090B]/90 backdrop-blur-md border border-white/10 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] font-mono text-zinc-400 tracking-wider">
                        SECURITY ID
                      </div>
                      <div className="text-xs font-mono font-bold text-white tracking-wide">
                        AP-808 // VERIFIED
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      <span>ACTIVE</span>
                    </div>
                  </div>

                </div>

                {/* Bottom Frame Monospace Signature */}
                <div className="mt-3 px-1 flex items-center justify-between text-[10px] font-mono text-zinc-500">
                  <span>BIO-SPEC // 1024x688</span>
                  <span className="text-zinc-400 font-medium">ADITYA PATIL</span>
                </div>

              </motion.div>
            </motion.div>
          </div>

        </div>

      </div>

    </section>
  );
}
