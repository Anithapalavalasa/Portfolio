import { readDoc, readTable } from '@/lib/db';
import { DEFAULT_SETTINGS } from '@/lib/seedData';
import PortfolioClient from '@/components/PortfolioClient';

export const dynamic = 'force-dynamic';

export default async function Home() {
  // Query all portfolio collections in parallel
  const [
    settings,
    projects,
    skills,
    experience,
    education,
    blogs,
    certificates,
    achievements
  ] = await Promise.all([
    readDoc<any>('settings', DEFAULT_SETTINGS),
    readTable<any>('projects'),
    readTable<any>('skills'),
    readTable<any>('experience'),
    readTable<any>('education'),
    readTable<any>('blogs'),
    readTable<any>('certificates'),
    readTable<any>('achievements')
  ]);

  return (
    <PortfolioClient
      settings={settings}
      projects={projects}
      skills={skills}
      experience={experience}
      education={education}
      blogs={blogs}
      certificates={certificates}
      achievements={achievements}
    />
  );
}
