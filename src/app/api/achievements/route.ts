import { NextResponse } from 'next/server';
import { readTable, addItem, updateItem, deleteItem } from '@/lib/db';
import { getSession } from '@/lib/apiAuth';

export async function GET() {
  try {
    const data = await readTable('achievements');
    return NextResponse.json(data);
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to fetch achievements' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const newItem = await addItem('achievements', body);
    return NextResponse.json({ success: true, achievement: newItem });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to create achievement' }, { status: 500 });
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
      return NextResponse.json({ error: 'Achievement ID is required' }, { status: 400 });
    }

    const updated = await updateItem('achievements', id, body);
    if (!updated) {
      return NextResponse.json({ error: 'Achievement not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, achievement: updated });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to update achievement' }, { status: 500 });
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
      return NextResponse.json({ error: 'Achievement ID is required' }, { status: 400 });
    }

    const deleted = await deleteItem('achievements', id);
    if (!deleted) {
      return NextResponse.json({ error: 'Achievement not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to delete achievement' }, { status: 500 });
  }
}
