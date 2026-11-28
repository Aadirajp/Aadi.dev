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
  X
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function CommandPalette({
  isOpen,
  onClose,
  onRelockVault,
  onCopyEmail,
  emailCopied,
}) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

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
      id: 'sec-hero',
      title: 'Identity Dossier // Bio & Status',
      category: 'Navigation',
      icon: <Terminal className="w-4 h-4 text-cyan-400" />,
      action: () => {
        document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'sec-projects',
      title: 'Vault Files // Classified Projects (6 Files)',
      category: 'Navigation',
      icon: <FolderOpen className="w-4 h-4 text-cyan-400" />,
      action: () => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'sec-experience',
      title: 'Credentials & Clubs // WorldQuant, ICPC, SIH',
      category: 'Navigation',
      icon: <Award className="w-4 h-4 text-emerald-400" />,
      action: () => {
        document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'sec-skills',
      title: 'Skills Matrix // Languages, Frontend, Tools',
      category: 'Navigation',
      icon: <Layers className="w-4 h-4 text-cyan-400" />,
      action: () => {
        document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'sec-education',
      title: 'Education Timeline // Newton School of Technology',
      category: 'Navigation',
      icon: <GraduationCap className="w-4 h-4 text-purple-400" />,
      action: () => {
        document.getElementById('education')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'act-copy-email',
      title: `Copy Email // ${PROFILE.email}`,
      category: 'Contact',
      icon: emailCopied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-zinc-300" />,
      action: () => {
        onCopyEmail();
        onClose();
      },
    },
    {
      id: 'ext-github',
      title: 'Launch GitHub Profile // Aadirajp',
      category: 'External Link',
      icon: <ExternalLink className="w-4 h-4 text-zinc-400" />,
      action: () => {
        window.open(PROFILE.github, '_blank', 'noopener,noreferrer');
        onClose();
      },
    },
    {
      id: 'ext-codeforces',
      title: 'Launch Codeforces // Aditya_patil08',
      category: 'External Link',
      icon: <ExternalLink className="w-4 h-4 text-amber-400" />,
      action: () => {
        window.open(PROFILE.codeforces, '_blank', 'noopener,noreferrer');
        onClose();
      },
    },
    {
      id: 'ext-linkedin',
      title: 'Launch LinkedIn Profile // Aditya Patil',
      category: 'External Link',
      icon: <ExternalLink className="w-4 h-4 text-blue-400" />,
      action: () => {
        window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer');
        onClose();
      },
    },
    {
      id: 'act-relock',
      title: 'Lock Vault // Replay Opening Blast Door Sequence',
      category: 'Security',
      icon: <Lock className="w-4 h-4 text-amber-400" />,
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
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Palette Modal Box */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: -20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: -20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="relative w-full max-w-xl bg-[#111216] border border-white/15 rounded-xl shadow-2xl overflow-hidden z-10"
          >
            {/* Search Input Bar */}
            <div className="flex items-center px-4 py-3.5 border-b border-white/10 gap-3">
              <Search className="w-5 h-5 text-cyan-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Type a command, section name, or link..."
                className="w-full bg-transparent text-sm font-mono text-zinc-100 placeholder-zinc-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="p-1 rounded text-zinc-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-8 text-center text-xs font-mono text-zinc-500">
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
                        ? 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/30'
                        : 'text-zinc-300 hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      {item.icon}
                      <span className="font-medium">{item.title}</span>
                    </div>
                    <span className="text-[10px] text-zinc-500 uppercase tracking-wider">
                      {item.category}
                    </span>
                  </button>
                ))
              )}
            </div>

            {/* Footer Quick Keys */}
            <div className="px-4 py-2 bg-[#09090B] border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-zinc-500">
              <div className="flex items-center gap-3">
                <span>↑↓ navigate</span>
                <span>↵ select</span>
                <span>esc close</span>
              </div>
              <span className="text-cyan-400">CLEARANCE // VERIFIED</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
