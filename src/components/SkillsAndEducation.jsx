import React from 'react';
import { motion } from 'framer-motion';
import { Layers, GraduationCap, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { SKILLS_MATRIX, EDUCATION } from '../data/portfolioData';

export default function SkillsAndEducation() {
  return (
    <section id="skills" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* ========================================================
            PART 1: TECHNICAL SKILLS MATRIX
            ======================================================== */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-white/10 pb-6 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-widest mb-2">
                <Layers className="w-4 h-4" />
                <span>ARSENAL // HARDWARE & SOFTWARE SPECIFICATIONS</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-sans tracking-tight">
                Technical Skills Matrix
              </h2>
            </div>
            <div className="text-xs font-mono text-zinc-400">
              LANGUAGES, TOOLS & CURRENT FOCUS AREAS
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SKILLS_MATRIX.map((group) => (
              <div
                key={group.category}
                className="p-6 rounded-2xl bg-[#111216] border border-white/10 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-4">
                    <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                      {group.category}
                    </span>
                    <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-1.5 py-0.5 rounded border border-cyan-500/20">
                      {group.code}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {group.skills.map((s) => (
                      <div
                        key={s.name}
                        className="p-2.5 rounded-lg bg-[#09090B] border border-white/5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold text-zinc-100 font-sans">
                            {s.name}
                          </span>
                          <span className="text-[10px] font-mono text-emerald-400">
                            {s.level}
                          </span>
                        </div>
                        <div className="text-[11px] font-mono text-zinc-400 mt-1">
                          {s.highlight}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-white/5 text-[10px] font-mono text-zinc-500">
                  SYSTEM READY
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ========================================================
            PART 2: EDUCATION TIMELINE
            ======================================================== */}
        <div id="education">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-white/10 pb-6 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-purple-400 uppercase tracking-widest mb-2">
                <GraduationCap className="w-4 h-4" />
                <span>ACADEMIC BACKGROUND // CHRONOLOGY</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-sans tracking-tight">
                Education Timeline
              </h2>
            </div>
            <div className="text-xs font-mono text-zinc-400">
              ACADEMIC FOUNDATION & SPECIALIZATION
            </div>
          </div>

          <div className="relative border-l border-white/15 ml-4 sm:ml-6 pl-6 sm:pl-8 space-y-10">
            {EDUCATION.map((edu, idx) => (
              <div key={idx} className="relative group">
                
                {/* Timeline node marker */}
                <div
                  className={`absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full border-2 ${
                    edu.current
                      ? 'bg-cyan-400 border-white shadow-[0_0_12px_rgba(6,182,212,0.8)]'
                      : 'bg-[#111216] border-zinc-600'
                  }`}
                />

                <div className="p-6 rounded-2xl bg-[#111216] border border-white/10 group-hover:border-white/20 transition-all">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-mono text-cyan-400 font-semibold px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20">
                      {edu.period}
                    </span>
                    <span className="text-xs font-mono text-zinc-400 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {edu.location}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-white font-sans">
                    {edu.degree}
                  </h3>
                  <div className="text-sm font-mono text-zinc-300 font-medium mt-1">
                    {edu.institution}
                  </div>

                  <p className="mt-3 text-xs sm:text-sm text-zinc-400 leading-relaxed font-sans">
                    {edu.details}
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
