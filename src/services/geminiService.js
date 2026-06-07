const API_KEY = 'AIzaSyBbXyA9EZxG4D4GEnkDjHKUzf-gdTHRXIc';
const MODEL = 'gemini-3.5-flash';
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`;

export async function generatePresentation(input, styleHint = 'modern', slideCount = 8, language = 'id') {
  const prompt = buildPrompt(input, styleHint, slideCount, language);

  const body = {
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: {
      temperature: 1.2,
      topP: 0.95,
      responseMimeType: 'application/json',
    },
  };

  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Gemini API error: ${res.status} - ${err}`);
  }

  const data = await res.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Empty response from Gemini');

  try {
    return JSON.parse(text);
  } catch {
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) return JSON.parse(jsonMatch[0]);
    throw new Error('Failed to parse AI response as JSON');
  }
}

export async function regenerateDesignOnly(currentPresentation) {
  const prompt = `You are a SENIOR CREATIVE DIRECTOR at a world-class design agency (Pentagram, IDEO, Canva Pro team level).
You have 15+ years of experience in presentation design, brand identity, and visual storytelling.
You are known for:
- Masterful color theory: you never pick ugly, muddy, or clashing colors
- Expert typography pairing: you always pair complementary fonts that create visual hierarchy
- Clean, spacious layouts with intentional white space
- Modern, premium aesthetics that impress clients and audiences

I have an existing presentation. Keep ALL the text content exactly the same, but generate a COMPLETELY NEW and DIFFERENT design system.

Current presentation content:
${JSON.stringify(currentPresentation.slides, null, 2)}

Presentation title: "${currentPresentation.presentationTitle}"

Generate a complete JSON response with the same slide content but an entirely new designSystem. Follow this exact JSON schema:
{
  "presentationTitle": "string",
  "designSystem": {
    "colorPalette": {
      "primary": "hex color - the dominant brand color (must be bold and confident)",
      "secondary": "hex color - complementary to primary (must harmonize, not clash)",
      "accent1": "hex color - a vibrant pop color for visual interest (e.g. electric blue, coral, emerald)",
      "accent2": "hex color - a softer accent that supports accent1",
      "background": "hex color - the main slide background (light: #f8fafc, #fafaf9 | dark: #0f172a, #1e1b4b)",
      "surface": "hex color - card/box background with clear contrast to 'background'",
      "text": "hex color - must have WCAG AA contrast ratio against background",
      "textSecondary": "hex color - muted but still readable"
    },
    "fontMood": "one of: clean-modern, elegant-serif, bold-impact, tech-mono, corporate-formal, modern-geometric, premium-sans, playful-rounded",
    "decorationStyle": "one of: blobs, geometric, waves, corporate-borders, minimal, none",
    "imageStyle": "one of: rounded, capsule, circle, square"
  },
  "slides": [same content as provided, but you can randomize the 'layout' property for variety]
}

STRICT DESIGN RULES:
1. NEVER use brown, khaki, beige, olive, mustard, or any muddy earth tones as primary/secondary colors
2. ALWAYS ensure text has extremely high contrast against its background
3. Use harmonious color palettes inspired by: Dribbble trending, Behance top presentations, Apple keynotes, Google Material Design 3
4. The "surface" color MUST be visually distinct from "background" — if background is dark, surface should be slightly lighter (not the same shade)
5. Be DRAMATICALLY different from the current design. Change the entire mood and feeling.`;

  const body = {
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: {
      temperature: 1.5,
      topP: 0.95,
      responseMimeType: 'application/json',
    },
  };

  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!res.ok) throw new Error(`Gemini API error: ${res.status}`);
  const data = await res.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Empty response');

  try {
    return JSON.parse(text);
  } catch {
    const m = text.match(/\{[\s\S]*\}/);
    if (m) return JSON.parse(m[0]);
    throw new Error('Failed to parse');
  }
}

function buildPrompt(input, styleHint, slideCount, language) {
  return `You are the LEAD PRESENTATION DESIGNER at a world-renowned creative agency. You have designed presentations for Fortune 500 companies, TED talks, and top universities.

YOUR DESIGN EXPERTISE:
- 15+ years in graphic design, brand identity, and presentation design
- Expert in color theory (complementary, analogous, triadic, split-complementary palettes)
- Master of typography hierarchy and professional font pairing
- Known for clean, spacious, modern layouts with intentional white space
- Your designs are regularly featured on Dribbble, Behance, and design award sites
- You understand that a great presentation is 70% design and 30% content

INPUT CONTENT:
"""
${input}
"""

REQUIREMENTS:
- Language: ${language === 'id' ? 'Bahasa Indonesia' : 'English'}
- Number of slides: EXACTLY ${slideCount} slides
- Style hint from user: ${styleHint}
- Target audience: Students, professionals, or academics
- Every slide MUST look visually distinct and engaging — NEVER just text on a flat background

YOUR DESIGN PROCESS:
1. First, analyze the topic and decide the appropriate visual mood (corporate? academic? creative? tech?)
2. Choose a harmonious color palette that matches the topic mood
3. Select a font pairing that reinforces the visual identity
4. Vary slide layouts so the presentation feels dynamic, not repetitive
5. Add images to at least 60% of slides for visual richness

GENERATE A COMPLETE JSON with this exact schema:
{
  "presentationTitle": "A compelling, professional title that hooks the audience",
  "designSystem": {
    "colorPalette": {
      "primary": "hex color - the dominant brand color (bold, confident, topic-appropriate)",
      "secondary": "hex color - complementary to primary (harmonizes, never clashes)",
      "accent1": "hex color - vibrant pop color for visual accents (electric blue, coral, emerald, violet)",
      "accent2": "hex color - softer accent that supports accent1",
      "background": "hex color - slide background (LIGHT options: #f8fafc, #fafaf9, #f0f4f8, #eef2ff | DARK options: #0f172a, #1e1b4b, #0c0a09, #18181b)",
      "surface": "hex color - card/box fill, MUST contrast clearly with background",
      "text": "hex color - MUST have WCAG AA contrast ratio against background (min 4.5:1)",
      "textSecondary": "hex color - muted but still legible against background"
    },
    "fontMood": "one of: clean-modern, elegant-serif, bold-impact, tech-mono, corporate-formal, modern-geometric, premium-sans, playful-rounded",
    "decorationStyle": "one of: blobs, geometric, waves, corporate-borders, minimal, none",
    "imageStyle": "one of: rounded, capsule, circle, square"
  },
  "slides": [
    {
      "type": "title",
      "layout": "center-image" or "split-left-image",
      "title": "Main Title — impactful, concise",
      "subtitle": "Supporting tagline",
      "imageKeyword": "one english word for a relevant high-quality image",
      "notes": "speaker notes"
    },
    {
      "type": "content-cards",
      "layout": "grid-3" or "grid-2" or "list",
      "title": "Slide Title",
      "subtitle": "Optional context subtitle",
      "items": [
        {"title": "Card Title", "text": "Concise description (1-2 sentences max)"},
        {"title": "Card Title", "text": "Concise description (1-2 sentences max)"}
      ],
      "imageKeyword": "optional english word for slide decoration",
      "notes": ""
    },
    {
      "type": "split",
      "layout": "text-left-image-right" or "text-right-image-left",
      "title": "Slide Title",
      "content": "Explanatory paragraph (2-3 sentences).",
      "list": ["Key point 1", "Key point 2"],
      "imageKeyword": "english word for visual image",
      "notes": ""
    },
    {
      "type": "process",
      "layout": "horizontal-steps" or "vertical-steps",
      "title": "Process or Timeline Title",
      "steps": [
        {"stepNumber": "01", "title": "Step Name", "text": "Brief description"},
        {"stepNumber": "02", "title": "Step Name", "text": "Brief description"}
      ],
      "notes": ""
    },
    {
      "type": "stats",
      "layout": "cards",
      "title": "Key Data / Highlights",
      "stats": [
        {"value": "85%", "label": "Metric description"},
        {"value": "1.2M", "label": "Metric description"}
      ],
      "notes": ""
    },
    {
      "type": "closing",
      "layout": "center",
      "title": "Thank You",
      "subtitle": "Questions & Discussion",
      "imageKeyword": "abstract or team or success",
      "notes": ""
    }
  ]
}

ABSOLUTE DESIGN RULES (NEVER BREAK THESE):
1. FORBIDDEN COLORS: Never use brown (#8B4513), khaki (#F0E68C), beige (#F5F5DC), olive (#808000), mustard (#FFDB58), or ANY muddy earth tones as primary, secondary, or background colors. These look unprofessional.
2. COLOR HARMONY: Use proven color theory. Example premium palettes:
   - Corporate Blue: primary #1e40af, secondary #3b82f6, bg #f8fafc, surface #ffffff
   - Deep Purple Tech: primary #7c3aed, secondary #a78bfa, bg #0f172a, surface #1e293b
   - Emerald Professional: primary #059669, secondary #10b981, bg #f0fdf4, surface #ffffff
   - Slate Modern: primary #334155, secondary #64748b, bg #f8fafc, surface #ffffff
   - Royal Indigo: primary #4338ca, secondary #6366f1, bg #1e1b4b, surface #312e81
3. CONTRAST: Text color must ALWAYS be clearly readable. Dark bg → white/light text. Light bg → dark/slate text.
4. FONT MATCHING: Choose fontMood based on topic:
   - Academic/formal topics → "corporate-formal" or "elegant-serif"
   - Tech/startup topics → "tech-mono" or "modern-geometric"  
   - General/student topics → "clean-modern" or "premium-sans"
   - Creative/art topics → "bold-impact" or "playful-rounded"
5. LAYOUT VARIETY: Never use the same slide type more than twice. Mix content-cards, split, process, and stats.
6. IMAGE KEYWORDS: Use descriptive English words. Prefer: "technology", "teamwork", "education", "innovation", "abstract", "nature", "office", "creative", "data", "growth"
7. Output exactly ${slideCount} slides.
8. Keep card text CONCISE (max 2 sentences per card). Walls of text look terrible in presentations.

OUTPUT ONLY VALID JSON, no markdown formatting.`;
}

