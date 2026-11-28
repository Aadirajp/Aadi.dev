import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Mail } from 'lucide-react';

import VaultLockSequence from './components/VaultLockSequence';
import ClearanceHUD from './components/ClearanceHUD';
import CommandPalette from './components/CommandPalette';
import HeroDossier from './components/HeroDossier';
import ProjectVaultFiles from './components/ProjectVaultFiles';
import ExperienceAndBadges from './components/ExperienceAndBadges';
import SkillsAndEducation from './components/SkillsAndEducation';
import ContactFooter from './components/ContactFooter';
import { PROFILE, PROJECTS } from './data/portfolioData';

export default function App() {
  // Vault Gate State (Persisted in sessionStorage so repeat visitors aren't trapped)
  const [isVaultUnlocked, setIsVaultUnlocked] = useState(() => {
    try {
      return sessionStorage.getItem('aadi_vault_unlocked') === 'true';
    } catch {
      return false;
    }
  });

  // Gamification Clearance State
  const [inspectedFiles, setInspectedFiles] = useState(new Set());
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [emailCopiedToast, setEmailCopiedToast] = useState(false);

  // Track live scroll progress for clearance calculation
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = Math.min(1, Math.max(0, window.scrollY / totalHeight));
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Run once on mount & resize
    handleScroll();
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  // Global keyboard shortcut for Command Palette: Ctrl+K or ⌘K
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Calculate live exploration clearance percentage (15% entry → 100% full traversal)
  // 1. Scroll progression covers up to 75% across the sections
  const scrollComponent = scrollProgress * 75;
  // 2. Base entry clearance level upon unlocking the vault: 15%
  const baseComponent = isVaultUnlocked ? 15 : 0;
  // 3. File inspection bonuses (each project dossier inspected adds +3%, up to +18%)
  const fileBonus = Math.min(18, inspectedFiles.size * 3);
  // Reaching the bottom (scrollProgress > 0.88) or inspecting all files awards full 100%
  const computedScore = Math.round(baseComponent + scrollComponent + fileBonus);
  const clearancePercent = !isVaultUnlocked
    ? 0
    : scrollProgress > 0.88 || computedScore >= 98
    ? 100
    : Math.max(15, Math.min(99, computedScore));
  const achievedFullClearance = clearancePercent >= 100;

  const handleUnlockVault = () => {
    setIsVaultUnlocked(true);
    try {
      sessionStorage.setItem('aadi_vault_unlocked', 'true');
    } catch {}
  };

  const handleSkipIntro = () => {
    setIsVaultUnlocked(true);
    try {
      sessionStorage.setItem('aadi_vault_unlocked', 'true');
    } catch {}
  };

  const handleRelockVault = () => {
    setIsVaultUnlocked(false);
    try {
      sessionStorage.removeItem('aadi_vault_unlocked');
    } catch {}
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleInspectProject = (projectId) => {
    setInspectedFiles((prev) => {
      const next = new Set(prev);
      next.add(projectId);
      return next;
    });
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email).then(() => {
      setEmailCopiedToast(true);
      setTimeout(() => setEmailCopiedToast(false), 3500);
    }).catch(() => {
      // Fallback
      setEmailCopiedToast(true);
      setTimeout(() => setEmailCopiedToast(false), 3500);
    });
  };

  return (
    <div className="bg-[#09090B] text-zinc-100 min-h-screen relative font-sans selection:bg-cyan-500/20 selection:text-cyan-300">
      
      {/* 1. Signature Interactive Vault Opening Blast Door Overlay */}
      <VaultLockSequence
        isUnlocked={isVaultUnlocked}
        onUnlock={handleUnlockVault}
        onSkip={handleSkipIntro}
      />

      {/* 2. Top Floating Clearance HUD Micro-Bar */}
      <ClearanceHUD
        clearancePercent={clearancePercent}
        inspectedFilesCount={inspectedFiles.size}
        totalFilesCount={PROJECTS.length}
        achievedFullClearance={achievedFullClearance}
        onRelockVault={handleRelockVault}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
      />

      {/* 3. Quick Command Terminal (Ctrl+K / ⌘K) */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onRelockVault={handleRelockVault}
        onCopyEmail={handleCopyEmail}
        emailCopied={emailCopiedToast}
      />

      {/* 4. Main Portfolio Sections */}
      <motion.main
        animate={{
          scale: isVaultUnlocked ? 1 : 0.96,
          opacity: isVaultUnlocked ? 1 : 0.4,
        }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative z-10"
      >
        {/* Section 1: Hero Section with Identity Dossier Frame */}
        <HeroDossier
          onOpenProjects={() => {
            document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* Section 2: Featured Classified Projects (6 Files) */}
        <ProjectVaultFiles
          onInspectProject={handleInspectProject}
          inspectedIds={inspectedFiles}
        />

        {/* Section 3: Credentials, Experience & Authenticated Badges */}
        <ExperienceAndBadges />

        {/* Section 4: Skills Matrix & Education Timeline */}
        <SkillsAndEducation />

        {/* Section 5: Connect Footer & Direct Transmission Channel */}
        <ContactFooter
          onCopyEmail={handleCopyEmail}
          emailCopied={emailCopiedToast}
          onRelockVault={handleRelockVault}
        />
      </motion.main>

      {/* 5. Toast Notification for Copy to Clipboard */}
      <AnimatePresence>
        {emailCopiedToast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#111216] border border-cyan-500/40 text-xs font-mono text-white shadow-2xl backdrop-blur-md"
          >
            <Check className="w-4 h-4 text-emerald-400" />
            <span>EMAIL COPIED: {PROFILE.email}</span>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
