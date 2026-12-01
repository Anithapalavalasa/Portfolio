'use strict';
'use client';

import { useState, useEffect } from 'react';
import { Menu, X, Terminal, ChevronRight } from 'lucide-react';
import Link from 'next/link';

interface HeaderProps {
  name: string;
  sectionsVisibility: any;
}

export default function Header({ name, sectionsVisibility }: HeaderProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Calculate scroll progress
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }

      // Check if page scrolled
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'about', label: 'About', show: sectionsVisibility.about },
    { id: 'skills', label: 'Skills', show: sectionsVisibility.skills },
    { id: 'experience', label: 'Experience', show: sectionsVisibility.experience },
    { id: 'projects', label: 'Projects', show: sectionsVisibility.projects },
    { id: 'certificates', label: 'Certificates', show: sectionsVisibility.certificates },
    { id: 'blogs', label: 'Blog', show: sectionsVisibility.blogs },
    { id: 'contact', label: 'Contact', show: sectionsVisibility.contact },
  ].filter((link) => link.show);

  const handleLinkClick = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-bg-dark/80 backdrop-blur-md border-b border-zinc-900' : 'bg-transparent'
      }`}
    >
      {/* Scroll Progress Bar */}
      <div
        className="h-[2px] bg-accent transition-all duration-100 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center text-white font-mono font-bold text-base shadow-lg shadow-accent/20 group-hover:scale-105 transition-transform">
              PA
            </div>
            <span className="font-semibold text-lg tracking-tight group-hover:text-white transition-colors">
              {name || 'Palavalasa Anitha'}
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className="text-sm font-medium text-zinc-400 hover:text-white cursor-pointer transition-colors"
              >
                {link.label}
              </button>
            ))}
            <Link
              href="/admin"
              className="text-xs font-mono font-semibold flex items-center gap-1 bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700 px-3.5 py-1.5 rounded-lg transition-all"
            >
              <Terminal className="w-3.5 h-3.5" /> Dashboard
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-4 md:hidden">
            <Link
              href="/admin"
              className="text-xs font-mono bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-white p-2 rounded-lg"
            >
              <Terminal className="w-4 h-4" />
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-zinc-400 hover:text-white p-1"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-bg-dark/95 border-b border-zinc-900 backdrop-blur-lg animate-in fade-in slide-in-from-top-5 duration-200">
          <nav className="px-4 pt-2 pb-6 space-y-3 flex flex-col">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className="text-left py-2 text-base font-medium text-zinc-400 hover:text-white transition-colors flex items-center justify-between border-b border-zinc-900/60"
              >
                {link.label}
                <ChevronRight className="w-4 h-4 text-zinc-600" />
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
