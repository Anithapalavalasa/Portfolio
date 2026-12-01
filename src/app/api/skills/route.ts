import { NextResponse } from 'next/server';
import { readTable, addItem, updateItem, deleteItem } from '@/lib/db';
import { getSession } from '@/lib/apiAuth';

export async function GET() {
  try {
    const skills = await readTable('skills');
    return NextResponse.json(skills);
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to fetch skills' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const newSkill = await addItem('skills', body);
    return NextResponse.json({ success: true, skill: newSkill });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to create skill' }, { status: 500 });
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
      return NextResponse.json({ error: 'Skill ID is required' }, { status: 400 });
    }

    const updated = await updateItem('skills', id, body);
    if (!updated) {
      return NextResponse.json({ error: 'Skill not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, skill: updated });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to update skill' }, { status: 500 });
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
      return NextResponse.json({ error: 'Skill ID is required' }, { status: 400 });
    }

    const deleted = await deleteItem('skills', id);
    if (!deleted) {
      return NextResponse.json({ error: 'Skill not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to delete skill' }, { status: 500 });
  }
}
