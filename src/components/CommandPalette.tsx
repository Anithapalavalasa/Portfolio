'use strict';
'use client';

import { useState, useEffect, useRef } from 'react';
import { Search, Monitor, Terminal, Check, Sparkles, Navigation, Palette } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface CommandPaletteProps {
  projects: any[];
  blogs: any[];
}

export default function CommandPalette({ projects, blogs }: CommandPaletteProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Accent options
  const ACCENTS = [
    { name: 'Indigo Aura', color: '#6366f1', rgb: '99, 102, 241' },
    { name: 'Emerald Cyber', color: '#10b981', rgb: '16, 185, 129' },
    { name: 'Ruby Core', color: '#ef4444', rgb: '239, 68, 68' },
    { name: 'Amber Glow', color: '#f59e0b', rgb: '245, 158, 11' },
    { name: 'Violet Shift', color: '#8b5cf6', rgb: '139, 92, 246' },
  ];

  // Hotkeys
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((open) => !open);
      }
      if (e.key === '/' && document.activeElement !== inputRef.current) {
        // Wait for next tick so slash is not typed
        e.preventDefault();
        setIsOpen(true);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Autofocus input
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
      setQuery('');
    }
  }, [isOpen]);

  // Click outside to close
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const selectColor = (color: string, rgb: string) => {
    document.documentElement.style.setProperty('--accent', color);
    document.documentElement.style.setProperty('--accent-rgb', rgb);
    setIsOpen(false);
  };

  // Build command list
  const commands = [
    // Navigation
    { type: 'nav', label: 'Scroll to Hero Section', action: () => scrollToSection('hero'), icon: Navigation },
    { type: 'nav', label: 'Scroll to About Me', action: () => scrollToSection('about'), icon: Navigation },
    { type: 'nav', label: 'Scroll to Skills', action: () => scrollToSection('skills'), icon: Navigation },
    { type: 'nav', label: 'Scroll to Projects', action: () => scrollToSection('projects'), icon: Navigation },
    { type: 'nav', label: 'Scroll to Certifications', action: () => scrollToSection('certificates'), icon: Navigation },
    { type: 'nav', label: 'Scroll to Technical Blog', action: () => scrollToSection('blogs'), icon: Navigation },
    { type: 'nav', label: 'Scroll to Contact Form', action: () => scrollToSection('contact'), icon: Navigation },
    { type: 'action', label: 'Go to Admin Dashboard', action: () => router.push('/admin'), icon: Terminal },
    
    // Fun Actions
    { 
      type: 'action', 
      label: 'Unlock Confetti Sparkles', 
      icon: Sparkles,
      action: () => {
        setIsOpen(false);
        // Load dynamically
        import('canvas-confetti').then((confetti) => {
          confetti.default({
            particleCount: 150,
            spread: 80,
            origin: { y: 0.6 },
            colors: ['#6366f1', '#a855f7', '#10b981']
          });
        }).catch(() => {
          // Fallback if not installed yet or error
        });
      } 
    },

    // Accents
    ...ACCENTS.map((acc) => ({
      type: 'theme',
      label: `Change Theme Accent to ${acc.name}`,
      icon: Palette,
      action: () => selectColor(acc.color, acc.rgb)
    })),

    // Projects
    ...projects.map((p) => ({
      type: 'project',
      label: `View Project: ${p.title}`,
      icon: Monitor,
      action: () => {
        setIsOpen(false);
        router.push(`/projects/${p.id}`);
      }
    })),

    // Blogs
    ...blogs.map((b) => ({
      type: 'blog',
      label: `Read Blog: ${b.title}`,
      icon: Terminal,
      action: () => {
        setIsOpen(false);
        router.push(`/blog/${b.slug}`);
      }
    }))
  ];

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const filteredCommands = commands.filter((c) =>
    c.label.toLowerCase().includes(query.toLowerCase())
  );

  // Navigate using arrows
  useEffect(() => {
    const handleArrowKeys = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % filteredCommands.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredCommands[selectedIndex]) {
          filteredCommands[selectedIndex].action();
        }
      }
    };
    window.addEventListener('keydown', handleArrowKeys);
    return () => window.removeEventListener('keydown', handleArrowKeys);
  }, [isOpen, selectedIndex, filteredCommands]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-99999 flex items-center justify-center p-4">
      <div
        ref={containerRef}
        className="w-full max-w-2xl bg-zinc-950/90 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[80vh] animate-in fade-in zoom-in-95 duration-150"
      >
        {/* Search Input */}
        <div className="flex items-center border-b border-zinc-800 px-4 py-3 gap-3">
          <Search className="w-5 h-5 text-zinc-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Type a command or search (e.g. 'project', 'emerald', 'contact')..."
            className="w-full bg-transparent text-white border-0 outline-none placeholder:text-zinc-500 text-base"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <kbd className="hidden sm:inline-flex h-5 select-none items-center gap-1 rounded border border-zinc-700 bg-zinc-800 px-1.5 font-mono text-[10px] font-medium text-zinc-400">
            ESC
          </kbd>
        </div>

        {/* Results */}
        <div className="overflow-y-auto p-2 flex-1 no-scrollbar">
          {filteredCommands.length === 0 ? (
            <div className="text-center py-8 text-zinc-500 text-sm">No results found. Try another query.</div>
          ) : (
            filteredCommands.map((cmd, idx) => {
              const Icon = cmd.icon;
              const active = idx === selectedIndex;
              return (
                <button
                  key={idx}
                  onClick={cmd.action}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center gap-3 transition-colors ${
                    active ? 'bg-accent/15 text-white border border-accent/20' : 'text-zinc-400 border border-transparent'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-accent' : 'text-zinc-500'}`} />
                  <span className="text-sm font-medium flex-1 truncate">{cmd.label}</span>
                  {active && (
                    <span className="text-xs text-accent font-semibold flex items-center gap-1">
                      Run <Check className="w-3.5 h-3.5" />
                    </span>
                  )}
                </button>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="bg-zinc-900/50 border-t border-zinc-800 px-4 py-2 flex items-center justify-between text-[11px] text-zinc-500 font-mono">
          <div className="flex gap-4">
            <span>↑↓ to navigate</span>
            <span>↵ to select</span>
          </div>
          <span>Press "/" anytime to search</span>
        </div>
      </div>
    </div>
  );
}
