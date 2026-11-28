import React from 'react';
import { motion } from 'framer-motion';
import { Layers, GraduationCap, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { SKILLS_MATRIX, EDUCATION } from '../data/portfolioData';

export default function SkillsAndEducation({ theme = 'dark' }) {
  const isLight = theme === 'light';

  return (
    <section id="skills" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* ========================================================
            PART 1: TECHNICAL SKILLS MATRIX
            ======================================================== */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-theme pb-6 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-accent uppercase tracking-widest mb-2 font-bold">
                <Layers className="w-4 h-4" />
                <span>ARSENAL // HARDWARE & SOFTWARE SPECIFICATIONS</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-primary font-sans tracking-tight">
                Technical Skills Matrix
              </h2>
            </div>
            <div className="text-xs font-mono text-secondary">
              LANGUAGES, TOOLS & CURRENT FOCUS AREAS
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SKILLS_MATRIX.map((group) => (
              <div
                key={group.category}
                className={`p-6 rounded-2xl bg-card border flex flex-col justify-between shadow-theme-card ${
                  isLight ? 'border-[#D8D0C5]' : 'border-theme'
                }`}
              >
                <div>
                  <div className={`flex items-center justify-between pb-3 mb-4 border-b ${
                    isLight ? 'border-[#E6DFD5]' : 'border-theme'
                  }`}>
                    <span className="text-xs font-mono font-bold text-primary uppercase tracking-wider">
                      {group.category}
                    </span>
                    <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded font-semibold ${
                      isLight
                        ? 'bg-[#F3EFE6] border border-[#DDD5C9] text-accent'
                        : 'bg-surface-subtle border border-theme text-accent'
                    }`}>
                      {group.code}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {group.skills.map((s) => (
                      <div
                        key={s.name}
                        className={`p-2.5 rounded-lg border ${
                          isLight
                            ? 'bg-[#F3EFE6] border-[#DDD5C9]'
                            : 'bg-card-subtle border-theme'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold text-primary font-sans">
                            {s.name}
                          </span>
                          <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
                            {s.level}
                          </span>
                        </div>
                        <div className="text-[11px] font-mono text-secondary mt-1 font-medium">
                          {s.highlight}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={`mt-5 pt-3 border-t text-[10px] font-mono text-muted font-medium ${
                  isLight ? 'border-[#E6DFD5]' : 'border-theme'
                }`}>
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
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-theme pb-6 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-purple-600 dark:text-purple-400 uppercase tracking-widest mb-2 font-bold">
                <GraduationCap className="w-4 h-4" />
                <span>ACADEMIC BACKGROUND // CHRONOLOGY</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-primary font-sans tracking-tight">
                Education Timeline
              </h2>
            </div>
            <div className="text-xs font-mono text-secondary">
              ACADEMIC FOUNDATION & SPECIALIZATION
            </div>
          </div>

          <div className={`relative border-l ml-4 sm:ml-6 pl-6 sm:pl-8 space-y-10 ${
            isLight ? 'border-[#D8D0C5]' : 'border-theme'
          }`}>
            {EDUCATION.map((edu, idx) => (
              <div key={idx} className="relative group">
                
                {/* Timeline node marker */}
                <div
                  className={`absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full border-2 ${
                    edu.current
                      ? isLight
                        ? 'bg-[#0E7490] border-white shadow-[0_0_8px_rgba(14,116,144,0.4)]'
                        : 'bg-cyan-400 border-white shadow-[0_0_12px_rgba(6,182,212,0.8)]'
                      : isLight
                      ? 'bg-[#FFFDF9] border-[#B8AEA0]'
                      : 'bg-card border-theme'
                  }`}
                />

                <div className={`p-6 rounded-2xl bg-card border shadow-theme-card transition-all ${
                  isLight ? 'border-[#D8D0C5] hover:border-[#B8AEA0]' : 'border-theme hover:border-theme-bright'
                }`}>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className={`text-xs font-mono font-semibold px-2 py-0.5 rounded ${
                      isLight
                        ? 'bg-[#F3EFE6] border border-[#DDD5C9] text-accent'
                        : 'bg-surface-subtle border border-theme text-accent'
                    }`}>
                      {edu.period}
                    </span>
                    <span className="text-xs font-mono text-secondary flex items-center gap-1 font-medium">
                      <MapPin className="w-3.5 h-3.5" />
                      {edu.location}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-primary font-sans">
                    {edu.degree}
                  </h3>
                  <div className="text-sm font-mono text-secondary font-medium mt-1">
                    {edu.institution}
                  </div>

                  <p className="mt-3 text-xs sm:text-sm text-secondary leading-relaxed font-sans">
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
