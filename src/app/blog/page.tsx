import { readTable, readDoc } from '@/lib/db';
import { DEFAULT_SETTINGS } from '@/lib/seedData';
import Header from '@/components/Header';
import Link from 'next/link';
import { Calendar, Eye, Heart, ArrowLeft, ChevronRight } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function BlogListPage() {
  const blogs = await readTable<any>('blogs');
  const publishedBlogs = blogs.filter((b) => b.published);
  
  // Sort by date descending
  publishedBlogs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const settings = await readDoc<any>('settings', DEFAULT_SETTINGS);

  return (
    <>
      <Header name={settings.name} sectionsVisibility={{}} />

      {/* Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-accent/5 blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-[10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-500/5 blur-[120px] pointer-events-none z-0" />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 relative z-10 flex-1 flex flex-col gap-8">
        {/* Navigation */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors w-fit group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Portfolio
        </Link>

        {/* Title Block */}
        <div className="space-y-2">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-gradient">
            Technical Publications
          </h1>
          <p className="text-zinc-400 max-w-xl text-sm sm:text-base leading-relaxed">
            Exploring concepts in Deep Learning, Large Language Model optimization, and modern Full-Stack development.
          </p>
        </div>

        <hr className="border-zinc-900" />

        {/* Blog Feed */}
        <div className="flex flex-col gap-6">
          {publishedBlogs.length === 0 ? (
            <div className="text-center py-12 text-zinc-500 text-sm">No blog posts published yet. Check back soon!</div>
          ) : (
            publishedBlogs.map((blog) => (
              <Link
                key={blog.id}
                href={`/blog/${blog.slug}`}
                className="glass-card p-6 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 group"
              >
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-3 text-[10px] font-mono text-zinc-500">
                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {blog.date}</span>
                    <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5" /> {blog.views || 0} views</span>
                  </div>
                  
                  <h2 className="text-xl font-bold text-white group-hover:text-accent transition-colors">
                    {blog.title}
                  </h2>
                  
                  <p className="text-sm text-zinc-400 leading-relaxed line-clamp-2 max-w-2xl">
                    {blog.excerpt}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {blog.tags?.map((tag: string) => (
                      <span key={tag} className="text-[10px] font-mono bg-zinc-900 border border-zinc-800 text-zinc-500 px-2 py-0.5 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="text-xs font-semibold text-accent flex items-center gap-1 group-hover:translate-x-1 transition-transform shrink-0">
                  Read Post <ChevronRight className="w-4 h-4" />
                </div>
              </Link>
            ))
          )}
        </div>
      </main>
    </>
  );
}
