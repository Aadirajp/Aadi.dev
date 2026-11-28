import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, Terminal, Award, FileText, CheckCircle2, Sun, Moon } from 'lucide-react';

// Precision Engineered Cyber Vault Monogram
function VaultMonogram({ theme }) {
  const isLight = theme === 'light';

  return (
    <div className="relative w-6 h-6 flex items-center justify-center shrink-0">
      {/* Outer ambient glow */}
      <div className={`absolute inset-0 rounded-md blur-[3px] ${isLight ? 'bg-cyan-700/20' : 'bg-cyan-500/25'}`} />
      
      {/* Precision Vector Cyber Emblem */}
      <svg
        viewBox="0 0 28 28"
        className={`relative w-full h-full drop-shadow-[0_0_6px_rgba(6,182,212,0.7)] ${
          isLight ? 'text-[#0E7490]' : 'text-cyan-400'
        }`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Faceted Cyber Aperture Frame */}
        <polygon
          points="14,2 24,7.5 24,20.5 14,26 4,20.5 4,7.5"
          className={isLight ? 'stroke-[#0E7490]/70 fill-[#F4F0E8]' : 'stroke-cyan-500/50 fill-[#0D0E12]'}
          strokeWidth="1.4"
        />

        {/* Tactical Corner Reticle Accents */}
        <line
          x1="14"
          y1="2"
          x2="14"
          y2="4.5"
          stroke={isLight ? '#0E7490' : '#38BDF8'}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <line
          x1="24"
          y1="20.5"
          x2="22"
          y2="19.5"
          stroke={isLight ? '#0E7490' : '#38BDF8'}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <line
          x1="4"
          y1="20.5"
          x2="6"
          y2="19.5"
          stroke={isLight ? '#0E7490' : '#38BDF8'}
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Stylized Apex Monogram 'A' */}
        <path
          d="M14 6.5L19.5 18H16.5L14 13L11.5 18H8.5L14 6.5Z"
          fill={isLight ? 'url(#hud-vault-gradient-light)' : 'url(#hud-vault-gradient-dark)'}
        />

        {/* Quantum Core Aperture Node */}
        <circle cx="14" cy="14" r="1.3" fill={isLight ? '#0E7490' : '#67E8F9'} />

        {/* Cyber Crossbar */}
        <line
          x1="11"
          y1="16"
          x2="17"
          y2="16"
          stroke={isLight ? '#0891B2' : '#22D3EE'}
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        <defs>
          <linearGradient id="hud-vault-gradient-dark" x1="14" y1="6.5" x2="14" y2="18" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F0F9FF" />
            <stop offset="0.5" stopColor="#38BDF8" />
            <stop offset="1" stopColor="#0284C7" />
          </linearGradient>
          <linearGradient id="hud-vault-gradient-light" x1="14" y1="6.5" x2="14" y2="18" gradientUnits="userSpaceOnUse">
            <stop stopColor="#155E75" />
            <stop offset="0.5" stopColor="#0E7490" />
            <stop offset="1" stopColor="#0891B2" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

export default function ClearanceHUD({
  clearancePercent,
  inspectedFilesCount,
  totalFilesCount,
  achievedFullClearance,
  onRelockVault,
  onOpenCommandPalette,
  theme = 'dark',
  onToggleTheme,
}) {
  const isLight = theme === 'light';

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="fixed top-3 inset-x-0 z-40 px-3 sm:px-6 pointer-events-none"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between pointer-events-auto">
        
        {/* Left: Brand Monogram & Clearance Level */}
        <div className="flex items-center gap-3 bg-theme-surface/90 backdrop-blur-md border border-theme-border hover:border-theme-border-bright rounded-full px-3.5 py-1.5 shadow-xl transition-all">
          <div className="flex items-center gap-2">
            <VaultMonogram theme={theme} />
            <span className="font-mono text-xs font-bold tracking-wider text-theme-primary hidden sm:inline">
              AADI<span className="text-theme-accent">.VAULT</span>
            </span>
          </div>

          <div className="h-3.5 w-[1px] bg-theme-border" />

          {/* Clearance Progress Metric */}
          <div className="flex items-center gap-2.5">
            <div className="w-20 sm:w-28 h-2 bg-theme-card-subtle rounded-full overflow-hidden border border-theme-border p-[1px]">
              <motion.div
                className={`h-full rounded-full transition-all duration-300 relative ${
                  achievedFullClearance
                    ? 'bg-gradient-to-r from-emerald-600 to-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.8)]'
                    : isLight
                    ? 'bg-gradient-to-r from-teal-800 via-cyan-700 to-teal-600 shadow-[0_0_10px_rgba(14,116,144,0.4)]'
                    : 'bg-gradient-to-r from-cyan-600 via-cyan-400 to-cyan-300 shadow-[0_0_10px_rgba(6,182,212,0.6)]'
                }`}
                animate={{ width: `${clearancePercent}%` }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              />
            </div>
            <span className="font-mono text-xs text-theme-primary tabular-nums font-semibold tracking-tight">
              {clearancePercent}%
            </span>
          </div>

          {/* Badge confirmation at 100% */}
          {achievedFullClearance && (
            <span className="hidden md:flex items-center gap-1 text-[10px] font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-full font-semibold">
              <CheckCircle2 className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
              FULL CLEARANCE
            </span>
          )}
        </div>

        {/* Center / Right: Telemetry Dossiers & Action Tools */}
        <div className="flex items-center gap-2">
          
          {/* Theme Toggle Button (Tactile Obsidian / Alabaster Pill) */}
          <button
            type="button"
            onClick={onToggleTheme}
            className="flex items-center gap-1.5 bg-theme-surface/90 hover:bg-theme-surface-subtle backdrop-blur-md border border-theme-border hover:border-theme-border-bright rounded-full px-3 py-1.5 shadow-xl text-xs font-mono text-theme-secondary hover:text-theme-primary transition-all cursor-pointer"
            title={`Switch to ${isLight ? 'Obsidian Noir Dark' : 'Alabaster Cream Light'} Theme`}
          >
            {isLight ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span className="hidden sm:inline font-semibold text-[11px] tracking-wider text-amber-800">
                  ALABASTER
                </span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span className="hidden sm:inline font-semibold text-[11px] tracking-wider text-zinc-300">
                  OBSIDIAN
                </span>
              </>
            )}
          </button>

          {/* Dossiers Inspected Counter */}
          <div className="hidden sm:flex items-center gap-1.5 bg-theme-surface/85 backdrop-blur-md border border-theme-border rounded-full px-3 py-1.5 shadow-xl text-[11px] font-mono text-theme-secondary">
            <FileText className="w-3.5 h-3.5 text-theme-accent" />
            <span>
              DOSSIERS: <strong className="text-theme-primary tabular-nums">{inspectedFilesCount}</strong>/{totalFilesCount}
            </span>
          </div>

          {/* Command Palette Button */}
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="flex items-center gap-1.5 bg-theme-surface/85 hover:bg-theme-surface-subtle backdrop-blur-md border border-theme-border hover:border-theme-accent/50 rounded-full px-3 py-1.5 shadow-xl text-xs font-mono text-theme-secondary hover:text-theme-primary transition-all cursor-pointer"
            title="Open Quick Command Terminal (Ctrl+K or ⌘K)"
          >
            <Terminal className="w-3.5 h-3.5 text-theme-accent" />
            <span className="hidden md:inline font-medium">TERMINAL</span>
            <kbd className="px-1.5 py-0.2 text-[10px] rounded bg-theme-card-subtle text-theme-secondary border border-theme-border">
              ⌘K
            </kbd>
          </button>

          {/* Re-Lock Vault Action */}
          <button
            type="button"
            onClick={onRelockVault}
            className="p-1.5 rounded-full bg-theme-surface/85 hover:bg-theme-surface-subtle backdrop-blur-md border border-theme-border hover:border-amber-500/50 shadow-xl text-theme-secondary hover:text-amber-500 transition-all cursor-pointer"
            title="Re-Lock Vault (Replay Opening Blast Door Sequence)"
          >
            <Lock className="w-4 h-4" />
          </button>
        </div>

      </div>
    </motion.header>
  );
}
