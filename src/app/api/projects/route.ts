import { NextResponse } from 'next/server';
import { readTable, writeTable, addItem, updateItem, deleteItem } from '@/lib/db';
import { getSession } from '@/lib/apiAuth';

export async function GET() {
  try {
    const projects = await readTable('projects');
    return NextResponse.json(projects);
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to fetch projects' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const newProject = await addItem('projects', body);
    return NextResponse.json({ success: true, project: newProject });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to create project' }, { status: 500 });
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

    // Check if this is a reorder request
    if (body.reorder && Array.isArray(body.reorder)) {
      const projects = await readTable<any>('projects');
      const reordered = body.reorder
        .map((projId: string) => projects.find((p) => String(p.id) === String(projId)))
        .filter(Boolean);
      
      // Add any projects that were missing from the reorder array (safety fallback)
      projects.forEach((p) => {
        if (!reordered.some((r: any) => String(r.id) === String(p.id))) {
          reordered.push(p);
        }
      });

      await writeTable('projects', reordered);
      return NextResponse.json({ success: true, projects: reordered });
    }

    if (!id) {
      return NextResponse.json({ error: 'Project ID is required' }, { status: 400 });
    }

    const updated = await updateItem('projects', id, body);
    if (!updated) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, project: updated });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to update project' }, { status: 500 });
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
      return NextResponse.json({ error: 'Project ID is required' }, { status: 400 });
    }

    const deleted = await deleteItem('projects', id);
    if (!deleted) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to delete project' }, { status: 500 });
  }
}
