import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, Terminal, Award, FileText, CheckCircle2 } from 'lucide-react';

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
        <div className="flex items-center gap-3 bg-[#111216]/85 backdrop-blur-md border border-white/10 rounded-full px-3.5 py-1.5 shadow-xl">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-[10px] font-mono font-bold text-cyan-300">
              A
            </div>
            <span className="font-mono text-xs font-semibold tracking-wider text-zinc-100 hidden sm:inline">
              AADI<span className="text-cyan-400">.VAULT</span>
            </span>
          </div>

          <div className="h-3.5 w-[1px] bg-white/10" />

          {/* Clearance Progress Metric */}
          <div className="flex items-center gap-2">
            <div className="w-16 sm:w-24 h-1.5 bg-zinc-800 rounded-full overflow-hidden border border-white/5">
              <motion.div
                className={`h-full ${
                  achievedFullClearance ? 'bg-emerald-400' : 'bg-cyan-400'
                }`}
                animate={{ width: `${clearancePercent}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>
            <span className="font-mono text-[11px] text-zinc-300 tabular-nums font-medium">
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
