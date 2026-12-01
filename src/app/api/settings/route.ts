import { NextResponse } from 'next/server';
import { readDoc, writeDoc } from '@/lib/db';
import { getSession } from '@/lib/apiAuth';
import { DEFAULT_SETTINGS } from '@/lib/seedData';

export async function GET() {
  try {
    const settings = await readDoc<any>('settings', DEFAULT_SETTINGS);
    // Strip sensitive fields
    const { adminHash, ...publicSettings } = settings;
    return NextResponse.json(publicSettings);
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to fetch settings' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const settings = await readDoc<any>('settings', DEFAULT_SETTINGS);

    // Keep the adminHash intact
    const adminHash = settings.adminHash;
    const updatedSettings = {
      ...settings,
      ...body,
      adminHash // Ensure password hash is not overwritten by public updates
    };

    await writeDoc('settings', updatedSettings);
    return NextResponse.json({ success: true, settings: updatedSettings });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to update settings' }, { status: 500 });
  }
}
