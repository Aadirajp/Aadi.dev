import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, Terminal, Award, FileText, CheckCircle2 } from 'lucide-react';

// Precision Engineered Cyber Vault Monogram
function VaultMonogram() {
  return (
    <div className="relative w-6 h-6 flex items-center justify-center shrink-0">
      {/* Outer ambient glow */}
      <div className="absolute inset-0 bg-cyan-500/25 rounded-md blur-[3px]" />
      
      {/* Precision Vector Cyber Emblem */}
      <svg
        viewBox="0 0 28 28"
        className="relative w-full h-full text-cyan-400 drop-shadow-[0_0_6px_rgba(6,182,212,0.7)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Faceted Cyber Aperture Frame */}
        <polygon
          points="14,2 24,7.5 24,20.5 14,26 4,20.5 4,7.5"
          className="stroke-cyan-500/50 fill-[#0D0E12]"
          strokeWidth="1.4"
        />

        {/* Tactical Corner Reticle Accents */}
        <line x1="14" y1="2" x2="14" y2="4.5" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="24" y1="20.5" x2="22" y2="19.5" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="4" y1="20.5" x2="6" y2="19.5" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" />

        {/* Stylized Apex Monogram 'A' */}
        <path
          d="M14 6.5L19.5 18H16.5L14 13L11.5 18H8.5L14 6.5Z"
          fill="url(#hud-vault-gradient)"
        />

        {/* Quantum Core Aperture Node */}
        <circle cx="14" cy="14" r="1.3" fill="#67E8F9" />

        {/* Cyber Crossbar */}
        <line x1="11" y1="16" x2="17" y2="16" stroke="#22D3EE" strokeWidth="1.2" strokeLinecap="round" />

        <defs>
          <linearGradient id="hud-vault-gradient" x1="14" y1="6.5" x2="14" y2="18" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F0F9FF" />
            <stop offset="0.5" stopColor="#38BDF8" />
            <stop offset="1" stopColor="#0284C7" />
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
}) {
  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="fixed top-3 inset-x-0 z-40 px-3 sm:px-6 pointer-events-none"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between pointer-events-auto">
        
        {/* Left: Brand Monogram & Clearance Level */}
        <div className="flex items-center gap-3 bg-[#111216]/90 backdrop-blur-md border border-white/10 hover:border-white/20 rounded-full px-3.5 py-1.5 shadow-xl transition-all">
          <div className="flex items-center gap-2">
            <VaultMonogram />
            <span className="font-mono text-xs font-bold tracking-wider text-white hidden sm:inline">
              AADI<span className="text-cyan-400">.VAULT</span>
            </span>
          </div>

          <div className="h-3.5 w-[1px] bg-white/10" />

          {/* Clearance Progress Metric */}
          <div className="flex items-center gap-2.5">
            <div className="w-20 sm:w-28 h-2 bg-zinc-800/90 rounded-full overflow-hidden border border-white/10 p-[1px]">
              <motion.div
                className={`h-full rounded-full transition-all duration-300 relative ${
                  achievedFullClearance
                    ? 'bg-gradient-to-r from-emerald-500 to-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.8)]'
                    : 'bg-gradient-to-r from-cyan-600 via-cyan-400 to-cyan-300 shadow-[0_0_10px_rgba(6,182,212,0.6)]'
                }`}
                animate={{ width: `${clearancePercent}%` }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              />
            </div>
            <span className="font-mono text-xs text-zinc-200 tabular-nums font-semibold tracking-tight">
              {clearancePercent}%
            </span>
          </div>

          {/* Badge confirmation at 100% */}
          {achievedFullClearance && (
            <span className="hidden md:flex items-center gap-1 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-full font-semibold">
              <CheckCircle2 className="w-3 h-3 text-emerald-400" />
              FULL CLEARANCE
            </span>
          )}
        </div>

        {/* Center / Right: Telemetry Dossiers & Action Tools */}
        <div className="flex items-center gap-2">
          
          {/* Dossiers Inspected Counter */}
          <div className="hidden sm:flex items-center gap-1.5 bg-[#111216]/85 backdrop-blur-md border border-white/10 rounded-full px-3 py-1.5 shadow-xl text-[11px] font-mono text-zinc-300">
            <FileText className="w-3.5 h-3.5 text-cyan-400" />
            <span>
              DOSSIERS: <strong className="text-white tabular-nums">{inspectedFilesCount}</strong>/{totalFilesCount}
            </span>
          </div>

          {/* Command Palette Button */}
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="flex items-center gap-1.5 bg-[#111216]/85 hover:bg-[#181920] backdrop-blur-md border border-white/10 hover:border-cyan-500/40 rounded-full px-3 py-1.5 shadow-xl text-xs font-mono text-zinc-300 transition-all cursor-pointer"
            title="Open Quick Command Terminal (Ctrl+K or ⌘K)"
          >
            <Terminal className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden md:inline font-medium">TERMINAL</span>
            <kbd className="px-1.5 py-0.2 text-[10px] rounded bg-zinc-800 text-zinc-400 border border-white/10">
              ⌘K
            </kbd>
          </button>

          {/* Re-Lock Vault Action */}
          <button
            type="button"
            onClick={onRelockVault}
            className="p-1.5 rounded-full bg-[#111216]/85 hover:bg-[#1F2028] backdrop-blur-md border border-white/10 hover:border-amber-400/50 shadow-xl text-zinc-400 hover:text-amber-400 transition-all cursor-pointer"
            title="Re-Lock Vault (Replay Opening Blast Door Sequence)"
          >
            <Lock className="w-4 h-4" />
          </button>
        </div>

      </div>
    </motion.header>
  );
}
