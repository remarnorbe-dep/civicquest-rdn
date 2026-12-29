import React, { useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  GitBranch,
  Lightbulb,
  ListOrdered,
  Sparkles,
  Scale
} from 'lucide-react';
import type { LessonSlide, ReviewerTopic } from '../types';

interface Props {
  lesson: ReviewerTopic;
  onBack?: () => void;
  backLabel?: string;
}

export function buildFallbackSlides(lesson: ReviewerTopic): LessonSlide[] {
  const lines = (lesson.content || '')
    .split('\n')
    .map((line) => line.replace(/^[•\-*\d.)\s]+/, '').trim())
    .filter(Boolean);

  const slides: LessonSlide[] = [];

  if (lesson.cover_image || lesson.key_terms) {
    slides.push({
      id: `${lesson.id}-overview`,
      template: 'concept',
      title: lesson.title,
      subtitle: `Q${lesson.quarter} • ${lesson.week_label}`,
      bullets: lesson.key_terms
        ? lesson.key_terms
            .split(',')
            .map((k) => k.trim())
            .filter(Boolean)
            .slice(0, 5)
        : lines.slice(0, 3),
      image_data: lesson.cover_image || null
    });
  }

  const chunkSize = 3;
  for (let i = 0; i < lines.length; i += chunkSize) {
    slides.push({
      id: `${lesson.id}-part-${i}`,
      template: 'concept',
      title: i === 0 ? 'Key Ideas' : `Key Ideas (Part ${Math.floor(i / chunkSize) + 1})`,
      subtitle: lesson.competency_code,
      bullets: lines.slice(i, i + chunkSize)
    });
  }

  if (slides.length === 0) {
    slides.push({
      id: `${lesson.id}-empty`,
      template: 'callout',
      title: lesson.title,
      subtitle: lesson.competency_code,
      callout_text: lesson.content || 'No lesson content added yet.'
    });
  }

  return slides;
}

function SlideTemplateBadge({ template }: { template: LessonSlide['template'] }) {
  if (template === 'organizer') {
    return (
      <span className="badge" style={{ color: '#c084fc', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
        <GitBranch size={11} /> Concept Map
      </span>
    );
  }
  if (template === 'steps') {
    return (
      <span className="badge" style={{ color: '#38bdf8', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
        <ListOrdered size={11} /> Step-by-Step
      </span>
    );
  }
  if (template === 'comparison') {
    return (
      <span className="badge" style={{ color: '#fbbf24', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
        <Scale size={11} /> Compare
      </span>
    );
  }
  if (template === 'callout') {
    return (
      <span className="badge" style={{ color: '#34d399', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
        <Lightbulb size={11} /> Takeaway
      </span>
    );
  }
  return (
    <span className="badge" style={{ color: '#60a5fa', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
      <Sparkles size={11} /> Concept
    </span>
  );
}

export function LessonSlideViewer({
  lesson,
  onBack,
  backLabel = '← Back to All Lessons'
}: Props) {
  const slides = useMemo(
    () =>
      lesson.slides && lesson.slides.length > 0
        ? lesson.slides
        : buildFallbackSlides(lesson),
    [lesson]
  );

  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const safeIndex = Math.min(index, Math.max(0, slides.length - 1));
  const slide = slides[safeIndex];

  const goPrev = () => setIndex((i) => Math.max(0, i - 1));
  const goNext = () => setIndex((i) => Math.min(slides.length - 1, i + 1));

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const dx = endX - touchStartX.current;
    if (dx < -45) goNext();
    else if (dx > 45) goPrev();
    touchStartX.current = null;
  };

  return (
    <div className="card" style={{ padding: 14 }}>
      {onBack && (
        <button
          type="button"
          className="btn btn-ghost"
          style={{ padding: '6px 10px', fontSize: 12, marginBottom: 10 }}
          onClick={onBack}
        >
          {backLabel}
        </button>
      )}

      <div className="row-between" style={{ marginBottom: 6 }}>
        <span className="badge" style={{ color: '#38bdf8' }}>
          Q{lesson.quarter} • {lesson.week_label}
        </span>
        <span className="badge">{lesson.competency_code}</span>
      </div>

      <h3 style={{ margin: '6px 0 4px', fontSize: 16.5 }}>{lesson.title}</h3>

      {lesson.key_terms && (
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 5,
            marginBottom: 10
          }}
        >
          {lesson.key_terms
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean)
            .slice(0, 6)
            .map((term) => (
              <span
                key={term}
                style={{
                  fontSize: 10.5,
                  padding: '2px 8px',
                  borderRadius: 999,
                  background: 'rgba(251, 191, 36, 0.12)',
                  border: '1px solid rgba(251, 191, 36, 0.3)',
                  color: '#fbbf24',
                  fontWeight: 600
                }}
              >
                {term}
              </span>
            ))}
        </div>
      )}

      {/* Progress Bar & Counter */}
      <div className="row-between" style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 6 }}>
        <SlideTemplateBadge template={slide.template} />
        <span className="tabular-nums" style={{ fontWeight: 700 }}>
          Slide {safeIndex + 1} / {slides.length}
        </span>
      </div>

      <div
        style={{
          height: 4,
          borderRadius: 999,
          background: 'var(--card-alt)',
          overflow: 'hidden',
          marginBottom: 10
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${((safeIndex + 1) / slides.length) * 100}%`,
            background: 'linear-gradient(90deg, #38bdf8, #818cf8)',
            transition: 'width 0.25s ease'
          }}
        />
      </div>

      {/* Swipeable Slide Canvas */}
      <div
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        style={{
          background:
            slide.template === 'callout'
              ? 'linear-gradient(135deg, rgba(16, 185, 129, 0.14), rgba(56, 189, 248, 0.10))'
              : slide.template === 'organizer'
              ? 'linear-gradient(180deg, rgba(139, 92, 246, 0.12), rgba(15, 23, 42, 0.85))'
              : 'var(--card-alt)',
          border:
            slide.template === 'callout'
              ? '1.5px solid rgba(52, 211, 153, 0.45)'
              : slide.template === 'organizer'
              ? '1.5px solid rgba(192, 132, 252, 0.4)'
              : '1px solid var(--border)',
          borderRadius: 16,
          padding: 16,
          minHeight: 230,
          display: 'flex',
          flexDirection: 'column',
          gap: 10
        }}
      >
        <div>
          {slide.subtitle && (
            <div
              style={{
                fontSize: 10.5,
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: 0.6,
                color: '#38bdf8',
                marginBottom: 3
              }}
            >
              {slide.subtitle}
            </div>
          )}
          <h4 style={{ margin: 0, fontSize: 17, lineHeight: 1.3 }}>
            {slide.title}
          </h4>
        </div>

        {/* Optional Slide Image (or cover image on slide 1) */}
        {(slide.image_data || (safeIndex === 0 && lesson.cover_image)) && (
          <figure style={{ margin: 0 }}>
            <img
              src={slide.image_data || lesson.cover_image || ''}
              alt={slide.image_caption || slide.title}
              style={{
                width: '100%',
                maxHeight: 200,
                objectFit: 'cover',
                borderRadius: 12,
                border: '1px solid var(--border)',
                display: 'block'
              }}
            />
            {slide.image_caption && (
              <figcaption
                style={{
                  fontSize: 11,
                  color: 'var(--muted)',
                  marginTop: 4,
                  textAlign: 'center'
                }}
              >
                {slide.image_caption}
              </figcaption>
            )}
          </figure>
        )}

        {/* Template: Concept Bullets */}
        {slide.template === 'concept' && slide.bullets && slide.bullets.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {slide.bullets.map((b, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 9,
                  background: 'rgba(15, 23, 42, 0.6)',
                  border: '1px solid var(--border)',
                  borderRadius: 11,
                  padding: '9px 11px',
                  fontSize: 13,
                  lineHeight: 1.45
                }}
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: 999,
                    background: '#38bdf8',
                    marginTop: 6,
                    flexShrink: 0
                  }}
                />
                <span>{b}</span>
              </div>
            ))}
          </div>
        )}

        {/* Template: Visual Graphic Organizer / Concept Map */}
        {slide.template === 'organizer' && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0 }}>
            <div
              style={{
                background: 'linear-gradient(135deg, #7c3aed, #2563eb)',
                color: '#fff',
                fontWeight: 800,
                fontSize: 14,
                padding: '10px 18px',
                borderRadius: 999,
                textAlign: 'center',
                boxShadow: '0 6px 20px rgba(124, 58, 237, 0.35)',
                maxWidth: '92%'
              }}
            >
              {slide.organizer_center || slide.title}
            </div>

            {/* Branch stem connector */}
            <svg width="100%" height="26" viewBox="0 0 240 26" preserveAspectRatio="none" aria-hidden="true">
              <line x1="120" y1="0" x2="120" y2="12" stroke="#a78bfa" strokeWidth="2" />
              <line x1="55" y1="12" x2="185" y2="12" stroke="#a78bfa" strokeWidth="2" />
              <line x1="55" y1="12" x2="55" y2="26" stroke="#a78bfa" strokeWidth="2" />
              <line x1="185" y1="12" x2="185" y2="26" stroke="#a78bfa" strokeWidth="2" />
            </svg>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: 8,
                width: '100%'
              }}
            >
              {(slide.organizer_nodes || []).map((node, i) => (
                <div
                  key={i}
                  style={{
                    background: 'rgba(15, 23, 42, 0.78)',
                    border: '1px solid rgba(167, 139, 250, 0.4)',
                    borderRadius: 12,
                    padding: '9px 10px'
                  }}
                >
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 800,
                      color: '#c4b5fd',
                      marginBottom: 3
                    }}
                  >
                    {node.label}
                  </div>
                  <div style={{ fontSize: 11.5, color: '#e2e8f0', lineHeight: 1.35 }}>
                    {node.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Template: Step-by-Step Flow */}
        {slide.template === 'steps' && (slide.bullets || []).length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            {(slide.bullets || []).map((step, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  background: 'rgba(15, 23, 42, 0.65)',
                  border: '1px solid var(--border)',
                  borderRadius: 11,
                  padding: '9px 11px',
                  fontSize: 12.8,
                  lineHeight: 1.4
                }}
              >
                <span
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: 999,
                    background: 'linear-gradient(135deg, #0284c7, #38bdf8)',
                    color: '#fff',
                    fontSize: 12,
                    fontWeight: 800,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  {i + 1}
                </span>
                <span>{step}</span>
              </div>
            ))}
          </div>
        )}

        {/* Template: Side-by-Side Comparison */}
        {slide.template === 'comparison' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {[
              { side: slide.comparison_left, color: '#f59e0b' },
              { side: slide.comparison_right, color: '#34d399' }
            ].map(({ side, color }, idx) => (
              <div
                key={idx}
                style={{
                  background: 'rgba(15, 23, 42, 0.72)',
                  border: `1px solid ${color}55`,
                  borderRadius: 12,
                  padding: 10
                }}
              >
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 800,
                    color,
                    marginBottom: 6,
                    paddingBottom: 4,
                    borderBottom: `1px solid ${color}33`
                  }}
                >
                  {side?.heading || (idx === 0 ? 'Side A' : 'Side B')}
                </div>
                <ul style={{ margin: 0, paddingLeft: 14, fontSize: 11.8, lineHeight: 1.45, color: '#e2e8f0' }}>
                  {(side?.points || []).map((pt, pIdx) => (
                    <li key={pIdx} style={{ marginBottom: 4 }}>
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {/* Template: Key Takeaway Callout */}
        {slide.template === 'callout' && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              justifyContent: 'center',
              flex: 1,
              gap: 10,
              padding: '10px 4px'
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 999,
                background: 'rgba(52, 211, 153, 0.18)',
                border: '1px solid rgba(52, 211, 153, 0.5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <Lightbulb size={24} color="#34d399" />
            </div>
            <p
              style={{
                margin: 0,
                fontSize: 14.5,
                lineHeight: 1.55,
                fontWeight: 600,
                color: '#ecfdf5'
              }}
            >
              {slide.callout_text || (slide.bullets || []).join(' ')}
            </p>
          </div>
        )}
      </div>

      {/* Controls: Prev / Dots / Next */}
      <div
        className="row-between"
        style={{ marginTop: 12, gap: 8 }}
      >
        <button
          type="button"
          className="btn btn-ghost"
          style={{ width: 'auto', padding: '8px 12px', fontSize: 12 }}
          onClick={goPrev}
          disabled={safeIndex === 0}
        >
          <ChevronLeft size={15} /> Prev
        </button>

        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
          {slides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setIndex(i)}
              style={{
                width: i === safeIndex ? 18 : 8,
                height: 8,
                borderRadius: 999,
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                background: i === safeIndex ? '#38bdf8' : 'rgba(148, 163, 184, 0.35)',
                transition: 'all 0.2s ease'
              }}
            />
          ))}
        </div>

        <button
          type="button"
          className="btn btn-primary"
          style={{ width: 'auto', padding: '8px 12px', fontSize: 12 }}
          onClick={goNext}
          disabled={safeIndex >= slides.length - 1}
        >
          Next <ChevronRight size={15} />
        </button>
      </div>

      <div style={{ textAlign: 'center', fontSize: 10.5, color: 'var(--muted)', marginTop: 6 }}>
        Swipe left or right to flip slides
      </div>
    </div>
  );
}
