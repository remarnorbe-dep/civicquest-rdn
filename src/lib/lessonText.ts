import type { LessonFlashcard, LessonSlide } from '../types';

/** Every term the lesson can explain: its flashcards plus any extra pop-up words. */
export function collectGlossary(slides: LessonSlide[]): LessonFlashcard[] {
  const byTerm = new Map<string, LessonFlashcard>();
  for (const slide of slides) {
    for (const entry of [...(slide.flashcards || []), ...(slide.glossary || [])]) {
      const key = entry.front.trim().toLowerCase();
      if (key && entry.back && !byTerm.has(key)) byTerm.set(key, entry);
    }
  }
  return [...byTerm.values()];
}

export type TextPart = string | { text: string; entry: LessonFlashcard };

const WORD_CHAR = /[\p{L}\p{N}]/u;

/**
 * Splits text so glossary words can be tapped. Each word is linked once per `seen`
 * set. Word edges are checked by hand because older iPhones reject regex lookbehind.
 */
export function splitByGlossary(
  text: string,
  glossary: LessonFlashcard[],
  seen: Set<string> = new Set()
): TextPart[] {
  if (!text || glossary.length === 0) return [text];
  const entries = new Map(glossary.map((g) => [g.front.trim().toLowerCase(), g]));
  const pattern = new RegExp(
    [...entries.keys()]
      .sort((a, b) => b.length - a.length)
      .map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
      .join('|'),
    'giu'
  );
  const parts: TextPart[] = [];
  let from = 0;
  for (const match of text.matchAll(pattern)) {
    const start = match.index ?? 0;
    const end = start + match[0].length;
    const key = match[0].toLowerCase();
    const entry = entries.get(key);
    const insideWord =
      WORD_CHAR.test(text.charAt(start - 1)) || WORD_CHAR.test(text.charAt(end));
    if (!entry || insideWord || seen.has(key)) continue;
    seen.add(key);
    if (start > from) parts.push(text.slice(from, start));
    parts.push({ text: match[0], entry });
    from = end;
  }
  if (from < text.length) parts.push(text.slice(from));
  return parts;
}

/** What the read-aloud button says for a slide. Hidden answers stay hidden. */
export function slideToSpeech(slide: LessonSlide): string {
  const side = (s: LessonSlide['comparison_left']) => (s ? [s.heading, ...s.points] : []);
  const lines: (string | undefined)[] = [slide.title];
  switch (slide.template) {
    case 'concept':
      lines.push(...(slide.bullets || []));
      break;
    case 'steps':
      lines.push(...(slide.reveal ? (slide.bullets || []).slice(0, 1) : slide.bullets || []));
      break;
    case 'organizer':
      lines.push(
        slide.organizer_center,
        ...(slide.organizer_nodes || []).map((n) => `${n.label}. ${n.detail}`)
      );
      break;
    case 'comparison':
      lines.push(...side(slide.comparison_left), ...side(slide.comparison_right));
      break;
    case 'flashcards':
      lines.push(...(slide.flashcards || []).map((c) => c.front));
      break;
    case 'scenario':
      lines.push(slide.scenario_text, ...(slide.scenario_choices || []).map((c) => c.text));
      break;
    case 'hotspot':
      lines.push(...(slide.hotspots || []).map((h) => `${h.label}. ${h.detail}`));
      break;
    case 'timeline':
      lines.push(
        ...(slide.timeline_events || []).map((e) => `${e.when}. ${e.title}. ${e.detail}`)
      );
      break;
    case 'venn':
      lines.push(slide.comparison_left?.heading, slide.comparison_right?.heading);
      break;
    default:
      lines.push(slide.callout_text);
  }
  return lines
    .filter((line): line is string => Boolean(line))
    .map((line) => line.replace(/[.!?:]*$/, '.'))
    .join(' ');
}

/** Accepts the usual YouTube link shapes and returns the video id, or null. */
export function youtubeId(url: string | undefined): string | null {
  const match = (url || '').match(
    /(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#\s]*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/
  );
  return match ? match[1] : null;
}
