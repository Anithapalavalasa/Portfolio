import { NextResponse } from 'next/server';
import { readDoc } from '@/lib/db';
import { DEFAULT_SETTINGS } from '@/lib/seedData';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const settings = await readDoc<any>('settings', DEFAULT_SETTINGS);

    const name = settings.name || 'Palavalasa Anitha';
    const email = settings.email || 'anitha.palavalasa.it@gmail.com';
    const phone = settings.phone || '+91 9876543210';
    const role = settings.role || 'AI & Machine Learning Engineer';
    const location = settings.location || 'Andhra Pradesh, India';

    // Construct standard vCard v3.0 string
    const vcard = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${name}`,
      `ORG:${role}`,
      `TITLE:${role}`,
      `EMAIL;TYPE=INTERNET,PREF:${email}`,
      `TEL;TYPE=CELL:${phone}`,
      `ADR;TYPE=WORK:;;${location};;;;`,
      'URL:https://palavalasa-anitha.vercel.app',
      'END:VCARD'
    ].join('\r\n');

    return new Response(vcard, {
      status: 200,
      headers: {
        'Content-Type': 'text/vcard; charset=utf-8',
        'Content-Disposition': `attachment; filename="${name.replace(/\s+/g, '_')}.vcf"`
      }
    });
  } catch (err: any) {
    return NextResponse.json({ error: 'vCard generation failed' }, { status: 500 });
  }
}
