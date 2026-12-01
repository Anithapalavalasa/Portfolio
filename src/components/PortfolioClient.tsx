'use strict';
'use client';

import { useState, useEffect } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Download, 
  ExternalLink, 
  Award, 
  FileText, 
  CheckCircle2, 
  BookOpen, 
  Brain, 
  Code, 
  Database, 
  Server, 
  Cloud, 
  Cpu, 
  ArrowUpRight, 
  Search, 
  Send,
  Calendar,
  Layers,
  Sparkles,
  Terminal,
  ChevronRight
} from 'lucide-react';
import Header from './Header';
import TypingAnimation from './TypingAnimation';
import ProfileCard3D from './ProfileCard3D';
import ParticleBackground from './ParticleBackground';
import CommandPalette from './CommandPalette';
import Chatbot from './Chatbot';

interface PortfolioProps {
  settings: any;
  projects: any[];
  skills: any[];
  experience: any[];
  education: any[];
  blogs: any[];
  certificates: any[];
  achievements: any[];
}

export default function PortfolioClient({
  settings,
  projects: initialProjects,
  skills: initialSkills,
  experience,
  education,
  blogs,
  certificates,
  achievements
}: PortfolioProps) {
  // Page load event logger
  useEffect(() => {
    fetch('/api/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ eventType: 'pageview' })
    }).catch(() => {});
  }, []);

  // Project filter & search state
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [projectSearch, setProjectSearch] = useState('');
  const [filteredProjects, setFilteredProjects] = useState(initialProjects);

  // Skill filter state
  const [selectedSkillCategory, setSelectedSkillCategory] = useState('All');

  // Contact form state
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [formMessage, setFormMessage] = useState('');

  // Extract project categories
  const projectCategories = ['All', ...Array.from(new Set(initialProjects.map((p) => p.category)))];
  
  // Extract skill categories
  const skillCategories = ['All', ...Array.from(new Set(initialSkills.map((s) => s.category)))];

  // Filter projects dynamically
  useEffect(() => {
    let projs = initialProjects;
    if (selectedCategory !== 'All') {
      projs = projs.filter((p) => p.category === selectedCategory);
    }
    if (projectSearch.trim() !== '') {
      const q = projectSearch.toLowerCase();
      projs = projs.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.techStack.some((t: string) => t.toLowerCase().includes(q))
      );
    }
    setFilteredProjects(projs);
  }, [selectedCategory, projectSearch, initialProjects]);

  // Log project clicks
  const handleProjectClick = (projectId: string) => {
    fetch('/api/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ eventType: 'projectview', itemId: projectId })
    }).catch(() => {});
  };

  // Log blog clicks
  const handleBlogClick = (blogId: string) => {
    fetch('/api/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ eventType: 'blogview', itemId: blogId })
    }).catch(() => {});
  };

  // Log resume downloads
  const handleResumeDownload = () => {
    fetch('/api/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ eventType: 'resumedownload' })
    }).catch(() => {});
  };

  // Submit Contact Form
  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      setFormStatus('error');
      setFormMessage('Please fill in all required fields.');
      return;
    }

    setFormStatus('submitting');
    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactForm)
      });
      const data = await res.json();
      if (res.ok) {
        setFormStatus('success');
        setFormMessage('Your message has been sent successfully!');
        setContactForm({ name: '', email: '', subject: '', message: '' });
        
        // Trigger confetti celebration!
        import('canvas-confetti').then((confetti) => {
          confetti.default({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.8 },
            colors: [settings.theme?.accentColor || '#6366f1', '#a855f7', '#030303']
          });
        }).catch(() => {});
      } else {
        setFormStatus('error');
        setFormMessage(data.error || 'Failed to send message.');
      }
    } catch (err) {
      setFormStatus('error');
      setFormMessage('Network error. Please try again.');
    }
  };

  // Category Icon Resolver
  const getSkillCategoryIcon = (category: string) => {
    switch (category) {
      case 'Programming': return <Code className="w-4 h-4" />;
      case 'AI & Machine Learning': return <Cpu className="w-4 h-4" />;
      case 'Frontend': return <Layers className="w-4 h-4" />;
      case 'Backend': return <Server className="w-4 h-4" />;
      case 'Databases': return <Database className="w-4 h-4" />;
      case 'Cloud & DevOps': return <Cloud className="w-4 h-4" />;
      default: return <Brain className="w-4 h-4" />;
    }
  };

  const visibleSections = settings.theme?.sectionsVisibility || {
    hero: true,
    about: true,
    skills: true,
    experience: true,
    projects: true,
    certificates: true,
    blogs: true,
    contact: true,
    chatbot: true
  };

  return (
    <>
      {/* Dynamic Background Gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-accent/5 blur-[120px] pointer-events-none z-0" />
      <div className="absolute top-[30%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-500/5 blur-[120px] pointer-events-none z-0 animate-pulse-glow" />
      <div className="absolute bottom-[10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none z-0" />

      {/* Header */}
      <Header name={settings.name} sectionsVisibility={visibleSections} />

      {/* Command Palette */}
      <CommandPalette projects={initialProjects} blogs={blogs} />

      {/* Chatbot */}
      {visibleSections.chatbot && <Chatbot />}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 flex-1 flex flex-col gap-24 relative z-10">
        
        {/* HERO SECTION */}
        {visibleSections.hero && (
          <section id="hero" className="min-h-[85vh] flex flex-col justify-center py-12 relative">
            <ParticleBackground />
            
            <div className="grid w-full items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(320px,420px)]">
            <div className="max-w-3xl flex flex-col gap-6 relative z-10">
              {/* Sparkles intro */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 w-fit text-xs text-accent font-medium">
                <Sparkles className="w-3.5 h-3.5" /> Welcome to my workspace
              </div>

              {/* Title */}
              <div className="space-y-2">
                <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight">
                  Hi, I'm <span className="accent-gradient">{settings.name || 'Palavalasa Anitha'}</span>
                </h1>
                <h2 className="text-2xl sm:text-3xl font-semibold text-zinc-400">
                  I am a <TypingAnimation words={settings.roles || ['AI & Machine Learning Engineer', 'Full Stack Developer', 'Python & Java Developer']} />
                </h2>
              </div>

              {/* Bio */}
              <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-2xl">
                {settings.bio}
              </p>

              {/* Social and Action Buttons */}
              <div className="flex flex-wrap gap-4 pt-4">
                {settings.resumeUrl && (
                  <a
                    href={settings.resumeUrl}
                    onClick={handleResumeDownload}
                    download
                    className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-white px-5 py-3 rounded-xl font-medium shadow-lg shadow-accent/25 transition-all active:scale-95 cursor-pointer"
                  >
                    <Download className="w-4.5 h-4.5" /> Download Resume
                  </a>
                )}
                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-flex items-center gap-2 bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700 px-5 py-3 rounded-xl font-medium transition-all cursor-pointer"
                >
                  <Mail className="w-4.5 h-4.5" /> Hire Me
                </button>
                <button
                  onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-flex items-center gap-2 bg-zinc-950/60 border border-zinc-900 text-zinc-400 hover:text-white hover:border-zinc-800 px-5 py-3 rounded-xl font-medium transition-all cursor-pointer"
                >
                  View Projects
                </button>
              </div>

              {/* Social links */}
              <div className="flex items-center gap-4.5 pt-4">
                {settings.githubUrl && (
                  <a href={settings.githubUrl} target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-white transition-colors">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
                  </a>
                )}
                {settings.linkedinUrl && (
                  <a href={settings.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-white transition-colors">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
                  </a>
                )}
                {settings.leetcodeUrl && (
                  <a href={settings.leetcodeUrl} target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-white font-semibold text-sm transition-colors">
                    LeetCode
                  </a>
                )}
                {settings.kaggleUrl && (
                  <a href={settings.kaggleUrl} target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-white font-semibold text-sm transition-colors">
                    Kaggle
                  </a>
                )}
              </div>

              {/* Tech Stack Banner */}
              <div className="pt-8">
                <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-3">Core Stack Focus</p>
                <div className="flex flex-wrap gap-2.5">
                  {['PyTorch', 'Python', 'FastAPI', 'Next.js', 'React', 'Java', 'Tailwind', 'Docker'].map((tech) => (
                    <span key={tech} className="text-xs bg-zinc-900/60 border border-zinc-800 text-zinc-300 px-3 py-1.5 rounded-lg font-mono">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <ProfileCard3D
              imageSrc={settings.avatarUrl || '/profile.jpg'}
              name={settings.name}
              role={settings.role}
            />
            </div>
          </section>
        )}

        {/* ABOUT ME SECTION */}
        {visibleSections.about && (
          <section id="about" className="py-12 scroll-mt-20">
            <div className="flex flex-col md:flex-row gap-12 items-start">
              {/* Profile card / Vision */}
              <div className="w-full md:w-1/3 flex flex-col gap-6">
                <h2 className="text-3xl font-bold tracking-tight text-gradient">About Me</h2>
                
                {/* Vision / Mission Card */}
                <div className="glass-card p-6 rounded-2xl space-y-4">
                  <div className="flex items-center gap-2 text-accent font-semibold">
                    <Brain className="w-5 h-5" /> Mission & Vision
                  </div>
                  <div>
                    <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-1">Mission</h4>
                    <p className="text-sm text-zinc-400 leading-relaxed">{settings.aboutMe?.mission}</p>
                  </div>
                  <hr className="border-zinc-800/60" />
                  <div>
                    <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-1">Vision</h4>
                    <p className="text-sm text-zinc-400 leading-relaxed">{settings.aboutMe?.vision}</p>
                  </div>
                </div>

                {/* Values Card */}
                <div className="glass-card p-6 rounded-2xl space-y-3">
                  <div className="text-sm font-semibold text-zinc-200">Core Values</div>
                  <div className="grid grid-cols-2 gap-2">
                    {settings.aboutMe?.values?.map((val: string) => (
                      <span key={val} className="inline-flex items-center gap-1.5 text-xs text-zinc-400 bg-zinc-900/50 border border-zinc-800/40 px-2.5 py-1.5 rounded-lg">
                        <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" /> {val}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Education timeline */}
              <div className="w-full md:w-2/3 space-y-8">
                <div>
                  <h3 className="text-xl font-semibold text-zinc-200 mb-6 flex items-center gap-2">
                    <Award className="w-5 h-5 text-accent" /> Education & Milestones
                  </h3>
                  <div className="border-l border-zinc-800/80 ml-3.5 space-y-8">
                    {education.map((edu) => (
                      <div key={edu.id} className="relative pl-8 group">
                        {/* Timeline dot */}
                        <div className="absolute left-[-5px] top-1.5 w-[10px] h-[10px] rounded-full bg-zinc-800 group-hover:bg-accent border border-bg-dark transition-colors" />
                        
                        <div className="space-y-1">
                          <span className="text-xs font-mono text-accent font-semibold">{edu.startDate} — {edu.endDate}</span>
                          <h4 className="text-lg font-semibold text-white group-hover:text-accent transition-colors">{edu.degree}</h4>
                          <p className="text-sm text-zinc-400">{edu.institution} | <span className="text-xs font-mono text-zinc-500">{edu.location}</span></p>
                          {edu.gpa && <p className="text-xs font-semibold text-zinc-300 pt-1">Academic Rank: CGPA {edu.gpa}</p>}
                          <p className="text-sm text-zinc-500 pt-1 leading-relaxed max-w-xl">{edu.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* SKILLS SECTION */}
        {visibleSections.skills && (
          <section id="skills" className="py-12 scroll-mt-20">
            <div className="flex flex-col gap-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <h2 className="text-3xl font-bold tracking-tight text-gradient mb-2">Technical Engine</h2>
                  <p className="text-sm text-zinc-500 max-w-md">My expertise levels mapped by engineering competencies and domains.</p>
                </div>

                {/* Filter categories */}
                <div className="flex flex-wrap gap-2">
                  {skillCategories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedSkillCategory(cat)}
                      className={`text-xs font-medium px-3.5 py-2 rounded-xl border cursor-pointer transition-colors ${
                        selectedSkillCategory === cat
                          ? 'bg-accent/15 border-accent/30 text-accent font-semibold'
                          : 'bg-zinc-900/40 border-zinc-800 text-zinc-400 hover:text-white'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Skills grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {initialSkills
                  .filter((s) => selectedSkillCategory === 'All' || s.category === selectedSkillCategory)
                  .map((skill) => (
                    <div key={skill.id} className="glass-card p-5 rounded-2xl flex flex-col gap-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="text-accent">
                            {getSkillCategoryIcon(skill.category)}
                          </div>
                          <div>
                            <h4 className="font-semibold text-sm text-white">{skill.name}</h4>
                            <span className="text-[10px] text-zinc-500 font-mono">{skill.category}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="text-xs font-mono text-accent font-semibold">{skill.level}</span>
                          {skill.yearsOfExperience && (
                            <p className="text-[10px] text-zinc-500">{skill.yearsOfExperience} yrs exp</p>
                          )}
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
                        <div
                          className="bg-accent h-full rounded-full transition-all duration-1000 ease-out"
                          style={{ width: `${skill.progress}%` }}
                        />
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </section>
        )}

        {/* EXPERIENCE TIMELINE SECTION */}
        {visibleSections.experience && (
          <section id="experience" className="py-12 scroll-mt-20">
            <div className="max-w-4xl space-y-8">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-gradient mb-2">Experience</h2>
                <p className="text-sm text-zinc-500">Internships, open-source roles, and professional history.</p>
              </div>

              <div className="border-l border-zinc-800 ml-3.5 space-y-12">
                {experience.map((exp) => (
                  <div key={exp.id} className="relative pl-8 group">
                    <div className="absolute left-[-5px] top-1.5 w-[10px] h-[10px] rounded-full bg-zinc-800 group-hover:bg-accent border border-bg-dark transition-colors" />
                    
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="text-xs font-mono text-accent font-semibold">{exp.startDate} — {exp.endDate}</span>
                        <span className="text-[10px] font-mono bg-zinc-900 border border-zinc-800 text-zinc-400 px-2 py-0.5 rounded-full">
                          {exp.type}
                        </span>
                      </div>
                      
                      <h3 className="text-xl font-bold text-white group-hover:text-accent transition-colors">
                        {exp.role}
                      </h3>
                      
                      <p className="text-sm font-semibold text-zinc-300">
                        {exp.organization} | <span className="text-xs font-mono text-zinc-500">{exp.location}</span>
                      </p>

                      <p className="text-sm text-zinc-400 leading-relaxed max-w-3xl pt-1">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* PROJECTS SECTION */}
        {visibleSections.projects && (
          <section id="projects" className="py-12 scroll-mt-20">
            <div className="flex flex-col gap-8">
              {/* Header with Search and Category filters */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <h2 className="text-3xl font-bold tracking-tight text-gradient mb-2">Projects Matrix</h2>
                  <p className="text-sm text-zinc-500">Showcasing deep-learning models, complex APIs, and applications.</p>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  {/* Search */}
                  <div className="relative flex items-center bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm max-w-xs focus-within:border-accent/40 transition-colors">
                    <Search className="w-4 h-4 text-zinc-500 shrink-0 mr-2" />
                    <input
                      type="text"
                      placeholder="Search projects..."
                      className="bg-transparent text-white border-0 outline-none text-xs placeholder:text-zinc-600 w-full"
                      value={projectSearch}
                      onChange={(e) => setProjectSearch(e.target.value)}
                    />
                  </div>

                  {/* Filter Categories */}
                  <div className="flex flex-wrap gap-1.5">
                    {projectCategories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`text-xs font-medium px-3.5 py-2 rounded-xl border cursor-pointer transition-all ${
                          selectedCategory === cat
                            ? 'bg-accent/15 border-accent/30 text-accent'
                            : 'bg-zinc-900/40 border-zinc-800/80 text-zinc-400 hover:text-white'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Projects Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((proj) => (
                  <div
                    key={proj.id}
                    onClick={() => handleProjectClick(proj.id)}
                    className="glass-card rounded-2xl overflow-hidden flex flex-col h-full group"
                  >
                    {/* Placeholder visual image for tech feel */}
                    <div className="h-44 bg-zinc-950 relative overflow-hidden flex items-center justify-center border-b border-zinc-900">
                      {/* Grid background mesh */}
                      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(ellipse_at_center,rgba(var(--accent-rgb),0.3)_0%,rgba(0,0,0,0)_70%)] bg-[size:20px_20px] bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)]" />
                      
                      <div className="text-center space-y-1 z-10">
                        <Terminal className="w-8 h-8 text-accent/60 mx-auto animate-float" />
                        <span className="text-[10px] text-zinc-600 font-mono tracking-widest uppercase block">{proj.category}</span>
                      </div>

                      {/* Status indicator */}
                      <span className="absolute top-3 right-3 text-[9px] font-mono font-semibold uppercase bg-accent/20 border border-accent/30 text-accent px-2 py-0.5 rounded-full">
                        {proj.status}
                      </span>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-2">
                        <h3 className="text-lg font-bold text-white group-hover:text-accent transition-colors flex items-center justify-between gap-2">
                          {proj.title}
                          <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all shrink-0" />
                        </h3>
                        <p className="text-sm text-zinc-400 leading-relaxed line-clamp-3">
                          {proj.shortDescription}
                        </p>
                      </div>

                      {/* Tags */}
                      <div className="space-y-4">
                        <div className="flex flex-wrap gap-1.5">
                          {proj.tags?.slice(0, 4).map((tag: string) => (
                            <span key={tag} className="text-[10px] font-mono bg-zinc-900 border border-zinc-800 text-zinc-500 px-2 py-1 rounded">
                              {tag}
                            </span>
                          ))}
                        </div>

                        {/* Read More button */}
                        <a
                          href={`/projects/${proj.id}`}
                          className="w-full text-center block text-xs font-semibold py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-850 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                        >
                          Deep Dive Specs
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {filteredProjects.length === 0 && (
                <div className="text-center py-12 text-zinc-500 text-sm">No matching projects found. Try adjusting filters or search.</div>
              )}
            </div>
          </section>
        )}

        {/* CERTIFICATES SECTION */}
        {visibleSections.certificates && (
          <section id="certificates" className="py-12 scroll-mt-20">
            <div className="flex flex-col gap-8">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-gradient mb-2">Certifications</h2>
                <p className="text-sm text-zinc-500">Verified credentials from accredited organizations and institutions.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {certificates.map((cert) => (
                  <div key={cert.id} className="glass-card p-6 rounded-2xl flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono text-accent font-semibold">{cert.issueDate}</span>
                      <h3 className="text-base font-bold text-white">{cert.title}</h3>
                      <p className="text-sm text-zinc-400">{cert.organization}</p>
                      {cert.credentialId && (
                        <p className="text-[10px] font-mono text-zinc-500">ID: {cert.credentialId}</p>
                      )}
                    </div>

                    {cert.verificationLink && (
                      <a
                        href={cert.verificationLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-accent font-semibold transition-colors mt-2"
                      >
                        Verify Credential <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* TECHNICAL BLOG SYSTEM */}
        {visibleSections.blogs && (
          <section id="blogs" className="py-12 scroll-mt-20">
            <div className="flex flex-col gap-8">
              <div className="flex items-end justify-between">
                <div>
                  <h2 className="text-3xl font-bold tracking-tight text-gradient mb-2">Technical Blog</h2>
                  <p className="text-sm text-zinc-500">Deep-dives into AI/ML papers, system design patterns, and engineering insights.</p>
                </div>
                <a
                  href="/blog"
                  className="text-xs font-semibold text-zinc-400 hover:text-accent flex items-center gap-1 transition-colors"
                >
                  View All Posts <ChevronRight className="w-4 h-4" />
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {blogs.slice(0, 2).map((blog) => (
                  <div
                    key={blog.id}
                    onClick={() => handleBlogClick(blog.id)}
                    className="glass-card p-6 rounded-2xl flex flex-col justify-between gap-4 cursor-pointer group"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-[10px] font-mono text-zinc-500">
                        <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {blog.date}</span>
                        <span>•</span>
                        <span>{blog.views || 0} views</span>
                      </div>
                      
                      <h3 className="text-lg font-bold text-white group-hover:text-accent transition-colors line-clamp-2">
                        {blog.title}
                      </h3>
                      
                      <p className="text-sm text-zinc-400 leading-relaxed line-clamp-3">
                        {blog.excerpt}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="flex gap-1.5">
                        {blog.tags?.slice(0, 3).map((tag: string) => (
                          <span key={tag} className="text-[9px] font-mono bg-zinc-900 border border-zinc-800 text-zinc-500 px-2 py-0.5 rounded">
                            {tag}
                          </span>
                        ))}
                      </div>
                      
                      <a
                        href={`/blog/${blog.slug}`}
                        className="text-xs font-semibold text-accent group-hover:translate-x-1 transition-transform flex items-center gap-0.5"
                      >
                        Read Article <ChevronRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ACHIEVEMENTS SECTION */}
        {achievements.length > 0 && (
          <section className="py-12">
            <div className="flex flex-col gap-8">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-gradient mb-2">Key Achievements</h2>
                <p className="text-sm text-zinc-500">Contests, awards, and milestones reached.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {achievements.map((ach) => (
                  <div key={ach.id} className="glass-card p-5 rounded-2xl flex flex-col justify-between gap-3">
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-mono text-accent font-semibold">{ach.date}</span>
                      <h3 className="text-base font-bold text-white">{ach.title}</h3>
                      <p className="text-sm text-zinc-400 leading-relaxed">{ach.description}</p>
                    </div>
                    {ach.link && (
                      <a
                        href={ach.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-accent font-semibold transition-colors mt-1"
                      >
                        Verify Links <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CONTACT SECTION */}
        {visibleSections.contact && (
          <section id="contact" className="py-12 scroll-mt-20">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Contact meta */}
              <div className="space-y-6 lg:col-span-1">
                <div>
                  <h2 className="text-3xl font-bold tracking-tight text-gradient mb-2">Let's Connect</h2>
                  <p className="text-sm text-zinc-500">Ready to discuss internships, collaborations, or engineering questions.</p>
                </div>

                <div className="space-y-4 pt-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-accent">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">Email</p>
                      <a href={`mailto:${settings.email}`} className="text-sm text-zinc-300 hover:text-white transition-colors">{settings.email}</a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-accent">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">Phone</p>
                      <a href={`tel:${settings.phone}`} className="text-sm text-zinc-300 hover:text-white transition-colors">{settings.phone}</a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-accent">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">Location</p>
                      <span className="text-sm text-zinc-300">{settings.location}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form */}
              <div className="lg:col-span-2 glass-card p-6 sm:p-8 rounded-2xl">
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="text-xs font-mono text-zinc-400">Your Name *</label>
                      <input
                        id="name"
                        type="text"
                        required
                        placeholder="Anitha Palavalasa"
                        className="w-full bg-zinc-950 border border-zinc-800 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-accent/40 transition-colors"
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-xs font-mono text-zinc-400">Email Address *</label>
                      <input
                        id="email"
                        type="email"
                        required
                        placeholder="anitha@gmail.com"
                        className="w-full bg-zinc-950 border border-zinc-800 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-accent/40 transition-colors"
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="subject" className="text-xs font-mono text-zinc-400">Subject</label>
                    <input
                      id="subject"
                      type="text"
                      placeholder="Opportunity / Collaboration"
                      className="w-full bg-zinc-950 border border-zinc-800 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-accent/40 transition-colors"
                      value={contactForm.subject}
                      onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="message" className="text-xs font-mono text-zinc-400">Message *</label>
                    <textarea
                      id="message"
                      rows={5}
                      required
                      placeholder="Let's build something great..."
                      className="w-full bg-zinc-950 border border-zinc-800 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-accent/40 transition-colors resize-none"
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    />
                  </div>

                  {formStatus === 'error' && (
                    <div className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 px-3 py-2.5 rounded-lg">
                      {formMessage}
                    </div>
                  )}

                  {formStatus === 'success' && (
                    <div className="text-xs text-green-400 bg-green-500/10 border border-green-500/20 px-3 py-2.5 rounded-lg">
                      {formMessage}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={formStatus === 'submitting'}
                    className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover disabled:bg-zinc-900 disabled:text-zinc-600 text-white px-5 py-3.5 rounded-xl font-medium w-full transition-colors cursor-pointer"
                  >
                    {formStatus === 'submitting' ? (
                      'Sending Message...'
                    ) : (
                      <>
                        Send Transmission <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </section>
        )}

      </main>

      {/* FOOTER */}
      <footer className="border-t border-zinc-900 bg-bg-dark/50 relative z-10 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-white">Palavalasa Anitha</p>
            <p className="text-xs text-zinc-500 font-mono">AI & Machine Learning Engineer Portfolio Platform</p>
          </div>
          <p className="text-xs text-zinc-600">
            &copy; {new Date().getFullYear()} Palavalasa Anitha. All rights reserved.
          </p>
          <div className="text-xs text-zinc-500 font-mono flex gap-4">
            <span>Press "Ctrl+K" or "/" to search</span>
          </div>
        </div>
      </footer>
    </>
  );
}
