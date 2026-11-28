import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Users, CheckCircle2, Terminal, Code2, Sparkles, ShieldAlert } from 'lucide-react';
import { MILESTONES, COMMUNITIES } from '../data/portfolioData';

export default function ExperienceAndBadges({ theme = 'dark' }) {
  const [activeBadge, setActiveBadge] = useState(null);
  const isLight = theme === 'light';

  return (
    <section id="experience" className="py-20 sm:py-28 relative bg-canvas transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-theme pb-6 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-600 dark:text-emerald-400 uppercase tracking-widest mb-2 font-bold">
              <Award className="w-4 h-4" />
              <span>CREDENTIALS // MILESTONES & COMMUNITIES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-primary font-sans tracking-tight">
              Experience & Achievements
            </h2>
          </div>
          <div className="text-xs font-mono text-secondary">
            QUANT RESEARCH // HACKATHON CO-FOUNDER // ALGORITHMS
          </div>
        </div>

        {/* 1. Milestone / Achievement Badges Array */}
        <div className="mb-14">
          <div className="text-xs font-mono text-secondary uppercase tracking-wider mb-4 flex items-center gap-2 font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
            <span>AUTHENTICATED BADGES & ROLES</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {MILESTONES.map((milestone) => (
              <motion.div
                key={milestone.id}
                whileHover={{ scale: 1.02 }}
                onClick={() => setActiveBadge(activeBadge === milestone.id ? null : milestone.id)}
                className={`p-5 rounded-xl border transition-all cursor-pointer shadow-theme-card ${
                  activeBadge === milestone.id
                    ? isLight
                      ? 'bg-card border-[#0E7490] shadow-[0_4px_16px_rgba(14,116,144,0.12)]'
                      : 'bg-surface border-accent'
                    : isLight
                    ? 'bg-card border-[#D8D0C5] hover:border-[#B8AEA0]'
                    : 'bg-card border-theme hover:border-theme-bright'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                    <Award className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-medium ${
                    isLight
                      ? 'bg-[#F3EFE6] border border-[#DDD5C9] text-secondary'
                      : 'bg-surface-subtle border border-theme text-secondary'
                  }`}>
                    {milestone.status}
                  </span>
                </div>

                <h4 className="text-base font-bold text-primary font-sans">
                  {milestone.badge}
                </h4>
                <div className="text-xs font-mono text-accent mt-1 font-semibold">
                  {milestone.org}
                </div>
                <div className="text-[11px] font-mono text-muted mt-0.5">
                  {milestone.role} • {milestone.date}
                </div>

                <p className="mt-3 text-xs text-secondary leading-relaxed font-sans line-clamp-3">
                  {milestone.description}
                </p>

                {/* Micro skills */}
                <div className={`mt-4 pt-3 border-t flex flex-wrap gap-1 ${
                  isLight ? 'border-[#E6DFD5]' : 'border-theme'
                }`}>
                  {milestone.skills.map((s) => (
                    <span
                      key={s}
                      className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${
                        isLight
                          ? 'bg-[#F3EFE6] border border-[#DDD5C9] text-secondary'
                          : 'bg-surface-subtle text-secondary'
                      }`}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 2. Campus & Competitive Programming Communities */}
        <div>
          <div className="text-xs font-mono text-secondary uppercase tracking-wider mb-4 flex items-center gap-2 font-semibold">
            <Users className="w-3.5 h-3.5 text-accent" />
            <span>CAMPUS SOCIETIES & ACTIVE MEMBERSHIPS</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {COMMUNITIES.map((comm) => (
              <div
                key={comm.name}
                className={`p-5 rounded-xl bg-card border shadow-theme-card transition-all ${
                  isLight ? 'border-[#D8D0C5] hover:border-[#B8AEA0]' : 'border-theme hover:border-theme-bright'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-bold font-sans text-primary">
                    {comm.name}
                  </h4>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-medium ${
                    isLight
                      ? 'bg-[#F3EFE6] border border-[#DDD5C9] text-accent'
                      : 'bg-surface-subtle border border-theme text-accent'
                  }`}>
                    {comm.role}
                  </span>
                </div>
                <div className="text-[11px] font-mono text-muted mb-3 font-medium">
                  FOCUS: {comm.focus}
                </div>
                <p className="text-xs text-secondary leading-relaxed font-sans">
                  {comm.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
