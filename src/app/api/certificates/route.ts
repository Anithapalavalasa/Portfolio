import { NextResponse } from 'next/server';
import { readTable, addItem, updateItem, deleteItem } from '@/lib/db';
import { getSession } from '@/lib/apiAuth';

export async function GET() {
  try {
    const data = await readTable('certificates');
    return NextResponse.json(data);
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to fetch certificates' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const newItem = await addItem('certificates', body);
    return NextResponse.json({ success: true, certificate: newItem });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to create certificate' }, { status: 500 });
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
      return NextResponse.json({ error: 'Certificate ID is required' }, { status: 400 });
    }

    const updated = await updateItem('certificates', id, body);
    if (!updated) {
      return NextResponse.json({ error: 'Certificate not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, certificate: updated });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to update certificate' }, { status: 500 });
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
      return NextResponse.json({ error: 'Certificate ID is required' }, { status: 400 });
    }

    const deleted = await deleteItem('certificates', id);
    if (!deleted) {
      return NextResponse.json({ error: 'Certificate not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to delete certificate' }, { status: 500 });
  }
}
