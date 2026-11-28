import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Terminal,
  FolderOpen,
  Award,
  Layers,
  GraduationCap,
  Mail,
  Copy,
  Check,
  ExternalLink,
  Lock,
  X,
  Sun,
  Moon
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function CommandPalette({
  isOpen,
  onClose,
  onRelockVault,
  onCopyEmail,
  emailCopied,
  theme = 'dark',
  onToggleTheme,
}) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const isLight = theme === 'light';

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  // List of actionable vault commands
  const commands = [
    {
      id: 'act-toggle-theme',
      title: isLight
        ? 'Switch Theme // Obsidian Vault (Dark Mode)'
        : 'Switch Theme // Alabaster Cream (Light Mode)',
      category: 'System',
      icon: isLight ? (
        <Moon className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
      ) : (
        <Sun className="w-4 h-4 text-amber-400" />
      ),
      action: () => {
        if (onToggleTheme) onToggleTheme();
        onClose();
      },
    },
    {
      id: 'sec-hero',
      title: 'Identity Dossier // Bio & Status',
      category: 'Navigation',
      icon: <Terminal className="w-4 h-4 text-theme-accent" />,
      action: () => {
        document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'sec-projects',
      title: 'Vault Files // Classified Projects (6 Files)',
      category: 'Navigation',
      icon: <FolderOpen className="w-4 h-4 text-theme-accent" />,
      action: () => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'sec-experience',
      title: 'Credentials & Clubs // WorldQuant, ICPC, SIH',
      category: 'Navigation',
      icon: <Award className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
      action: () => {
        document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'sec-skills',
      title: 'Skills Matrix // Languages, Frontend, Tools',
      category: 'Navigation',
      icon: <Layers className="w-4 h-4 text-theme-accent" />,
      action: () => {
        document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'sec-education',
      title: 'Education Timeline // Newton School of Technology',
      category: 'Navigation',
      icon: <GraduationCap className="w-4 h-4 text-purple-600 dark:text-purple-400" />,
      action: () => {
        document.getElementById('education')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'act-copy-email',
      title: `Copy Email // ${PROFILE.email}`,
      category: 'Contact',
      icon: emailCopied ? (
        <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
      ) : (
        <Copy className="w-4 h-4 text-theme-secondary" />
      ),
      action: () => {
        onCopyEmail();
        onClose();
      },
    },
    {
      id: 'ext-github',
      title: 'Launch GitHub Profile // Aadirajp',
      category: 'External Link',
      icon: <ExternalLink className="w-4 h-4 text-theme-secondary" />,
      action: () => {
        window.open(PROFILE.github, '_blank', 'noopener,noreferrer');
        onClose();
      },
    },
    {
      id: 'ext-codeforces',
      title: 'Launch Codeforces // Aditya_patil08',
      category: 'External Link',
      icon: <ExternalLink className="w-4 h-4 text-amber-500 dark:text-amber-400" />,
      action: () => {
        window.open(PROFILE.codeforces, '_blank', 'noopener,noreferrer');
        onClose();
      },
    },
    {
      id: 'ext-linkedin',
      title: 'Launch LinkedIn Profile // Aditya Patil',
      category: 'External Link',
      icon: <ExternalLink className="w-4 h-4 text-blue-500 dark:text-blue-400" />,
      action: () => {
        window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer');
        onClose();
      },
    },
    {
      id: 'act-relock',
      title: 'Lock Vault // Replay Opening Blast Door Sequence',
      category: 'Security',
      icon: <Lock className="w-4 h-4 text-amber-500 dark:text-amber-400" />,
      action: () => {
        onClose();
        setTimeout(onRelockVault, 100);
      },
    },
  ];

  const filtered = commands.filter((cmd) =>
    cmd.title.toLowerCase().includes(query.toLowerCase()) ||
    cmd.category.toLowerCase().includes(query.toLowerCase())
  );

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % (filtered.length || 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filtered.length) % (filtered.length || 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filtered[selectedIndex]) {
        filtered[selectedIndex].action();
      }
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 sm:px-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Palette Modal Box */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: -20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: -20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="relative w-full max-w-xl bg-theme-surface border border-theme-border rounded-xl shadow-2xl overflow-hidden z-10 transition-colors duration-300"
          >
            {/* Search Input Bar */}
            <div className="flex items-center px-4 py-3.5 border-b border-theme-border gap-3">
              <Search className="w-5 h-5 text-theme-accent shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Type a command, theme switch, section, or link..."
                className="w-full bg-transparent text-sm font-mono text-theme-primary placeholder-theme-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="p-1 rounded text-theme-secondary hover:text-theme-primary hover:bg-theme-surface-subtle transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-8 text-center text-xs font-mono text-theme-muted">
                  NO MATCHING VAULT MODULES FOUND
                </div>
              ) : (
                filtered.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={item.action}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center justify-between text-xs font-mono transition-all cursor-pointer ${
                      selectedIndex === idx
                        ? 'bg-theme-accent/10 text-theme-primary border border-theme-accent/40'
                        : 'text-theme-secondary hover:bg-theme-surface-subtle border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      {item.icon}
                      <span className="font-medium text-theme-primary">{item.title}</span>
                    </div>
                    <span className="text-[10px] text-theme-muted uppercase tracking-wider">
                      {item.category}
                    </span>
                  </button>
                ))
              )}
            </div>

            {/* Footer Quick Keys */}
            <div className="px-4 py-2 bg-theme-card-subtle border-t border-theme-border flex items-center justify-between text-[10px] font-mono text-theme-muted">
              <div className="flex items-center gap-3">
                <span>↑↓ navigate</span>
                <span>↵ select</span>
                <span>esc close</span>
              </div>
              <span className="text-theme-accent font-semibold">CLEARANCE // VERIFIED</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
