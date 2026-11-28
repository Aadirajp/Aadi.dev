import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, ShieldAlert, CheckCircle2, ChevronRight, Zap } from 'lucide-react';

export default function VaultLockSequence({ isUnlocked, onUnlock, onSkip, theme = 'dark' }) {
  // Phase state: 'idle' | 'verifying' | 'granted' | 'retracting' | 'doors_opening'
  const [phase, setPhase] = useState('idle');
  const [readout, setReadout] = useState('STATUS: VAULT LOCKED // CLEARANCE REQUIRED');
  const isLight = theme === 'light';

  // Keyboard shortcut listener: Enter or Space triggers unlock
  useEffect(() => {
    if (isUnlocked) return;

    const handleKeyDown = (e) => {
      if ((e.code === 'Enter' || e.code === 'Space') && phase === 'idle') {
        e.preventDefault();
        triggerUnlock();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isUnlocked, phase]);

  const triggerUnlock = () => {
    if (phase !== 'idle') return;

    // 1. Verifying phase (0 - 450ms)
    setPhase('verifying');
    setReadout('VERIFYING BIOMETRICS & CLEARANCE...');

    setTimeout(() => {
      // 2. Access Granted (450ms - 800ms)
      setPhase('granted');
      setReadout('ACCESS GRANTED // CLEARANCE LEVEL 5');

      setTimeout(() => {
        // 3. Bolts Retracting (800ms - 1100ms)
        setPhase('retracting');

        setTimeout(() => {
          // 4. Doors slide apart (1100ms - 1500ms)
          setPhase('doors_opening');
          onUnlock();
        }, 300);
      }, 350);
    }, 450);
  };

  if (isUnlocked && phase === 'idle') {
    return null;
  }

  // Visual Palette variables based on Theme
  const doorBg = isLight ? 'bg-[#F6F2EA]' : 'bg-[#09090B]';
  const doorBorder = isLight ? 'border-[#E5DFD5]' : 'border-white/10';
  const doorPanelOverlay = isLight
    ? 'border-[#E5DFD5] bg-gradient-to-r from-transparent to-[#EDE7DC]/70'
    : 'border-white/5 bg-gradient-to-r from-transparent to-[#111216]/60';
  const doorPanelOverlayR = isLight
    ? 'border-[#E5DFD5] bg-gradient-to-l from-transparent to-[#EDE7DC]/70'
    : 'border-white/5 bg-gradient-to-l from-transparent to-[#111216]/60';
  const boltGuide = isLight
    ? 'bg-[#E5DFD5] border-t border-b border-[#D8D0C5]'
    : 'bg-zinc-800 border-t border-b border-white/15';
  const boltColor = isLight ? 'bg-[#0E7490] shadow-[0_0_12px_rgba(14,116,144,0.6)]' : 'bg-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.8)]';
  const dialStrokePrimary = isLight ? '#27272A' : 'rgba(255,255,255,0.08)';
  const dialStrokeAccent = isLight ? '#0E7490' : 'rgba(6, 182, 212, 0.2)';
  const tickStroke = isLight ? '#57534E' : 'rgba(255, 255, 255, 0.2)';
  const tickAccent = isLight ? '#0E7490' : 'rgba(6, 182, 212, 0.6)';

  return (
    <AnimatePresence>
      {!isUnlocked && (
        <motion.div
          key="vault-gate-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, delay: 0.8 } }}
          className="fixed inset-0 z-50 overflow-hidden select-none pointer-events-auto"
        >
          {/* LEFT BLAST DOOR */}
          <motion.div
            initial={{ x: 0 }}
            animate={phase === 'doors_opening' ? { x: '-100%' } : { x: 0 }}
            transition={{
              type: 'spring',
              stiffness: 180,
              damping: 24,
              mass: 1.1,
            }}
            className={`absolute top-0 bottom-0 left-0 w-1/2 ${doorBg} border-r ${doorBorder} machined-grid shadow-2xl flex items-center justify-end overflow-hidden`}
          >
            {/* Machined Door Panels */}
            <div className={`absolute inset-y-0 right-0 w-24 border-l ${doorPanelOverlay}`} />
            <div className="absolute top-8 left-8 text-[10px] font-mono tracking-widest text-theme-muted uppercase flex items-center gap-2">
              <span className={`w-1.5 h-1.5 rounded-full animate-ping ${isLight ? 'bg-[#0E7490]' : 'bg-cyan-500/80'}`} />
              <span>VAULT_DOOR_L // SECTOR_01</span>
            </div>

            {/* Left hydraulic bolt guides */}
            <div className={`absolute right-0 top-1/4 w-8 h-3 ${boltGuide}`} />
            <div className={`absolute right-0 bottom-1/4 w-8 h-3 ${boltGuide}`} />
          </motion.div>

          {/* RIGHT BLAST DOOR */}
          <motion.div
            initial={{ x: 0 }}
            animate={phase === 'doors_opening' ? { x: '100%' } : { x: 0 }}
            transition={{
              type: 'spring',
              stiffness: 180,
              damping: 24,
              mass: 1.1,
            }}
            className={`absolute top-0 bottom-0 right-0 w-1/2 ${doorBg} border-l ${doorBorder} machined-grid shadow-2xl flex items-center justify-start overflow-hidden`}
          >
            {/* Machined Door Panels */}
            <div className={`absolute inset-y-0 left-0 w-24 border-r ${doorPanelOverlayR}`} />
            <div className="absolute top-8 right-8 text-[10px] font-mono tracking-widest text-theme-muted uppercase flex items-center gap-2">
              <span>VAULT_DOOR_R // SECTOR_02</span>
              <span className={`w-1.5 h-1.5 rounded-full ${isLight ? 'bg-[#0E7490]' : 'bg-cyan-500/80'}`} />
            </div>

            {/* Right hydraulic bolt guides */}
            <div className={`absolute left-0 top-1/4 w-8 h-3 ${boltGuide}`} />
            <div className={`absolute left-0 bottom-1/4 w-8 h-3 ${boltGuide}`} />
          </motion.div>

          {/* SKIP INTRO BUTTON */}
          <button
            type="button"
            onClick={onSkip}
            className="absolute top-6 right-6 z-50 px-3 py-1.5 rounded-md border border-theme-border bg-theme-surface/85 backdrop-blur-md text-xs font-mono text-theme-secondary hover:text-theme-primary hover:border-theme-accent transition-all cursor-pointer shadow-lg"
            title="Skip Vault entrance animation"
          >
            [ESC / SKIP INTRO]
          </button>

          {/* CENTER VAULT LOCK MECHANISM */}
          <div className="absolute inset-0 z-40 flex flex-col items-center justify-center pointer-events-none">
            <motion.div
              animate={phase === 'doors_opening' ? { scale: 0.85, opacity: 0 } : { scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center pointer-events-auto"
            >
              {/* Concentric Rotating Dial Rings */}
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center">
                
                {/* Outer Ring with Degree Ticks */}
                <motion.svg
                  viewBox="0 0 300 300"
                  className="absolute inset-0 w-full h-full"
                  animate={{
                    rotate: phase === 'verifying' ? 360 : phase === 'granted' || phase === 'retracting' ? 720 : 0,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 180,
                    damping: 22,
                  }}
                >
                  <circle
                    cx="150"
                    cy="150"
                    r="140"
                    fill="none"
                    stroke={dialStrokePrimary}
                    strokeWidth="1.5"
                    strokeDasharray="4 8"
                  />
                  <circle
                    cx="150"
                    cy="150"
                    r="125"
                    fill="none"
                    stroke={dialStrokeAccent}
                    strokeWidth="1.5"
                  />
                  {/* Radial degree ticks */}
                  {Array.from({ length: 24 }).map((_, i) => {
                    const angle = (i * 360) / 24;
                    return (
                      <line
                        key={i}
                        x1="150"
                        y1="15"
                        x2="150"
                        y2={i % 6 === 0 ? "28" : "22"}
                        stroke={i % 6 === 0 ? tickAccent : tickStroke}
                        strokeWidth={i % 6 === 0 ? "2" : "1"}
                        transform={`rotate(${angle} 150 150)`}
                      />
                    );
                  })}
                </motion.svg>

                {/* Inner Counter-Rotating Cog Ring */}
                <motion.svg
                  viewBox="0 0 300 300"
                  className="absolute inset-0 w-full h-full"
                  animate={{
                    rotate: phase === 'verifying' ? -270 : phase === 'granted' || phase === 'retracting' ? -540 : 0,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 180,
                    damping: 22,
                  }}
                >
                  <circle
                    cx="150"
                    cy="150"
                    r="105"
                    fill="none"
                    stroke={
                      phase === 'granted'
                        ? isLight
                          ? '#059669'
                          : 'rgba(16, 185, 129, 0.5)'
                        : isLight
                        ? '#27272A'
                        : 'rgba(255, 255, 255, 0.15)'
                    }
                    strokeWidth="2"
                    strokeDasharray="16 12"
                  />
                  {/* Counter ticks */}
                  {Array.from({ length: 12 }).map((_, i) => {
                    const angle = (i * 360) / 12;
                    return (
                      <circle
                        key={i}
                        cx="150"
                        cy="45"
                        r="2.5"
                        fill={isLight ? '#0E7490' : 'rgba(6, 182, 212, 0.7)'}
                        transform={`rotate(${angle} 150 150)`}
                      />
                    );
                  })}
                </motion.svg>

                {/* Retracting Hydraulic Bolts (Top, Right, Bottom, Left) */}
                <motion.div
                  className={`absolute w-2 h-10 ${boltColor} -top-5 rounded`}
                  animate={phase === 'retracting' || phase === 'doors_opening' ? { y: -25, opacity: 0 } : { y: 0, opacity: 1 }}
                  transition={{ duration: 0.25 }}
                />
                <motion.div
                  className={`absolute w-2 h-10 ${boltColor} -bottom-5 rounded`}
                  animate={phase === 'retracting' || phase === 'doors_opening' ? { y: 25, opacity: 0 } : { y: 0, opacity: 1 }}
                  transition={{ duration: 0.25 }}
                />
                <motion.div
                  className={`absolute h-2 w-10 ${boltColor} -left-5 rounded`}
                  animate={phase === 'retracting' || phase === 'doors_opening' ? { x: -25, opacity: 0 } : { x: 0, opacity: 1 }}
                  transition={{ duration: 0.25 }}
                />
                <motion.div
                  className={`absolute h-2 w-10 ${boltColor} -right-5 rounded`}
                  animate={phase === 'retracting' || phase === 'doors_opening' ? { x: 25, opacity: 0 } : { x: 0, opacity: 1 }}
                  transition={{ duration: 0.25 }}
                />

                {/* Central Core & Interactive Button */}
                <div className="relative z-10 w-44 h-44 rounded-full bg-theme-surface border-2 border-theme-border-bright p-2 shadow-2xl flex flex-col items-center justify-center text-center">
                  <div className="w-full h-full rounded-full border border-theme-border bg-theme-bg flex flex-col items-center justify-center p-3 relative overflow-hidden group">
                    
                    {/* Micro-Flash Seam Effect on Unlock */}
                    {phase === 'retracting' && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ duration: 0.3 }}
                        className={`absolute inset-0 ${isLight ? 'bg-[#0E7490]/25' : 'bg-cyan-400/30'}`}
                      />
                    )}

                    {/* Icon Status */}
                    <div className="mb-2">
                      {phase === 'granted' || phase === 'retracting' || phase === 'doors_opening' ? (
                        <CheckCircle2 className="w-7 h-7 text-emerald-600 dark:text-emerald-400 animate-bounce" />
                      ) : phase === 'verifying' ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
                        >
                          <Unlock className="w-7 h-7 text-theme-accent" />
                        </motion.div>
                      ) : (
                        <Lock className="w-7 h-7 text-theme-secondary group-hover:text-theme-accent transition-colors" />
                      )}
                    </div>

                    {/* Unlock Action Button */}
                    <button
                      type="button"
                      disabled={phase !== 'idle'}
                      onClick={triggerUnlock}
                      className="w-full py-1.5 px-3 rounded bg-theme-surface hover:bg-theme-accent/20 border border-theme-border hover:border-theme-accent text-xs font-mono font-semibold tracking-wider text-theme-primary transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-md active:scale-95"
                    >
                      <span>{phase === 'idle' ? 'UNLOCK VAULT' : 'ACCESSING'}</span>
                      {phase === 'idle' && <ChevronRight className="w-3.5 h-3.5 text-theme-accent" />}
                    </button>

                    <span className="text-[9px] font-mono text-theme-muted mt-1.5 tracking-tight">
                      [PRESS ENTER OR SPACE]
                    </span>
                  </div>
                </div>
              </div>

              {/* Status Readout Banner */}
              <div className="mt-8 px-4 py-2 rounded-lg bg-theme-surface/90 border border-theme-border shadow-lg flex items-center gap-2 max-w-sm text-center">
                <div
                  className={`w-2 h-2 rounded-full ${
                    phase === 'granted' || phase === 'retracting' || phase === 'doors_opening'
                      ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]'
                      : phase === 'verifying'
                      ? 'bg-amber-400 animate-ping'
                      : 'bg-theme-accent'
                  }`}
                />
                <span className="text-xs font-mono text-theme-primary tracking-wide font-medium">
                  {readout}
                </span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
