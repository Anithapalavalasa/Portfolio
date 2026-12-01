import { getItem, readTable, writeTable, readDoc } from '@/lib/db';
import { DEFAULT_SETTINGS } from '@/lib/seedData';
import { 
  ArrowLeft, 
  Globe, 
  Cpu, 
  CheckCircle2, 
  AlertTriangle, 
  Lightbulb, 
  Milestone, 
  Award,
  Calendar,
  Users,
  Eye,
  Activity
} from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';

export const dynamic = 'force-dynamic';

interface ProjectPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = await getItem<any>('projects', id);

  if (!project) {
    notFound();
  }

  // Increment view count on the server
  try {
    const projects = await readTable<any>('projects');
    const index = projects.findIndex((p) => String(p.id) === String(id));
    if (index !== -1) {
      if (!projects[index].metrics) projects[index].metrics = {};
      projects[index].metrics.views = (Number(projects[index].metrics.views) || 0) + 1;
      await writeTable('projects', projects);
    }
  } catch (err) {
    // Ignore server log increment errors
  }

  const settings = await readDoc<any>('settings', DEFAULT_SETTINGS);

  return (
    <>
      <Header name={settings.name} sectionsVisibility={{}} />
      
      {/* Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-accent/5 blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-[10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-500/5 blur-[120px] pointer-events-none z-0" />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 relative z-10 flex-1 flex flex-col gap-12">
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors w-fit group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Portfolio
        </Link>

        {/* Title Block */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[10px] font-mono font-semibold uppercase bg-accent/20 border border-accent/30 text-accent px-3 py-1 rounded-full">
              {project.category}
            </span>
            <span className="text-[10px] font-mono font-semibold uppercase bg-zinc-900 border border-zinc-800 text-zinc-400 px-3 py-1 rounded-full">
              {project.status}
            </span>
            {project.awards?.map((award: string) => (
              <span key={award} className="text-[10px] font-mono font-semibold uppercase bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 px-3 py-1 rounded-full flex items-center gap-1">
                <Award className="w-3.5 h-3.5" /> {award}
              </span>
            ))}
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            {project.title}
          </h1>
          
          <p className="text-lg text-zinc-400 leading-relaxed max-w-3xl">
            {project.shortDescription}
          </p>
        </div>

        {/* Project Meta Info Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-5 rounded-2xl bg-zinc-950/60 border border-zinc-900">
          <div className="space-y-1">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> Date</span>
            <p className="text-sm font-semibold text-white">{project.completionDate || 'Ongoing'}</p>
          </div>
          <div className="space-y-1">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest flex items-center gap-1"><Users className="w-3.5 h-3.5" /> Team</span>
            <p className="text-sm font-semibold text-white">{project.teamMembers?.join(', ') || 'Independent'}</p>
          </div>
          <div className="space-y-1">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest flex items-center gap-1"><Eye className="w-3.5 h-3.5" /> Views</span>
            <p className="text-sm font-semibold text-white">{project.metrics?.views || 1} views</p>
          </div>
          <div className="space-y-1">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest flex items-center gap-1"><Activity className="w-3.5 h-3.5" /> Status</span>
            <p className="text-sm font-semibold text-white">{project.status}</p>
          </div>
        </div>

        {/* Actions & Tech Stack */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Tech stack card */}
          <div className="glass-card p-6 rounded-2xl md:col-span-1 space-y-4">
            <h3 className="font-bold text-white text-base">Technology Engine</h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack?.map((tech: string) => (
                <span key={tech} className="text-xs bg-zinc-900 border border-zinc-800 text-zinc-300 px-3 py-1.5 rounded-lg font-mono">
                  {tech}
                </span>
              ))}
            </div>
            
            <hr className="border-zinc-900" />

            <div className="space-y-2.5">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-200 hover:text-white py-3 rounded-xl font-medium text-sm transition-all"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4.5 h-4.5"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg> Code Repository
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white py-3 rounded-xl font-medium text-sm transition-all"
                >
                  <Globe className="w-4.5 h-4.5" /> Live Demonstration
                </a>
              )}
            </div>
          </div>

          {/* Detailed explanation */}
          <div className="md:col-span-2 space-y-6">
            <h3 className="text-xl font-bold text-white">Project Specification</h3>
            <p className="text-sm text-zinc-400 leading-relaxed whitespace-pre-wrap">
              {project.longDescription}
            </p>
          </div>
        </div>

        {/* Problem vs Solution Split */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-card p-6 sm:p-8 rounded-2xl border-red-500/10 hover:border-red-500/20 bg-gradient-to-br from-zinc-950 to-red-950/5">
            <h3 className="text-lg font-bold text-red-400 flex items-center gap-2 mb-3">
              <AlertTriangle className="w-5 h-5" /> The Problem
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">{project.problem}</p>
          </div>

          <div className="glass-card p-6 sm:p-8 rounded-2xl border-green-500/10 hover:border-green-500/20 bg-gradient-to-br from-zinc-950 to-green-950/5">
            <h3 className="text-lg font-bold text-green-400 flex items-center gap-2 mb-3">
              <CheckCircle2 className="w-5 h-5" /> The Solution
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">{project.solution}</p>
          </div>
        </div>

        {/* Metrics Section */}
        {project.metrics && Object.keys(project.metrics).filter(k => k !== 'views').length > 0 && (
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-accent animate-pulse" /> Engineering Metrics
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {Object.entries(project.metrics)
                .filter(([key]) => key !== 'views')
                .map(([key, val]: any) => (
                  <div key={key} className="glass-card p-6 rounded-2xl text-center">
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block mb-1">{key}</span>
                    <span className="text-2xl font-extrabold text-accent">{val}</span>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* Pipeline / Architecture */}
        {project.architecture && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Cpu className="w-5 h-5 text-accent" /> Pipeline Architecture
            </h3>
            <div className="bg-black/85 border border-zinc-900 p-6 rounded-2xl font-mono text-xs overflow-x-auto text-zinc-400 leading-relaxed">
              <div className="flex items-center gap-1.5 text-zinc-600 mb-3 border-b border-zinc-900 pb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                <span className="ml-2 text-[10px] text-zinc-500 uppercase tracking-widest font-sans">Data Flow Engine</span>
              </div>
              <p className="whitespace-pre-wrap">{project.architecture}</p>
            </div>
          </div>
        )}

        {/* Features & Challenges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Features */}
          {project.features && project.features.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-accent" /> Key Features
              </h3>
              <ul className="space-y-2.5">
                {project.features.map((feat: string) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-zinc-400">
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Challenges & Lessons */}
          {(project.challenges?.length > 0 || project.lessons?.length > 0) && (
            <div className="space-y-6">
              {project.challenges && project.challenges.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-amber-500" /> Challenges Faced
                  </h3>
                  <ul className="space-y-2.5">
                    {project.challenges.map((chal: string) => (
                      <li key={chal} className="flex items-start gap-2.5 text-sm text-zinc-400">
                        <AlertTriangle className="w-4 h-4 text-amber-500/80 shrink-0 mt-0.5" />
                        <span>{chal}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.lessons && project.lessons.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-green-400" /> Lessons Learned
                  </h3>
                  <ul className="space-y-2.5">
                    {project.lessons.map((les: string) => (
                      <li key={les} className="flex items-start gap-2.5 text-sm text-zinc-400">
                        <Lightbulb className="w-4 h-4 text-green-400/80 shrink-0 mt-0.5" />
                        <span>{les}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Future Roadmap */}
        {project.improvements && project.improvements.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Milestone className="w-5 h-5 text-accent animate-float" /> Future Improvements
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.improvements.map((imp: string, idx: number) => (
                <div key={idx} className="glass-card p-4 rounded-xl flex items-start gap-3">
                  <div className="w-6 h-6 rounded-lg bg-accent/15 flex items-center justify-center text-accent text-xs font-mono font-bold shrink-0">
                    {idx + 1}
                  </div>
                  <p className="text-sm text-zinc-400">{imp}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </>
  );
}
