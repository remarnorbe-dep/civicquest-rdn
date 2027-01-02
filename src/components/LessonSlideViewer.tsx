import React, { useCallback, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  GitBranch,
  Hourglass,
  Layers,
  Lightbulb,
  ListOrdered,
  MapPin,
  MessageCircleQuestion,
  Shapes,
  Sparkles,
  Scale,
  SplitSquareHorizontal,
  Trophy
} from 'lucide-react';
import type { LessonFlashcard, LessonSlide, ReviewerTopic } from '../types';
import { periodLabel } from '../lib/gradingPeriod';
import { collectGlossary, slideToSpeech, splitByGlossary, youtubeId } from '../lib/lessonText';
import { FlashcardsSlide, ScenarioSlide, SorterSlide } from './LessonInteractiveSlides';
import { GlossaryPopup, GlossaryText, ReadAloudButton, SlideVideo } from './LessonSlideTools';
import {
  BeforeAfterSlide,
  HotspotSlide,
  RevealSteps,
  TimelineSlide,
  VennSlide
} from './LessonVisualSlides';

interface Props {
  lesson: ReviewerTopic;
  onBack?: () => void;
  backLabel?: string;
  /** Left out in teacher previews, where finishing a lesson earns nothing */
  reward?: { xp: number; claimed: boolean; onClaim: () => void };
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
      subtitle: `${periodLabel(lesson.quarter)} • ${lesson.week_label}`,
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
      subtitle: `${periodLabel(lesson.quarter)} • ${lesson.week_label}`,
      bullets: lines.slice(i, i + chunkSize)
    });
  }

  if (slides.length === 0) {
    slides.push({
      id: `${lesson.id}-empty`,
      template: 'callout',
      title: lesson.title,
      subtitle: `${periodLabel(lesson.quarter)} • ${lesson.week_label}`,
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
  if (template === 'hotspot') {
    return (
      <span className="badge" style={{ color: '#f87171', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
        <MapPin size={11} /> Tuklasin
      </span>
    );
  }
  if (template === 'timeline') {
    return (
      <span className="badge" style={{ color: '#fbbf24', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
        <Hourglass size={11} /> Slider
      </span>
    );
  }
  if (template === 'beforeafter') {
    return (
      <span className="badge" style={{ color: '#a3e635', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
        <SplitSquareHorizontal size={11} /> Bago at Pagkatapos
      </span>
    );
  }
  if (template === 'venn') {
    return (
      <span className="badge" style={{ color: '#67e8f9', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
        <Scale size={11} /> Venn Diagram
      </span>
    );
  }
  if (template === 'flashcards') {
    return (
      <span className="badge" style={{ color: '#22d3ee', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
        <Layers size={11} /> Flashcards
      </span>
    );
  }
  if (template === 'sorter') {
    return (
      <span className="badge" style={{ color: '#f472b6', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
        <Shapes size={11} /> Sorting Game
      </span>
    );
  }
  if (template === 'scenario') {
    return (
      <span className="badge" style={{ color: '#fb923c', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
        <MessageCircleQuestion size={11} /> Ikaw ang Magpasya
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
  backLabel = '← Back to All Lessons',
  reward
}: Props) {
  const slides = useMemo(
    () =>
      lesson.slides && lesson.slides.length > 0
        ? lesson.slides
        : buildFallbackSlides(lesson),
    [lesson]
  );

  const [index, setIndex] = useState(0);
  const [seen, setSeen] = useState<ReadonlySet<number>>(() => new Set([0]));
  const touchStartX = useRef<number | null>(null);
  const safeIndex = Math.min(index, Math.max(0, slides.length - 1));
  const slide = slides[safeIndex];

  const glossary = useMemo(() => collectGlossary(slides), [slides]);
  const [openTerm, setOpenTerm] = useState<LessonFlashcard | null>(null);
  const closeTerm = useCallback(() => setOpenTerm(null), []);
  const videoId = youtubeId(slide.video_url);

  const goTo = (target: number) => {
    setOpenTerm(null);
    const next = Math.min(slides.length - 1, Math.max(0, target));
    setIndex(next);
    setSeen((prev) => (prev.has(next) ? prev : new Set(prev).add(next)));
  };
  const unseen = slides.findIndex((_, i) => !seen.has(i));
  const goPrev = () => goTo(safeIndex - 1);
  const goNext = () => goTo(safeIndex + 1);

  const renderText = (text: string) => (
    <GlossaryText parts={splitByGlossary(text, glossary)} onTerm={setOpenTerm} />
  );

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
          {periodLabel(lesson.quarter)} • {lesson.week_label}
        </span>
        <ReadAloudButton key={slide.id} text={slideToSpeech(slide)} />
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

        {videoId && <SlideVideo key={`video-${slide.id}`} videoId={videoId} title={slide.title} />}

        {/* Optional Slide Image (or cover image on slide 1) */}
        {slide.template !== 'hotspot' && (slide.image_data || (safeIndex === 0 && lesson.cover_image)) && (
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
                <span>{renderText(b)}</span>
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
                    {renderText(node.detail)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Template: Step-by-Step Flow */}
        {slide.template === 'steps' && slide.reveal && (
          <RevealSteps key={slide.id} steps={slide.bullets || []} renderText={renderText} />
        )}
        {slide.template === 'steps' && !slide.reveal && (slide.bullets || []).length > 0 && (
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
                <span>{renderText(step)}</span>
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
                      {renderText(pt)}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {/* Interactive practice slides. Keyed by slide so each one starts fresh. */}
        {slide.template === 'flashcards' && <FlashcardsSlide key={slide.id} slide={slide} />}
        {slide.template === 'sorter' && <SorterSlide key={slide.id} slide={slide} />}
        {slide.template === 'scenario' && <ScenarioSlide key={slide.id} slide={slide} />}
        {slide.template === 'hotspot' && (
          <HotspotSlide key={slide.id} slide={slide} renderText={renderText} />
        )}
        {slide.template === 'timeline' && (
          <TimelineSlide key={slide.id} slide={slide} renderText={renderText} />
        )}
        {slide.template === 'beforeafter' && (
          <BeforeAfterSlide key={slide.id} slide={slide} renderText={renderText} />
        )}
        {slide.template === 'venn' && (
          <VennSlide key={slide.id} slide={slide} renderText={renderText} />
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
              {renderText(slide.callout_text || (slide.bullets || []).join(' '))}
            </p>
          </div>
        )}
      </div>

      {reward && safeIndex === slides.length - 1 && (
        <div className={`lesson-reward ${reward.claimed ? 'lesson-reward-done' : ''}`} aria-live="polite">
          {reward.claimed ? (
            <>
              <CheckCircle2 size={20} />
              <div>
                <strong>Natapos mo na ang araling ito!</strong>
                <span>+{reward.xp} XP ang nakuha mo. Isang beses lang ito bawat aralin.</span>
              </div>
            </>
          ) : unseen >= 0 ? (
            <button type="button" className="btn btn-ghost" onClick={() => goTo(unseen)}>
              Tingnan muna ang slide {unseen + 1} para makuha ang +{reward.xp} XP
            </button>
          ) : (
            <button type="button" className="btn btn-accent" onClick={reward.onClaim}>
              <Trophy size={16} /> Tapusin ang Aralin (+{reward.xp} XP)
            </button>
          )}
        </div>
      )}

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
              onClick={() => goTo(i)}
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

      {openTerm && <GlossaryPopup entry={openTerm} onClose={closeTerm} />}
    </div>
  );
}
