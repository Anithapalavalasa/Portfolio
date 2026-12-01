import { MetadataRoute } from 'next';
import { readTable } from '@/lib/db';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Use a fallback domain if site URL is not configured
  const baseUrl = 'https://palavalasa-anitha.vercel.app';

  try {
    const projects = await readTable<any>('projects');
    const blogs = await readTable<any>('blogs');

    const projectUrls = projects.map((p) => ({
      url: `${baseUrl}/projects/${p.id}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    }));

    const blogUrls = blogs
      .filter((b) => b.published)
      .map((b) => ({
        url: `${baseUrl}/blog/${b.slug}`,
        lastModified: new Date(b.date || Date.now()),
        changeFrequency: 'weekly' as const,
        priority: 0.7,
      }));

    return [
      {
        url: baseUrl,
        lastModified: new Date(),
        changeFrequency: 'daily' as const,
        priority: 1.0,
      },
      {
        url: `${baseUrl}/blog`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.9,
      },
      ...projectUrls,
      ...blogUrls,
    ];
  } catch (err) {
    // Fallback sitemap on query failures
    return [
      {
        url: baseUrl,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 1.0,
      },
    ];
  }
}
