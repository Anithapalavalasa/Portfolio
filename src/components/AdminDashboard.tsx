'use strict';
'use client';

import { useState, useEffect } from 'react';
import { 
  Terminal, 
  Settings, 
  Layers, 
  Cpu, 
  Briefcase, 
  BookOpen, 
  Award, 
  Mail, 
  LogOut, 
  Plus, 
  Edit, 
  Trash, 
  Eye, 
  Download, 
  Activity,
  FileText,
  Palette,
  ChevronRight,
  TrendingUp
} from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'analytics' | 'settings' | 'projects' | 'skills' | 'history' | 'blogs' | 'certificates' | 'messages'>('analytics');
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Data states
  const [analytics, setAnalytics] = useState<any>(null);
  const [settings, setSettings] = useState<any>(null);
  const [projects, setProjects] = useState<any[]>([]);
  const [skills, setSkills] = useState<any[]>([]);
  const [experience, setExperience] = useState<any[]>([]);
  const [education, setEducation] = useState<any[]>([]);
  const [achievements, setAchievements] = useState<any[]>([]);
  const [certificates, setCertificates] = useState<any[]>([]);
  const [blogs, setBlogs] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);

  // Editing modal states
  const [editingItem, setEditingItem] = useState<any>(null);
  const [modalType, setModalType] = useState<any>(null); // 'project' | 'skill' | 'experience' | 'education' | 'achievement' | 'certificate' | 'blog' | null
  const [isEditing, setIsEditing] = useState(false);

  // Fetch all data
  const fetchData = async () => {
    setLoading(true);
    try {
      const [
        resAnal,
        resSett,
        resProj,
        resSkil,
        resExp,
        resEdu,
        resAch,
        resCert,
        resBlog,
        resMsg,
      ] = await Promise.all([
        fetch('/api/analytics'),
        fetch('/api/settings'),
        fetch('/api/projects'),
        fetch('/api/skills'),
        fetch('/api/experience'),
        fetch('/api/education'),
        fetch('/api/achievements'),
        fetch('/api/certificates'),
        fetch('/api/blogs?all=true'),
        fetch('/api/messages'),
      ]);

      if (resAnal.ok) setAnalytics(await resAnal.json());
      if (resSett.ok) setSettings(await resSett.json());
      if (resProj.ok) setProjects(await resProj.json());
      if (resSkil.ok) setSkills(await resSkil.json());
      if (resExp.ok) setExperience(await resExp.json());
      if (resEdu.ok) setEducation(await resEdu.json());
      if (resAch.ok) setAchievements(await resAch.json());
      if (resCert.ok) setCertificates(await resCert.json());
      if (resBlog.ok) setBlogs(await resBlog.json());
      if (resMsg.ok) setMessages(await resMsg.json());
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
    router.refresh();
  };

  // CRUD Operations
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!modalType || !editingItem) return;

    let endpoint = `/api/${modalType}s`;
    if (modalType === 'experience') endpoint = '/api/experience';
    if (modalType === 'education') endpoint = '/api/education';
    if (modalType === 'achievement') endpoint = '/api/achievements';
    if (modalType === 'certificate') endpoint = '/api/certificates';
    if (modalType === 'blog') endpoint = '/api/blogs';

    const method = isEditing ? 'PUT' : 'POST';
    const url = isEditing ? `${endpoint}?id=${editingItem.id}` : endpoint;

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingItem),
      });

      if (res.ok) {
        setModalType(null);
        setEditingItem(null);
        fetchData();
      } else {
        const errorData = await res.json();
        alert(errorData.error || 'Failed to save item');
      }
    } catch (err) {
      alert('Save operation failed.');
    }
  };

  const handleDelete = async (type: string, id: string) => {
    if (!confirm('Are you sure you want to delete this item?')) return;

    let endpoint = `/api/${type}s`;
    if (type === 'experience') endpoint = '/api/experience';
    if (type === 'education') endpoint = '/api/education';
    if (type === 'achievement') endpoint = '/api/achievements';
    if (type === 'certificate') endpoint = '/api/certificates';
    if (type === 'blog') endpoint = '/api/blogs';

    try {
      const res = await fetch(`${endpoint}?id=${id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        fetchData();
      } else {
        alert('Failed to delete item');
      }
    } catch (err) {
      alert('Delete operation failed.');
    }
  };

  const handleUpdateSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });
      if (res.ok) {
        alert('Settings updated successfully!');
      } else {
        alert('Failed to update settings');
      }
    } catch (err) {
      alert('Error updating settings');
    }
  };

  // Upload file helper
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, field: string, type: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', type);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (res.ok) {
        const data = await res.json();
        if (field.startsWith('settings.')) {
          const key = field.split('.')[1];
          setSettings((prev: any) => ({ ...prev, [key]: data.url }));
        } else {
          setEditingItem((prev: any) => ({ ...prev, [field]: data.url }));
        }
      } else {
        alert('Upload failed');
      }
    } catch (err) {
      alert('Upload failed');
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-bg-dark min-h-screen text-zinc-400 font-mono text-sm">
        <Terminal className="w-5 h-5 mr-2 animate-spin text-accent" /> Initializing admin dashboard session...
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col md:flex-row min-h-screen bg-zinc-950 text-text-primary">
      {/* SIDEBAR NAVIGATION */}
      <aside className="w-full md:w-64 bg-zinc-950 border-b md:border-b-0 md:border-r border-zinc-900 flex flex-col justify-between shrink-0">
        <div className="p-6 space-y-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center text-white font-mono font-bold text-base shadow-lg shadow-accent/20">
              PA
            </div>
            <div>
              <span className="font-semibold text-sm block">Palavalasa Anitha</span>
              <span className="text-[10px] font-mono text-zinc-500">CONTROL CENTER v1.0</span>
            </div>
          </div>

          <hr className="border-zinc-900" />

          {/* Nav List */}
          <nav className="space-y-1">
            {[
              { id: 'analytics', label: 'Analytics', icon: TrendingUp },
              { id: 'settings', label: 'Settings', icon: Settings },
              { id: 'projects', label: 'Projects', icon: Layers },
              { id: 'skills', label: 'Skills', icon: Cpu },
              { id: 'history', label: 'Timeline History', icon: Briefcase },
              { id: 'blogs', label: 'Blogs', icon: BookOpen },
              { id: 'certificates', label: 'Certificates', icon: Award },
              { id: 'messages', label: `Messages (${messages.filter(m=>m.unread).length})`, icon: Mail },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center gap-3 transition-colors cursor-pointer text-xs font-semibold ${
                    activeTab === tab.id
                      ? 'bg-accent/15 text-accent border border-accent/20'
                      : 'text-zinc-400 hover:bg-zinc-900 hover:text-white border border-transparent'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-6">
          <button
            onClick={handleLogout}
            className="w-full bg-zinc-900 hover:bg-red-950/20 hover:text-red-400 text-zinc-400 py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 border border-zinc-850 hover:border-red-900/30 text-xs font-bold transition-all cursor-pointer"
          >
            <LogOut className="w-4 h-4" /> Log Out Control
          </button>
        </div>
      </aside>

      {/* DASHBOARD CONTENT BODY */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        
        {/* TABS - ANALYTICS */}
        {activeTab === 'analytics' && analytics && (
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-white mb-1">Traffic & Actions</h2>
              <p className="text-xs text-zinc-500 font-mono">Visitor interactions logged across the portfolio platform.</p>
            </div>

            {/* Metric counters */}
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                { label: 'Visitor Pageviews', value: analytics.visitorCount || 0, icon: TrendingUp },
                { label: 'Project Views', value: analytics.projectViews || 0, icon: Layers },
                { label: 'Blog Views', value: analytics.blogViews || 0, icon: BookOpen },
                { label: 'Resume Downloads', value: analytics.resumeDownloads || 0, icon: Download },
                { label: 'Contact Submissions', value: analytics.contactSubmissions || 0, icon: Mail },
              ].map((card, idx) => {
                const Icon = card.icon;
                return (
                  <div key={idx} className="glass-card p-5 rounded-2xl space-y-2">
                    <div className="flex items-center justify-between text-zinc-500">
                      <span className="text-[10px] font-mono uppercase tracking-wider">{card.label}</span>
                      <Icon className="w-4 h-4 text-accent" />
                    </div>
                    <p className="text-3xl font-extrabold text-white">{card.value}</p>
                  </div>
                );
              })}
            </div>

            {/* Custom SVG line chart of past 30 days */}
            <div className="glass-card p-6 rounded-2xl space-y-4">
              <h3 className="text-sm font-semibold text-zinc-200">Pageviews History (Past 30 Days)</h3>
              {analytics.timeline && analytics.timeline.length > 0 ? (
                <div className="h-48 w-full pt-4">
                  {/* Basic responsive SVG graph */}
                  <svg className="w-full h-full overflow-visible" viewBox="0 0 600 120" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.2"/>
                        <stop offset="100%" stopColor="var(--accent)" stopOpacity="0"/>
                      </linearGradient>
                    </defs>
                    {(() => {
                      const dataPoints = analytics.timeline.map((t: any) => t.pageviews || 0);
                      const maxVal = Math.max(...dataPoints, 5);
                      const points = analytics.timeline.map((t: any, i: number) => {
                        const x = (i / (analytics.timeline.length - 1)) * 600;
                        const y = 110 - ((t.pageviews || 0) / maxVal) * 100;
                        return { x, y };
                      });
                      const pathD = points.map((p: any, i: number) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
                      const areaD = `${pathD} L ${points[points.length - 1].x} 110 L ${points[0].x} 110 Z`;

                      return (
                        <>
                          <path d={areaD} fill="url(#chartGradient)" />
                          <path d={pathD} fill="none" stroke="var(--accent)" strokeWidth="2" />
                          {points.map((p: any, idx: number) => (
                            <circle
                              key={idx}
                              cx={p.x}
                              cy={p.y}
                              r="3"
                              className="fill-zinc-950 stroke-accent stroke-2 hover:r-5 transition-all cursor-pointer"
                            >
                              <title>{`${analytics.timeline[idx].date}: ${dataPoints[idx]} views`}</title>
                            </circle>
                          ))}
                        </>
                      );
                    })()}
                  </svg>
                </div>
              ) : (
                <div className="text-center py-12 text-zinc-600 text-xs font-mono">No timeline history recorded yet.</div>
              )}
            </div>
          </div>
        )}

        {/* TABS - SETTINGS */}
        {activeTab === 'settings' && settings && (
          <div className="space-y-6 max-w-3xl">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-white mb-1">Global Configuration</h2>
              <p className="text-xs text-zinc-500 font-mono">Customize the landing copy, links, styling colors, and features.</p>
            </div>

            <form onSubmit={handleUpdateSettings} className="space-y-6">
              {/* Profile Bio Fields */}
              <div className="glass-card p-6 rounded-2xl space-y-4">
                <h3 className="text-sm font-semibold text-zinc-200">About Me Info</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-zinc-500">Name</label>
                    <input
                      type="text"
                      className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none focus:border-accent/40"
                      value={settings.name || ''}
                      onChange={(e) => setSettings({ ...settings, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-zinc-500">Email Address</label>
                    <input
                      type="email"
                      className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none focus:border-accent/40"
                      value={settings.email || ''}
                      onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-zinc-500">Phone</label>
                    <input
                      type="text"
                      className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none focus:border-accent/40"
                      value={settings.phone || ''}
                      onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-zinc-500">Location</label>
                    <input
                      type="text"
                      className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none focus:border-accent/40"
                      value={settings.location || ''}
                      onChange={(e) => setSettings({ ...settings, location: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono text-zinc-500">Bio Summary</label>
                  <textarea
                    rows={3}
                    className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none focus:border-accent/40 resize-none"
                    value={settings.bio || ''}
                    onChange={(e) => setSettings({ ...settings, bio: e.target.value })}
                  />
                </div>
              </div>

              {/* Theme customizer */}
              <div className="glass-card p-6 rounded-2xl space-y-4">
                <h3 className="text-sm font-semibold text-zinc-200">Theme Styling</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-zinc-500 flex items-center gap-1"><Palette className="w-3.5 h-3.5" /> Accent Color (Hex)</label>
                    <input
                      type="text"
                      className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none focus:border-accent/40"
                      value={settings.theme?.accentColor || ''}
                      onChange={(e) => setSettings({ 
                        ...settings, 
                        theme: { ...settings.theme, accentColor: e.target.value } 
                      })}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-zinc-500">Font Family</label>
                    <select
                      className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none focus:border-accent/40"
                      value={settings.theme?.fontFamily || 'Inter'}
                      onChange={(e) => setSettings({ 
                        ...settings, 
                        theme: { ...settings.theme, fontFamily: e.target.value } 
                      })}
                    >
                      {['Inter', 'Outfit', 'Space Grotesk', 'Orbitron', 'Fira Code'].map((font) => (
                        <option key={font} value={font}>{font}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-zinc-500">Upload Resume (PDF)</label>
                    <input
                      type="file"
                      accept=".pdf"
                      className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-2 py-1.5 text-xs outline-none"
                      onChange={(e) => handleFileUpload(e, 'settings.resumeUrl', 'resume')}
                    />
                    {settings.resumeUrl && (
                      <p className="text-[10px] text-accent truncate pt-1">{settings.resumeUrl}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Integration keys */}
              <div className="glass-card p-6 rounded-2xl space-y-4">
                <h3 className="text-sm font-semibold text-zinc-200">AI Integrations</h3>
                <div className="space-y-1">
                  <label className="text-xs font-mono text-zinc-500">Gemini Developer API Key</label>
                  <input
                    type="password"
                    placeholder="AIzaSy..."
                    className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none focus:border-accent/40"
                    value={settings.geminiApiKey || ''}
                    onChange={(e) => setSettings({ ...settings, geminiApiKey: e.target.value })}
                  />
                  <p className="text-[9px] text-zinc-600 pt-0.5">Key is securely signed and used server-side only. If blank, Chatbot defaults to smart rules.</p>
                </div>
              </div>

              <button
                type="submit"
                className="bg-accent hover:bg-accent-hover text-white px-5 py-3 rounded-xl font-bold text-xs shadow-lg transition-all cursor-pointer"
              >
                Save Configurations
              </button>
            </form>
          </div>
        )}

        {/* TABS - PROJECTS */}
        {activeTab === 'projects' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-white mb-1">Projects Manager</h2>
                <p className="text-xs text-zinc-500 font-mono">Create, update, and sort project showcases.</p>
              </div>
              <button
                onClick={() => {
                  setIsEditing(false);
                  setEditingItem({
                    title: '',
                    category: 'AI & Machine Learning',
                    status: 'Completed',
                    shortDescription: '',
                    longDescription: '',
                    problem: '',
                    solution: '',
                    architecture: '',
                    techStack: [],
                    screenshots: [],
                    features: [],
                    challenges: [],
                    lessons: [],
                    improvements: [],
                    metrics: { views: 0 }
                  });
                  setModalType('project');
                }}
                className="bg-accent hover:bg-accent-hover text-white px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add Project
              </button>
            </div>

            {/* List */}
            <div className="grid grid-cols-1 gap-3">
              {projects.map((proj) => (
                <div key={proj.id} className="glass-card p-5 rounded-2xl flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-bold text-sm text-white">{proj.title}</h3>
                    <p className="text-xs text-zinc-400 truncate max-w-md">{proj.shortDescription}</p>
                    <div className="flex gap-2 mt-1.5">
                      <span className="text-[9px] font-mono bg-zinc-900 text-zinc-500 px-2 py-0.5 rounded">{proj.category}</span>
                      <span className="text-[9px] font-mono bg-accent/15 text-accent px-2 py-0.5 rounded">{proj.status}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setIsEditing(true);
                        setEditingItem(proj);
                        setModalType('project');
                      }}
                      className="bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white p-2 rounded-xl"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete('project', proj.id)}
                      className="bg-zinc-900 border border-zinc-850 hover:border-red-900/30 text-zinc-400 hover:text-red-400 p-2 rounded-xl"
                    >
                      <Trash className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TABS - SKILLS */}
        {activeTab === 'skills' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-white mb-1">Skills Config</h2>
                <p className="text-xs text-zinc-500 font-mono">Manage competencies, categories, progress values.</p>
              </div>
              <button
                onClick={() => {
                  setIsEditing(false);
                  setEditingItem({ name: '', category: 'Programming', level: 'Advanced', progress: 80, yearsOfExperience: 1 });
                  setModalType('skill');
                }}
                className="bg-accent hover:bg-accent-hover text-white px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add Skill
              </button>
            </div>

            {/* Table layout */}
            <div className="glass-card rounded-2xl overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-zinc-900/40 text-zinc-500 font-mono uppercase tracking-wider border-b border-zinc-900">
                  <tr>
                    <th className="p-4">Name</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Level</th>
                    <th className="p-4">Progress</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-900 text-zinc-350">
                  {skills.map((sk) => (
                    <tr key={sk.id} className="hover:bg-zinc-900/10">
                      <td className="p-4 font-semibold text-white">{sk.name}</td>
                      <td className="p-4">{sk.category}</td>
                      <td className="p-4">{sk.level}</td>
                      <td className="p-4 font-mono">{sk.progress}%</td>
                      <td className="p-4 text-right space-x-1.5">
                        <button
                          onClick={() => {
                            setIsEditing(true);
                            setEditingItem(sk);
                            setModalType('skill');
                          }}
                          className="bg-zinc-950 border border-zinc-800 text-zinc-300 p-1.5 rounded-lg"
                        >
                          <Edit className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => handleDelete('skill', sk.id)}
                          className="bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-red-400 p-1.5 rounded-lg"
                        >
                          <Trash className="w-3 h-3" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TABS - TIMELINE HISTORY */}
        {activeTab === 'history' && (
          <div className="space-y-8">
            {/* Experience */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Professional Experience</h3>
                  <p className="text-xs text-zinc-500">Internships, research projects, open-source work.</p>
                </div>
                <button
                  onClick={() => {
                    setIsEditing(false);
                    setEditingItem({ role: '', organization: '', location: '', startDate: '', endDate: '', description: '', type: 'Internship' });
                    setModalType('experience');
                  }}
                  className="bg-accent hover:bg-accent-hover text-white px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Experience
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {experience.map((exp) => (
                  <div key={exp.id} className="glass-card p-4 rounded-xl flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-sm text-white">{exp.role}</h4>
                      <p className="text-xs text-zinc-400">{exp.organization} | <span className="font-mono text-zinc-500">{exp.startDate} - {exp.endDate}</span></p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => {
                          setIsEditing(true);
                          setEditingItem(exp);
                          setModalType('experience');
                        }}
                        className="bg-zinc-950 border border-zinc-800 text-zinc-300 p-1.5 rounded-lg"
                      >
                        <Edit className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => handleDelete('experience', exp.id)}
                        className="bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-red-400 p-1.5 rounded-lg"
                      >
                        <Trash className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-t border-zinc-900 pt-6">
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Academic Education</h3>
                  <p className="text-xs text-zinc-500">Degree models and milestones.</p>
                </div>
                <button
                  onClick={() => {
                    setIsEditing(false);
                    setEditingItem({ degree: '', institution: '', location: '', startDate: '', endDate: '', description: '', gpa: '' });
                    setModalType('education');
                  }}
                  className="bg-accent hover:bg-accent-hover text-white px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Education
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {education.map((edu) => (
                  <div key={edu.id} className="glass-card p-4 rounded-xl flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-sm text-white">{edu.degree}</h4>
                      <p className="text-xs text-zinc-400">{edu.institution} | <span className="font-mono text-zinc-500">{edu.startDate} - {edu.endDate}</span></p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => {
                          setIsEditing(true);
                          setEditingItem(edu);
                          setModalType('education');
                        }}
                        className="bg-zinc-950 border border-zinc-800 text-zinc-300 p-1.5 rounded-lg"
                      >
                        <Edit className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => handleDelete('education', edu.id)}
                        className="bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-red-400 p-1.5 rounded-lg"
                      >
                        <Trash className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TABS - BLOGS */}
        {activeTab === 'blogs' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-white mb-1">Publications & Articles</h2>
                <p className="text-xs text-zinc-500 font-mono">Compose technical articles in markdown syntax.</p>
              </div>
              <button
                onClick={() => {
                  setIsEditing(false);
                  setEditingItem({ title: '', slug: '', excerpt: '', content: '', tags: [], published: true });
                  setModalType('blog');
                }}
                className="bg-accent hover:bg-accent-hover text-white px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Compose Post
              </button>
            </div>

            {/* List */}
            <div className="grid grid-cols-1 gap-3">
              {blogs.map((b) => (
                <div key={b.id} className="glass-card p-5 rounded-2xl flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-sm text-white">{b.title}</h3>
                    <p className="text-[10px] font-mono text-zinc-500">slug: {b.slug} | date: {b.date}</p>
                    <div className="flex gap-2 mt-1.5">
                      <span className={`text-[9px] font-mono px-2 py-0.5 rounded ${b.published ? 'bg-green-500/10 text-green-400':'bg-zinc-900 text-zinc-500'}`}>
                        {b.published ? 'Published' : 'Draft'}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setIsEditing(true);
                        setEditingItem(b);
                        setModalType('blog');
                      }}
                      className="bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white p-2 rounded-xl"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete('blog', b.id)}
                      className="bg-zinc-900 border border-zinc-850 hover:border-red-900/30 text-zinc-400 hover:text-red-400 p-2 rounded-xl"
                    >
                      <Trash className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TABS - CERTIFICATES */}
        {activeTab === 'certificates' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-white mb-1">Certifications & Achievements</h2>
                <p className="text-xs text-zinc-500 font-mono">Verify certifications credentials.</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setIsEditing(false);
                    setEditingItem({ title: '', organization: '', issueDate: '', credentialId: '', verificationLink: '', category: 'AI & Machine Learning' });
                    setModalType('certificate');
                  }}
                  className="bg-accent hover:bg-accent-hover text-white px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Certificate
                </button>
                <button
                  onClick={() => {
                    setIsEditing(false);
                    setEditingItem({ title: '', description: '', date: '', category: 'Coding', link: '' });
                    setModalType('achievement');
                  }}
                  className="bg-zinc-900 border border-zinc-850 text-zinc-400 hover:text-white px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Achievement
                </button>
              </div>
            </div>

            {/* List Certificates */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-zinc-300">Certificates</h3>
              <div className="grid grid-cols-1 gap-3">
                {certificates.map((cert) => (
                  <div key={cert.id} className="glass-card p-4 rounded-xl flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-sm text-white">{cert.title}</h4>
                      <p className="text-xs text-zinc-400">{cert.organization} | <span className="font-mono text-zinc-500">{cert.issueDate}</span></p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => {
                          setIsEditing(true);
                          setEditingItem(cert);
                          setModalType('certificate');
                        }}
                        className="bg-zinc-950 border border-zinc-800 text-zinc-300 p-1.5 rounded-lg"
                      >
                        <Edit className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => handleDelete('certificate', cert.id)}
                        className="bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-red-400 p-1.5 rounded-lg"
                      >
                        <Trash className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* List Achievements */}
            <div className="space-y-4 pt-6 border-t border-zinc-900">
              <h3 className="text-sm font-semibold text-zinc-300">Achievements</h3>
              <div className="grid grid-cols-1 gap-3">
                {achievements.map((ach) => (
                  <div key={ach.id} className="glass-card p-4 rounded-xl flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-sm text-white">{ach.title}</h4>
                      <p className="text-xs text-zinc-400">{ach.description} | <span className="font-mono text-zinc-500">{ach.date}</span></p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => {
                          setIsEditing(true);
                          setEditingItem(ach);
                          setModalType('achievement');
                        }}
                        className="bg-zinc-950 border border-zinc-800 text-zinc-300 p-1.5 rounded-lg"
                      >
                        <Edit className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => handleDelete('achievement', ach.id)}
                        className="bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-red-400 p-1.5 rounded-lg"
                      >
                        <Trash className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TABS - MESSAGES INBOX */}
        {activeTab === 'messages' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-white mb-1">Messages Inbox</h2>
              <p className="text-xs text-zinc-500 font-mono">Contact requests submitted by visitors.</p>
            </div>

            {/* List messages */}
            <div className="grid grid-cols-1 gap-4">
              {messages.length === 0 ? (
                <div className="text-center py-12 text-zinc-650 text-xs font-mono">Inbox empty. No transmissions logged yet.</div>
              ) : (
                messages.map((msg) => (
                  <div key={msg.id} className="glass-card p-5 rounded-2xl flex flex-col gap-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-sm text-white flex items-center gap-2">
                          {msg.subject}
                          {msg.unread && (
                            <span className="w-2 h-2 bg-accent rounded-full" />
                          )}
                        </h3>
                        <p className="text-xs text-zinc-400">{msg.name} ({msg.email})</p>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] font-mono text-zinc-500 block">{new Date(msg.date).toLocaleString()}</span>
                        <button
                          onClick={() => handleDelete('message', msg.id)}
                          className="text-zinc-500 hover:text-red-400 text-[10px] font-semibold mt-1 cursor-pointer transition-colors"
                        >
                          Archive Message
                        </button>
                      </div>
                    </div>
                    <p className="text-xs text-zinc-300 leading-relaxed bg-zinc-950/40 p-3.5 rounded-xl border border-zinc-900">
                      {msg.message}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* EDITING FORMS MODAL DIALOGS */}
        {modalType && editingItem && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-99999 flex items-center justify-center p-4">
            <div className="w-full max-w-2xl bg-zinc-950 border border-zinc-850 rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
              {/* Header */}
              <div className="px-6 py-4 bg-zinc-900 border-b border-zinc-900 flex justify-between items-center text-white">
                <h3 className="font-bold text-sm">{isEditing ? 'Modify Item' : 'Register New Item'} ({modalType})</h3>
                <button
                  onClick={() => {
                    setModalType(null);
                    setEditingItem(null);
                  }}
                  className="text-zinc-500 hover:text-white font-mono text-sm cursor-pointer"
                >
                  [ESC]
                </button>
              </div>

              {/* Form container */}
              <form onSubmit={handleSave} className="overflow-y-auto p-6 space-y-4 flex-1 no-scrollbar">
                
                {/* PROJECT FORM */}
                {modalType === 'project' && (
                  <>
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-zinc-500">Project Title *</label>
                      <input
                        type="text"
                        required
                        className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none focus:border-accent/40"
                        value={editingItem.title || ''}
                        onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-500">Category *</label>
                        <select
                          className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none focus:border-accent/40"
                          value={editingItem.category || 'AI & Machine Learning'}
                          onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                        >
                          <option value="AI & Machine Learning">AI & Machine Learning</option>
                          <option value="Full Stack">Full Stack</option>
                          <option value="Research & Scripting">Research & Scripting</option>
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-500">Project Status</label>
                        <select
                          className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none"
                          value={editingItem.status || 'Completed'}
                          onChange={(e) => setEditingItem({ ...editingItem, status: e.target.value })}
                        >
                          <option value="Completed">Completed</option>
                          <option value="Ongoing">Ongoing</option>
                          <option value="Concept">Concept</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-zinc-500">Short Summary *</label>
                      <input
                        type="text"
                        required
                        className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none focus:border-accent/40"
                        value={editingItem.shortDescription || ''}
                        onChange={(e) => setEditingItem({ ...editingItem, shortDescription: e.target.value })}
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-zinc-500">Detailed Description *</label>
                      <textarea
                        rows={4}
                        required
                        className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none focus:border-accent/40 resize-none"
                        value={editingItem.longDescription || ''}
                        onChange={(e) => setEditingItem({ ...editingItem, longDescription: e.target.value })}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-500">Problem Statement</label>
                        <textarea
                          rows={2}
                          className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none resize-none"
                          value={editingItem.problem || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, problem: e.target.value })}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-500">Solution Implemented</label>
                        <textarea
                          rows={2}
                          className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none resize-none"
                          value={editingItem.solution || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, solution: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-zinc-500">Architecture Diagram / Pipe Description</label>
                      <textarea
                        rows={2}
                        className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none font-mono resize-none"
                        value={editingItem.architecture || ''}
                        onChange={(e) => setEditingItem({ ...editingItem, architecture: e.target.value })}
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-500">Tech Stack (comma split)</label>
                        <input
                          type="text"
                          placeholder="Python, PyTorch..."
                          className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none"
                          value={editingItem.techStack?.join(', ') || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, techStack: e.target.value.split(',').map(s=>s.trim()).filter(Boolean) })}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-500">Features (comma split)</label>
                        <input
                          type="text"
                          className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none"
                          value={editingItem.features?.join(', ') || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, features: e.target.value.split(',').map(s=>s.trim()).filter(Boolean) })}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-500">Roadmap (comma split)</label>
                        <input
                          type="text"
                          className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none"
                          value={editingItem.improvements?.join(', ') || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, improvements: e.target.value.split(',').map(s=>s.trim()).filter(Boolean) })}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-500">GitHub Url</label>
                        <input
                          type="text"
                          className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none"
                          value={editingItem.githubUrl || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, githubUrl: e.target.value })}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-500">Live Demo Url</label>
                        <input
                          type="text"
                          className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none"
                          value={editingItem.liveUrl || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, liveUrl: e.target.value })}
                        />
                      </div>
                    </div>
                  </>
                )}

                {/* SKILL FORM */}
                {modalType === 'skill' && (
                  <>
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-zinc-500">Skill Name *</label>
                      <input
                        type="text"
                        required
                        className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none focus:border-accent/40"
                        value={editingItem.name || ''}
                        onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-500">Category *</label>
                        <select
                          className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none focus:border-accent/40"
                          value={editingItem.category || 'Programming'}
                          onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                        >
                          <option value="Programming">Programming</option>
                          <option value="AI & Machine Learning">AI & Machine Learning</option>
                          <option value="Frontend">Frontend</option>
                          <option value="Backend">Backend</option>
                          <option value="Databases">Databases</option>
                          <option value="Cloud & DevOps">Cloud & DevOps</option>
                          <option value="Tools">Tools</option>
                          <option value="Operating Systems">Operating Systems</option>
                          <option value="Soft Skills">Soft Skills</option>
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-500">Expertise Level</label>
                        <select
                          className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none"
                          value={editingItem.level || 'Advanced'}
                          onChange={(e) => setEditingItem({ ...editingItem, level: e.target.value })}
                        >
                          <option value="Beginner">Beginner</option>
                          <option value="Intermediate">Intermediate</option>
                          <option value="Advanced">Advanced</option>
                          <option value="Expert">Expert</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-500">Progress Bar Percent (0-100) *</label>
                        <input
                          type="number"
                          required
                          min="0"
                          max="100"
                          className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none"
                          value={editingItem.progress || 80}
                          onChange={(e) => setEditingItem({ ...editingItem, progress: Number(e.target.value) })}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-500">Years of Experience</label>
                        <input
                          type="number"
                          step="0.5"
                          min="0"
                          className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none"
                          value={editingItem.yearsOfExperience || 1}
                          onChange={(e) => setEditingItem({ ...editingItem, yearsOfExperience: Number(e.target.value) })}
                        />
                      </div>
                    </div>
                  </>
                )}

                {/* EXPERIENCE FORM */}
                {modalType === 'experience' && (
                  <>
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-zinc-500">Role / Position *</label>
                      <input
                        type="text"
                        required
                        className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none"
                        value={editingItem.role || ''}
                        onChange={(e) => setEditingItem({ ...editingItem, role: e.target.value })}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-500">Organization Name *</label>
                        <input
                          type="text"
                          required
                          className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none"
                          value={editingItem.organization || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, organization: e.target.value })}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-500">Type</label>
                        <select
                          className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none"
                          value={editingItem.type || 'Internship'}
                          onChange={(e) => setEditingItem({ ...editingItem, type: e.target.value })}
                        >
                          <option value="Internship">Internship</option>
                          <option value="Freelancing">Freelancing</option>
                          <option value="Open Source">Open Source</option>
                          <option value="Research">Research</option>
                        </select>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-500">Start Date (e.g. 2026-01)</label>
                        <input
                          type="text"
                          placeholder="2026-01"
                          className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none"
                          value={editingItem.startDate || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, startDate: e.target.value })}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-500">End Date (or 'Present')</label>
                        <input
                          type="text"
                          placeholder="Present"
                          className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none"
                          value={editingItem.endDate || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, endDate: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-zinc-500">Description Summary *</label>
                      <textarea
                        rows={3}
                        required
                        className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none resize-none"
                        value={editingItem.description || ''}
                        onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                      />
                    </div>
                  </>
                )}

                {/* EDUCATION FORM */}
                {modalType === 'education' && (
                  <>
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-zinc-500">Degree / Focus *</label>
                      <input
                        type="text"
                        required
                        className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none"
                        value={editingItem.degree || ''}
                        onChange={(e) => setEditingItem({ ...editingItem, degree: e.target.value })}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-500">Institution *</label>
                        <input
                          type="text"
                          required
                          className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none"
                          value={editingItem.institution || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, institution: e.target.value })}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-500">Location</label>
                        <input
                          type="text"
                          className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none"
                          value={editingItem.location || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, location: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-500">Start Date</label>
                        <input
                          type="text"
                          className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none"
                          value={editingItem.startDate || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, startDate: e.target.value })}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-500">End Date</label>
                        <input
                          type="text"
                          className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none"
                          value={editingItem.endDate || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, endDate: e.target.value })}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-500">GPA Rank</label>
                        <input
                          type="text"
                          placeholder="9.1 / 10"
                          className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none"
                          value={editingItem.gpa || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, gpa: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-zinc-500">Milestones Details</label>
                      <textarea
                        rows={3}
                        className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none resize-none"
                        value={editingItem.description || ''}
                        onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                      />
                    </div>
                  </>
                )}

                {/* BLOG FORM */}
                {modalType === 'blog' && (
                  <>
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-zinc-500">Article Title *</label>
                      <input
                        type="text"
                        required
                        className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none"
                        value={editingItem.title || ''}
                        onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-500">Slug (optional)</label>
                        <input
                          type="text"
                          className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none"
                          value={editingItem.slug || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, slug: e.target.value })}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-500">Tags (comma split)</label>
                        <input
                          type="text"
                          className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none"
                          value={editingItem.tags?.join(', ') || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, tags: e.target.value.split(',').map(s=>s.trim()).filter(Boolean) })}
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-zinc-500">Excerpt / Intro Summary *</label>
                      <input
                        type="text"
                        required
                        className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none"
                        value={editingItem.excerpt || ''}
                        onChange={(e) => setEditingItem({ ...editingItem, excerpt: e.target.value })}
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-zinc-500">Content (Markdown Syntax) *</label>
                      <textarea
                        rows={8}
                        required
                        className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs font-mono outline-none resize-none"
                        value={editingItem.content || ''}
                        onChange={(e) => setEditingItem({ ...editingItem, content: e.target.value })}
                      />
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="published"
                        className="w-4 h-4 text-accent bg-zinc-900 border-zinc-800 rounded"
                        checked={editingItem.published ?? true}
                        onChange={(e) => setEditingItem({ ...editingItem, published: e.target.checked })}
                      />
                      <label htmlFor="published" className="text-xs text-zinc-300">Publish immediately</label>
                    </div>
                  </>
                )}

                {/* CERTIFICATE FORM */}
                {modalType === 'certificate' && (
                  <>
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-zinc-500">Certification Name *</label>
                      <input
                        type="text"
                        required
                        className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none"
                        value={editingItem.title || ''}
                        onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-500">Organization Name *</label>
                        <input
                          type="text"
                          required
                          className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none"
                          value={editingItem.organization || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, organization: e.target.value })}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-500">Issue Date *</label>
                        <input
                          type="text"
                          required
                          placeholder="2025-06"
                          className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none"
                          value={editingItem.issueDate || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, issueDate: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-500">Credential ID</label>
                        <input
                          type="text"
                          className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none"
                          value={editingItem.credentialId || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, credentialId: e.target.value })}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-500">Verification Link</label>
                        <input
                          type="text"
                          className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none"
                          value={editingItem.verificationLink || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, verificationLink: e.target.value })}
                        />
                      </div>
                    </div>
                  </>
                )}

                {/* ACHIEVEMENT FORM */}
                {modalType === 'achievement' && (
                  <>
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-zinc-500">Achievement Title *</label>
                      <input
                        type="text"
                        required
                        className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none"
                        value={editingItem.title || ''}
                        onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-500">Category *</label>
                        <select
                          className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none"
                          value={editingItem.category || 'Coding'}
                          onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                        >
                          <option value="Coding">Coding</option>
                          <option value="Hackathon">Hackathon</option>
                          <option value="Certification">Certification</option>
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-500">Date *</label>
                        <input
                          type="text"
                          required
                          placeholder="2026-04"
                          className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none"
                          value={editingItem.date || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, date: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-zinc-500">Description Summary *</label>
                      <textarea
                        rows={3}
                        required
                        className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none resize-none"
                        value={editingItem.description || ''}
                        onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-zinc-500">Verification / Reference Link</label>
                      <input
                        type="text"
                        className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3.5 py-2 text-xs outline-none"
                        value={editingItem.link || ''}
                        onChange={(e) => setEditingItem({ ...editingItem, link: e.target.value })}
                      />
                    </div>
                  </>
                )}

                {/* Footer action buttons */}
                <div className="pt-4 flex items-center justify-end gap-3 border-t border-zinc-900">
                  <button
                    type="button"
                    onClick={() => {
                      setModalType(null);
                      setEditingItem(null);
                    }}
                    className="bg-zinc-900 border border-zinc-850 hover:bg-zinc-800 text-zinc-400 py-2.5 px-4 rounded-xl text-xs font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-accent hover:bg-accent-hover text-white py-2.5 px-4 rounded-xl text-xs font-bold"
                  >
                    Confirm Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
