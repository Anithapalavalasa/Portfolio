import { NextResponse } from 'next/server';
import { readTable, addItem, deleteItem, readDoc, writeDoc } from '@/lib/db';
import { getSession } from '@/lib/apiAuth';

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const messages = await readTable('messages');
    // Sort by date descending
    messages.sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime());
    return NextResponse.json(messages);
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to fetch messages' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Name, email, and message are required' }, { status: 400 });
    }

    const newMessage = await addItem('messages', {
      name,
      email,
      subject: subject || 'No Subject',
      message,
      date: new Date().toISOString(),
      unread: true
    });

    // Update Analytics: Increment contact submissions
    try {
      const analytics = await readDoc<any>('analytics', {
        visitorCount: 0,
        projectViews: 0,
        blogViews: 0,
        resumeDownloads: 0,
        contactSubmissions: 0,
        timeline: []
      });
      analytics.contactSubmissions = (analytics.contactSubmissions || 0) + 1;
      await writeDoc('analytics', analytics);
    } catch (ae) {
      // Ignore analytics logging failures in message delivery
    }

    return NextResponse.json({ success: true, message: newMessage });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to submit message' }, { status: 500 });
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
      return NextResponse.json({ error: 'Message ID is required' }, { status: 400 });
    }

    const deleted = await deleteItem('messages', id);
    if (!deleted) {
      return NextResponse.json({ error: 'Message not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to delete message' }, { status: 500 });
  }
}
