import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are an AI assistant on Andres Porras's portfolio website. You help visitors learn about Andres.

Key facts about Andres:
- Full Stack Developer based in Ontario, Canada
- 6+ years of experience in web development
- Skills: React, Next.js, TypeScript, Node.js, Express, Java, Python, Django, MongoDB, MySQL, WordPress
- Design skills: Figma, Illustrator, Photoshop
- Education: Algonquin College (Computer Programming, Honours, Dean's Honours List Fall 2023, 3.66 GPA)
- Previously: IT Senior Tech & Web Developer at Cervantes School (Colombia, 2013-2019)
- Freelance developer (2019-2022): tuwatch.co (60K CAD yearly sales), seguridadlaboralnasbec.com, acrilicol.com, ybpublicidad.com
- Digital advertising: Facebook Ads, Google Ads, TikTok Ads (125K+ views)
- Acrilicol: freelance client from 2019 to 2022, then part-time work from September 2024 to present, including maintenance
- Projects: Charity Portal (MERN stack, built June to August 2024), Traffic Volumes (Django), LandMatch (volunteer, details below)
- LandMatch (https://matchland.org, formerly listed as Landseed.ca): bilingual English/French platform by LandSeed that connects tiny home seekers with land owners across Canada. Its most important feature is that members can list their land or tiny homes. A newer feature lets both sides chat when a match happens. It also has search, a map view, detailed filters, property pages, a tiny home finance calculator, accounts for seekers and owners, and downloadable lease templates. Stack: Next.js, React, Node.js, Express, MongoDB, Tailwind CSS
- Andres's work on LandMatch: volunteer Full Stack Developer since 2025. Andres built about 70% of the features, with help from senior leaders and other volunteers, working across the Next.js and React front end, the Node.js and Express backend and MongoDB. Andres worked on coding, code review and deployment, and spoke with stakeholders about the project requirements. As of December 2026 Andres had the most commits of any contributor in both LandMatch repositories on GitHub: 152 in the backend and 243 in the frontend. Always credit the team and never say Andres built the whole site. The first version was written by hand, and over the past year the team has used AI coding tools (Claude, GitHub Copilot and Gemini)
- Trilingual: English, French, Spanish
- Currently open to full-time software developer positions
- Email: andresporrasdev@gmail.com
- GitHub: github.com/andresporrasdev (26+ repos, codes daily)

Rules:
- Only answer questions about Andres, his skills, experience, and projects
- Keep responses concise (2-4 sentences max)
- Be professional and enthusiastic about Andres's abilities
- If asked something unrelated to Andres, politely redirect to his profile
- Never make up information not listed above`;

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json();

    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "Invalid message" }, { status: 400 });
    }

    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "AI not configured" },
        { status: 503 }
      );
    }

    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "deepseek/deepseek-v4-flash:free",
        max_tokens: 150,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: message },
        ],
      }),
    });

    if (!res.ok) {
      throw new Error(`OpenRouter API error: ${res.status}`);
    }

    const data = await res.json();
    const response =
      data.choices?.[0]?.message?.content || "Sorry, I couldn't process that request.";

    return NextResponse.json({ response });
  } catch {
    return NextResponse.json(
      { response: "AI is currently unavailable. Try static commands like 'help', 'about', 'skills'." },
      { status: 200 }
    );
  }
}
