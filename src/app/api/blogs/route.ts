import { NextResponse } from 'next/server';
import { readTable, addItem, updateItem, deleteItem } from '@/lib/db';
import { getSession } from '@/lib/apiAuth';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const all = searchParams.get('all') === 'true';
    const session = await getSession();

    let blogs = await readTable<any>('blogs');

    // Only return published blogs to the public
    if (!session || !all) {
      blogs = blogs.filter((b) => b.published);
    }

    // Sort by date descending
    blogs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return NextResponse.json(blogs);
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to fetch blogs' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const slug = body.slug || body.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    
    const newBlog = await addItem('blogs', {
      ...body,
      slug,
      date: body.date || new Date().toISOString().split('T')[0],
      views: 0,
      likes: 0
    });

    return NextResponse.json({ success: true, blog: newBlog });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to create blog' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id') || body.id;

    if (!id) {
      return NextResponse.json({ error: 'Blog ID is required' }, { status: 400 });
    }

    // If title changed and slug is not provided, regenerate slug
    if (body.title && !body.slug) {
      body.slug = body.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    }

    const updated = await updateItem('blogs', id, body);
    if (!updated) {
      return NextResponse.json({ error: 'Blog not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, blog: updated });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to update blog' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Blog ID is required' }, { status: 400 });
    }

    const deleted = await deleteItem('blogs', id);
    if (!deleted) {
      return NextResponse.json({ error: 'Blog not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to delete blog' }, { status: 500 });
  }
}
