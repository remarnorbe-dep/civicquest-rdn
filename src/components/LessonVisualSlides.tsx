import { useState } from 'react';
import type { ReactNode, TouchEvent } from 'react';
import { Check, MoveHorizontal } from 'lucide-react';
import type { LessonSlide } from '../types';

interface VisualSlideProps {
  slide: LessonSlide;
  /** Renders text with the lesson's tappable glossary words. */
  renderText: (text: string) => ReactNode;
}

/** Dragging a slider must not also swipe to the next slide. */
const keepTouch = {
  onTouchStart: (e: TouchEvent) => e.stopPropagation(),
  onTouchEnd: (e: TouchEvent) => e.stopPropagation()
};

/** Tap numbered points on a picture, map or diagram. */
export function HotspotSlide({ slide, renderText }: VisualSlideProps) {
  const spots = slide.hotspots || [];
  const [active, setActive] = useState<number | null>(null);
  const [seen, setSeen] = useState<number[]>([]);
  const [loading, setLoading] = useState(Boolean(slide.image_data));
  const open = active === null ? null : spots[active];

  return (
    <div>
      <div className="lx-hint">
        I-tap ang bawat numero sa larawan • Natuklasan: {seen.length}/{spots.length}
      </div>
      <div className={`lx-picture${loading ? ' is-loading' : ''}`}>
        {slide.image_data && (
          <img
            src={slide.image_data}
            alt={slide.image_caption || slide.title}
            onLoad={() => setLoading(false)}
            onError={() => setLoading(false)}
          />
        )}
        {spots.map((spot, i) => (
          <button
            key={i}
            type="button"
            className={`lx-pin${active === i ? ' is-active' : ''}${seen.includes(i) ? ' is-seen' : ''}`}
            style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
            aria-label={`${i + 1}. ${spot.label}`}
            aria-pressed={active === i}
            onClick={() => {
              setActive(i);
              setSeen((prev) => (prev.includes(i) ? prev : [...prev, i]));
            }}
          >
            <span>{seen.includes(i) && active !== i ? <Check size={14} /> : i + 1}</span>
          </button>
        ))}
      </div>
      <div className="lx-detail" role="status">
        {open ? (
          <>
            <strong>
              {(active ?? 0) + 1}. {open.label}
            </strong>
            <p>{renderText(open.detail)}</p>
          </>
        ) : (
          <p className="lx-empty">Pumili ng numero para mabasa ang paliwanag.</p>
        )}
      </div>
    </div>
  );
}

/** Reads the number out of labels such as "₱4,000" or "12%". */
function barNumber(value: string | undefined): number {
  return Number((value || '').replace(/[^\d.]/g, '')) || 0;
}

/** Drag through events, stages or "what if" levels. Optional values draw as bars. */
export function TimelineSlide({ slide, renderText }: VisualSlideProps) {
  const events = slide.timeline_events || [];
  const [at, setAt] = useState(0);
  const event = events[Math.min(at, events.length - 1)];
  if (!event) return null;

  const max = Math.max(...events.map((e) => barNumber(e.value)));

  return (
    <div>
      <div className="lx-hint">I-drag ang slider o i-tap ang mga tuldok</div>
      {max > 0 && (
        <div className="lx-bars" aria-hidden="true">
          {events.map((e, i) => (
            <div key={i} className={i === at ? 'is-active' : ''}>
              <small>{i === at ? e.value : ''}</small>
              <span style={{ height: `${Math.max(3, (barNumber(e.value) / max) * 64)}px` }} />
            </div>
          ))}
        </div>
      )}
      <div className="lx-track" {...keepTouch}>
        <div className="lx-dots" aria-hidden="true">
          {events.map((_, i) => (
            <i key={i} className={i <= at ? 'is-past' : ''} />
          ))}
        </div>
        <input
          type="range"
          min={0}
          max={events.length - 1}
          step={1}
          value={at}
          aria-label={slide.title}
          aria-valuetext={`${event.when}: ${event.title}`}
          onChange={(e) => setAt(Number(e.target.value))}
        />
      </div>
      <div className="lx-event" key={at}>
        <span className="lx-when">{event.when}</span>
        <strong>{event.title}</strong>
        <p>{renderText(event.detail)}</p>
      </div>
    </div>
  );
}

/** Drag the divider to compare two pictures of the same place or idea. */
export function BeforeAfterSlide({ slide, renderText }: VisualSlideProps) {
  const [split, setSplit] = useState(50);
  const before = slide.before_label || 'Noon';
  const after = slide.after_label || 'Ngayon';

  return (
    <div>
      <div className="lx-hint">I-drag pakaliwa o pakanan para ihambing</div>
      <div className="lx-picture lx-compare" {...keepTouch}>
        {slide.after_image && <img src={slide.after_image} alt={after} />}
        {slide.before_image && (
          <img
            src={slide.before_image}
            alt={before}
            className="lx-over"
            style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
          />
        )}
        <span className="lx-tag is-left" style={{ opacity: split > 22 ? 1 : 0 }}>{before}</span>
        <span className="lx-tag is-right" style={{ opacity: split < 78 ? 1 : 0 }}>{after}</span>
        <div className="lx-divider" style={{ left: `${split}%` }} aria-hidden="true">
          <span><MoveHorizontal size={18} /></span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={split}
          aria-label={`Ihambing: ${before} at ${after}`}
          aria-valuetext={`${split}% ${before}`}
          onChange={(e) => setSplit(Number(e.target.value))}
        />
      </div>
      {slide.callout_text && (
        <div className="lx-detail"><p>{renderText(slide.callout_text)}</p></div>
      )}
    </div>
  );
}

/** Two overlapping circles: tap a side or the shared middle. */
export function VennSlide({ slide, renderText }: VisualSlideProps) {
  const [open, setOpen] = useState<'left' | 'both' | 'right' | null>(null);
  const left = slide.comparison_left?.heading || 'A';
  const right = slide.comparison_right?.heading || 'B';
  const regions = {
    left: { name: left, points: slide.comparison_left?.points || [] },
    both: { name: 'Pareho', points: slide.comparison_both || [] },
    right: { name: right, points: slide.comparison_right?.points || [] }
  };
  const keys = ['left', 'both', 'right'] as const;

  return (
    <div>
      <div className="lx-hint">I-tap ang bawat bahagi ng Venn diagram</div>
      {/* The labelled buttons below do the same job for keyboards and screen readers. */}
      <svg className="lx-venn" viewBox="0 0 320 170" aria-hidden="true">
        <circle cx="110" cy="85" r="80" className={`is-left${open === 'left' ? ' is-on' : ''}`} onClick={() => setOpen('left')} />
        <circle cx="210" cy="85" r="80" className={`is-right${open === 'right' ? ' is-on' : ''}`} onClick={() => setOpen('right')} />
        <path
          d="M160 22.55A80 80 0 0 1 160 147.45A80 80 0 0 1 160 22.55Z"
          className={`is-both${open === 'both' ? ' is-on' : ''}`}
          onClick={() => setOpen('both')}
        />
        <text x="160" y="90">?</text>
      </svg>
      <div className="lx-tabs">
        {keys.map((key) => (
          <button
            key={key}
            type="button"
            className={`is-${key}${open === key ? ' is-on' : ''}`}
            aria-pressed={open === key}
            onClick={() => setOpen(key)}
          >
            {regions[key].name}
          </button>
        ))}
      </div>
      <div className="lx-detail" role="status">
        {open ? (
          <ul>
            {regions[open].points.map((point, i) => (
              <li key={i}>{renderText(point)}</li>
            ))}
          </ul>
        ) : (
          <p className="lx-empty">Hulaan muna: ano kaya ang pareho sa dalawa?</p>
        )}
      </div>
    </div>
  );
}

/** Shows one step at a time so students predict before they see the answer. */
export function RevealSteps({ steps, renderText }: { steps: string[]; renderText: VisualSlideProps['renderText'] }) {
  const [shown, setShown] = useState(1);
  return (
    <div className="lx-choices">
      {steps.slice(0, shown).map((step, i) => (
        <div key={i} className="lx-step">
          <span>{i + 1}</span>
          <div>{renderText(step)}</div>
        </div>
      ))}
      {shown < steps.length && (
        <button type="button" className="lx-choice lx-bucket lx-more" onClick={() => setShown((n) => n + 1)}>
          Ano ang susunod? I-tap para makita ({shown}/{steps.length})
        </button>
      )}
    </div>
  );
}
