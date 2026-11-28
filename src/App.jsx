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
  // Theme State ("light" by default for Alabaster Cream, "dark" for Obsidian Vault)
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('aadi_theme');
      return saved === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  // Apply data-theme and Tailwind dark/light classes to <html> & <body>
  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;

    root.setAttribute('data-theme', theme);
    body.setAttribute('data-theme', theme);

    if (theme === 'light') {
      root.classList.remove('dark');
      root.classList.add('light');
      body.classList.remove('dark');
      body.classList.add('light');
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
      body.classList.remove('light');
      body.classList.add('dark');
    }

    try {
      localStorage.setItem('aadi_theme', theme);
    } catch {}
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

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
  const scrollComponent = scrollProgress * 75;
  const baseComponent = isVaultUnlocked ? 15 : 0;
  const fileBonus = Math.min(18, inspectedFiles.size * 3);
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
      setEmailCopiedToast(true);
      setTimeout(() => setEmailCopiedToast(false), 3500);
    });
  };

  return (
    <div className="bg-canvas text-primary min-h-screen relative font-sans transition-colors duration-300">
      
      {/* 1. Signature Interactive Vault Opening Blast Door Overlay */}
      <VaultLockSequence
        isUnlocked={isVaultUnlocked}
        onUnlock={handleUnlockVault}
        onSkip={handleSkipIntro}
        theme={theme}
      />

      {/* 2. Top Floating Clearance HUD Micro-Bar */}
      <ClearanceHUD
        clearancePercent={clearancePercent}
        inspectedFilesCount={inspectedFiles.size}
        totalFilesCount={PROJECTS.length}
        achievedFullClearance={achievedFullClearance}
        onRelockVault={handleRelockVault}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* 3. Quick Command Terminal (Ctrl+K / ⌘K) */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onRelockVault={handleRelockVault}
        onCopyEmail={handleCopyEmail}
        emailCopied={emailCopiedToast}
        theme={theme}
        onToggleTheme={toggleTheme}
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
          theme={theme}
        />

        {/* Section 2: Featured Classified Projects (6 Files) */}
        <ProjectVaultFiles
          onInspectProject={handleInspectProject}
          inspectedIds={inspectedFiles}
          theme={theme}
        />

        {/* Section 3: Credentials, Experience & Authenticated Badges */}
        <ExperienceAndBadges theme={theme} />

        {/* Section 4: Skills Matrix & Education Timeline */}
        <SkillsAndEducation theme={theme} />

        {/* Section 5: Connect Footer & Direct Transmission Channel */}
        <ContactFooter
          onCopyEmail={handleCopyEmail}
          emailCopied={emailCopiedToast}
          onRelockVault={handleRelockVault}
          theme={theme}
        />
      </motion.main>

      {/* 5. Toast Notification for Copy to Clipboard */}
      <AnimatePresence>
        {emailCopiedToast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-card border border-theme text-xs font-mono text-primary shadow-2xl backdrop-blur-md"
          >
            <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>EMAIL COPIED: {PROFILE.email}</span>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
