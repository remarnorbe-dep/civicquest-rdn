import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Camera,
  Eye,
  PlusCircle,
  Sparkles,
  Trash2
} from 'lucide-react';
import type {
  LessonFlashcard,
  LessonHotspot,
  LessonScenarioChoice,
  LessonSlide,
  LessonSlideTemplate,
  LessonSorterItem,
  LessonTimelineEvent,
  ReviewerTopic
} from '../types';
import { compressImageToDataUrl } from '../lib/imageCompressor';
import { youtubeId } from '../lib/lessonText';
import type { GradingPeriod } from '../lib/gradingPeriod';
import { LessonSlideViewer } from './LessonSlideViewer';

interface Props {
  initialLesson: ReviewerTopic;
  onSave: (lesson: ReviewerTopic) => Promise<void>;
  onCancel: () => void;
}

function makeEmptySlide(template: LessonSlideTemplate): LessonSlide {
  const id = `slide-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  if (template === 'organizer') {
    return {
      id,
      template,
      title: 'Concept Map',
      subtitle: 'Visual Summary',
      organizer_center: 'Core Topic',
      organizer_nodes: [
        { label: 'Concept 1', detail: 'Short explanation' },
        { label: 'Concept 2', detail: 'Short explanation' },
        { label: 'Concept 3', detail: 'Short explanation' },
        { label: 'Concept 4', detail: 'Short explanation' }
      ]
    };
  }
  if (template === 'comparison') {
    return {
      id,
      template,
      title: 'Compare & Contrast',
      subtitle: 'Key Distinction',
      comparison_left: { heading: 'Option A', points: ['Point 1', 'Point 2'] },
      comparison_right: { heading: 'Option B', points: ['Point 1', 'Point 2'] }
    };
  }
  if (template === 'steps') {
    return {
      id,
      template,
      title: 'Key Steps',
      subtitle: 'How It Works',
      bullets: ['Step 1', 'Step 2', 'Step 3']
    };
  }
  if (template === 'callout') {
    return {
      id,
      template,
      title: 'Key Takeaway',
      subtitle: 'Remember This',
      callout_text: 'Short, memorable takeaway connecting this lesson to real life.'
    };
  }
  if (template === 'flashcards') {
    return {
      id,
      template,
      title: 'Flashcards: Key Terms',
      subtitle: 'Tap to Flip',
      flashcards: [
        { front: 'Term 1', back: 'Short meaning' },
        { front: 'Term 2', back: 'Short meaning' }
      ]
    };
  }
  if (template === 'sorter') {
    return {
      id,
      template,
      title: 'Sorting Game',
      subtitle: 'Where Does It Belong?',
      sorter_buckets: ['Group A', 'Group B'],
      sorter_items: [
        { bucket: 0, text: 'Item 1', why: 'Short reason' },
        { bucket: 1, text: 'Item 2', why: 'Short reason' }
      ]
    };
  }
  if (template === 'scenario') {
    return {
      id,
      template,
      title: 'What Would You Do?',
      subtitle: 'Real-Life Decision',
      scenario_text: 'Describe a short real-life situation here.',
      scenario_choices: [
        { text: 'Best choice', feedback: 'Why this works best', is_best: true },
        { text: 'Other choice', feedback: 'What could go wrong' }
      ]
    };
  }
  if (template === 'hotspot') {
    return {
      id,
      template,
      title: 'Explore the Picture',
      subtitle: 'Tap to Discover',
      image_data: null,
      hotspots: []
    };
  }
  if (template === 'timeline') {
    return {
      id,
      template,
      title: 'Timeline',
      subtitle: 'Drag to Explore',
      timeline_events: [
        { when: '1949', title: 'First event', detail: 'What happened and why it matters' },
        { when: '1993', title: 'Second event', detail: 'What changed' }
      ]
    };
  }
  if (template === 'beforeafter') {
    return {
      id,
      template,
      title: 'Before & After',
      subtitle: 'Drag to Compare',
      before_image: null,
      after_image: null,
      before_label: 'Noon',
      after_label: 'Ngayon',
      callout_text: 'What changed, and why?'
    };
  }
  if (template === 'venn') {
    return {
      id,
      template,
      title: 'Venn Diagram',
      subtitle: 'Same or Different?',
      comparison_left: { heading: 'Topic A', points: ['Only in A'] },
      comparison_right: { heading: 'Topic B', points: ['Only in B'] },
      comparison_both: ['True for both']
    };
  }
  return {
    id,
    template: 'concept',
    title: 'New Concept Slide',
    subtitle: 'Key Idea',
    bullets: ['Bullet point 1', 'Bullet point 2']
  };
}

/**
 * Keeps exactly what the teacher typed while the parent stores the parsed slide.
 * Without this, parsing on every keystroke eats trailing spaces and new lines.
 */
function LinesTextarea({
  initial,
  rows,
  placeholder,
  onText
}: {
  initial: string;
  rows: number;
  placeholder: string;
  onText: (text: string) => void;
}) {
  const [text, setText] = useState(initial);
  return (
    <textarea
      className="textarea"
      rows={rows}
      placeholder={placeholder}
      value={text}
      onChange={(e) => {
        setText(e.target.value);
        onText(e.target.value);
      }}
    />
  );
}

function toLines(text: string): string[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

/** "Label: detail" → ['Label', 'detail'] */
function splitAtColon(line: string): [string, string] {
  const at = line.indexOf(':');
  return at === -1 ? [line, ''] : [line.slice(0, at).trim(), line.slice(at + 1).trim()];
}

/** One item per line as "Group | Item | Why". Groups come from the first column. */
function parseSorter(text: string): Pick<LessonSlide, 'sorter_buckets' | 'sorter_items'> {
  const sorter_buckets: string[] = [];
  const sorter_items: LessonSorterItem[] = [];
  for (const line of toLines(text)) {
    const [group = '', item = '', ...why] = line.split('|').map((part) => part.trim());
    if (!group || !item) continue;
    let bucket = sorter_buckets.indexOf(group);
    if (bucket === -1) bucket = sorter_buckets.push(group) - 1;
    sorter_items.push({ bucket, text: item, why: why.join(' | ') });
  }
  return { sorter_buckets, sorter_items };
}

/** One choice per line as "Choice | Feedback". A leading * marks the best answer. */
function parseChoices(text: string): LessonScenarioChoice[] {
  return toLines(text).map((line) => {
    const is_best = line.startsWith('*');
    const [choice = '', ...feedback] = line
      .replace(/^\*\s*/, '')
      .split('|')
      .map((part) => part.trim());
    return { text: choice, feedback: feedback.join(' | '), is_best };
  });
}

/** One card per line as "Term: meaning". */
function parseCards(text: string): LessonFlashcard[] {
  return toLines(text).map((line) => {
    const [front, back] = splitAtColon(line);
    return { front, back };
  });
}

function cardsToText(cards: LessonFlashcard[] | undefined): string {
  return (cards || []).map((c) => `${c.front}: ${c.back}`).join('\n');
}

/** One stop per line as "When | Title | Detail | Amount". The amount is optional. */
function parseTimeline(text: string): LessonTimelineEvent[] {
  return toLines(text).map((line) => {
    const [when = '', title = '', detail = '', value = ''] = line
      .split('|')
      .map((part) => part.trim());
    return value ? { when, title, detail, value } : { when, title, detail };
  });
}

/** Tap the picture to drop a point, then describe it below. */
function HotspotEditor({
  slide,
  onChange
}: {
  slide: LessonSlide;
  onChange: (hotspots: LessonHotspot[]) => void;
}) {
  const spots = slide.hotspots || [];
  const patch = (i: number, change: Partial<LessonHotspot>) =>
    onChange(spots.map((spot, k) => (k === i ? { ...spot, ...change } : spot)));

  if (!slide.image_data) {
    return (
      <p style={{ fontSize: 12, color: 'var(--muted)', margin: '4px 0' }}>
        Attach a picture, map or diagram below. Then tap it here to add points.
      </p>
    );
  }
  return (
    <div style={{ marginBottom: 8 }}>
      <label style={{ fontSize: 11.5 }}>Tap the picture to add a point</label>
      <div
        className="lx-picture"
        style={{ cursor: 'crosshair', margin: '4px 0 8px' }}
        onClick={(e) => {
          const box = e.currentTarget.getBoundingClientRect();
          const percent = (at: number, size: number) =>
            Math.min(96, Math.max(4, Math.round((at / size) * 100)));
          onChange([
            ...spots,
            {
              x: percent(e.clientX - box.left, box.width),
              y: percent(e.clientY - box.top, box.height),
              label: '',
              detail: ''
            }
          ]);
        }}
      >
        <img src={slide.image_data} alt={slide.title} />
        {spots.map((spot, i) => (
          <span key={i} className="lx-pin is-active" style={{ left: `${spot.x}%`, top: `${spot.y}%` }}>
            <span>{i + 1}</span>
          </span>
        ))}
      </div>
      {spots.map((spot, i) => (
        <div key={i} style={{ display: 'flex', gap: 6, alignItems: 'flex-start' }}>
          <strong style={{ fontSize: 12.5, paddingTop: 10 }}>{i + 1}</strong>
          <div style={{ flex: 1 }}>
            <input
              className="input"
              placeholder="Label"
              value={spot.label}
              onChange={(e) => patch(i, { label: e.target.value })}
            />
            <input
              className="input"
              placeholder="Explanation"
              value={spot.detail}
              onChange={(e) => patch(i, { detail: e.target.value })}
            />
          </div>
          <button
            type="button"
            className="btn btn-ghost"
            style={{ width: 'auto', padding: '8px 9px', color: '#f87171' }}
            aria-label={`Remove point ${i + 1}`}
            onClick={() => onChange(spots.filter((_, k) => k !== i))}
          >
            <Trash2 size={13} />
          </button>
        </div>
      ))}
    </div>
  );
}

export function TeacherLessonEditor({ initialLesson, onSave, onCancel }: Props) {
  const [draft, setDraft] = useState<ReviewerTopic>({
    ...initialLesson,
    slides: initialLesson.slides ? [...initialLesson.slides] : []
  });
  const [previewMode, setPreviewMode] = useState(false);
  const [saving, setSaving] = useState(false);
  const [newSlideTpl, setNewSlideTpl] = useState<LessonSlideTemplate>('concept');

  // AI Lesson Generator state
  const [aiTopic, setAiTopic] = useState(initialLesson.title || '');
  const [aiObjectives, setAiObjectives] = useState('');
  const [aiConcepts, setAiConcepts] = useState(initialLesson.key_terms || '');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiStatus, setAiStatus] = useState('');

  const slides = draft.slides || [];

  async function pickImage(
    e: React.ChangeEvent<HTMLInputElement>,
    cb: (dataUrl: string) => void
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageToDataUrl(file);
      cb(compressed);
    } catch {
      alert('Could not process image. Try another photo.');
    }
  }

  function updateSlide(idx: number, patch: Partial<LessonSlide>) {
    const copy = [...slides];
    copy[idx] = { ...copy[idx], ...patch };
    setDraft({ ...draft, slides: copy });
  }

  function moveSlide(idx: number, dir: -1 | 1) {
    const target = idx + dir;
    if (target < 0 || target >= slides.length) return;
    const copy = [...slides];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    setDraft({ ...draft, slides: copy });
  }

  async function handleGenerateWithAi() {
    if (!aiTopic.trim() || !aiObjectives.trim()) {
      alert('Enter both a Topic and Learning Objectives first.');
      return;
    }
    if (!navigator.onLine) {
      alert('Internet connection is required to generate a lesson with AI.');
      return;
    }
    setAiLoading(true);
    setAiStatus('Generating concise slide lesson with Gemini...');
    try {
      const res = await fetch('/api/generate-lesson', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: aiTopic.trim(),
          learningObjectives: aiObjectives.trim(),
          keyConcepts: aiConcepts.trim(),
          weekLabel: draft.week_label,
          quarter: draft.quarter
        })
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        lesson?: {
          title: string;
          key_terms: string;
          content: string;
          slides: LessonSlide[];
        };
      };
      if (!res.ok || !data.ok || !data.lesson) {
        setAiStatus('');
        alert(data.error || 'Could not generate lesson.');
        return;
      }
      setDraft((prev) => ({
        ...prev,
        title: data.lesson!.title || prev.title,
        key_terms: data.lesson!.key_terms || prev.key_terms,
        content: data.lesson!.content || prev.content,
        slides: data.lesson!.slides
      }));
      setAiStatus(
        `Generated ${data.lesson.slides.length} interactive slides! Review, add images if desired, then tap Save Lesson.`
      );
    } catch (err) {
      setAiStatus('');
      alert(err instanceof Error ? err.message : 'Network error.');
    } finally {
      setAiLoading(false);
    }
  }

  if (previewMode) {
    return (
      <div>
        <button
          type="button"
          className="btn btn-ghost"
          style={{ marginBottom: 8, padding: '6px 10px', fontSize: 12 }}
          onClick={() => setPreviewMode(false)}
        >
          ← Back to Lesson Editor
        </button>
        <LessonSlideViewer lesson={draft} />
      </div>
    );
  }

  return (
    <div style={{ background: 'var(--card-alt)', padding: 12, borderRadius: 12 }}>
      <div className="row-between" style={{ marginBottom: 8 }}>
        <h4 style={{ margin: 0 }}>
          {initialLesson.title ? `Edit Lesson` : 'Create New Lesson'}
        </h4>
        <button
          type="button"
          className="btn btn-ghost"
          style={{ width: 'auto', padding: '5px 10px', fontSize: 11.5 }}
          onClick={() => setPreviewMode(true)}
        >
          <Eye size={13} /> Preview Slides
        </button>
      </div>

      {/* AI Lesson Generator Box */}
      <div
        style={{
          background: 'rgba(56, 189, 248, 0.08)',
          border: '1px solid rgba(56, 189, 248, 0.35)',
          borderRadius: 12,
          padding: 10,
          marginBottom: 12
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 12.5,
            fontWeight: 800,
            color: '#38bdf8',
            marginBottom: 6
          }}
        >
          <Sparkles size={14} /> AI Lesson Slide Generator
        </div>
        <input
          className="input"
          placeholder="Topic (e.g., Bill of Rights & 9 Constitutional Duties)"
          value={aiTopic}
          onChange={(e) => setAiTopic(e.target.value)}
        />
        <textarea
          className="textarea"
          rows={2}
          placeholder="Learning objectives or key goals for students..."
          value={aiObjectives}
          onChange={(e) => setAiObjectives(e.target.value)}
        />
        <input
          className="input"
          placeholder="Important concepts to include (optional, comma-separated)"
          value={aiConcepts}
          onChange={(e) => setAiConcepts(e.target.value)}
        />
        <button
          type="button"
          className="btn btn-primary"
          disabled={aiLoading}
          onClick={handleGenerateWithAi}
        >
          <Sparkles size={14} />{' '}
          {aiLoading ? 'Generating Slides...' : 'Generate Concise Lesson Slides'}
        </button>
        {aiStatus && (
          <div style={{ fontSize: 11.5, color: '#34d399', marginTop: 6 }}>
            {aiStatus}
          </div>
        )}
      </div>

      {/* Lesson Metadata */}
      <div className="grid-2">
        <div>
          <label style={{ fontSize: 11.5 }}>Quarter / Term</label>
          <select
            className="select"
            value={draft.quarter}
            onChange={(e) =>
              setDraft({ ...draft, quarter: Number(e.target.value) as GradingPeriod })
            }
          >
            <option value={1}>Quarter 1</option>
            <option value={2}>Quarter 2</option>
            <option value={3}>Term 3</option>
          </select>
        </div>
        <div>
          <label style={{ fontSize: 11.5 }}>Week Label</label>
          <input
            className="input"
            placeholder="e.g., Week 3–4"
            value={draft.week_label}
            onChange={(e) => setDraft({ ...draft, week_label: e.target.value })}
          />
        </div>
      </div>

      <label style={{ fontSize: 11.5 }}>Lesson Title</label>
      <input
        className="input"
        placeholder="Lesson 2: Bill of Rights & Duties"
        value={draft.title}
        onChange={(e) => setDraft({ ...draft, title: e.target.value })}
      />

      <label style={{ fontSize: 11.5 }}>Key Concepts (comma-separated tags)</label>
      <input
        className="input"
        placeholder="Due Process, Social Justice, Civic Duty..."
        value={draft.key_terms}
        onChange={(e) => setDraft({ ...draft, key_terms: e.target.value })}
      />

      {/* Cover Image Upload */}
      <div style={{ marginBottom: 10 }}>
        <label className="btn btn-ghost" style={{ width: '100%', cursor: 'pointer', fontSize: 12 }}>
          <Camera size={14} />{' '}
          {draft.cover_image ? 'Change Lesson Cover Image' : 'Add Lesson Cover Image (Optional)'}
          <input
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={(e) =>
              pickImage(e, (url) => setDraft({ ...draft, cover_image: url }))
            }
          />
        </label>
        {draft.cover_image && (
          <div style={{ marginTop: 6 }}>
            <img src={draft.cover_image} alt="Lesson cover" className="preview-img" />
            <button
              type="button"
              className="btn btn-ghost"
              style={{ fontSize: 11, color: '#f87171', padding: '4px 8px' }}
              onClick={() => setDraft({ ...draft, cover_image: null })}
            >
              Remove Cover Image
            </button>
          </div>
        )}
      </div>

      {/* Visual Slide Builder */}
      <div style={{ marginTop: 10, marginBottom: 10 }}>
        <div className="row-between" style={{ marginBottom: 8 }}>
          <strong style={{ fontSize: 12.5 }}>
            Interactive Slides ({slides.length})
          </strong>
        </div>

        {slides.map((slide, idx) => (
          <div
            key={slide.id}
            style={{
              background: 'var(--card)',
              border: '1px solid var(--border)',
              borderRadius: 10,
              padding: 10,
              marginBottom: 8
            }}
          >
            <div className="row-between" style={{ marginBottom: 6 }}>
              <span className="badge" style={{ color: '#c084fc' }}>
                Slide {idx + 1} • {slide.template.toUpperCase()}
              </span>
              <div style={{ display: 'flex', gap: 4 }}>
                <button
                  type="button"
                  className="btn btn-ghost"
                  style={{ width: 'auto', padding: '3px 6px' }}
                  onClick={() => moveSlide(idx, -1)}
                  disabled={idx === 0}
                >
                  <ArrowUp size={12} />
                </button>
                <button
                  type="button"
                  className="btn btn-ghost"
                  style={{ width: 'auto', padding: '3px 6px' }}
                  onClick={() => moveSlide(idx, 1)}
                  disabled={idx === slides.length - 1}
                >
                  <ArrowDown size={12} />
                </button>
                <button
                  type="button"
                  className="btn btn-ghost"
                  style={{ width: 'auto', padding: '3px 6px', color: '#f87171' }}
                  onClick={() =>
                    setDraft({
                      ...draft,
                      slides: slides.filter((_, i) => i !== idx)
                    })
                  }
                >
                  <Trash2 size={12} />
                </button>
              </div>
            </div>

            <select
              className="select"
              value={slide.template}
              onChange={(e) =>
                updateSlide(idx, {
                  template: e.target.value as LessonSlideTemplate
                })
              }
            >
              <option value="concept">Concept Card (Bullets)</option>
              <option value="organizer">Graphic Organizer / Concept Map</option>
              <option value="steps">Step-by-Step Flow</option>
              <option value="comparison">Two-Column Comparison</option>
              <option value="callout">Key Takeaway Callout</option>
              <option value="flashcards">Flashcards (Tap to Flip)</option>
              <option value="sorter">Sorting Game</option>
              <option value="scenario">Real-Life Decision / Quick Check</option>
              <option value="hotspot">Picture Hotspots (Tap to Explore)</option>
              <option value="timeline">Timeline / What-If Slider</option>
              <option value="beforeafter">Before &amp; After Slider</option>
              <option value="venn">Venn Diagram</option>
            </select>

            <input
              className="input"
              placeholder="Slide title"
              value={slide.title}
              onChange={(e) => updateSlide(idx, { title: e.target.value })}
            />
            <input
              className="input"
              placeholder="Short subtitle (optional)"
              value={slide.subtitle || ''}
              onChange={(e) => updateSlide(idx, { subtitle: e.target.value })}
            />

            {(slide.template === 'concept' || slide.template === 'steps') && (
              <LinesTextarea
                rows={3}
                placeholder="One crisp bullet per line..."
                initial={(slide.bullets || []).join('\n')}
                onText={(text) => updateSlide(idx, { bullets: toLines(text) })}
              />
            )}

            {slide.template === 'steps' && (
              <label style={{ display: 'flex', gap: 7, alignItems: 'center', fontSize: 12, margin: '0 0 8px' }}>
                <input
                  type="checkbox"
                  checked={Boolean(slide.reveal)}
                  onChange={(e) => updateSlide(idx, { reveal: e.target.checked })}
                />
                Tap to reveal one step at a time
              </label>
            )}

            {slide.template === 'organizer' && (
              <div>
                <input
                  className="input"
                  placeholder="Center Concept (main node)"
                  value={slide.organizer_center || ''}
                  onChange={(e) =>
                    updateSlide(idx, { organizer_center: e.target.value })
                  }
                />
                <LinesTextarea
                  rows={4}
                  placeholder={'One branch per line as "Label: short detail"'}
                  initial={(slide.organizer_nodes || [])
                    .map((n) => `${n.label}: ${n.detail}`)
                    .join('\n')}
                  onText={(text) =>
                    updateSlide(idx, {
                      organizer_nodes: toLines(text)
                        .slice(0, 4)
                        .map((line) => {
                          const [label, detail] = splitAtColon(line);
                          return { label, detail };
                        })
                    })
                  }
                />
              </div>
            )}

            {(slide.template === 'comparison' || slide.template === 'venn') && (
              <div className="grid-2">
                <div>
                  <input
                    className="input"
                    placeholder="Left heading"
                    value={slide.comparison_left?.heading || ''}
                    onChange={(e) =>
                      updateSlide(idx, {
                        comparison_left: {
                          heading: e.target.value,
                          points: slide.comparison_left?.points || []
                        }
                      })
                    }
                  />
                  <LinesTextarea
                    rows={3}
                    placeholder="One point per line..."
                    initial={(slide.comparison_left?.points || []).join('\n')}
                    onText={(text) =>
                      updateSlide(idx, {
                        comparison_left: {
                          heading: slide.comparison_left?.heading || 'Side A',
                          points: toLines(text)
                        }
                      })
                    }
                  />
                </div>
                <div>
                  <input
                    className="input"
                    placeholder="Right heading"
                    value={slide.comparison_right?.heading || ''}
                    onChange={(e) =>
                      updateSlide(idx, {
                        comparison_right: {
                          heading: e.target.value,
                          points: slide.comparison_right?.points || []
                        }
                      })
                    }
                  />
                  <LinesTextarea
                    rows={3}
                    placeholder="One point per line..."
                    initial={(slide.comparison_right?.points || []).join('\n')}
                    onText={(text) =>
                      updateSlide(idx, {
                        comparison_right: {
                          heading: slide.comparison_right?.heading || 'Side B',
                          points: toLines(text)
                        }
                      })
                    }
                  />
                </div>
              </div>
            )}

            {slide.template === 'venn' && (
              <>
                <label style={{ fontSize: 11.5 }}>Shared by both (the middle)</label>
                <LinesTextarea
                  rows={3}
                  placeholder="One point per line..."
                  initial={(slide.comparison_both || []).join('\n')}
                  onText={(text) => updateSlide(idx, { comparison_both: toLines(text) })}
                />
              </>
            )}

            {slide.template === 'hotspot' && (
              <HotspotEditor
                slide={slide}
                onChange={(hotspots) => updateSlide(idx, { hotspots })}
              />
            )}

            {slide.template === 'timeline' && (
              <>
                <label style={{ fontSize: 11.5 }}>
                  One stop per line: When | Title | Detail | Amount (optional, drawn as a bar)
                </label>
                <LinesTextarea
                  rows={6}
                  placeholder="1993 | BSP is founded | It replaced the old Central Bank"
                  initial={(slide.timeline_events || [])
                    .map((ev) =>
                      [ev.when, ev.title, ev.detail, ...(ev.value ? [ev.value] : [])].join(' | ')
                    )
                    .join('\n')}
                  onText={(text) => updateSlide(idx, { timeline_events: parseTimeline(text) })}
                />
              </>
            )}

            {slide.template === 'beforeafter' && (
              <>
                <div className="grid-2">
                  {(['before', 'after'] as const).map((side) => (
                    <div key={side}>
                      <input
                        className="input"
                        placeholder={side === 'before' ? 'Before label' : 'After label'}
                        value={slide[`${side}_label`] || ''}
                        onChange={(e) => updateSlide(idx, { [`${side}_label`]: e.target.value })}
                      />
                      <label
                        className="btn btn-ghost"
                        style={{ width: '100%', cursor: 'pointer', fontSize: 11.5, marginBottom: 6 }}
                      >
                        <Camera size={13} /> {side === 'before' ? 'Before photo' : 'After photo'}
                        <input
                          type="file"
                          accept="image/*"
                          style={{ display: 'none' }}
                          onChange={(e) =>
                            pickImage(e, (url) => updateSlide(idx, { [`${side}_image`]: url }))
                          }
                        />
                      </label>
                      {slide[`${side}_image`] && (
                        <img src={slide[`${side}_image`] || ''} alt={side} className="preview-img" />
                      )}
                    </div>
                  ))}
                </div>
                <textarea
                  className="textarea"
                  rows={2}
                  placeholder="Question or note under the pictures"
                  value={slide.callout_text || ''}
                  onChange={(e) => updateSlide(idx, { callout_text: e.target.value })}
                />
              </>
            )}

            {slide.template === 'flashcards' && (
              <>
                <LinesTextarea
                  rows={6}
                  placeholder={'One card per line as "Term: meaning"'}
                  initial={cardsToText(slide.flashcards)}
                  onText={(text) => updateSlide(idx, { flashcards: parseCards(text) })}
                />
                <label style={{ fontSize: 11.5 }}>
                  More pop-up words. Card terms and these become tappable in the whole lesson.
                </label>
                <LinesTextarea
                  rows={3}
                  placeholder={'One word per line as "Word: meaning"'}
                  initial={cardsToText(slide.glossary)}
                  onText={(text) => updateSlide(idx, { glossary: parseCards(text) })}
                />
              </>
            )}

            {slide.template === 'sorter' && (
              <>
                <label style={{ fontSize: 11.5 }}>
                  One item per line: Group | Item | Why
                </label>
                <LinesTextarea
                  rows={6}
                  placeholder="Direct Tax | Income tax | The earner pays it directly"
                  initial={(slide.sorter_items || [])
                    .map((it) =>
                      [slide.sorter_buckets?.[it.bucket] || '', it.text, it.why || ''].join(' | ')
                    )
                    .join('\n')}
                  onText={(text) => updateSlide(idx, parseSorter(text))}
                />
              </>
            )}

            {slide.template === 'scenario' && (
              <>
                <textarea
                  className="textarea"
                  rows={3}
                  placeholder="Describe the real-life situation..."
                  value={slide.scenario_text || ''}
                  onChange={(e) => updateSlide(idx, { scenario_text: e.target.value })}
                />
                <label style={{ fontSize: 11.5 }}>
                  One choice per line: Choice | Feedback. Start the best answer with *
                </label>
                <LinesTextarea
                  rows={5}
                  placeholder="* Ask for a receipt | It proves the sale was recorded"
                  initial={(slide.scenario_choices || [])
                    .map((c) => `${c.is_best ? '* ' : ''}${c.text} | ${c.feedback}`)
                    .join('\n')}
                  onText={(text) =>
                    updateSlide(idx, { scenario_choices: parseChoices(text) })
                  }
                />
              </>
            )}

            {slide.template === 'callout' && (
              <textarea
                className="textarea"
                rows={2}
                placeholder="Short, memorable takeaway..."
                value={slide.callout_text || ''}
                onChange={(e) =>
                  updateSlide(idx, { callout_text: e.target.value })
                }
              />
            )}

            <input
              className="input"
              placeholder="YouTube video link (optional)"
              value={slide.video_url || ''}
              onChange={(e) => updateSlide(idx, { video_url: e.target.value.trim() })}
            />
            {slide.video_url && !youtubeId(slide.video_url) && (
              <p style={{ fontSize: 11.5, color: '#fbbf24', margin: '-4px 0 8px' }}>
                This does not look like a YouTube link, so students will not see it.
              </p>
            )}

            {/* Per-slide image upload */}
            <div style={{ marginTop: 6 }}>
              <label className="btn btn-ghost" style={{ width: '100%', cursor: 'pointer', fontSize: 11.5 }}>
                <Camera size={13} />{' '}
                {slide.image_data ? 'Change Slide Image' : 'Attach Image / Diagram to Slide'}
                <input
                  type="file"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={(e) =>
                    pickImage(e, (url) => updateSlide(idx, { image_data: url }))
                  }
                />
              </label>
              {slide.image_data && (
                <div style={{ marginTop: 6 }}>
                  <img src={slide.image_data} alt="Slide attachment" className="preview-img" />
                  <input
                    className="input"
                    placeholder="Image caption (optional)"
                    value={slide.image_caption || ''}
                    onChange={(e) =>
                      updateSlide(idx, { image_caption: e.target.value })
                    }
                  />
                  <button
                    type="button"
                    className="btn btn-ghost"
                    style={{ fontSize: 11, color: '#f87171', padding: '4px 8px' }}
                    onClick={() => updateSlide(idx, { image_data: null, image_caption: '' })}
                  >
                    Remove Slide Image
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Add Slide Bar */}
        <div style={{ display: 'flex', gap: 6, marginTop: 6 }}>
          <select
            className="select"
            style={{ marginBottom: 0, flex: 1 }}
            value={newSlideTpl}
            onChange={(e) =>
              setNewSlideTpl(e.target.value as LessonSlideTemplate)
            }
          >
            <option value="concept">Concept Card</option>
            <option value="organizer">Graphic Organizer / Concept Map</option>
            <option value="steps">Step-by-Step Flow</option>
            <option value="comparison">Comparison Table</option>
            <option value="callout">Takeaway Callout</option>
            <option value="flashcards">Flashcards (Tap to Flip)</option>
            <option value="sorter">Sorting Game</option>
            <option value="scenario">Real-Life Decision / Quick Check</option>
            <option value="hotspot">Picture Hotspots (Tap to Explore)</option>
            <option value="timeline">Timeline / What-If Slider</option>
            <option value="beforeafter">Before &amp; After Slider</option>
            <option value="venn">Venn Diagram</option>
          </select>
          <button
            type="button"
            className="btn btn-primary"
            style={{ width: 'auto', padding: '8px 12px', fontSize: 12 }}
            onClick={() =>
              setDraft({
                ...draft,
                slides: [...slides, makeEmptySlide(newSlideTpl)]
              })
            }
          >
            <PlusCircle size={14} /> Add Slide
          </button>
        </div>
      </div>

      {/* Fallback Summary Notes */}
      <label style={{ fontSize: 11.5 }}>
        Summary Notes (quick fallback text)
      </label>
      <textarea
        className="textarea"
        rows={3}
        placeholder="Short summary bullets..."
        value={draft.content}
        onChange={(e) => setDraft({ ...draft, content: e.target.value })}
      />

      <label
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          fontSize: 12.5,
          marginBottom: 12
        }}
      >
        <input
          type="checkbox"
          checked={draft.is_unlocked}
          onChange={(e) =>
            setDraft({ ...draft, is_unlocked: e.target.checked })
          }
        />
        Unlock Immediately for Students
      </label>

      <div className="grid-2">
        <button type="button" className="btn btn-ghost" onClick={onCancel}>
          Cancel
        </button>
        <button
          type="button"
          className="btn btn-accent"
          disabled={saving}
          onClick={async () => {
            if (!draft.title.trim()) {
              alert('Please enter a Lesson Title.');
              return;
            }
            setSaving(true);
            await onSave({
              ...draft,
              title: draft.title.trim(),
              week_label: draft.week_label.trim() || 'Week 1'
            });
            setSaving(false);
          }}
        >
          {saving ? 'Saving...' : 'Save Lesson'}
        </button>
      </div>
    </div>
  );
}
