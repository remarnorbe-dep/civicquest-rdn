interface ReqLike {
  method?: string;
  body?: unknown;
}

interface ResLike {
  status: (code: number) => ResLike;
  json: (data: unknown) => void;
  setHeader: (name: string, value: string) => void;
}

const VALID_TEMPLATES = new Set([
  'concept',
  'organizer',
  'steps',
  'comparison',
  'callout'
]);

function sanitizeSlide(raw: unknown, idx: number) {
  const s = (raw && typeof raw === 'object' ? raw : {}) as Record<
    string,
    unknown
  >;
  const rawTpl = String(s.template || 'concept').toLowerCase();
  const template = VALID_TEMPLATES.has(rawTpl) ? rawTpl : 'concept';

  const bullets = Array.isArray(s.bullets)
    ? s.bullets
        .map((b) => String(b || '').trim())
        .filter(Boolean)
        .slice(0, 5)
    : undefined;

  const organizer_nodes = Array.isArray(s.organizer_nodes)
    ? s.organizer_nodes
        .map((n) => {
          const obj = (n && typeof n === 'object' ? n : {}) as Record<
            string,
            unknown
          >;
          return {
            label: String(obj.label || '').trim().slice(0, 48),
            detail: String(obj.detail || '').trim().slice(0, 110)
          };
        })
        .filter((n) => n.label)
        .slice(0, 4)
    : undefined;

  const parseSide = (side: unknown) => {
    if (!side || typeof side !== 'object') return undefined;
    const obj = side as Record<string, unknown>;
    const points = Array.isArray(obj.points)
      ? obj.points
          .map((p) => String(p || '').trim())
          .filter(Boolean)
          .slice(0, 4)
      : [];
    const heading = String(obj.heading || '').trim().slice(0, 48);
    if (!heading && points.length === 0) return undefined;
    return { heading: heading || 'Key Points', points };
  };

  return {
    id: `slide-${Date.now()}-${idx}`,
    template,
    title: String(s.title || `Slide ${idx + 1}`).trim().slice(0, 90),
    subtitle: String(s.subtitle || '').trim().slice(0, 90) || undefined,
    bullets,
    organizer_center:
      String(s.organizer_center || '').trim().slice(0, 48) || undefined,
    organizer_nodes,
    comparison_left: parseSide(s.comparison_left),
    comparison_right: parseSide(s.comparison_right),
    callout_text:
      String(s.callout_text || '').trim().slice(0, 280) || undefined
  };
}

export default async function handler(req: ReqLike, res: ResLike) {
  res.setHeader('Content-Type', 'application/json');

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return res.status(503).json({
      ok: false,
      error: 'GEMINI_API_KEY is not configured in Vercel Environment Variables.'
    });
  }

  const body = (
    typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {}
  ) as {
    topic?: string;
    competencies?: string;
    keyConcepts?: string;
    weekLabel?: string;
    quarter?: number;
  };

  const topic = String(body.topic || '').trim().slice(0, 220);
  const competencies = String(body.competencies || '').trim().slice(0, 600);
  const keyConcepts = String(body.keyConcepts || '').trim().slice(0, 500);
  const weekLabel = String(body.weekLabel || 'Week 1').trim().slice(0, 40);
  const quarter = body.quarter === 2 ? 2 : 1;

  if (!topic || !competencies) {
    return res.status(400).json({
      ok: false,
      error: 'Please enter both a Topic and Competency / Learning Standard.'
    });
  }

  const modelCandidates = Array.from(
    new Set(
      [
        process.env.GEMINI_MODEL?.trim() || 'gemini-2.5-flash-lite',
        'gemini-2.5-flash',
        process.env.GEMINI_FALLBACK_MODEL?.trim() || ''
      ].filter(Boolean)
    )
  );

  const systemInstruction = [
    'You are an expert Philippine SHS curriculum designer for CivicQuest by RDN (Citizenship & Civic Engagement).',
    'Create a SHORT, PRECISE, MEANINGFUL sliding-deck lesson that fully covers the required concepts and skills to master the given competency.',
    'Write in crisp, scannable student-friendly language (no walls of text, 10–18 words per bullet).',
    'Return ONLY valid JSON matching this exact structure:',
    '{',
    '  "title": "Lesson title (max 70 chars)",',
    '  "competency_code": "Short code (e.g., Q1 LC 3)",',
    '  "key_terms": "Comma-separated 4-6 key terms",',
    '  "summary_content": "3-5 short bullet lines separated by \\n summarizing the entire lesson for quick fallback",',
    '  "slides": [',
    '    {',
    '      "template": "concept",',
    '      "title": "Short slide heading",',
    '      "subtitle": "Short context tag",',
    '      "bullets": ["Crisp point 1", "Crisp point 2", "Crisp point 3"]',
    '    },',
    '    {',
    '      "template": "organizer",',
    '      "title": "Concept Map: ...",',
    '      "subtitle": "Visual summary",',
    '      "organizer_center": "Core Concept",',
    '      "organizer_nodes": [',
    '        { "label": "Branch 1", "detail": "Short explanation" },',
    '        { "label": "Branch 2", "detail": "Short explanation" },',
    '        { "label": "Branch 3", "detail": "Short explanation" },',
    '        { "label": "Branch 4", "detail": "Short explanation" }',
    '      ]',
    '    },',
    '    {',
    '      "template": "comparison",',
    '      "title": "X vs. Y",',
    '      "subtitle": "Key distinction",',
    '      "comparison_left": { "heading": "Side A", "points": ["Point 1", "Point 2", "Point 3"] },',
    '      "comparison_right": { "heading": "Side B", "points": ["Point 1", "Point 2", "Point 3"] }',
    '    },',
    '    {',
    '      "template": "steps",',
    '      "title": "How to Apply It",',
    '      "subtitle": "Skill in action",',
    '      "bullets": ["Step 1...", "Step 2...", "Step 3...", "Step 4..."]',
    '    },',
    '    {',
    '      "template": "callout",',
    '      "title": "Key Takeaway",',
    '      "subtitle": "Remember this",',
    '      "callout_text": "1-2 memorable sentences connecting the lesson to real civic life."',
    '    }',
    '  ]',
    '}',
    'Rules:',
    '- Generate 5 to 6 slides total.',
    '- ALWAYS include at least 1 "organizer" slide (concept map with 3-4 nodes) and 1 "callout" slide.',
    '- Cover every concept and skill mentioned in the competency and key concepts.',
    '- Ground examples in Philippine school, barangay, or civic contexts where natural.'
  ].join('\n');

  const userPrompt = [
    `Quarter: ${quarter} (${weekLabel})`,
    `Topic: ${topic}`,
    `Competencies / Learning Standards: ${competencies}`,
    keyConcepts ? `Important Concepts to Include: ${keyConcepts}` : ''
  ]
    .filter(Boolean)
    .join('\n');

  let lastError = 'Gemini lesson generation failed.';

  for (const model of modelCandidates) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        model
      )}:generateContent?key=${encodeURIComponent(apiKey)}`;

      const aiRes = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 1400,
            responseMimeType: 'application/json',
            ...(model.startsWith('gemini-2.5')
              ? { thinkingConfig: { thinkingBudget: 0 } }
              : {})
          }
        })
      });

      if (!aiRes.ok) {
        const errText = await aiRes.text();
        lastError = `${model} HTTP ${aiRes.status}: ${errText.slice(0, 180)}`;
        continue;
      }

      const payload = (await aiRes.json()) as {
        candidates?: Array<{
          content?: { parts?: Array<{ text?: string }> };
        }>;
      };

      const rawText = (
        payload.candidates?.[0]?.content?.parts?.[0]?.text || ''
      ).trim();
      if (!rawText) {
        lastError = `Empty response from ${model}`;
        continue;
      }

      const cleaned = rawText
        .replace(/^```json\s*/i, '')
        .replace(/^```\s*/i, '')
        .replace(/\s*```$/i, '')
        .trim();
      const parsed = JSON.parse(cleaned) as Record<string, unknown>;

      const rawSlides = Array.isArray(parsed.slides) ? parsed.slides : [];
      if (rawSlides.length === 0) {
        lastError = `No slides returned by ${model}`;
        continue;
      }

      return res.status(200).json({
        ok: true,
        model,
        lesson: {
          title: String(parsed.title || topic).trim().slice(0, 100),
          competency_code: String(parsed.competency_code || `Q${quarter} LC`)
            .trim()
            .slice(0, 40),
          key_terms: String(parsed.key_terms || keyConcepts)
            .trim()
            .slice(0, 260),
          content: String(parsed.summary_content || '').trim().slice(0, 2000),
          slides: rawSlides.slice(0, 8).map(sanitizeSlide)
        }
      });
    } catch (err) {
      lastError =
        err instanceof Error ? err.message : 'Unexpected lesson generation error';
    }
  }

  return res.status(502).json({ ok: false, error: lastError });
}
