import { NextResponse } from 'next/server';
import { readDoc, writeDoc, updateItem, readTable, writeTable } from '@/lib/db';
import { getSession } from '@/lib/apiAuth';

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const analytics = await readDoc<any>('analytics', {
      visitorCount: 0,
      projectViews: 0,
      blogViews: 0,
      resumeDownloads: 0,
      contactSubmissions: 0,
      timeline: []
    });
    return NextResponse.json(analytics);
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to fetch analytics' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { eventType, itemId } = body;

    const analytics = await readDoc<any>('analytics', {
      visitorCount: 0,
      projectViews: 0,
      blogViews: 0,
      resumeDownloads: 0,
      contactSubmissions: 0,
      timeline: []
    });

    const todayStr = new Date().toISOString().split('T')[0];
    
    if (!analytics.timeline) {
      analytics.timeline = [];
    }

    let todayItem = analytics.timeline.find((t: any) => t.date === todayStr);
    if (!todayItem) {
      todayItem = { date: todayStr, pageviews: 0, projectViews: 0, blogViews: 0, downloads: 0, contacts: 0 };
      analytics.timeline.push(todayItem);
    }

    // Keep only last 30 days of data in timeline
    if (analytics.timeline.length > 30) {
      analytics.timeline = analytics.timeline.slice(-30);
    }

    if (eventType === 'pageview') {
      analytics.visitorCount = (analytics.visitorCount || 0) + 1;
      todayItem.pageviews = (todayItem.pageviews || 0) + 1;
    } else if (eventType === 'projectview') {
      analytics.projectViews = (analytics.projectViews || 0) + 1;
      todayItem.projectViews = (todayItem.projectViews || 0) + 1;
      if (itemId) {
        try {
          const projects = await readTable<any>('projects');
          const pIndex = projects.findIndex((p) => String(p.id) === String(itemId));
          if (pIndex !== -1) {
            const project = projects[pIndex];
            if (!project.metrics) project.metrics = {};
            project.metrics.views = (Number(project.metrics.views) || 0) + 1;
            projects[pIndex] = project;
            await writeTable('projects', projects);
          }
        } catch (e) {
          // Ignore project view write errors
        }
      }
    } else if (eventType === 'blogview') {
      analytics.blogViews = (analytics.blogViews || 0) + 1;
      todayItem.blogViews = (todayItem.blogViews || 0) + 1;
      if (itemId) {
        try {
          const blogs = await readTable<any>('blogs');
          const bIndex = blogs.findIndex((b) => String(b.id) === String(itemId) || b.slug === itemId);
          if (bIndex !== -1) {
            blogs[bIndex].views = (Number(blogs[bIndex].views) || 0) + 1;
            await writeTable('blogs', blogs);
          }
        } catch (e) {
          // Ignore blog view write errors
        }
      }
    } else if (eventType === 'resumedownload') {
      analytics.resumeDownloads = (analytics.resumeDownloads || 0) + 1;
      todayItem.downloads = (todayItem.downloads || 0) + 1;
    }

    await writeDoc('analytics', analytics);
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to update analytics' }, { status: 500 });
  }
}
