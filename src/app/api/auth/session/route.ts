import { NextResponse } from 'next/server';
import { getSession } from '@/lib/apiAuth';
import { readDoc, writeDoc } from '@/lib/db';
import { verifyPassword, hashPassword } from '@/lib/auth';

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ authenticated: false }, { status: 200 });
  }
  return NextResponse.json({ authenticated: true, role: session.role }, { status: 200 });
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { currentPassword, newPassword } = await request.json();
    if (!currentPassword || !newPassword) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    const settings = await readDoc<any>('settings', {});
    const isPasswordValid = verifyPassword(currentPassword, settings.adminHash);
    if (!isPasswordValid) {
      return NextResponse.json({ error: 'Invalid current password' }, { status: 400 });
    }

    // Update password
    settings.adminHash = hashPassword(newPassword);
    await writeDoc('settings', settings);

    return NextResponse.json({ success: true, message: 'Password updated successfully' });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Internal Server Error' }, { status: 500 });
  }
}
