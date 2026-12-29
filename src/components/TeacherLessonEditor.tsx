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
  LessonSlide,
  LessonSlideTemplate,
  ReviewerTopic
} from '../types';
import { compressImageToDataUrl } from '../lib/imageCompressor';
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
  return {
    id,
    template: 'concept',
    title: 'New Concept Slide',
    subtitle: 'Key Idea',
    bullets: ['Bullet point 1', 'Bullet point 2']
  };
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
  const [aiCompetencies, setAiCompetencies] = useState(
    initialLesson.competency_code || ''
  );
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
    if (!aiTopic.trim() || !aiCompetencies.trim()) {
      alert('Enter both a Topic and Competency / Learning Standard first.');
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
          competencies: aiCompetencies.trim(),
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
          competency_code: string;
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
        competency_code: data.lesson!.competency_code || prev.competency_code,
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
          placeholder="Competency / Learning Standard to master..."
          value={aiCompetencies}
          onChange={(e) => setAiCompetencies(e.target.value)}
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
          <label style={{ fontSize: 11.5 }}>Quarter</label>
          <select
            className="select"
            value={draft.quarter}
            onChange={(e) =>
              setDraft({ ...draft, quarter: Number(e.target.value) as 1 | 2 })
            }
          >
            <option value={1}>Quarter 1</option>
            <option value={2}>Quarter 2</option>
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

      <label style={{ fontSize: 11.5 }}>Competency Code</label>
      <input
        className="input"
        placeholder="e.g., Q1 LC 3"
        value={draft.competency_code}
        onChange={(e) => setDraft({ ...draft, competency_code: e.target.value })}
      />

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
              <textarea
                className="textarea"
                rows={3}
                placeholder="One crisp bullet per line..."
                value={(slide.bullets || []).join('\n')}
                onChange={(e) =>
                  updateSlide(idx, {
                    bullets: e.target.value.split('\n').filter((l) => l.length > 0)
                  })
                }
              />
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
                <textarea
                  className="textarea"
                  rows={4}
                  placeholder={'One branch per line as "Label: short detail"'}
                  value={(slide.organizer_nodes || [])
                    .map((n) => `${n.label}: ${n.detail}`)
                    .join('\n')}
                  onChange={(e) => {
                    const parsed = e.target.value
                      .split('\n')
                      .filter((l) => l.trim())
                      .map((line) => {
                        const colonIdx = line.indexOf(':');
                        if (colonIdx === -1) {
                          return { label: line.trim(), detail: '' };
                        }
                        return {
                          label: line.slice(0, colonIdx).trim(),
                          detail: line.slice(colonIdx + 1).trim()
                        };
                      })
                      .slice(0, 4);
                    updateSlide(idx, { organizer_nodes: parsed });
                  }}
                />
              </div>
            )}

            {slide.template === 'comparison' && (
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
                  <textarea
                    className="textarea"
                    rows={3}
                    placeholder="One point per line..."
                    value={(slide.comparison_left?.points || []).join('\n')}
                    onChange={(e) =>
                      updateSlide(idx, {
                        comparison_left: {
                          heading: slide.comparison_left?.heading || 'Side A',
                          points: e.target.value.split('\n').filter((l) => l.length > 0)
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
                  <textarea
                    className="textarea"
                    rows={3}
                    placeholder="One point per line..."
                    value={(slide.comparison_right?.points || []).join('\n')}
                    onChange={(e) =>
                      updateSlide(idx, {
                        comparison_right: {
                          heading: slide.comparison_right?.heading || 'Side B',
                          points: e.target.value.split('\n').filter((l) => l.length > 0)
                        }
                      })
                    }
                  />
                </div>
              </div>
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
              week_label: draft.week_label.trim() || 'Week 1',
              competency_code: draft.competency_code.trim() || 'CUSTOM-LC'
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
