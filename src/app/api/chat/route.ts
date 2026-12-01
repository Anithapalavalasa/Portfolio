import { NextResponse } from 'next/server';
import { readDoc, readTable } from '@/lib/db';
import { DEFAULT_SETTINGS } from '@/lib/seedData';

// Custom offline response system
async function getOfflineResponse(message: string): Promise<string> {
  const query = message.toLowerCase();
  
  // Load data dynamically to make the response accurate to current DB state!
  const settings = await readDoc<any>('settings', DEFAULT_SETTINGS);
  const projects = await readTable<any>('projects');
  const skills = await readTable<any>('skills');
  const experience = await readTable<any>('experience');

  const skillsList = skills.map(s => `${s.name} (${s.level})`).join(', ');
  const projectsList = projects.map(p => `"${p.title}" (${p.techStack.slice(0, 3).join(', ')})`).join(', ');
  const expList = experience.map(e => `${e.role} at ${e.organization}`).join(', ');

  if (query.includes('project') || query.includes('work') || query.includes('built')) {
    return `Anitha has built several high-impact projects including: ${projectsList}. You can view detailed problem statements, architectures, and metrics in the "Projects" section above!`;
  }
  
  if (query.includes('skill') || query.includes('language') || query.includes('tech') || query.includes('code')) {
    return `Anitha is proficient in Programming, AI/ML, and Full-Stack development. Her core tech stack includes: ${skillsList}.`;
  }

  if (query.includes('experience') || query.includes('intern') || query.includes('job') || query.includes('work')) {
    if (experience.length > 0) {
      return `Anitha's professional history includes: ${expList}. She has experience building model training pipelines, developing robust APIs, and optimizing web frontend systems.`;
    }
    return `Anitha has completed internships as an AI Research Intern and Software Engineering Intern, building deep learning workflows and highly responsive full-stack applications.`;
  }

  if (query.includes('contact') || query.includes('email') || query.includes('hire') || query.includes('reach')) {
    return `You can reach out to Anitha directly at her email: **${settings.email || 'anitha.palavalasa.it@gmail.com'}** or phone: **${settings.phone || '+91 9876543210'}**. You can also send a message using the Contact Form at the bottom of the page!`;
  }

  if (query.includes('education') || query.includes('college') || query.includes('btech') || query.includes('degree')) {
    return `Anitha is in her Final Year of B.Tech in Information Technology at Aditya Institute of Technology and Management, maintaining a strong academic record with a CGPA of 9.1/10.`;
  }

  if (query.includes('resume') || query.includes('cv') || query.includes('pdf')) {
    return `You can download Anitha's professional resume directly from the Hero section at the top of the portfolio website!`;
  }

  if (query.includes('hello') || query.includes('hi') || query.includes('hey') || query.includes('who are you')) {
    return `Hello! I am Anitha's AI Assistant. Ask me anything about her skills, projects, internships, or contact details, and I will be happy to help!`;
  }

  return `Thanks for asking! Anitha is a dedicated AI & Machine Learning Engineer and Full Stack Developer. She is skilled in PyTorch, Python, Next.js, and Java. Feel free to ask about her projects (like NeuroVision or RAG-Chatbot), her skills, or how to contact her!`;
}

export async function POST(request: Request) {
  try {
    const { message, history } = await request.json();
    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    const settings = await readDoc<any>('settings', DEFAULT_SETTINGS);
    const geminiKey = settings.geminiApiKey || process.env.GEMINI_API_KEY;

    if (geminiKey) {
      // Setup dynamic contextual prompt
      const projects = await readTable<any>('projects');
      const skills = await readTable<any>('skills');
      const experience = await readTable<any>('experience');
      const education = await readTable<any>('education');

      const systemPrompt = `
You are Anitha's Personal Recruiter-Focused AI Assistant on her portfolio website.
Your objective is to represent Palavalasa Anitha in the most professional, impressive, and accurate way to recruiters, hiring managers, and collaborators.

Here is Anitha's dynamic portfolio data:
- Name: ${settings.name}
- Current Roles: ${settings.roles?.join(', ') || settings.role}
- Contact Email: ${settings.email}
- Contact Phone: ${settings.phone}
- Location: ${settings.location}
- Bio Summary: ${settings.bio}
- Github: ${settings.githubUrl}
- LinkedIn: ${settings.linkedinUrl}
- Education: ${JSON.stringify(education)}
- Experience & Internships: ${JSON.stringify(experience)}
- Skills & Experience Levels: ${JSON.stringify(skills.map((s: any) => ({ name: s.name, category: s.category, level: s.level })))}
- Projects Details: ${JSON.stringify(projects.map((p: any) => ({ title: p.title, shortDescription: p.shortDescription, techStack: p.techStack, metrics: p.metrics })))}

Instructions:
1. Be concise, warm, helpful, and recruitment-oriented. Keep responses under 3-4 sentences where possible.
2. Only answer questions related to Anitha's skills, qualifications, projects, experience, or contacts. If a user asks something unrelated, gently redirect them to ask about Anitha.
3. Formulate replies in natural markdown.
4. Do not make up facts. Use ONLY the data provided above.
`;

      try {
        const formattedHistory = (history || []).map((h: any) => ({
          role: h.role === 'user' ? 'user' : 'model',
          parts: [{ text: h.content }]
        }));

        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              contents: [
                ...formattedHistory,
                { role: 'user', parts: [{ text: message }] }
              ],
              systemInstruction: {
                parts: [{ text: systemPrompt }]
              },
              generationConfig: {
                maxOutputTokens: 300,
                temperature: 0.7,
              }
            })
          }
        );

        if (response.ok) {
          const data = await response.json();
          const replyText = data.candidates?.[0]?.content?.parts?.[0]?.text;
          if (replyText) {
            return NextResponse.json({ response: replyText });
          }
        }
      } catch (err) {
        // Fallback to offline if fetch fails
      }
    }

    // Default offline reply
    const offlineReply = await getOfflineResponse(message);
    return NextResponse.json({ response: offlineReply });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Chat error' }, { status: 500 });
  }
}
