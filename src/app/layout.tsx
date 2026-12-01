import type { Metadata } from 'next';
import { readDoc } from '@/lib/db';
import { DEFAULT_SETTINGS } from '@/lib/seedData';
import { hexToRgb } from '@/lib/color';
import CustomCursor from '@/components/CustomCursor';
import './globals.css';

export async function generateMetadata(): Promise<Metadata> {
  const settings = await readDoc<any>('settings', DEFAULT_SETTINGS);
  const name = settings.name || 'Palavalasa Anitha';
  const role = settings.role || 'AI & Machine Learning Engineer';
  const bio = settings.bio || 'Final Year B.Tech in IT. Aspiring AI/ML Engineer.';

  return {
    title: `${name} | ${role}`,
    description: bio,
    keywords: ['AI Engineer', 'Machine Learning', 'Full Stack Developer', 'Palavalasa Anitha', 'Portfolio'],
    authors: [{ name: name }],
    openGraph: {
      title: `${name} | ${role}`,
      description: bio,
      type: 'website',
      locale: 'en_US',
    },
    icons: {
      icon: '/favicon.ico',
    },
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await readDoc<any>('settings', DEFAULT_SETTINGS);
  
  const accentColor = settings.theme?.accentColor || '#6366f1';
  const accentRgb = hexToRgb(accentColor);
  const fontFamily = settings.theme?.fontFamily || 'Inter';

  // Compute a darker accent for hover states (defaulting to hex values)
  // Let's compute a simple offset hover color or use a dark overlay
  const accentHoverColor = settings.theme?.accentColor === '#6366f1' ? '#4f46e5' : accentColor;

  return (
    <html lang="en" className="dark h-full antialiased">
      <head>
        {/* Dynamic Font Loader */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;600&family=Inter:wght@300;400;500;600;700;800&family=Outfit:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&family=Orbitron:wght@500;700;900&display=swap"
          rel="stylesheet"
        />
        
        {/* Dynamic Theme Color Injection */}
        <style dangerouslySetInnerHTML={{
          __html: `
            :root {
              --accent: ${accentColor};
              --accent-hover: ${accentHoverColor};
              --accent-rgb: ${accentRgb};
              --font-family: '${fontFamily}', 'Inter', system-ui, sans-serif;
            }
            body {
              font-family: var(--font-family);
            }
          `
        }} />
      </head>
      <body className="bg-bg-dark text-text-primary min-h-full flex flex-col relative overflow-x-hidden selection:bg-accent/30 selection:text-white">
        <CustomCursor />
        <div className="flex-1 flex flex-col relative z-10">
          {children}
        </div>
      </body>
    </html>
  );
}
