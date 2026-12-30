import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, X } from 'lucide-react';

export const TUTORIAL_STORAGE_PREFIX = 'cq_rdn_tutorial_done_v1_';

export interface TourStep {
  target: string;
  title: string;
  body: string;
  accent?: string;
}

export const ONBOARDING_STEPS: TourStep[] = [
  {
    target: 'profile',
    title: 'Your Profile & XP',
    body: 'This is your profile where you can track your level, rank, streak, and total XP. You earn XP by reading lessons, passing quizzes, completing quests, and finishing special tasks.',
    accent: '#fbbf24'
  },
  {
    target: 'nation-score',
    title: 'Your Nation Score & Mamamayan',
    body: 'Your Nation Score tracks LIPUNAN and your 1,000 MAMAMAYAN. Every quiz, quest, and civic decision you make affects your citizens—and Integrity, Malasakit, and Foresight multiply your impact.',
    accent: '#38bdf8'
  },
  {
    target: 'active-quest',
    title: 'Your Active Quest',
    body: 'This box highlights your current mission. Open the Mission Brief to read the task, write your response (or attach photo proof), and claim XP plus nation growth.',
    accent: '#60a5fa'
  },
  {
    target: 'quick-tiles',
    title: 'Quick Access Menu',
    body: 'Tap any tile to jump straight to Interactive Lessons, Quiz Arena (including open previous quizzes), Quests, Special Tasks, the Leaderboard, or Teacher Hub.',
    accent: '#34d399'
  },
  {
    target: 'bottom-nav',
    title: 'Bottom Navigation',
    body: 'Use these tabs to switch between Home, Lessons, Quiz, Quests, and Hub anytime. During a timed quiz, other tabs lock automatically until you finish.',
    accent: '#38bdf8'
  },
  {
    target: 'inbox-btn',
    title: 'Mamamayan Inbox',
    body: 'Tap this mail icon to read reactions and feedback directly from your 1,000 citizens after you take civic actions.',
    accent: '#38bdf8'
  },
  {
    target: 'chatrdn-fab',
    title: 'ChatRDN AI Coach',
    body: 'Need coaching? Tap ChatRDN anytime you are online to review your quiz mistakes, understand why your citizen score changed, or ask how to improve.',
    accent: '#c084fc'
  }
];

interface RectBox {
  top: number;
  left: number;
  width: number;
  height: number;
}

interface OnboardingTutorialProps {
  open: boolean;
  onFinish: () => void;
}

const PAD = 6;

export const OnboardingTutorial: React.FC<OnboardingTutorialProps> = ({
  open,
  onFinish
}) => {
  const [stepIdx, setStepIdx] = useState(0);
  const [rect, setRect] = useState<RectBox | null>(null);

  const availableSteps = useMemo(() => {
    if (!open) return [];
    const found = ONBOARDING_STEPS.filter((s) =>
      Boolean(document.querySelector(`[data-tour="${s.target}"]`))
    );
    return found.length > 0 ? found : ONBOARDING_STEPS;
  }, [open]);

  const currentStep = availableSteps[Math.min(stepIdx, Math.max(0, availableSteps.length - 1))];

  useEffect(() => {
    if (open) {
      setStepIdx(0);
    }
  }, [open]);

  useEffect(() => {
    if (!open || !currentStep) return;

    const el = document.querySelector<HTMLElement>(
      `[data-tour="${currentStep.target}"]`
    );
    if (!el) {
      setRect(null);
      return;
    }

    const measure = () => {
      const r = el.getBoundingClientRect();
      setRect({
        top: Math.max(4, r.top - PAD),
        left: Math.max(4, r.left - PAD),
        width: Math.min(window.innerWidth - 8, r.width + PAD * 2),
        height: Math.min(window.innerHeight - 8, r.height + PAD * 2)
      });
    };

    const rectNow = el.getBoundingClientRect();
    const isFixed =
      currentStep.target === 'bottom-nav' ||
      currentStep.target === 'chatrdn-fab';

    if (currentStep.target === 'inbox-btn' || currentStep.target === 'profile') {
      if (window.scrollY > 4) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else if (
      !isFixed &&
      (rectNow.top < 70 || rectNow.bottom > window.innerHeight - 90)
    ) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    measure();
    const t1 = window.setTimeout(measure, 180);
    const t2 = window.setTimeout(measure, 420);
    const t3 = window.setTimeout(measure, 700);

    window.addEventListener('resize', measure);
    window.addEventListener('scroll', measure, true);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', measure, true);
    };
  }, [open, currentStep]);

  if (!open || !currentStep || availableSteps.length === 0) return null;

  const isFirst = stepIdx === 0;
  const isLast = stepIdx >= availableSteps.length - 1;
  const accent = currentStep.accent || '#38bdf8';

  const vh = typeof window !== 'undefined' ? window.innerHeight : 720;
  const placeAbove = rect ? rect.top + rect.height / 2 > vh * 0.56 : false;

  const cardStyle: React.CSSProperties = {
    position: 'fixed',
    left: 14,
    right: 14,
    maxWidth: 380,
    margin: '0 auto',
    zIndex: 2002,
    background: '#0f172a',
    border: `1.5px solid ${accent}`,
    borderRadius: 16,
    padding: '14px 15px',
    boxShadow: '0 20px 50px rgba(0, 0, 0, 0.65)',
    color: '#f8fafc'
  };

  if (rect) {
    if (placeAbove) {
      cardStyle.bottom = Math.max(14, vh - rect.top + 14);
    } else {
      cardStyle.top = Math.min(vh - 210, rect.top + rect.height + 14);
    }
  } else {
    cardStyle.top = '50%';
    cardStyle.transform = 'translateY(-50%)';
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`App tutorial step ${stepIdx + 1} of ${availableSteps.length}: ${currentStep.title}`}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 2000
      }}
    >
      {/* Dimmed Backdrop + Spotlight Cutout */}
      {rect ? (
        <div
          style={{
            position: 'fixed',
            top: rect.top,
            left: rect.left,
            width: rect.width,
            height: rect.height,
            borderRadius: 14,
            border: `2px solid ${accent}`,
            boxShadow: `0 0 0 9999px rgba(2, 6, 23, 0.78), 0 0 24px ${accent}66`,
            transition: 'all 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
            pointerEvents: 'none',
            zIndex: 2001
          }}
        />
      ) : (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(2, 6, 23, 0.8)',
            zIndex: 2001
          }}
        />
      )}

      {/* Click-blocker overlay so background buttons aren't accidentally tapped */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 2000
        }}
      />

      {/* Tooltip Card */}
      <div style={cardStyle}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
            marginBottom: 8
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: 0.4,
              color: accent,
              textTransform: 'uppercase'
            }}
          >
            <Sparkles size={13} /> Guide • {stepIdx + 1} / {availableSteps.length}
          </span>
          <button
            type="button"
            onClick={onFinish}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#94a3b8',
              fontSize: 11.5,
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 3,
              cursor: 'pointer',
              padding: '2px 4px'
            }}
            aria-label="Skip tutorial"
          >
            Skip <X size={13} />
          </button>
        </div>

        <h4 style={{ margin: '0 0 6px', fontSize: 16, fontWeight: 800 }}>
          {currentStep.title}
        </h4>
        <p
          style={{
            margin: '0 0 12px',
            fontSize: 13,
            lineHeight: 1.5,
            color: '#cbd5e1'
          }}
        >
          {currentStep.body}
        </p>

        {/* Progress Dots */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 5,
            marginBottom: 12
          }}
        >
          {availableSteps.map((s, idx) => (
            <span
              key={s.target}
              style={{
                width: idx === stepIdx ? 18 : 6,
                height: 6,
                borderRadius: 999,
                background: idx === stepIdx ? accent : 'rgba(148, 163, 184, 0.35)',
                transition: 'all 0.2s ease'
              }}
            />
          ))}
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            className="btn btn-ghost"
            disabled={isFirst}
            onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
            style={{
              flex: 1,
              opacity: isFirst ? 0.45 : 1,
              padding: '8px 10px',
              fontSize: 12.5
            }}
          >
            <ChevronLeft size={14} /> Back
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              if (isLast) {
                onFinish();
              } else {
                setStepIdx((i) => Math.min(availableSteps.length - 1, i + 1));
              }
            }}
            style={{
              flex: 1.4,
              padding: '8px 12px',
              fontSize: 12.5,
              fontWeight: 800
            }}
          >
            {isLast ? 'Got It!' : (
              <>
                Next <ChevronRight size={14} />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
