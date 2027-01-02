import { useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import type { LessonSlide } from '../types';

/*
 * Ungraded practice slides. Answers stay on the student's screen: nothing here
 * awards XP or syncs, so students can retry as often as they like, even offline.
 */

interface SlideProps {
  slide: LessonSlide;
}

/** Tap a card to flip from the term to its meaning. */
export function FlashcardsSlide({ slide }: SlideProps) {
  const cards = slide.flashcards || [];
  const [flipped, setFlipped] = useState<Record<number, boolean>>({});
  const [opened, setOpened] = useState<Record<number, boolean>>({});
  const openedCount = Object.keys(opened).length;

  return (
    <div>
      <div className="lx-hint">
        I-tap ang card para makita ang kahulugan • Nabuksan: {openedCount}/{cards.length}
      </div>
      <div className="lx-cards">
        {cards.map((card, i) => {
          const isFlipped = Boolean(flipped[i]);
          return (
            <button
              key={i}
              type="button"
              className={`lx-card${isFlipped ? ' is-flipped' : ''}`}
              aria-pressed={isFlipped}
              onClick={() => {
                setFlipped((prev) => ({ ...prev, [i]: !prev[i] }));
                setOpened((prev) => ({ ...prev, [i]: true }));
              }}
            >
              <span className="lx-card-inner">
                <span className="lx-face lx-front" aria-hidden={isFlipped}>
                  {card.front}
                </span>
                <span className="lx-face lx-back" aria-hidden={!isFlipped}>
                  {card.back}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** One item at a time: tap the group where it belongs. */
export function SorterSlide({ slide }: SlideProps) {
  const buckets = slide.sorter_buckets || [];
  const items = slide.sorter_items || [];
  const [picks, setPicks] = useState<number[]>([]);
  const [step, setStep] = useState(0);

  if (items.length === 0 || buckets.length === 0) return null;

  const score = picks.filter((pick, i) => pick === items[i].bucket).length;

  if (step >= items.length) {
    return (
      <div>
        <div className="lx-score" role="status">
          {score} / {items.length} ang tama
          <span>
            {score === items.length
              ? 'Mahusay! Nakuha mo lahat.'
              : 'Balikan ang may markang ekis, saka subukan muli.'}
          </span>
        </div>
        {buckets.map((bucket, b) => (
          <div key={bucket} className="lx-group">
            <strong>{bucket}</strong>
            {items.map((item, i) =>
              item.bucket === b ? (
                <div key={i} className="lx-group-item">
                  {picks[i] === item.bucket ? (
                    <CheckCircle2 size={14} color="#34d399" aria-label="Tama" />
                  ) : (
                    <XCircle size={14} color="#f87171" aria-label="Mali" />
                  )}
                  <span>{item.text}</span>
                </div>
              ) : null
            )}
          </div>
        ))}
        <button
          type="button"
          className="btn btn-ghost lx-action"
          onClick={() => {
            setPicks([]);
            setStep(0);
          }}
        >
          <RotateCcw size={13} /> Ulitin
        </button>
      </div>
    );
  }

  const item = items[step];
  const pick = picks[step];
  const answered = pick !== undefined;
  const isCorrect = pick === item.bucket;

  return (
    <div>
      <div className="lx-hint">
        Saan ito kabilang? • {step + 1} sa {items.length}
      </div>
      <div className="lx-prompt">{item.text}</div>
      <div className="lx-buckets">
        {buckets.map((bucket, b) => {
          const state = !answered
            ? ''
            : b === item.bucket
              ? ' is-right'
              : b === pick
                ? ' is-wrong'
                : ' is-dim';
          return (
            <button
              key={bucket}
              type="button"
              className={`lx-choice lx-bucket${state}`}
              disabled={answered}
              onClick={() => setPicks((prev) => [...prev, b])}
            >
              {bucket}
            </button>
          );
        })}
      </div>
      {answered && (
        <>
          <div className={`lx-feedback ${isCorrect ? 'is-right' : 'is-wrong'}`} role="status">
            <strong>{isCorrect ? 'Tama!' : `Hindi pa. ${buckets[item.bucket]} ito.`}</strong>{' '}
            {item.why}
          </div>
          <button
            type="button"
            className="btn btn-accent lx-action"
            onClick={() => setStep((s) => s + 1)}
          >
            {step + 1 < items.length ? 'Susunod na aytem' : 'Tingnan ang resulta'}
          </button>
        </>
      )}
    </div>
  );
}

/** A real-life situation where every choice explains its own consequence. */
export function ScenarioSlide({ slide }: SlideProps) {
  const choices = slide.scenario_choices || [];
  const [picked, setPicked] = useState<number | null>(null);

  return (
    <div>
      {slide.scenario_text && <div className="lx-prompt lx-story">{slide.scenario_text}</div>}
      <div className="lx-hint">
        {picked === null
          ? 'Pumili ng sagot para makita ang paliwanag.'
          : 'I-tap ang ibang sagot para ihambing ang paliwanag.'}
      </div>
      <div className="lx-choices">
        {choices.map((choice, i) => {
          const isPicked = picked === i;
          const tone = choice.is_best ? 'is-right' : 'is-wrong';
          return (
            <div key={i}>
              <button
                type="button"
                className={`lx-choice${isPicked ? ` ${tone}` : ''}`}
                aria-pressed={isPicked}
                onClick={() => setPicked(i)}
              >
                {choice.text}
              </button>
              {isPicked && (
                <div className={`lx-feedback ${tone}`} role="status">
                  <strong>{choice.is_best ? 'Pinakaangkop!' : 'Pag-isipan pa.'}</strong>{' '}
                  {choice.feedback}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
