import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  LayoutDashboard,
  Brain,
  Briefcase,
  FileText,
  Zap,
  Map,
  Code,
  Mic,
  DollarSign,
  MessageSquare,
  GraduationCap,
  Trophy,
  User,
  Sparkles,
  Command,
  X
} from 'lucide-react';

const commands = [
  { path: '/dashboard', label: 'Go to Dashboard', category: 'Navigation', icon: LayoutDashboard },
  { path: '/prediction', label: 'Go to Career Prediction', category: 'Navigation', icon: Brain },
  { path: '/jobs', label: 'Go to Job Matching', category: 'Navigation', icon: Briefcase },
  { path: '/resume', label: 'Go to Resume Analyzer', category: 'Navigation', icon: FileText },
  { path: '/skill-gap', label: 'Go to Skill Gap Analysis', category: 'Navigation', icon: Zap },
  { path: '/roadmap', label: 'Go to Learning Roadmap', category: 'Navigation', icon: Map },
  { path: '/projects', label: 'Go to Project Recommendations', category: 'Navigation', icon: Code },
  { path: '/interview', label: 'Go to Interview Readiness', category: 'Navigation', icon: Mic },
  { path: '/salary', label: 'Go to Salary Predictor', category: 'Navigation', icon: DollarSign },
  { path: '/coach', label: 'Go to AI Career Coach', category: 'Navigation', icon: MessageSquare },
  { path: '/internships', label: 'Go to Internship Explorer', category: 'Navigation', icon: GraduationCap },
  { path: '/tracker', label: 'Go to Career Progress Tracker', category: 'Navigation', icon: Trophy },
  { path: '/settings', label: 'Go to Profile Settings', category: 'Navigation', icon: User },
];

export default function CommandPalette() {
  const { isCommandPaletteOpen, setIsCommandPaletteOpen } = useApp();
  const [search, setSearch] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const navigate = useNavigate();
  const inputRef = useRef(null);

  // Ctrl+K to open
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setIsCommandPaletteOpen]);

  // Focus input when opened
  useEffect(() => {
    if (isCommandPaletteOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setSearch('');
      setSelectedIndex(0);
    }
  }, [isCommandPaletteOpen]);

  const filteredCommands = commands.filter((c) =>
    c.label.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelect = (path) => {
    navigate(path);
    setIsCommandPaletteOpen(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredCommands.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredCommands[selectedIndex]) {
        handleSelect(filteredCommands[selectedIndex].path);
      }
    } else if (e.key === 'Escape') {
      setIsCommandPaletteOpen(false);
    }
  };

  return (
    <AnimatePresence>
      {isCommandPaletteOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCommandPaletteOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Palette Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-xl rounded-2xl border border-subtle bg-card shadow-2xl p-4 overflow-hidden"
          >
            <div className="flex items-center gap-3 border-b border-subtle pb-3">
              <Search className="h-5 w-5 text-muted" />
              <input
                ref={inputRef}
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Type a command or page name..."
                className="w-full bg-transparent text-sm text-primary outline-none placeholder:text-muted"
              />
              <button
                onClick={() => setIsCommandPaletteOpen(false)}
                className="rounded-lg p-1 text-muted hover:bg-card-hover hover:text-primary transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 max-h-72 overflow-y-auto scrollbar-thin flex flex-col gap-1">
              {filteredCommands.length === 0 ? (
                <div className="text-center py-6 text-sm text-muted">
                  No matching options found
                </div>
              ) : (
                filteredCommands.map((cmd, idx) => {
                  const Icon = cmd.icon;
                  return (
                    <button
                      key={cmd.path}
                      onClick={() => handleSelect(cmd.path)}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                        idx === selectedIndex
                          ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                          : 'text-secondary hover:bg-card-hover hover:text-primary border border-transparent'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span className="flex-1 font-medium">{cmd.label}</span>
                      <span className="text-[10px] uppercase font-semibold text-muted bg-secondary px-2 py-0.5 rounded-md border border-subtle">
                        {cmd.category}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-subtle pt-3 text-[10px] text-muted">
              <div className="flex gap-4">
                <span>↑↓ Navigate</span>
                <span>⏎ Select</span>
                <span>⎋ Esc to close</span>
              </div>
              <div className="flex items-center gap-1">
                <Command className="h-3 w-3" />
                <span>K</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
