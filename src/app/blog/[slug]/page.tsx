import { readTable, writeTable, readDoc } from '@/lib/db';
import { DEFAULT_SETTINGS } from '@/lib/seedData';
import Header from '@/components/Header';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, Eye, Heart, Share2, Tag } from 'lucide-react';

export const dynamic = 'force-dynamic';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

// Custom Markdown Parser Function
function parseMarkdownToReact(content: string) {
  if (!content) return null;
  
  // Split by code blocks
  const parts = content.split(/(```[\s\S]*?```)/g);

  return parts.map((part, index) => {
    if (part.startsWith('```')) {
      const lines = part.split('\n');
      const lang = lines[0].replace('```', '').trim() || 'code';
      const code = lines.slice(1, -1).join('\n');

      return (
        <pre key={index} className="bg-black/90 border border-zinc-900 rounded-xl p-4 my-6 overflow-x-auto font-mono text-[11px] sm:text-xs text-zinc-300 leading-relaxed">
          <div className="flex justify-between text-[9px] text-zinc-500 font-sans border-b border-zinc-900 pb-2 mb-3 uppercase tracking-widest">
            <span>{lang}</span>
          </div>
          <code>{code}</code>
        </pre>
      );
    }

    const lines = part.split('\n');
    return lines.map((line, lIdx) => {
      const cleanLine = line.trim();

      if (cleanLine.startsWith('# ')) {
        return <h1 key={`${index}-${lIdx}`} className="text-2xl sm:text-3xl font-extrabold text-white mt-8 mb-4">{cleanLine.substring(2)}</h1>;
      }
      if (cleanLine.startsWith('## ')) {
        return <h2 key={`${index}-${lIdx}`} className="text-xl sm:text-2xl font-bold text-white mt-7 mb-3 border-b border-zinc-900 pb-1">{cleanLine.substring(3)}</h2>;
      }
      if (cleanLine.startsWith('### ')) {
        return <h3 key={`${index}-${lIdx}`} className="text-lg sm:text-xl font-bold text-white mt-5 mb-2">{cleanLine.substring(4)}</h3>;
      }
      if (cleanLine.startsWith('* ') || cleanLine.startsWith('- ')) {
        return <li key={`${index}-${lIdx}`} className="list-disc list-inside ml-4 my-2 text-zinc-300 text-sm leading-relaxed">{cleanLine.substring(2)}</li>;
      }
      if (cleanLine.startsWith('> ')) {
        return <blockquote key={`${index}-${lIdx}`} className="border-l-4 border-accent bg-zinc-900/40 pl-4 py-3 pr-2 my-5 italic text-zinc-400 text-sm rounded-r-lg">{cleanLine.substring(2)}</blockquote>;
      }
      if (cleanLine.startsWith('1. ')) {
        return <li key={`${index}-${lIdx}`} className="list-decimal list-inside ml-4 my-2 text-zinc-300 text-sm leading-relaxed">{cleanLine.substring(3)}</li>;
      }

      if (!cleanLine) return <div key={`${index}-${lIdx}`} className="h-4" />;

      return (
        <p
          key={`${index}-${lIdx}`}
          className="text-sm sm:text-base text-zinc-300 leading-relaxed my-3"
          dangerouslySetInnerHTML={{
            __html: cleanLine
              .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
              .replace(/\*(.*?)\*/g, '<em>$1</em>')
              .replace(/`(.*?)`/g, '<code class="bg-zinc-900/80 border border-zinc-800/60 text-accent font-mono px-1.5 py-0.5 rounded text-xs">$1</code>')
          }}
        />
      );
    });
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const blogs = await readTable<any>('blogs');
  const blog = blogs.find((b) => b.slug === slug);

  if (!blog) {
    notFound();
  }

  // Increment view count on the server
  try {
    const bIndex = blogs.findIndex((b) => b.slug === slug);
    if (bIndex !== -1) {
      blogs[bIndex].views = (Number(blogs[bIndex].views) || 0) + 1;
      await writeTable('blogs', blogs);
    }
  } catch (err) {
    // Ignore server log errors
  }

  const settings = await readDoc<any>('settings', DEFAULT_SETTINGS);

  return (
    <>
      <Header name={settings.name} sectionsVisibility={{}} />

      {/* Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-accent/5 blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-[10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-500/5 blur-[120px] pointer-events-none z-0" />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 relative z-10 flex-1 flex flex-col gap-8">
        {/* Navigation */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors w-fit group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Blog Feed
        </Link>

        {/* Article Metadata */}
        <article className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-4 text-xs font-mono text-zinc-500">
              <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {blog.date}</span>
              <span>•</span>
              <span className="flex items-center gap-1.5"><Eye className="w-4 h-4" /> {blog.views || 1} views</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              {blog.title}
            </h1>

            <p className="text-base sm:text-lg text-zinc-450 italic border-l-2 border-zinc-800 pl-4 py-1 leading-relaxed">
              {blog.excerpt}
            </p>
          </div>

          <hr className="border-zinc-900" />

          {/* Article Content */}
          <div className="prose prose-invert max-w-none pt-4">
            {parseMarkdownToReact(blog.content)}
          </div>

          <hr className="border-zinc-900 pt-4" />

          {/* Share & Tags footer */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 py-2">
            <div className="flex flex-wrap items-center gap-2 text-zinc-400">
              <Tag className="w-4 h-4 text-zinc-500" />
              <div className="flex gap-1.5">
                {blog.tags?.map((tag: string) => (
                  <span key={tag} className="text-[10px] font-mono bg-zinc-900 border border-zinc-800 text-zinc-400 px-2 py-0.5 rounded">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-zinc-500">Represented by Palavalasa Anitha</span>
            </div>
          </div>
        </article>
      </main>
    </>
  );
}
