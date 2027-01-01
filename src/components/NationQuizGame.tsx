import { useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Flame,
  Heart,
  Lock,
  Star,
  Volume2,
  VolumeX,
  Wrench,
  X,
  XCircle
} from 'lucide-react';
import type { ImpactSummary, QuizQuestion } from '../types';
import {
  getFinalScene,
  getLiveNation,
  getNationOutcome
} from '../lib/nationQuizEngine';
import type { NationEvent } from '../lib/nationQuizEngine';
import { isQuizMuted, playQuizSound, setQuizMuted } from '../lib/quizSound';
import { PhilippinesScene } from './PhilippinesScene';

/** How long the answer buttons stay locked so the reaction on the map is seen. */
const CONSEQUENCE_MS = 2300;
const LETTERS = 'ABCDEFGH';
const CONFETTI_COLORS = ['#fbbf24', '#34d399', '#38bdf8', '#fb7185', '#f8fafc', '#f59e0b'];

/** Full-stage celebration or impact that plays once per answer. */
function EventBurst({
  kind,
  severity,
  xp,
  streak
}: {
  kind: NationEvent['kind'];
  severity: number;
  xp?: number;
  streak?: number;
}) {
  if (kind === 'crisis') {
    return (
      <div className="nq-burst" aria-hidden="true">
        <span className="nq-burst-vignette" />
        <span className="nq-burst-flash" />
        {severity >= 3 && (
          <svg className="nq-lightning" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M28 -4L36 26 29 28 41 58 33 60 46 104M36 26L47 40M41 58L29 74" />
            <path d="M78 -4L70 22 77 25 66 52 72 54 63 82" />
          </svg>
        )}
        {Array.from({ length: 10 + severity * 2 }, (_, i) => (
          <i
            key={i}
            className="nq-debris"
            style={
              {
                left: `${(i * 37 + 11) % 100}%`,
                '--dx': `${((i * 53) % 90) - 45}px`,
                '--spin': `${((i * 97) % 500) - 250}deg`,
                '--s': `${5 + (i % 4) * 3}px`,
                animationDelay: `${0.3 + (i % 6) * 0.06}s`
              } as CSSProperties
            }
          />
        ))}
      </div>
    );
  }
  const pieces = kind === 'repair' ? 26 : 34;
  return (
    <div className="nq-burst" aria-hidden="true">
      <span className={`nq-burst-glow ${kind === 'repair' ? 'nq-burst-glow-green' : ''}`} />
      {Array.from({ length: pieces }, (_, i) => {
        const angle = (i / pieces) * Math.PI * 2 + (i % 3) * 0.2;
        const reach = 90 + ((i * 47) % 110);
        return (
          <i
            key={i}
            className="nq-confetti"
            style={
              {
                background: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
                '--x': `${Math.cos(angle) * reach}px`,
                '--y': `${Math.sin(angle) * reach * 0.8 - 50}px`,
                '--spin': `${((i * 131) % 900) - 450}deg`,
                animationDelay: `${0.5 + (i % 5) * 0.03}s`
              } as CSSProperties
            }
          />
        );
      })}
      {xp !== undefined && <strong className="nq-xp-pop">+{xp} XP</strong>}
      {streak !== undefined && streak >= 3 && (
        <strong className="nq-combo">{streak} IN A ROW!</strong>
      )}
    </div>
  );
}

/** Keeps the page behind a full-screen game view from scrolling. */
function useBodyScrollLock() {
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);
}

interface NationQuizGameProps {
  weekLabel: string;
  question: QuizQuestion;
  questionIndex: number;
  totalQuestions: number;
  /** Result of every resolved question so far, including the current one once answered */
  answers: boolean[];
  /** null = not answered, -1 = time ran out */
  selectedOption: number | null;
  score: number;
  xpPerItem: number;
  secondsLeft: number;
  timerSec: number;
  notice: string;
  onAnswer: (optionIndex: number) => void;
  onNext: () => void;
  onLockedExit: () => void;
  onDismissNotice: () => void;
}

export function NationQuizGame({
  weekLabel,
  question,
  questionIndex,
  totalQuestions,
  answers,
  selectedOption,
  score,
  xpPerItem,
  secondsLeft,
  timerSec,
  notice,
  onAnswer,
  onNext,
  onLockedExit,
  onDismissNotice
}: NationQuizGameProps) {
  const [muted, setMuted] = useState(isQuizMuted);
  const [settledIndex, setSettledIndex] = useState(-1);
  const bodyRef = useRef<HTMLDivElement>(null);
  const [bodyHeight, setBodyHeight] = useState(0);

  const answered = selectedOption !== null;
  const settled = answered && settledIndex === questionIndex;
  const timedOut = selectedOption === -1;
  const isCorrect = selectedOption === question.correct_index;
  const urgent = secondsLeft <= 10 && !answered;
  const isLast = questionIndex + 1 >= totalQuestions;

  const live = useMemo(
    () => getLiveNation(answers, totalQuestions),
    [answers, totalQuestions]
  );
  const event = answered ? live.lastEvent : null;
  const severity = event?.severity ?? 0;
  const inDanger = live.scene.crises.length >= 2;
  const prosperity = Math.round((live.correct / totalQuestions) * 100);

  useBodyScrollLock();

  useEffect(() => {
    if (!answered) return;
    if (!isQuizMuted()) {
      playQuizSound(isCorrect ? 'growth' : 'crisis', severity);
      // Android only; iPhones ignore it.
      navigator.vibrate?.(isCorrect ? 30 : [90, 50, 160]);
    }
    const timer = window.setTimeout(() => {
      // Hold the deck at its current height so the map does not resize.
      setBodyHeight(bodyRef.current?.offsetHeight ?? 0);
      setSettledIndex(questionIndex);
    }, CONSEQUENCE_MS);
    return () => window.clearTimeout(timer);
  }, [answered, isCorrect, questionIndex, severity]);

  const shortOptions =
    question.options.length === 4 &&
    question.options.every(
      (o) => o.length <= 24 && o.split(/\s+/).every((word) => word.length <= 13)
    );

  const toastIcon =
    event?.kind === 'crisis' ? (
      <AlertTriangle size={16} />
    ) : event?.kind === 'repair' ? (
      <Wrench size={15} />
    ) : (
      <Star size={15} fill="currentColor" />
    );

  return (
    <section className="nq-screen" aria-label="Nation Quiz">
      <header className="nq-hud">
        <div className="nq-hud-left">
          <button
            type="button"
            className="nq-icon-btn"
            onClick={onLockedExit}
            aria-label="Quiz in progress. Other tabs are locked."
          >
            <Lock size={15} />
          </button>
          <strong className="nq-progress tabular-nums">
            Q{questionIndex + 1} / {totalQuestions}
          </strong>
        </div>
        <div className="nq-hud-right">
          <span
            className="nq-status-chip"
            style={{ color: live.status.color, borderColor: `${live.status.color}66` }}
          >
            {live.status.label}
          </span>
          <div className="nq-meter" aria-hidden="true">
            {Array.from({ length: totalQuestions }, (_, i) => (
              <span
                key={i}
                className={`nq-seg ${i < live.correct ? 'nq-seg-on' : ''} ${
                  event && event.kind !== 'crisis' && i === live.correct - 1 ? 'nq-seg-new' : ''
                }`}
                style={
                  i < live.correct
                    ? {
                        background: `color-mix(in srgb, #34d399 ${Math.round(
                          (i / Math.max(1, totalQuestions - 1)) * 100
                        )}%, #3b82f6)`
                      }
                    : undefined
                }
              />
            ))}
          </div>
          <div className="nq-meter-label tabular-nums">
            <span>
              <Heart size={11} fill="currentColor" /> PROSPERITY: {prosperity}%
            </span>
            <span>
              {score} / {totalQuestions}
            </span>
          </div>
        </div>
      </header>

      <div className={`nq-stage ${inDanger ? 'nq-danger' : ''}`}>
        <div
          className={`nq-board ${event?.kind === 'crisis' ? 'nq-quake' : ''}`}
          style={{ '--amp': 1 + severity * 0.12 } as CSSProperties}
        >
          <PhilippinesScene
            scene={live.scene}
            event={event}
            zoomed={answered && !settled}
            label={`Map of the Philippines: ${live.status.label}. Prosperity ${prosperity} percent.`}
          />
        </div>
        {event && !settled && (
          <EventBurst
            key={`burst-${answers.length}`}
            kind={event.kind}
            severity={severity}
            xp={isCorrect ? xpPerItem : undefined}
            streak={live.streak}
          />
        )}
        <div className="nq-stage-top">
          {notice && (
            <div className="nq-notice" role="alert">
              <span>{notice}</span>
              <button type="button" onClick={onDismissNotice} aria-label="Dismiss notice">
                <X size={14} />
              </button>
            </div>
          )}
          <div aria-live="polite">
            {event && (
              <span key={answers.length} className={`nq-toast nq-toast-${event.kind}`}>
                <span className="nq-toast-title">
                  {toastIcon} {event.label}
                </span>
                <small>{event.place}</small>
              </span>
            )}
          </div>
        </div>
        {live.streak >= 3 && (
          <span className="nq-streak">
            <Flame size={12} /> {live.streak} in a row
          </span>
        )}
        <button
          type="button"
          className="nq-icon-btn nq-sound"
          aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
          onClick={() => {
            setQuizMuted(!muted);
            setMuted(!muted);
          }}
        >
          {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
        </button>
      </div>

      <div className="nq-deck">
        <div className="nq-timer-track" aria-hidden="true">
          <div
            className="nq-timer-fill"
            style={{
              width: `${Math.min(100, (secondsLeft / timerSec) * 100)}%`,
              background: urgent ? 'var(--danger)' : '#38bdf8'
            }}
          />
        </div>
        <div className="nq-deck-head">
          <span className="badge nq-week">{weekLabel}</span>
          <span className={`nq-clock tabular-nums ${urgent ? 'cq-timer-urgent nq-clock-urgent' : ''}`}>
            <Clock size={12} /> {secondsLeft}s
          </span>
          <strong className="nq-xp">+{xpPerItem} XP</strong>
        </div>

        <div
          ref={bodyRef}
          key={questionIndex}
          className="nq-deck-body"
          style={settled ? { minHeight: bodyHeight } : undefined}
        >
          <p className="nq-question">{question.question_text}</p>
          <div className={`nq-options ${shortOptions ? 'nq-options-grid' : ''}`}>
            {question.options.map((opt, idx) => {
              const right = answered && idx === question.correct_index;
              const wrongPick = idx === selectedOption && !right;
              // After the map reacts, unused options make room for the explanation.
              if (settled && !right && !wrongPick) return null;
              return (
                <button
                  key={idx}
                  type="button"
                  className={`nq-option ${right ? 'nq-option-right' : ''} ${
                    wrongPick ? 'nq-option-wrong' : ''
                  } ${answered && !right && !wrongPick ? 'nq-option-dim' : ''}`}
                  disabled={answered}
                  onClick={() => onAnswer(idx)}
                >
                  <span className="nq-letter">{LETTERS[idx]}</span>
                  <span className="nq-option-text">{opt}</span>
                  {right && <CheckCircle2 size={18} aria-label="Correct answer" />}
                  {wrongPick && <XCircle size={18} aria-label="Your answer, incorrect" />}
                </button>
              );
            })}
          </div>
          {settled && (
            <div className="nq-explain">
              {timedOut && (
                <strong className="nq-explain-late">
                  Time expired — 0 pts for this item.{' '}
                </strong>
              )}
              <strong>Explanation:</strong> {question.explanation}
            </div>
          )}
        </div>

        <button
          type="button"
          className="btn btn-primary nq-next"
          disabled={!settled}
          onClick={onNext}
        >
          {!answered
            ? 'Choose to shape your nation'
            : !settled
            ? isCorrect
              ? 'Your nation is growing…'
              : 'Your nation is feeling this…'
            : isLast
            ? 'Reveal My Nation'
            : 'Next Question'}
        </button>
      </div>
    </section>
  );
}

export interface NationRevealData {
  title: string;
  score: number;
  total: number;
  xpEarned: number;
  /** Nation Score change, when this quiz was just completed */
  impact?: ImpactSummary | null;
  notice?: string;
}

interface NationRevealProps {
  data: NationRevealData;
  onContinue: () => void;
}

export function NationReveal({ data, onContinue }: NationRevealProps) {
  const outcome = getNationOutcome(data.score, data.total);
  const scene = useMemo(
    () => getFinalScene(data.score, data.total),
    [data.score, data.total]
  );
  const pct = data.total > 0 ? Math.round((data.score / data.total) * 100) : 0;
  const delta = data.impact?.nation_score_delta;

  useBodyScrollLock();

  useEffect(() => {
    if (isQuizMuted()) return;
    playQuizSound(outcome.tier >= 6 ? 'reveal' : 'crisis', 10 - outcome.tier);
  }, [outcome.tier]);

  return (
    <section className="nq-screen nq-reveal" aria-label="Nation Reveal">
      <div className={`nq-stage ${outcome.tier <= 4 ? 'nq-danger' : ''}`}>
        <div
          className={`nq-board ${outcome.tier <= 4 ? 'nq-quake' : ''}`}
          style={{ '--amp': 1.5 } as CSSProperties}
        >
          <PhilippinesScene scene={scene} label={`Your nation: ${outcome.name}`} />
        </div>
        {(outcome.tier >= 8 || outcome.tier <= 4) && (
          <EventBurst
            kind={outcome.tier >= 8 ? 'growth' : 'crisis'}
            severity={10 - outcome.tier}
          />
        )}
      </div>
      <div className="nq-verdict" style={{ borderColor: outcome.color }}>
        <span className="nq-verdict-kicker">NATION REVEAL • {data.title}</span>
        <h2 style={{ color: outcome.color }}>{outcome.name}</h2>
        <span className="nq-verdict-sub">{outcome.subtitle}</span>
        <p>{outcome.message}</p>
        {data.notice && <p className="nq-verdict-notice">{data.notice}</p>}
        <div className="nq-verdict-stats tabular-nums">
          <div>
            <small>Score</small>
            <strong>
              {data.score} / {data.total}
            </strong>
            <span>{pct}%</span>
          </div>
          <div>
            <small>Civic XP</small>
            <strong style={{ color: '#fbbf24' }}>+{data.xpEarned}</strong>
            <span>earned</span>
          </div>
          {data.impact && delta !== undefined && (
            <div>
              <small>Nation Score</small>
              <strong
                style={{
                  color: delta > 0 ? '#34d399' : delta < 0 ? '#f87171' : 'var(--muted)'
                }}
              >
                {delta > 0 ? '+' : ''}
                {delta.toFixed(1)}
              </strong>
              <span>
                now {data.impact.nation_score_after.toFixed(1)}
              </span>
            </div>
          )}
        </div>
        <button type="button" className="btn btn-primary" onClick={onContinue}>
          {data.impact ? 'View Nation Impact' : 'Back to Quiz Arena'}
        </button>
        <small className="nq-map-credit">
          Map: NAMRIA and PSA via OCHA (CC BY-IGO), simplified
        </small>
      </div>
    </section>
  );
}

/** Small map for the cards in the Quiz tab. */
export function NationPreview({ score, total }: { score: number | null; total: number }) {
  const scene = useMemo(
    () =>
      score === null ? getLiveNation([], total).scene : getFinalScene(score, total),
    [score, total]
  );
  return (
    <div className={`nq-preview ${score === null ? '' : 'nq-preview-tall'}`}>
      <PhilippinesScene
        scene={scene}
        label={
          score === null
            ? 'The Philippines before the quiz'
            : `Your nation: ${getNationOutcome(score, total).name}`
        }
      />
    </div>
  );
}
